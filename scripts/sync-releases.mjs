#!/usr/bin/env node
/**
 * Собирает последние релизы репозиториев из каталога в src/data/releases.json.
 * Источник — GitHub API через gh CLI (нужен авторизованный gh или GH_TOKEN).
 * Если у репозитория нет релизов — записи нет, бейдж на карточке не показывается.
 *
 * Правила:
 *  - сеть/лимиты: при ошибке оставляем прежний snapshot и выходим с кодом 0,
 *    чтобы деплой не падал из-за временной недоступности API;
 *  - каталог читаем регуляркой по строкам `repo: '...'` — отдельного списка не держим.
 */
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const catalogPath = join(root, 'src/data/catalog.ts');
const snapshotPath = join(root, 'src/data/releases.json');
const OWNER = 'mikhail-angelov';

const catalog = readFileSync(catalogPath, 'utf8');
const repos = [...catalog.matchAll(/^\s*repo:\s*'([^']+)'/gm)].map((m) => m[1]);
const uniq = [...new Set(repos)];

const previous = existsSync(snapshotPath)
  ? JSON.parse(readFileSync(snapshotPath, 'utf8'))
  : {};

function gh(path) {
  const out = execFileSync('gh', ['api', path], { encoding: 'utf8' });
  return JSON.parse(out);
}

const next = {};
let failures = 0;

for (const repo of uniq) {
  try {
    const release = gh(`repos/${OWNER}/${repo}/releases/latest`);
    next[repo] = {
      tag: release.tag_name,
      publishedAt: release.published_at,
      url: release.html_url,
    };
  } catch {
    // 404 = релизов нет; любая другая ошибка = проблемы с сетью/лимитом.
    try {
      gh(`repos/${OWNER}/${repo}`);
      // репозиторий доступен, релизов просто нет
    } catch {
      failures += 1;
      if (previous[repo]) next[repo] = previous[repo];
    }
  }
}

// если не удалось получить вообще ничего, а снапшот был — не затираем его
if (Object.keys(next).length === 0 && Object.keys(previous).length > 0) {
  console.warn(`сбой сети: оставляю прежний snapshot (${Object.keys(previous).length} записей)`);
  process.exit(0);
}

writeFileSync(snapshotPath, JSON.stringify(next, null, 2) + '\n');
console.log(
  `релизов: ${Object.keys(next).length} из ${uniq.length} репозиториев` +
    (failures ? `, ошибок сети: ${failures}` : ''),
);
