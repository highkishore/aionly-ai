# AIONLY.AI - Next.js Project (Dark Luxury Theme)

This project is a ready-to-deploy Next.js website for **AIONLY.AI** (Dark Luxury + Gold accents theme).
It includes:
- Home (futuristic hero)
- AI-OS Dashboard (holo style)
- Agent Builder stub
- Workflow Studio stub
- Marketplace stub
- Simple Nav and layout
- Framer Motion for animations

## How to deploy (recommended: Vercel — no coding required)

1. Install Git (if not installed) and make a Git repo:
   - `git init`
   - `git add .`
   - `git commit -m "Initial AIONLY.AI deploy"`

2. Sign up / login to Vercel (https://vercel.com) and select "Import Project".
   - Connect your Git provider (GitHub/GitLab/Bitbucket) and push this repo there,
     or use the "Upload" option in Vercel to upload the project folder as a ZIP.

3. In Vercel Import settings:
   - Framework Preset: Next.js
   - Build Command: `npm run build`
   - Output Directory: (leave blank)

4. After deploy, to connect your Dynadot domain:
   - In Dynadot control panel -> Domain -> Name Servers / DNS
   - Set an A record or use Vercel's recommended nameservers.
   - In Vercel dashboard -> Settings -> Domains -> Add Domain `aionly.ai`
   - Follow Vercel's instructions to verify and attach.

Vercel will provide automatic HTTPS.

## Local development

```bash
npm install
npm run dev
# open http://localhost:3000
```

## Notes
- You can edit pages in `/pages`.
- Replace placeholder content and API keys in `.env.local`.

If you want, I can also provide a GitHub repo-ready layout (with .gitignore) or convert this to a static export.
