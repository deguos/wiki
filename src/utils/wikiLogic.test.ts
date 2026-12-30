import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ALL_WIKI_ITEMS,
  DEFAULT_WIKI_ITEM_ID,
  WIKI_HOME_ITEM,
  WIKI_NAV_SECTIONS,
  getWikiItemById,
} from '../data/wikiNavData';
import {
  buildExportDocument,
  getWikiPathForItem,
  resolveEffectiveTheme,
  resolveWikiItemIdFromPath,
  searchWiki,
  serializeDocumentToMarkdown,
  slugifyFilename,
} from './wikiLogic';

test('wiki navigation contains all required top-level headings and only real published content', () => {
  const titles = WIKI_NAV_SECTIONS.map((s) => s.title);
  assert.deepEqual(titles, [
    'Get Start',
    'Guide',
    'Editions',
    'Administration',
    'Developers',
    'User Guide & Desktop Experience',
    'Software, Apps & Ecosystem',
    'Enterprise, Server & Fleet Management',
    'Security, Privacy & Compliance',
    'Reference, Architecture & Specs',
    'Releases, Roadmap & Lifecycle',
    'Reference',
  ]);

  const editions = WIKI_NAV_SECTIONS.find((s) => s.id === 'editions');
  assert.equal(editions?.collapsible, true);
  assert.equal(editions?.subLabel, 'Select DeguOS Edition');
  assert.equal(editions?.items.length, 3);

  const collapsibleIds = [
    'editions',
    'administration',
    'developers',
    'user-guide',
    'software-ecosystem',
    'enterprise',
    'security-compliance',
    'reference-architecture',
    'releases-roadmap',
    'reference',
  ];
  for (const id of collapsibleIds) {
    assert.equal(
      WIKI_NAV_SECTIONS.find((s) => s.id === id)?.collapsible,
      true,
      `${id} should be collapsible`
    );
  }

  const versionsItem = getWikiItemById('versions-26-12');
  assert.equal(versionsItem.label, 'Versions');

  const published = ALL_WIKI_ITEMS.filter((i) => i.hasPublishedContent);
  assert.ok(published.some((i) => i.id === 'installation'));
  assert.ok(published.some((i) => i.id === 'versions-26-12'));
  assert.ok(published.some((i) => i.id === 'requirements'));

  const adminItems = ALL_WIKI_ITEMS.filter((i) => i.sectionId === 'administration');
  assert.equal(adminItems.length, 12);
  assert.ok(adminItems.every((i) => !i.hasPublishedContent && i.kind === 'unpublished'));

  const devItems = ALL_WIKI_ITEMS.filter((i) => i.sectionId === 'developers');
  assert.equal(devItems.length, 15);
  assert.ok(devItems.every((i) => !i.hasPublishedContent && i.kind === 'unpublished'));
});

test('resolveWikiItemIdFromPath and getWikiPathForItem support /wiki and GitHub Pages base paths', () => {
  assert.equal(DEFAULT_WIKI_ITEM_ID, 'home');
  assert.equal(WIKI_HOME_ITEM.hasPublishedContent, false);
  assert.equal(getWikiPathForItem(WIKI_HOME_ITEM, ''), '/wiki');
  assert.equal(getWikiPathForItem(WIKI_HOME_ITEM, '/deguos'), '/deguos/wiki');

  assert.equal(resolveWikiItemIdFromPath('/'), DEFAULT_WIKI_ITEM_ID);
  assert.equal(resolveWikiItemIdFromPath('/wiki'), 'home');
  assert.equal(resolveWikiItemIdFromPath('/wiki/'), 'home');
  assert.equal(resolveWikiItemIdFromPath('/wiki/installation'), 'installation');
  assert.equal(resolveWikiItemIdFromPath('/wiki/requirements'), 'requirements');
  assert.equal(resolveWikiItemIdFromPath('/wiki/versions/deguos-26.12'), 'versions-26-12');
  assert.equal(resolveWikiItemIdFromPath('/blog/how-to-install'), 'installation');
  assert.equal(resolveWikiItemIdFromPath('/blog/release/26.12'), 'versions-26-12');
  assert.equal(resolveWikiItemIdFromPath('/deguos/wiki/requirements', '/deguos'), 'requirements');
  assert.equal(resolveWikiItemIdFromPath('/wiki/editions/studio', '/wiki'), 'edition-studio');

  const installItem = getWikiItemById('installation');
  assert.equal(getWikiPathForItem(installItem, ''), '/wiki/installation');
  assert.equal(getWikiPathForItem(installItem, '/deguos'), '/deguos/wiki/installation');
  assert.equal(getWikiPathForItem(installItem, '/wiki'), '/wiki/installation');
});

test('searchWiki matches real installation/release content and section labels', () => {
  const calamares = searchWiki('calamares');
  assert.ok(calamares.length >= 1);
  assert.equal(calamares[0].item.id, 'installation');

  const debian = searchWiki('debian 13');
  assert.ok(debian.some((r) => r.item.id === 'versions-26-12'));

  const networking = searchWiki('networking');
  assert.ok(networking.some((r) => r.item.label.includes('Networking')));
});

test('buildExportDocument and serializeDocumentToMarkdown generate valid structured Markdown', () => {
  const installDoc = buildExportDocument(getWikiItemById('installation'), 'https://deguos.github.io/wiki/installation');
  const md = serializeDocumentToMarkdown(installDoc);
  assert.ok(md.startsWith('# How to Install DeguOS 26.12'));
  assert.ok(md.includes('Calamares Installer Walkthrough'));
  assert.ok(md.includes('sudo apt update && sudo apt upgrade -y'));

  const pendingDoc = buildExportDocument(
    ALL_WIKI_ITEMS.find((i) => !i.hasPublishedContent)!,
    'https://deguos.github.io/wiki/pending'
  );
  assert.ok(pendingDoc.subtitle.includes('Documentation Pending'));
  assert.equal(slugifyFilename('DeguOS 26.12 Guide!'), 'deguos-26-12-guide');
});

test('resolveEffectiveTheme resolves automatic, default, light, and dark cleanly', () => {
  assert.equal(resolveEffectiveTheme('default', false), 'default');
  assert.equal(resolveEffectiveTheme('dark', false), 'dark');
  assert.equal(resolveEffectiveTheme('light', true), 'light');
  assert.equal(resolveEffectiveTheme('automatic', true), 'default');
  assert.equal(resolveEffectiveTheme('automatic', false), 'light');
});
