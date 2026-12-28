# Deploying the Audium Website in Portainer

This site builds into a lightweight static Nginx container with no database, backend, or environment secrets required.

The repository includes:
- `Dockerfile` — Multi-stage build (`node:22-alpine` → `nginx:1.27-alpine`)
- `nginx.conf` — SPA routing, gzip compression, and asset caching
- `docker-compose.yml` — Portainer-ready Stack file exposing port `8080`
- `.dockerignore` — Keeps build context clean and fast

---

## Option A — Deploy directly from GitHub in Portainer (Recommended)

1. Push **all** project files (including `Dockerfile`, `nginx.conf`, `.dockerignore`, and `docker-compose.yml`) to `https://github.com/armeck/audium-website`.
2. Open **Portainer** and select your environment.
3. Go to **Stacks** → **+ Add stack**.
4. Name the stack `audium-website`.
5. Under **Build method**, select **Repository**.
6. Fill in:
   - **Repository URL:** `https://github.com/armeck/audium-website.git`
   - **Repository reference:** `refs/heads/main` *(include the full `refs/heads/` prefix — typing just `main` causes a `reference not found` error in Portainer)*
   - **Compose path:** `docker-compose.yml`
   - *(Leave **Authentication** off while the repo is public.)*
7. *(Optional)* Enable **GitOps updates** if you want Portainer to automatically redeploy when you push updates.
8. Click **Deploy the stack**.
9. Visit `http://<your-server-ip>:8080` (or point your reverse proxy such as Nginx Proxy Manager, Caddy, or Traefik to `<server-ip>:8080`).

### Troubleshooting: `reference not found`
- Confirm **Repository reference** is exactly `refs/heads/main` (not `main` or `refs/heads/master`).
- Confirm **Repository URL** is `https://github.com/armeck/audium-website.git` with no `/tree/main` suffix.
- Leave **Repository reference** blank if you want Portainer to automatically use the repository's default branch (`main`).
- Make sure `Dockerfile`, `nginx.conf`, `.dockerignore`, and `docker-compose.yml` have actually been pushed to the `main` branch on GitHub.

---

## Option B — Build the image yourself and run in Portainer

If you prefer pushing a prebuilt image or building straight on the Docker host:

```bash
# On your machine or server inside this project directory
docker build -t audium-website:latest .
```

Then in Portainer:
1. Go to **Stacks** → **+ Add stack**, name it `audium-website`, choose **Web editor**, and paste:

```yaml
services:
  audium-website:
    image: audium-website:latest
    container_name: audium-website
    restart: unless-stopped
    ports:
      - "8080:80"
```

2. Click **Deploy the stack**.

---

## Changing the Port or Using a Reverse Proxy

- Change `"8080:80"` in `docker-compose.yml` to any free host port (for example `"3080:80"`).
- Always keep the right side as `:80` (the Nginx port inside the container).
- If you're using **Nginx Proxy Manager**, **Traefik**, or **Caddy**, forward your domain to `http://<server-ip>:8080` (SSL termination happens at the proxy).

## Updating the Site Later

- **Option A:** Push your changes (such as real screenshots or copy edits) to GitHub, then open the stack in Portainer and click **Pull and redeploy** (or let GitOps auto-update).
- **Option B:** Rebuild `docker build -t audium-website:latest .` and click **Update the stack** / restart the container in Portainer.
