<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/b1865378-529a-4b11-a48b-c1f50fb1c76f

**Live portfolio:** [Mohammad Aneeq](https://mohammad-aneeq.netlify.app/)

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

## Optional website analytics

Set `VITE_POSTHOG_PROJECT_TOKEN` (the public PostHog browser project token) and `VITE_POSTHOG_HOST` in the Netlify production environment, then rebuild and deploy. Analytics stays disabled when either value is missing. Session recording is disabled.
