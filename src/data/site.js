// Single source of truth for every page. Sources: the brief Ian provided (Dec 2026) and
// "Ian Russell: Technical Portfolio" (updated Dec 9, 2026). Do not add claims or numbers not found there.

export const person = {
  name: 'Ian Russell',
  headline: 'I build, secure and fix systems, from a school cybersecurity lab to a self-driving go-kart.',
  location: 'Alpharetta, Georgia',
  email: 'ian@ianitmail.com',
  github: 'https://github.com/IRIT-able',
  business: 'https://ianrussellit.com',
  internship: 'https://li2025.org/cyber_2025/Ian_Russell/',
  about: [
    "I'm a CompTIA Security+ certified student in Alpharetta, Georgia, focused on cybersecurity and computer engineering. I captain my school's CyberPatriot program and rebuilt its shut-down cyberlab into a 24-station platform used in class.",
    'At home I run a three-node Proxmox cluster that hosts my own services and my IT business. I also write openpilot software for my pre-Autopilot Tesla and design hardware, including my own drone flight controller.',
  ],
};

export const CATEGORIES = ['Security', 'Infrastructure', 'Hardware', 'Automotive', 'Software and AI'];

const gh = (r) => `https://github.com/IRIT-able/${r}`;

// Tile kinds used on project pages: number | dots | bars | gauge | list
export const projects = [
  {
    slug: 'cyberlab',
    title: 'CyberLab',
    subtitle: 'Air-gapped school cybersecurity lab',
    period: 'Aug 2025 – present',
    year: 2025,
    cats: ['Security', 'Infrastructure', 'Software and AI'],
    summary: 'Brought my school’s shut-down cyberlab back as a 24-station, air-gapped platform with a web panel that gives every student their own VM.',
    role: 'Wrote the plan, led the 8-student design team, built the admin panel',
    stack: ['Proxmox VE', 'Python', 'Flask', 'SQLAlchemy', 'Gunicorn', 'gevent', 'Caddy', 'paramiko', 'Ansible', 'BIND', 'Clonezilla'],
    links: [{ label: 'CybersecurityLab on GitHub', href: gh('CybersecurityLab') }],
    card: { big: 24, unit: 'stations' },
    tiles: [
      { kind: 'dots', w2: true, title: 'Student stations', count: 24, filled: 24, cols: 8, sub: 'Running in the lab today' },
      { kind: 'number', title: 'Design team', value: 8, unit: 'students', sub: 'I led the build' },
      { kind: 'number', title: 'Roles', value: 3, sub: 'Admin, Teacher and Student' },
    ],
    photos: [{ key: 'cyberlab-panel', alt: 'The CyberLab Admin Panel class page, rendered from the project’s templates with sample students: lab controls, bulk VM deployment and each student’s VM status' }],
    body: [
      { h: 'Why it exists', p: [
        'After three teachers left, my school’s cyberlab shut down. I wrote the plan to bring it back, won administration approval and led an eight-student design team to build it.',
        'Today 24 student computers run in it and classes use it for interactive labs. I’m the escalation point for the lab and add features every month. In October 2026 I handed the written documentation and runbooks off to school staff.',
      ] },
      { h: 'Infrastructure', ul: [
        'A multi-node Proxmox cluster on an isolated, air-gapped network.',
        'A managed switch with port isolation: student ports reach only the lab portal, the teacher station has full access, and unused ports are shut down.',
        'BIND DNS for the lab domain, and student desktops imaged with Clonezilla.',
        'Written documentation and runbooks, handed off to school staff.',
      ] },
      { h: 'CyberLab Admin Panel', p: ['The web platform that runs the lab. I built it.'], ul: [
        'When a teacher creates an assignment, every student gets their own VM cloned from a template. VMs are spread across nodes automatically by load.',
        'Admin, Teacher and Student roles, live VM status over WebSockets, and bulk power controls.',
        'An in-browser VNC console proxied through the app, so students need no VPN or extra software.',
        'A “freeze input” mode that locks every student’s keyboard and mouse when the teacher needs attention.',
        'Security: CSRF protection, a strict Content Security Policy, rate limiting, login lockout, Argon2 password hashing and encrypted stored secrets.',
        'Built with Python, Flask, SQLAlchemy, Gunicorn and gevent, Caddy, the Proxmox API and paramiko, with integration tests.',
      ] },
      { h: 'Managing the student PCs', p: ['Ansible playbooks handle input freeze, DNS enforcement, lab certificate install, browser setup, Packet Tracer deployment, time sync and reboots.'] },
      { h: 'Teaching with it', p: ['I’m also a Peer Facilitator and TA for Advanced Cybersecurity, supporting faculty and mentoring students on the lab.'] },
    ],
  },
  {
    slug: 'cp-linux-hardening',
    title: 'cp-linux-hardening',
    subtitle: 'Modular Linux hardening suite',
    period: '2026',
    year: 2026,
    cats: ['Security'],
    summary: 'A 13-module hardening suite for Ubuntu, Mint and Debian competition images, with an audit mode and an apply mode driven by one config file.',
    role: 'Author',
    stack: ['Bash'],
    links: [{ label: 'cp-linux-hardening on GitHub', href: gh('cp-linux-hardening') }],
    card: { big: 13, unit: 'modules' },
    tiles: [
      { kind: 'bars', w2: true, title: 'Image scores', sub: 'Out of 100. Unassisted run, then after small fixes',
        groups: [
          { label: 'CP19 Linux Mint', bars: [{ label: 'Unassisted', value: 92, before: true }, { label: '2 fixes', value: 100 }] },
          { label: 'Debian 12', bars: [{ label: 'First run', value: 75, before: true }, { label: '3 fixes', value: 100 }] },
        ] },
      { kind: 'number', title: 'Modules', value: 13, sub: 'Each with audit and apply modes' },
      { kind: 'list', title: 'Targets', rows: [['Ubuntu', 'Supported'], ['Linux Mint', 'Supported'], ['Debian', 'Supported']] },
    ],
    body: [
      { h: 'What it does', p: [
        'A modular hardening suite for the Ubuntu, Linux Mint and Debian images used in cyber-defense competitions. Thirteen modules cover users, PAM and passwords, SSH, the firewall, services, unauthorized software and media, permissions, kernel settings, backdoor persistence, apps and updates.',
        'Each module has an audit mode and an apply mode. One config file drives all of them, so the same suite adapts to each image’s rules.',
      ] },
      { h: 'Results', ul: [
        'CyberPatriot 19 Linux Mint training image: 92 of 100 unassisted, then 100 of 100 with no penalties after two fixes.',
        'Debian 12 image: 75 on the first run, then 100 after three fixes.',
      ] },
      { h: 'The AI workflow around it', p: ['I paired the suite with an AI workflow that turns a competition image’s README into the config file, and shared it with my team.'] },
    ],
  },
  {
    slug: 'bluefire',
    title: 'bluefire',
    subtitle: 'Scored cyber-defense practice images',
    period: '2026',
    year: 2026,
    cats: ['Security', 'Software and AI'],
    summary: 'Turns a clean VM into a scored practice image: plants vulnerabilities, writes the scenario and installs an offline scoring engine.',
    role: 'Author',
    stack: ['Go'],
    links: [{ label: 'bluefire on GitHub', href: gh('bluefire') }],
    card: { big: 7, unit: 'scenarios' },
    tiles: [
      { kind: 'number', title: 'Scenarios', value: 7, sub: 'Across five operating systems' },
      { kind: 'list', w2: true, title: 'Operating systems', rows: [['Ubuntu', 'Linux'], ['Linux Mint', 'Linux'], ['Debian', 'Linux'], ['Windows 11', 'Windows'], ['Windows Server 2022', 'Windows']] },
      { kind: 'number', title: 'Internet needed', value: 0, display: 'None', sub: 'Runs fully offline' },
    ],
    body: [
      { h: 'What it does', p: [
        'bluefire turns a clean virtual machine into a scored cyber-defense practice image for coaches and students. It plants vulnerabilities, writes the scenario and the forensics questions, and installs a local scoring engine.',
        'The engine awards points for each fix and takes points away when a required service breaks.',
      ] },
      { h: 'Details', ul: [
        'Seven scenarios across Ubuntu, Linux Mint, Debian, Windows 11 and Windows Server 2022.',
        'Works fully offline, with coach tools and a LAN scoreboard.',
        'A safety marker file keeps it from ever running on a real computer by accident.',
      ] },
    ],
  },
  {
    slug: 'openpilot-tesla',
    title: 'Openpilot on a 2014 Model S',
    subtitle: 'Driver assistance for a pre-Autopilot Tesla',
    period: 'Ongoing',
    year: 2026,
    cats: ['Automotive', 'Software and AI', 'Hardware'],
    summary: 'Added lane keeping and adaptive cruise to a car that shipped with neither, then built a replay harness to test code before driving it.',
    role: 'Owner, fork maintainer, NotAutopilot team member',
    stack: ['openpilot', 'Python', 'CAN bus', 'comma 3X', 'Bosch radar', 'Pedal interceptor', 'Nextcloud'],
    links: [
      { label: 'openpilot fork', href: gh('openpilot') },
      { label: 'opendbc fork', href: gh('opendbc') },
      { label: 'StarPilot fork', href: gh('StarPilot') },
      { label: 'bogpilot-openpilot fork', href: gh('bogpilot-openpilot') },
    ],
    card: { big: 8, unit: '/ 10 spans' },
    tiles: [
      { kind: 'gauge', w2: true, title: 'Replay harness', value: 8, max: 10, sub: 'Longitudinal-control test spans passing' },
      { kind: 'dots', title: 'StarPilot port', count: 7, filled: 3, cols: 7, sub: '3 of 7 readiness criteria met' },
      { kind: 'number', title: 'Forks', value: 4, sub: 'openpilot, opendbc, StarPilot, bogpilot' },
    ],
    photos: [{ key: 'car', alt: 'The 2014 Model S in the garage with the frunk open and the front trim removed' }],
    body: [
      { h: 'The car', p: [
        'My daily driver is a 2014 Tesla Model S that shipped with no driver assistance. I added lane keeping and adaptive cruise with a comma 3X running openpilot, a retrofit Bosch radar and a pedal interceptor.',
        'I’m a member of the NotAutopilot team, which brings openpilot to pre-Autopilot Model S cars, and I report findings to the developers of the forks I run.',
      ] },
      { h: 'Replay harness', p: [
        'The harness replays my own drive logs through openpilot branches, emulating the pedal interceptor and radar, so I can test code before I drive it. Replays are deterministic and pass 8 of 10 longitudinal-control test spans.',
        'I calibrated the pedal model from real drives and set the project’s safety rules.',
      ] },
      { h: 'StarPilot port', p: ['I’m porting the car to StarPilot, a FrogPilot-based fork, on my own branch. It meets 3 of 7 readiness criteria; the rest depend on validation in the harness.'] },
      { h: 'Instrument-cluster display', p: ['I’m designing a device that shows openpilot visuals on the car’s instrument cluster without modifying the car’s computers. The leading design sits inline on the display cable, with a hardware watchdog so the speedometer can never go dark.'] },
      { h: 'Other work on the car', ul: [
        'Headlight retrofit: Bi-LED projector lenses in the original headlights, held by a laser-cut aluminum adapter I designed with adjustable beam cutoff. I test-fit it with 3D prints before ordering metal.',
        'Steering-column upgrade: retrofitting a newer steering-column module, which meant matching airbag-bracket and button revisions across part numbers.',
        'Drive-log viewer: the comma 3X syncs drive logs and road video to my Nextcloud, and a Nextcloud app I built shows each drive’s signals, GPS track, CAN data and video.',
      ] },
    ],
  },
  {
    slug: 'autonomous-go-kart',
    title: 'Autonomous go-kart',
    subtitle: 'Innovation Academy Showcase, spring 2025',
    period: 'Spring 2025',
    year: 2025,
    cats: ['Hardware', 'Automotive'],
    summary: 'A gas-powered, self-driving go-kart on a frame I designed and welded. It didn’t drive well, and that taught me the most.',
    role: 'Software, welding and cutting, SolidWorks design of frame, suspension, steering and pedals',
    stack: ['Raspberry Pi 3', 'LiDAR', 'Linear actuators', 'Encoder motor', 'SolidWorks', 'Welding'],
    links: [{ label: 'Autonomous-Go-Kart on GitHub', href: gh('Autonomous-Go-Kart') }],
    card: { big: 3, unit: 'person team' },
    tiles: [
      { kind: 'number', title: 'Team', value: 3, unit: 'students', sub: 'Plus a mentor' },
      { kind: 'list', title: 'Sensing and control', rows: [['Brain', 'Raspberry Pi 3'], ['Sensing', 'LiDAR'], ['Pedals', 'Linear actuators'], ['Steering', 'Encoder motor']] },
    ],
    photos: [{ key: 'go-kart-showcase', alt: 'The autonomous go-kart at the showcase: a black welded frame with red floor, a gas engine at the rear, linear actuators on the pedals and wiring running to the seat area.', asset: true }],
    body: [
      { h: 'My part', p: ['A team of three, with a mentor, built a self-driving go-kart. I wrote the software, did the welding and metal cutting, and designed the frame, suspension, steering and pedal systems in SolidWorks.'] },
      { h: 'The system', p: ['A gas engine on a custom welded frame, linear actuators on the throttle and brake pedals, an encoder motor for closed-loop steering, LiDAR for sensing, and a Raspberry Pi 3 running it all.'] },
      { h: 'Design problems', ul: [
        'Using mechanical advantage so the steering motor needed less torque.',
        'Keeping the front wheels vertical with a single suspension arm.',
      ] },
      { h: 'What happened', p: [
        'It didn’t drive well, and the steering motor tore off its mount in testing.',
        'I learned how much load a mount actually has to carry, and how hard it is to get mechanical, electrical and software systems working together.',
      ] },
    ],
  },
  {
    slug: 'homelab',
    title: 'Homelab',
    subtitle: 'Personal project: a three-node Proxmox VE cluster',
    period: 'Ongoing',
    year: 2026,
    cats: ['Infrastructure', 'Security'],
    summary: 'A personal three-node Proxmox cluster on used enterprise servers. It hosts my business website, this portfolio, my personal cloud, media and home automation, and it is where I learn infrastructure by running it.',
    role: 'Personal project: builder and sole operator',
    stack: ['Proxmox VE', 'KVM and LXC', 'Cloud-init', 'ZFS', 'Hardware RAID', 'NFS', 'Apache', 'Reverse proxies', 'VPN', 'Ansible'],
    links: [],
    card: { big: 3, unit: 'nodes' },
    tiles: [
      { kind: 'list', w4: true, title: 'Hardware', rows: [['Dell PowerEdge × 2', 'Dual Xeon E5-2650 v2'], ['HP ProLiant DL380 G6', 'Dual Xeon E5620'], ['Storage', 'About 33 TB, hardware RAID'], ['Running', '44 VMs, 3 containers']] },
      { kind: 'number', title: 'CPU threads', value: 80, sub: 'Six Xeon processors, three nodes' },
      { kind: 'number', title: 'Memory', value: 448, unit: 'GB', sub: 'Total across the cluster' },
    ],
    photos: [{ key: 'homelab', alt: 'The homelab rack: a Netgear switch and patch panel at the top, a monitor and keyboard shelf, then an HP ProLiant DL380 G6 above two Dell PowerEdge R720 servers and a second switch' }],
    body: [
      { h: 'What it is', p: [
        'This is a personal project, not a repo. I run a three-node Proxmox VE cluster at home on used enterprise servers: two Dell PowerEdge machines and an HP ProLiant. It hosts my business website, this portfolio, my personal cloud storage, media services and home automation.',
        'New machines start from cloud-init templates, so a fresh Debian server is a clone and a few settings away.',
      ] },
      { h: 'Skills I built running it', ul: [
        '<strong>Virtualization:</strong> Proxmox clustering, VMs and LXC containers, templates, moving guests between nodes.',
        '<strong>Storage:</strong> ZFS, hardware RAID, NFS.',
        '<strong>Networking:</strong> network segmentation, firewalling at the host and router level, reverse proxies with TLS for every service, and VPN remote access, including for networks that block UDP.',
        '<strong>Security:</strong> SSH key-only access, per-host firewalls that only accept traffic from the proxy, security headers and out-of-band server management.',
        '<strong>Operations:</strong> unattended security updates, rolling upgrades, nightly backups with off-site copies.',
      ] },
      { h: 'What it taught me', ul: [
        '<strong>A backup only counts if you can restore from it.</strong> When a node lost power in November 2026 and took my website down, the fix was rebuilding from a template and restoring, not the backup job itself.',
        '<strong>Where a machine runs decides what protects it.</strong> My off-site copies come from one node’s local storage, so when I set up this portfolio’s server I placed it on that node to make sure it was covered.',
        '<strong>Firewall rules tied to an address break when the address changes.</strong> Rules that allow one IP need a DHCP reservation behind them, or the device quietly gets locked out.',
        '<strong>Automation can change things you didn’t touch.</strong> After a server moved between nodes, cloud-init regenerated its SSH host keys. A “host key changed” warning deserves a check through the hypervisor console before you trust the new key, not a click-through.',
      ] },
      { h: 'Monitoring with AI', p: ['Every day an AI model writes a health report from the cluster’s own data: backups, disk health, storage use, pending reboots, failed services and login failures. Each run costs under a tenth of a cent.'] },
      { h: 'Earlier', p: ['Before the cluster, I wrote Ansible playbooks for fleet updates and service deployment in 2023.'] },
    ],
  },
  {
    slug: 'fpv-drones',
    title: 'FPV drones',
    subtitle: 'Three scratch builds and my own flight controller',
    period: 'TODO: years',
    year: 0,
    cats: ['Hardware'],
    summary: 'Designed my own flight controller and built three FPV drones from scratch, all running Betaflight.',
    role: 'Designer and builder',
    stack: ['Betaflight', 'Flight-controller design', 'PCB design', 'Soldering'],
    links: [],
    card: { big: 3, unit: 'drones' },
    tiles: [
      { kind: 'number', title: 'Drones built', value: 3, sub: 'From scratch, all on Betaflight' },
      { kind: 'number', title: 'Flight controller', value: 1, display: 'Custom', sub: 'My own design' },
    ],
    photos: [{ key: 'drones', alt: 'FPV drones I built' }, { key: 'flight-controller', alt: 'My custom flight controller board' }],
    body: [
      { h: 'The builds', p: ['I designed my own flight controller and built three FPV drones from scratch. All of them run Betaflight.'] },
      { h: 'Health-supply delivery drone', p: ['As a freshman, I led a team building a drone to deliver health supplies to elderly people.'] },
    ],
  },
  {
    slug: 'spotify-controller',
    title: 'ESP32 Spotify controller',
    subtitle: 'Custom PCB macro pad',
    period: '2024',
    year: 2024,
    cats: ['Hardware'],
    summary: 'A two-layer ESP32 board with mechanical key switches that controls Spotify playback through its Web API.',
    role: 'PCB design, soldering, firmware',
    stack: ['ESP32', 'PCB design', 'Arduino (C++)', 'Spotify Web API', 'JLCPCB'],
    links: [{ label: 'Spotify-Controller on GitHub', href: gh('Spotify-Controller') }],
    card: { big: 2, unit: 'layer PCB' },
    tiles: [
      { kind: 'number', title: 'PCB', value: 2, unit: 'layers', sub: 'Fabricated by JLCPCB' },
      { kind: 'list', title: 'Published', rows: [['Gerber files', 'Yes'], ['Build guide', 'Yes'], ['Firmware', 'Arduino']] },
    ],
    photos: [{ key: 'pcb', alt: 'The assembled ESP32 Spotify controller board' }],
    body: [
      { h: 'What I built', p: [
        'I designed a two-layer PCB with an ESP32 and mechanical key switches that controls Spotify playback through the Spotify Web API.',
        'JLCPCB fabricated the boards; I soldered them and wrote the Arduino firmware. The repo publishes the Gerber files and a build guide.',
      ] },
    ],
  },
  {
    slug: 'phoenix-ai',
    title: 'Phoenix AI',
    subtitle: 'Fully local school assistant',
    period: '2026',
    year: 2026,
    cats: ['Software and AI'],
    summary: 'An honors research project: a fully local AI assistant that answers questions about my school with cited sources.',
    role: 'Sole developer, for my principal',
    stack: ['Python', 'Flask', 'Ollama', 'Llama 3.2', 'nomic-embed-text', 'Moondream', 'ChromaDB'],
    links: [],
    card: { big: 3, unit: 'local models' },
    tiles: [
      { kind: 'list', title: 'Local models', rows: [['Chat', 'Llama 3.2'], ['Embeddings', 'nomic-embed-text'], ['Vision', 'Moondream']] },
      { kind: 'list', title: 'Sources it reads', rows: [['School news site', ''], ['Calendar', ''], ['Staff directory', ''], ['FAQs', '']] },
    ],
    body: [
      { h: 'What it is', p: [
        'Phoenix AI is a fully local AI assistant for my school, built as an honors research project for my principal to run on a dedicated AI workstation.',
        'It ingests the school news site, calendar, staff directory and FAQs, then answers questions with cited sources. It handles follow-up questions and reads images with a vision model.',
      ] },
      { h: 'Where it stands', p: ['As a research project testing how people would use it, it has been used several times at school and may be rolled out more widely to students and teachers.'] },
      { h: 'Built with', p: ['Python, Flask, Ollama (Llama 3.2, nomic-embed-text and Moondream) and ChromaDB.'] },
    ],
  },
];

// Cards only (no detail page)
export const otherProjects = [
  { title: 'Medical record storage', year: 2024, cats: ['Software and AI'], summary: 'Won my school’s hackathon. A web app that stores and serves medical records from a SQL database.', stack: ['Python', 'Flask', 'SQL'] },
  { title: 'TalkTask', year: 2024, cats: ['Software and AI'], summary: 'Voice-controlled computer assistant for blind and visually impaired users: speak a command, it searches the web and reads results aloud.', stack: ['Python', 'Speech recognition', 'NLP', 'Selenium', 'TTS'], href: gh('TalkTask') },
  { title: 'Water balloon launcher simulator', year: 2026, cats: ['Software and AI'], summary: '3D projectile simulator with drag, wind and air density, live trajectory prediction and telemetry.', stack: ['FastAPI', 'SciPy', 'React', 'TypeScript', 'Three.js'], href: gh('Physics-Project') },
  { title: 'HardeningScripts', year: 2025, cats: ['Security'], summary: 'Earlier Bash and PowerShell hardening scripts for Ubuntu and Windows competition images.', stack: ['Bash', 'PowerShell'], href: gh('HardeningScripts') },
  { title: 'CyberPractice', year: 2024, cats: ['Security'], summary: 'A practice image with planted vulnerabilities, scored by the Aeacus engine.', stack: ['Aeacus', 'Linux'], href: gh('CyberPractice') },
  { title: 'Servers', year: 2023, cats: ['Infrastructure'], summary: 'Ansible playbooks for fleet updates and service deployment.', stack: ['Ansible'], href: gh('Servers') },
  { title: 'Amazon price tracker', year: 2024, cats: ['Software and AI'], summary: 'Scrapes product prices into a JSON log.', stack: ['Python', 'Selenium'] },
  { title: 'Prediction modeling', year: 2026, cats: ['Software and AI'], summary: 'A team bookings-prediction competition and loan-default classifiers.', stack: ['R', 'Random forests', 'Boosted trees'] },
  { title: 'Agile class project', year: 2026, cats: ['Software and AI'], summary: 'Team web prototype. I built the homepage and worked from a Jira backlog.', stack: ['HTML', 'CSS', 'Jira'] },
];

export const experience = {
  certs: [{ title: 'CompTIA Security+', when: 'Certified May 19, 2026' }],
  competitions: [
    { title: 'Lockheed Martin CYBERQUEST 2026', result: '2nd place', text: 'Led a three-person team through reverse engineering, web exploitation, full-OS compromise, forensics, OSINT and cryptography, on site at a Lockheed Martin facility.' },
  ],
  cyberpatriot: {
    role: 'Club President and Team Captain since 2023',
    rows: [
      ['CyberPatriot 18 (2026)', '2nd in Georgia'],
      ['CyberPatriot 17 (2025)', '5th in Georgia, 40th nationally'],
      ['CyberPatriot 19 (2026)', 'Windows Server 2022 round: 86 → 100'],
    ],
    text: [
      'I run the club’s teams, roles (Windows, Linux and Cisco networking) and weekly practice. One season the club fielded four teams and 20 students.',
      'In CyberPatriot 19 I took a Windows Server 2022 round image, with IIS and SMB as critical services, from 86 to 100 of 100 points with no penalties. Fixes ranged from a planted web shell and SMB1 to a policy-locked Defender exclusion and a plaintext credential file hidden in a share.',
    ],
  },
  work: [
    { title: 'Code Coach', org: 'theCoderSchool, Johns Creek, GA', when: 'June 2021 – present', points: [
      'Hired as the youngest coach in the school’s history.',
      'I write curriculum and teach programming, AI and white-hat hacking concepts to students aged 4 to 18, and coach FIRST Tech Challenge robotics.',
    ] },
    { title: 'System Administrator and Security', org: 'VulkanAI (AI startup)', when: 'Aug 2023 – May 2024', points: [
      'Hosted the platform on Apache and built and deployed its Python/Flask backend.',
      'Configured domains and routing with Nginx Proxy Manager and HAProxy, and managed TLS certificates.',
      'Ran white-box security testing with full codebase access, and helped build the pitch.',
      'VulkanAI was a top-ten finalist of about 160 teams in Georgia Tech’s CreateX Klaus Startup Challenge (March 2024). I was the youngest finalist.',
    ] },
    { title: 'Founder', org: 'Ian Russell IT', href: 'https://ianrussellit.com', when: 'Ongoing', points: [
      'In-home IT help with Wi-Fi, internet and smart-home devices in the Alpharetta and Johns Creek area. The website runs on my own homelab.',
    ] },
    { title: 'Peer Facilitator and TA', org: 'Advanced Cybersecurity', when: 'Aug 2025 – present', points: [
      'Supporting faculty and mentoring students in the CyberLab.',
    ] },
  ],
  internship: { title: 'Cybersecurity and Defense Emerging Leaders Initiative', where: 'Washington, DC', when: 'July 2025', text: 'Internship with industry experts covering firewall setup, the CIA triad, threat detection and analysis, and cyber law and policy.', href: 'https://li2025.org/cyber_2025/Ian_Russell/' },
  awards: [
    ['Top IT Student', '2025–26, of about 200'],
    ['Top Cybersecurity Student, Innovation Academy', '2024–25, of about 150'],
    ['FIRST Robotics GRITS Championship', '1st place, 2024'],
    ['School hackathon', 'Winner, 2024'],
    ['CreateX Klaus Startup Challenge', 'Top-ten finalist, 2024'],
  ],
  coursework: [
    'SSH password and key authentication; Active Directory domain join and Group Policy password policies, including fine-grained policies.',
    'IIS with Windows Authentication and HTTPS certificates; brute-force detection from Windows event logs; Nmap scanning.',
    'Network zones, NAC and 802.1X, VLANs, IPv6 and Cisco IOS; a security risk assessment of my own computer.',
  ],
  community: [
    'Technology training for seniors at assisted-living facilities and in their homes, since June 2022.',
    'AV technician for a middle school for two years, continuing as a volunteer when the school asked me to.',
    'Peer technology tutoring through National Honor Society and Beta Club.',
  ],
  early: [
    'Built my own desktop PC at age 10 and reworked a family store’s point-of-sale system.',
    'In 8th grade, repaired and documented my school’s whole set of broken VR headsets so every class could use them.',
    'In middle school, repaired a neighbor’s custom smart-home system from its printed source code, found that anyone online could open the property gate from an unprotected web page, and locked it down to the owner only.',
    'Diagnosed a backwards-reading fuel gauge on a twin-diesel boat: the sender range didn’t match the display’s NMEA 2000 calibration.',
  ],
};

export const skills = [
  { group: 'Security', items: ['Linux hardening', 'Windows hardening', 'PAM and password policy', 'UFW', 'Proxmox firewall', 'UniFi firewall', 'Group Policy', 'Active Directory', 'SSH key auth', 'TLS and certificates', 'CSP', 'CSRF protection', 'Rate limiting', 'Argon2', 'Windows event log analysis', 'Nmap', 'White-box code review', 'Risk assessment'] },
  { group: 'Operating systems', items: ['Ubuntu', 'Debian', 'Linux Mint', 'Kali', 'Windows 10 and 11', 'Windows Server 2019', 'Windows Server 2022'] },
  { group: 'Virtualization and storage', items: ['Proxmox VE clusters', 'LXC', 'Templates and linked clones', 'Proxmox API', 'ZFS', 'RAID', 'NFS', 'VirtualBox', 'VM backups', 'Clonezilla imaging'] },
  { group: 'Networking', items: ['Network segmentation', 'VLANs (802.1Q)', 'UniFi', 'Cisco IOS', 'OpenVPN', 'Tailscale', 'DNS (BIND)', 'MTU tuning', 'Out-of-band management'] },
  { group: 'Servers and web', items: ['Apache', 'Nginx', 'Nginx Proxy Manager', 'HAProxy', 'Caddy', 'Gunicorn', 'IIS', "Let's Encrypt", 'Nextcloud'] },
  { group: 'Languages', items: ['Python', 'Bash', 'PowerShell', 'Go', 'JavaScript', 'TypeScript', 'HTML and CSS', 'C++ (Arduino)', 'PHP', 'R', 'Java'] },
  { group: 'Frameworks', items: ['Flask', 'FastAPI', 'React', 'Three.js', 'SQLAlchemy', 'Selenium'] },
  { group: 'AI', items: ['Local LLMs with Ollama', 'Retrieval-augmented generation', 'Embeddings', 'Vector databases (ChromaDB)', 'Vision models', 'AI agents for coding and operations'] },
  { group: 'Automation', items: ['Ansible', 'systemd', 'cron', 'Scheduled jobs', 'Automated updates', 'Backups', 'Monitoring'] },
  { group: 'Embedded and automotive', items: ['ESP32', 'Raspberry Pi', 'Flight-controller design', 'Betaflight', 'openpilot', 'CAN bus', 'NMEA 2000'] },
  { group: 'Hardware and fabrication', items: ['PCB design', 'Soldering', 'SolidWorks', 'Parametric CAD', 'Welding', 'Metal cutting', 'Suspension and steering design', '3D printing', 'Laser-cut parts'] },
  { group: 'Tools', items: ['Git and GitHub', 'Jira', 'Microsoft Office', 'Adobe Premiere Pro', 'Photoshop'] },
];

// Newest first. Grouped by year on the Timeline page.
export const timeline = [
  { year: 2026, when: 'Dec', text: 'AI-written daily health reports for the homelab; VPN access for networks that block UDP; StarPilot port progress' },
  { year: 2026, when: 'Nov', text: 'CyberPatriot 19 Windows Server round: 100 of 100; released cp-linux-hardening and bluefire; built the openpilot replay harness; recovered the homelab after a node power loss' },
  { year: 2026, when: 'Oct', text: 'Handed CyberLab documentation off to school staff' },
  { year: 2026, when: 'May', text: 'CompTIA Security+ certified (May 19)' },
  { year: 2026, when: '2026', text: 'CyberPatriot 18: 2nd in Georgia' },
  { year: 2026, when: '2026', text: 'Lockheed Martin CYBERQUEST: 2nd place, team lead' },
  { year: 2026, when: '2026', text: 'Phoenix AI honors research project; Top IT Student (2025–26)' },
  { year: 2025, when: 'Aug', text: 'CyberLab rebuild begins; Peer Facilitator and TA' },
  { year: 2025, when: 'Jul', text: 'Cybersecurity and Defense Emerging Leaders internship, Washington, DC' },
  { year: 2025, when: 'Spring', text: 'Autonomous go-kart at the Innovation Academy Showcase' },
  { year: 2025, when: '2025', text: 'CyberPatriot 17: 5th in Georgia, 40th nationally; Top Cybersecurity Student (2024–25); HardeningScripts' },
  { year: 2024, when: 'Mar', text: 'VulkanAI: top-ten finalist in the CreateX Klaus Startup Challenge' },
  { year: 2024, when: '2024', text: 'FIRST Robotics GRITS Championship: 1st place' },
  { year: 2024, when: '2024', text: 'Won the school hackathon with a medical record storage app' },
  { year: 2024, when: '2024', text: 'ESP32 Spotify controller PCB; TalkTask; CyberPractice' },
  { year: 2023, when: 'Aug', text: 'System administrator at VulkanAI; CyberPatriot club leadership begins' },
  { year: 2023, when: '2023', text: 'Ansible fleet playbooks (Servers)' },
  { year: 2022, when: 'Jun', text: 'Began technology training for seniors at assisted-living facilities' },
  { year: 2021, when: 'Jun', text: 'Hired as a Code Coach at theCoderSchool' },
];
