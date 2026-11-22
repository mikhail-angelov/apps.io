#!/usr/bin/env node
/**
 * Синхронизация с GitHub: что публикуем и какие у приложений релизы.
 *
 * Публикация управляется топиками репозитория, а не правкой каталога:
 *   apps            — приложение показывается на сайте (обязательный топик);
 *   app-desktop     — раздел «Десктоп»;
 *   app-mobile      — раздел «Мобильные»;
 *   app-web         — раздел «Веб-сервисы».
 * Если топика `apps` нет — приложение на сайте не появляется (удобно, пока
 * репозиторий сырой). Раздел берётся из топика, иначе из каталога.
 *
 * Результат — два снапшота:
 *   src/data/published.json — { repo: { published, platform } }
 *   src/data/releases.json  — { repo: { tag, publishedAt, url } }
 *
 * Сеть: один запрос за списком репозиториев (там же топики) + по запросу на
 * релиз. При сбое сети прежние снапшоты не затираются.
 */
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const catalogPath = join(root, 'src/data/catalog.ts');
const publishedPath = join(root, 'src/data/published.json');
const releasesPath = join(root, 'src/data/releases.json');
const OWNER = 'mikhail-angelov';

const PLATFORM_TOPICS = {
  'app-desktop': 'desktop',
  'app-mobile': 'mobile',
  'app-web': 'web',
};

const catalog = readFileSync(catalogPath, 'utf8');
// каждый элемент каталога начинается со slug: '...' — режем по нему, чтобы
// repo и platform брались из одного блока, а не из соседнего
const blocks = catalog.split(/^\s*slug:\s*'/m).slice(1);
const entries = blocks
  .map((b) => ({
    repo: b.match(/^\s*repo:\s*'([^']+)'/m)?.[1],
    platform: b.match(/^\s*platform:\s*'([^']+)'/m)?.[1],
  }))
  .filter((e) => e.repo && e.platform);
const uniq = [...new Map(entries.map((e) => [e.repo, e])).values()];
if (uniq.length === 0) {
  console.warn('каталог не распознан — проверьте формат записей');
  process.exit(0);
}

const readJson = (p) => (existsSync(p) ? JSON.parse(readFileSync(p, 'utf8')) : {});
const prevPublished = readJson(publishedPath);
const prevReleases = readJson(releasesPath);

function gh(path) {
  return JSON.parse(execFileSync('gh', ['api', path], { encoding: 'utf8' }));
}

let repos;
try {
  repos = gh(`users/${OWNER}/repos?per_page=100&sort=pushed`);
} catch (err) {
  console.warn('не удалось получить список репозиториев, оставляю прежние снапшоты:', err.message);
  process.exit(0);
}

const byName = new Map(repos.map((r) => [r.name, r]));
const published = {};
const releases = {};
const skipped = [];

for (const { repo, platform } of uniq) {
  const info = byName.get(repo);
  if (!info || info.private || info.fork || info.archived) {
    published[repo] = { published: false, platform };
    continue;
  }

  const topics = info.topics ?? [];
  const isPublished = topics.includes('apps');
  const topicPlatform = topics.map((t) => PLATFORM_TOPICS[t]).find(Boolean);

  published[repo] = { published: isPublished, platform: topicPlatform ?? platform };
  if (!isPublished) skipped.push(repo);

  try {
    const rel = gh(`repos/${OWNER}/${repo}/releases/latest`);
    releases[repo] = { tag: rel.tag_name, publishedAt: rel.published_at, url: rel.html_url };
  } catch {
    if (prevReleases[repo]) releases[repo] = prevReleases[repo];
  }
}

// пустой результат при непустом прошлом = почти наверняка сбой API
if (Object.keys(published).length === 0) {
  console.warn('пустой снапшот — оставляю прежний');
  process.exit(0);
}

writeFileSync(publishedPath, JSON.stringify(published, null, 2) + '\n');
writeFileSync(releasesPath, JSON.stringify(releases, null, 2) + '\n');

const shown = Object.values(published).filter((p) => p.published).length;
console.log(`опубликовано ${shown} из ${uniq.length} приложений каталога`);
if (skipped.length) console.log(`без топика apps: ${skipped.join(', ')}`);
if (Object.keys(prevPublished).length === 0) console.log('первый запуск: снапшот создан');
