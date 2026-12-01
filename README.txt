╔══════════════════════════════════════════════════════════════════╗
║                  LIFE OS — SETUP GUIDE                          ║
╚══════════════════════════════════════════════════════════════════╝

REQUIREMENTS
────────────
Node.js (free) — download from https://nodejs.org
Choose LTS version → Install with defaults

WINDOWS — FIRST TIME
─────────────────────
1. Copy this lifeos2 folder to your Desktop
2. Double-click START_WINDOWS.bat
3. Browser opens automatically at http://localhost:3000
4. Create your sections and start adding goals

MAC / LINUX
────────────
1. Open Terminal in this folder
2. Run: bash START_MAC.sh
3. Open http://localhost:3000

DAILY USE
──────────
1. Double-click START_WINDOWS.bat
2. Open Chrome → http://localhost:3000
3. Press Ctrl+S anytime to save

BACKUP
───────
Click Export in sidebar → saves LifeOS_Backup_DATE.json
Import anytime to restore on any computer

WHAT'S INSIDE
──────────────
✓ Dashboard — board view, upcoming priorities
✓ Daily Planner — schedule (Time/Activity/Remarks/Goal) + EOD reflector
✓ Finance — 50/20/30 budget, custom categories, per-investment ROI, compound chart
✓ Reviews — weekly, monthly, annual from your daily reflections
✓ Sections — up to 25, fully customisable
✓ Goals — 7-level hierarchy (Long-term → Daily), cascading progress
✓ Export / Import backup

═══════════════════════════════════════════════════════════════════

OFFLINE + GOOGLE DRIVE SYNC
────────────────────────────
• Two ways to open Life OS:
    – On any device (laptop, iPad): the GitHub Pages address.
    – On this laptop only: START_WINDOWS.bat → http://localhost:3000
      (also keeps a copy in data.json on disk).
• Every change saves on the device first, so it works with no internet.
• Settings → Google Drive Sync → Connect Google Drive. Your data is kept in
  a hidden Life OS file in your Drive (it cannot see your other files).
  When you open the page, it loads the newest copy from Drive; changes
  are saved back whenever you are online.
• Status button in the top bar: green = synced, amber = saved on this
  device and waiting (offline, or tap to sign in to Google again),
  red = a sync problem. Tap it to sync now.
• If two devices edit while both are offline, the newest copy wins. The
  replaced copy can be downloaded from Settings → "Download copy replaced
  by last sync".
• Light / dark look: moon button in the top bar (remembered per device).
