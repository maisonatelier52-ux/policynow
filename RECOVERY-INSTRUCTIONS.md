PolicyNow recovery — 16 December 2026

The previous changed-files ZIP was an overlay, not a replacement project. It omitted 10 original files that had not changed. Restoring these files resolves the missing global stylesheet and pillar-articles JSON, as well as the missing CSS modules and configuration files.

OPTION A (minimal recovery): extract the original-file recovery ZIP into the project root, keeping relative folder paths. Do not delete existing folders or files. This restores all ten omitted original files without overwriting the previous changed-files patch. If you edited an unchanged original file locally after receiving the patch, preserve a backup first.

OPTION B (complete source recovery): extract the complete source ZIP into a NEW folder, and copy your existing public image/media assets into the same public/ paths in the new folder. The original uploaded archive did not contain your content image assets. It contained the site icon and Google verification file, both included here. Copy any local environment variables/deployment settings you need from your current installation.

Run npm ci (or npm install if required), then npm run dev from the project root. Remove .next before restarting an existing installation. Keep the existing imports in app/layout.jsx and data/pillars.js unchanged. Production and editorial-review checks are still required before deployment; none of the publisher details or pending editorial approvals has been fabricated or approved.

The complete source ZIP contains the union of the original archive and the corrected changes-only ZIP. The recovery ZIP contains the ten unchanged originals excluded from the previous patch. It is not necessary to apply both options.
