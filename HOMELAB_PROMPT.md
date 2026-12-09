# Prompt: host the portfolio on the homelab

Paste everything below the line into Claude Code on a machine that can reach the Proxmox cluster.

---

I want to host my static portfolio site, **portfolio.ianrussellit.com**, on a new VM in my Proxmox homelab. It's served by Apache on the VM and published through my existing Nginx Proxy Manager (NPM) and Cloudflare setup. Look at how the cluster, NPM and my other services are already set up and follow those conventions. **Show me a short plan before you create or change anything, and ask before any DNS change.**

## The site

- An Astro static build: plain HTML, CSS, JS, fonts and images. It has no server-side code, no database and no runtime dependencies. The full build is about 1 MB.
- The source is at `/root/sites/portfolio` on the build machine. Build it with `npm ci && npm run build`. The first build downloads the Satoshi font files from Fontshare into `public/fonts/`, so the build machine needs internet access; visitors' browsers never contact Fontshare. The output goes to `dist/`, and `dist/` is the web root.
- `dist/404.html` is the custom 404 page. Every page is a folder with an `index.html` (trailing-slash URLs, for example `/projects/cyberlab/`).
- Hashed, cache-safe assets live in `/_astro/`. Fonts live in `/fonts/`.

## What I want

1. **VM:** a small Debian 12 VM, about 1 vCPU, 1 GB RAM and a 10 GB disk. If I have a Debian template, clone it. Give it a static address or a DHCP reservation on the same network segment my other NPM-published services use. Then apply my usual baseline: SSH key-only login, unattended security updates, qemu-guest-agent, and the VM added to the nightly backup job with the off-site copy like my other VMs.
2. **Apache** serving `/var/www/portfolio` on port 80 only. NPM terminates TLS, so the VM needs no certificate.
   - `ServerName portfolio.ianrussellit.com`, `DocumentRoot /var/www/portfolio`, `Options -Indexes`, `AllowOverride None`, `ErrorDocument 404 /404.html`.
   - `ServerTokens Prod` and `ServerSignature Off`.
   - Enable `headers`, `expires`, `deflate` and `remoteip`. Use `mod_remoteip` to trust `X-Forwarded-For` only from the NPM host, so the logs show real client IPs.
   - Cache headers: `/_astro/*` and `/fonts/*` get `Cache-Control: public, max-age=31536000, immutable`. HTML gets `Cache-Control: no-cache`. Images, `og.png` and favicons get one week.
   - Compress HTML, CSS, JS, SVG and XML with deflate. Don't compress woff2, png, jpg or webp.
   - Security headers:
     - `Content-Security-Policy: default-src 'self'; script-src 'self' 'sha256-Y3HCDMi1l+aUWi9G8UjTThw8RVMdx3M4xEQ6RdNmONg='; style-src 'self' 'unsafe-inline'; img-src 'self'; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'`
       - The hash allows one inline script, the color-theme engine. If I change that script, the hash changes. Get the current value with `npm run csp-hash` in the project and update the header.
     - `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), microphone=(), geolocation=()`, `X-Frame-Options: DENY`.
     - Leave HSTS to NPM (or Cloudflare) so it isn't set twice.
3. **Firewall on the VM** (and the Proxmox VM firewall, if I use it for other VMs): allow port 80 only from the NPM host, and port 22 only from my admin machine. Drop everything else inbound.
4. **Deploys:** create a `deploy` user on the VM that owns `/var/www/portfolio` and can only log in with an SSH key. Add a `deploy.sh` to the project that builds the site, then runs `rsync -av --delete dist/ deploy@<vm>:/var/www/portfolio/`. Put the VM address in an untracked env file, not in the script. Run it once.
5. **NPM proxy host:** `portfolio.ianrussellit.com` → `http://<vm-ip>:80`. Get a Let's Encrypt certificate the same way my other hosts do, and turn on Force SSL, HTTP/2, HSTS and "Block common exploits". WebSockets aren't needed. Don't touch any other proxy host.
6. **Cloudflare DNS (ask me first):** add a `portfolio` record that matches how my other NPM-published subdomains are set up (same target, same proxied setting). Show me the exact record before creating it.

## Verify and report

- `curl -I https://portfolio.ianrussellit.com/` returns 200 with the security and cache headers above. `curl -I https://portfolio.ianrussellit.com/nope/` returns 404 and serves the custom page.
- `/_astro/` files come back `immutable` and the HTML comes back `no-cache`.
- The Apache access log shows real client IPs, not the NPM address.
- Load the home page and a project page in a browser with no CSP errors in the console. The theme toggle and palette swatches should still work, which shows the CSP hash is right.
- The VM appears in the backup job and the first backup succeeds.
- Tell me what you created (VM ID, name, NPM host, DNS record) and anything you couldn't finish.

## Rules

- Don't put secrets, internal IPs or hostnames in the project repository or the website.
- Don't change existing VMs, proxy hosts, firewall rules or DNS records except as described above, and ask if something is unclear.
