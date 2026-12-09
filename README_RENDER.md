# Render the Ottoman video on GitHub (background)

1. Create a GitHub repo and push this folder as-is (keep `.github/`, `master-kit/`, `projects/ottoman/`).
2. Open the repo > **Actions** > **Render Ottoman video** > **Run workflow**. Leave the defaults (16 parallel jobs).
3. You can close everything. GitHub renders on its own servers: each job does about 5 chunks (500 frames each), then a final job mixes the voice, music and sound effects.
4. When it finishes (the first run will show how long it takes), the final mp4 is in the new **Release** and in the run's artifacts (`ottoman-final`, with 200 s parts).

Notes
- Free plan: public repos get unlimited minutes; private repos get 2,000 min/month. The whole render is roughly 300 to 600 runner-minutes, so private repos may need a paid plan.
- Fewer parallel jobs = slower but fewer simultaneous runners. If a shard fails, use "Re-run failed jobs" and only that shard repeats.
- This workflow has not been run yet; the first run is the test. Send me the log of any failed step and I'll fix it.
