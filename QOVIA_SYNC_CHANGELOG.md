# QOVIA App ↔ Website Sync Document

This is your **single source of truth** connecting the **QOVIA Flutter App** and the **QOVIA Website**.

## How It Works

### 1. Automatic Data Sync (1 command)
Whenever you add new MCQs, exams, or writing lessons in your QOVIA Flutter app, run:
```powershell
cd "d:\Qovia Website"
npm run sync
```
*(If you move to a newer app folder like `D:\QOVIA v1.0.0\QOVIA`, run:)*
```powershell
$env:QOVIA_APP_DIR="D:\QOVIA v1.0.0\QOVIA"; npm run sync
```
This automatically updates `src/data/qovia-live.json` (which powers the website's live stats & exam data) and refreshes the **Live App Snapshot** below.

### 2. Feature, Screen & Idea Sync (AI-Assisted)
Whenever you build a new screen, add a new feature, or have an idea for the website, simply add a bullet point under **Pending Updates & Ideas** below and tell Antigravity:
> *"Check `QOVIA_SYNC_CHANGELOG.md` and update the website."*

---

## Live App Snapshot (Auto-Updated by `npm run sync`)

<!-- AUTO-SYNC-START -->
- **App Version:** `v0.9.5`
- **Source Folder:** `D:\QOVIA v0.9.5\QOVIA`
- **Last Synced:** `2026-12-04T06:15:00+05:00`
- **Verified Unique MCQs:** **3,663**
- **Exam Categories:** **27** across **9** tracks
- **English Writing Lessons:** **51** lessons across **10** topics
- **Education Boards:** **6**

### Live Question Banks Detected
| File | Bank Title | MCQs |
| :--- | :--- | ---: |
| `one_paper_phase01.json` | One-Paper Phase 1 (FPSC/PPSC/SPSC/STS/FIA) | **1,000** |
| `engineering_master.json` | Engineering Entry Test Master Bank (ECAT/NUST/FAST/GIKI) | **808** |
| `jst_science_sindh.json` | Sindh JST Science Question Bank | **436** |
| `ecp_aec_bs17.json` | ECP Assistant Election Commissioner (BS-17) | **430** |
| `mdcat_pmdc.json` | PM&DC MDCAT Question Bank | **419** |
| `jest_sindh.json` | Sindh JEST Question Bank | **216** |
| `pst_sindh.json` | Sindh PST Question Bank | **199** |
| `one_paper_phase02.json` | One-Paper Phase 2 | **143** |
| `chemistry_class10_stb_ch03.json` | Class 10 Chemistry (Sindh Textbook Board) | **12** |
<!-- AUTO-SYNC-END -->

---

## Pending Updates & Ideas (Edit This Section Anytime!)

> Add your new app features, new screens, pricing changes, Play Store / App Store links, or website ideas here. Once implemented on the website, we move them to **Completed Website Updates**.

- [ ] *(Example)* Add Play Store & App Store live download URLs when published
- [ ] *(Example)* Add new app screenshot to App Preview showcase when `v0.10` launches
- [ ] *(Write your next app update or idea here...)*

---

## Completed Website Updates

- [x] **2026-12-04 (v0.9.5):** Initial QOVIA website built with Calm Sage Olive (`#6B7D5C`) & Off-White (`#F2F3F5`) palette, directional animations, live interactive MCQ preview, 5-screen App Showcase, and real v0.9.5 stats (`3,663+` MCQs, `27` exams, `51` writing lessons, `6` boards).
- [x] **2026-12-04:** Connected `npm run sync` script (`scripts/sync-from-app.mjs`) and `src/data/qovia-live.json` for automatic app-to-website data syncing.
- [x] **2026-12-04:** Added all 6 official app-linked routes (`/privacy-policy`, `/terms`, `/disclaimer`, `/delete-account`, `/support`, `/about`) matching `AppLinks` in `lib/core/app_links.dart` for Google Play & App Store compliance.
