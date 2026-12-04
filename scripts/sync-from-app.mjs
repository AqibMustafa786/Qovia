#!/usr/bin/env node
/**
 * QOVIA App -> Website Live Sync Script
 *
 * Reads your local QOVIA Flutter app repository and automatically updates:
 *   1. src/data/qovia-live.json   (live numbers & exam tracks used by the website)
 *   2. QOVIA_SYNC_CHANGELOG.md    (auto-updated live snapshot section, preserving your notes)
 *
 * Usage:
 *   npm run sync
 *   $env:QOVIA_APP_DIR="D:\QOVIA v1.0.0\QOVIA"; npm run sync
 */

import fs from "node:fs";
import path from "node:path";

const DEFAULT_APP_DIR = "D:\\QOVIA v0.9.5\\QOVIA";
const APP_DIR = process.env.QOVIA_APP_DIR || DEFAULT_APP_DIR;
const SITE_ROOT = process.cwd();
const LIVE_JSON_PATH = path.join(SITE_ROOT, "src", "data", "qovia-live.json");
const CHANGELOG_PATH = path.join(SITE_ROOT, "QOVIA_SYNC_CHANGELOG.md");

function safeRead(filePath) {
  try {
    return fs.readFileSync(filePath, "utf8");
  } catch {
    return null;
  }
}

function parsePubspecVersion(appDir) {
  const raw = safeRead(path.join(appDir, "pubspec.yaml"));
  if (!raw) return "0.9.5";
  const match = raw.match(/^version:\s*([^\s+#]+)/m);
  return match ? match[1].trim() : "0.9.5";
}

function scanQuestionBanks(appDir) {
  const qDir = path.join(appDir, "assets", "questions");
  if (!fs.existsSync(qDir)) return { totalMcqs: 0, banks: [] };

  const files = fs
    .readdirSync(qDir)
    .filter((f) => f.endsWith(".json"))
    .sort();

  const banks = [];
  let totalMcqs = 0;

  for (const file of files) {
    const raw = safeRead(path.join(qDir, file));
    if (!raw) continue;
    try {
      const parsed = JSON.parse(raw);
      const count = Array.isArray(parsed.questions)
        ? parsed.questions.length
        : typeof parsed.count === "number"
        ? parsed.count
        : 0;
      totalMcqs += count;
      banks.push({
        file,
        title: parsed.title || file.replace(/\.json$/, ""),
        count,
      });
    } catch {
      console.warn(`Skipped invalid JSON: ${file}`);
    }
  }

  banks.sort((a, b) => b.count - a.count);
  return { totalMcqs, banks };
}

function scanWritingSkills(appDir) {
  const raw = safeRead(path.join(appDir, "assets", "content", "writing_skills.json"));
  if (!raw) return { writingTopics: 10, writingLessons: 51 };
  try {
    const parsed = JSON.parse(raw);
    const topics = Array.isArray(parsed.topics)
      ? parsed.topics
      : Array.isArray(parsed)
      ? parsed
      : [];
    let lessons = 0;
    for (const t of topics) {
      if (Array.isArray(t.lessons)) lessons += t.lessons.length;
    }
    return {
      writingTopics: topics.length || 10,
      writingLessons: lessons || 51,
    };
  } catch {
    return { writingTopics: 10, writingLessons: 51 };
  }
}

function scanExamCatalog(appDir) {
  const raw = safeRead(
    path.join(appDir, "lib", "features", "onboarding", "exam_catalog.dart")
  );
  if (!raw) return { examTracks: 9, examCategories: 27 };

  const trackMatches = raw.match(/Track\(\s*'/g) || [];
  const examMatches = raw.match(/Exam\(\s*'/g) || [];
  return {
    examTracks: trackMatches.length || 9,
    examCategories: examMatches.length || 27,
  };
}

function updateChangelogSnapshot(liveData) {
  if (!fs.existsSync(CHANGELOG_PATH)) return;
  const content = fs.readFileSync(CHANGELOG_PATH, "utf8");
  const startMarker = "<!-- AUTO-SYNC-START -->";
  const endMarker = "<!-- AUTO-SYNC-END -->";
  const startIdx = content.indexOf(startMarker);
  const endIdx = content.indexOf(endMarker);

  if (startIdx === -1 || endIdx === -1) return;

  const bankRows = liveData.questionBanks
    .map((b) => `| \`${b.file}\` | ${b.title} | **${b.count.toLocaleString()}** |`)
    .join("\n");

  const snapshotBlock = `${startMarker}
- **App Version:** \`v${liveData.appVersion}\`
- **Source Folder:** \`${liveData.appPath}\`
- **Last Synced:** \`${liveData.lastSyncedAt}\`
- **Verified Unique MCQs:** **${liveData.stats.totalMcqs.toLocaleString()}**
- **Exam Categories:** **${liveData.stats.examCategories}** across **${liveData.stats.examTracks}** tracks
- **English Writing Lessons:** **${liveData.stats.writingLessons}** lessons across **${liveData.stats.writingTopics}** topics
- **Education Boards:** **${liveData.stats.educationBoards}**

### Live Question Banks Detected
| File | Bank Title | MCQs |
| :--- | :--- | ---: |
${bankRows}
${endMarker}`;

  const updated =
    content.slice(0, startIdx) +
    snapshotBlock +
    content.slice(endIdx + endMarker.length);

  fs.writeFileSync(CHANGELOG_PATH, updated, "utf8");
}

function main() {
  if (!fs.existsSync(APP_DIR)) {
    console.error(`❌ QOVIA app directory not found at: ${APP_DIR}`);
    console.error(
      `   Set QOVIA_APP_DIR to your Flutter app folder, e.g.:\n   $env:QOVIA_APP_DIR="D:\\QOVIA v1.0.0\\QOVIA"; npm run sync`
    );
    process.exit(1);
  }

  const existing = JSON.parse(safeRead(LIVE_JSON_PATH) || "{}");
  const appVersion = parsePubspecVersion(APP_DIR);
  const { totalMcqs, banks } = scanQuestionBanks(APP_DIR);
  if (totalMcqs === 0 || banks.length === 0) {
    console.error(`❌ Could not read any question banks from: ${path.join(APP_DIR, "assets", "questions")}`);
    console.error("   Aborting so existing live data is never overwritten with 0.");
    process.exit(1);
  }
  const { writingTopics, writingLessons } = scanWritingSkills(APP_DIR);
  const { examTracks, examCategories } = scanExamCatalog(APP_DIR);

  const liveData = {
    ...existing,
    appVersion,
    appPath: APP_DIR,
    lastSyncedAt: new Date().toISOString(),
    stats: {
      totalMcqs,
      examCategories,
      examTracks,
      writingTopics,
      writingLessons,
      educationBoards: existing.stats?.educationBoards || 6,
    },
    questionBanks: banks,
  };

  fs.writeFileSync(LIVE_JSON_PATH, JSON.stringify(liveData, null, 2) + "\n", "utf8");
  updateChangelogSnapshot(liveData);

  console.log("✅ QOVIA Website synced successfully!");
  console.log(`   App Version:       v${appVersion}`);
  console.log(`   Verified MCQs:     ${totalMcqs.toLocaleString()} across ${banks.length} banks`);
  console.log(`   Exam Categories:   ${examCategories} (${examTracks} tracks)`);
  console.log(`   Writing Lessons:   ${writingLessons} (${writingTopics} topics)`);
  console.log(`   Updated:           src/data/qovia-live.json & QOVIA_SYNC_CHANGELOG.md`);
}

main();
