import Database from "better-sqlite3";
import { readFileSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const dbPath = resolve(__dirname, "../local.db");

const templatesDir = resolve(__dirname, "../src/data/templates");
const templateFiles = ["lithium-battery.json", "photovoltaic.json", "semiconductor.json"];

const sqlite = new Database(dbPath);
sqlite.pragma("journal_mode = WAL");

// Ensure table exists
sqlite.exec(`
  CREATE TABLE IF NOT EXISTS industries (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    name_en TEXT,
    template_id TEXT,
    chain_data TEXT NOT NULL,
    notes TEXT,
    sort_order INTEGER DEFAULT 0,
    created_at INTEGER NOT NULL,
    updated_at INTEGER NOT NULL
  )
`);

const insert = sqlite.prepare(`
  INSERT OR REPLACE INTO industries (id, name, name_en, template_id, chain_data, sort_order, created_at, updated_at)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?)
`);

console.log("Seeding industries table...");

const now = Math.floor(Date.now() / 1000);
for (let i = 0; i < templateFiles.length; i++) {
  const raw = readFileSync(resolve(templatesDir, templateFiles[i]), "utf-8");
  const tpl = JSON.parse(raw);
  insert.run(tpl.id, tpl.name, tpl.nameEn, tpl.id, raw, i, now, now);
  console.log(`  ✓ ${tpl.name} (${tpl.id})`);
}

console.log(`Done. Seeded ${templateFiles.length} industries.`);
sqlite.close();
