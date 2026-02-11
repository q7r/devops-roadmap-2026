# Deploying to Cloudflare Pages

There are two primary ways to deploy your static site to Cloudflare Pages:

## Option 1: Direct Deployment via CLI (Fastest)

This method uploads your files directly from your terminal without needing a Git repository. It is perfect for quick tests or manual deployments.

**Prerequisites:**
- A Cloudflare account.
- Node.js installed (already installed on this system).

**Steps:**

1. **Run the deployment command:**
   Run the following command in your terminal from the project root (`/srv/devops-roadmap-2026`):

   ```bash
   npx wrangler pages deploy . --project-name devops-roadmap-2026
   ```

2. **Authenticate:**
   - The CLI will open a browser window or give you a link to authenticate with your Cloudflare account.
   - Follow the instructions to allow access.

3. **Success:**
   - Once authenticated, `wrangler` will upload your files.
   - You will receive a live URL (e.g., `https://devops-roadmap-2026.pages.dev`).

---

## Option 2: Git Integration (Recommended for Production)

This method automatically deploys your site whenever you push changes to a Git repository (GitHub or GitLab).

1. **Create a Git Repository:**
   - Create a new repository on GitHub or GitLab.
   - Push the contents of `/srv/devops-roadmap-2026` to this repository.

2. **Connect to Cloudflare Pages:**
   - Log in to the [Cloudflare Dashboard](https://dash.cloudflare.com/).
   - Go to **Workers & Pages** > **Create application** > **Pages** > **Connect to Git**.
   - Select your repository.

3. **Configure Build Settings:**
   - **Project name**: `devops-roadmap-2026`
   - **Production branch**: `main` (or `master`)
   - **Framework preset**: `None` (since this is a plain HTML/CSS site)
   - **Build command**: (Leave empty)
   - **Build output directory**: (Leave empty or use `.`)

4. **Deploy:**
   - Click **Save and Deploy**. Cloudflare will build and deploy your site automatically.
