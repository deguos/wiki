import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ABOUT_PRINCIPLES,
  CAPABILITIES,
  COMMUNITY_CHANNELS,
  COMMUNITY_GROUPS,
  DOWNLOAD_MIRRORS,
  HARDWARE_SUPPORT,
  MARKETPLACE_APPS,
  OS_EDITIONS,
  PERFORMANCE_METRICS,
  SHOWCASE_SCENES,
} from '../data/deguData';
import {
  BLOG_POSTS,
  CALAMARES_INSTALL_STEPS,
  DEGUOS_ALL_BENEFITS,
  DEGUOS_COMPARISON_ROWS,
  INSTALL_FAQS,
  INSTALL_QUICK_ANSWER,
  INSTALL_USB_TOOLS,
  KDE_PLASMA_FIGURES,
  PALESTINE_STATEMENT,
  POST_INSTALL_CHECKLIST,
  RELEASE_FAQS,
  RELEASE_QUICK_ANSWER,
} from '../data/blogData';
import {
  buildBundleSummary,
  containsForbiddenBrandTerms,
  filterApps,
  filterFaqs,
  getIsoArtifact,
  getPageFromPath,
  getPathForPage,
  toggleBundleApp,
} from './deguLogic';

test('filterApps filters by category and search query accurately', () => {
  const all = filterApps(MARKETPLACE_APPS, '', 'All');
  assert.equal(all.length, MARKETPLACE_APPS.length);

  const dev = filterApps(MARKETPLACE_APPS, '', 'Developer');
  assert.ok(dev.length >= 2);
  assert.ok(dev.every((app) => app.category === 'Developer'));

  const kestrel = filterApps(MARKETPLACE_APPS, 'kestrel', 'All');
  assert.equal(kestrel.length, 1);
  assert.equal(kestrel[0].id, 'kestrel-code');

  const empty = filterApps(MARKETPLACE_APPS, 'nonexistent-pkg-xyz', 'All');
  assert.equal(empty.length, 0);
});

test('filterFaqs matches questions and answers across single and multiple keywords', () => {
  assert.equal(filterFaqs(INSTALL_FAQS, '').length, INSTALL_FAQS.length);
  assert.equal(filterFaqs(INSTALL_FAQS, '   ').length, INSTALL_FAQS.length);

  const secureBoot = filterFaqs(INSTALL_FAQS, 'Secure Boot');
  assert.equal(secureBoot.length, 1);
  assert.ok(secureBoot[0].question.toLowerCase().includes('secure boot'));

  const multiToken = filterFaqs(INSTALL_FAQS, 'nvidia driver');
  assert.equal(multiToken.length, 1);
  assert.ok(multiToken[0].question.includes('NVIDIA'));

  const releaseDebian = filterFaqs(RELEASE_FAQS, 'DEBIAN 13');
  assert.equal(releaseDebian.length, 1);
  assert.ok(releaseDebian[0].answer.includes('Debian 13'));

  const noMatch = filterFaqs(RELEASE_FAQS, 'quantum-flux-xyz');
  assert.equal(noMatch.length, 0);
});

test('toggleBundleApp adds and removes app IDs without duplicates', () => {
  let bundle: string[] = [];
  bundle = toggleBundleApp(bundle, 'kestrel-code');
  assert.deepEqual(bundle, ['kestrel-code']);

  bundle = toggleBundleApp(bundle, 'lumen-browser');
  assert.deepEqual(bundle, ['kestrel-code', 'lumen-browser']);

  bundle = toggleBundleApp(bundle, 'kestrel-code');
  assert.deepEqual(bundle, ['lumen-browser']);
});

test('buildBundleSummary calculates total size and install command', () => {
  const emptySummary = buildBundleSummary([], MARKETPLACE_APPS);
  assert.equal(emptySummary.count, 0);
  assert.equal(emptySummary.totalSizeMB, 0);
  assert.equal(emptySummary.command, 'degu update --verify');

  const populated = buildBundleSummary(['kestrel-code', 'chrono-shell'], MARKETPLACE_APPS);
  assert.equal(populated.count, 2);
  assert.equal(populated.totalSizeMB, 68 + 18);
  assert.equal(populated.command, 'degu install kestrel-code chrono-shell');
});

test('getIsoArtifact builds deterministic ISO filenames, sizes, and SHA-256 hashes', () => {
  const desktopX86 = getIsoArtifact('desktop', 'x86_64', 'global');
  assert.equal(desktopX86.filename, 'deguos-26.12-desktop-x86_64.iso');
  assert.equal(desktopX86.sizeGB, '1.84 GB');
  assert.equal(desktopX86.sha256.length, 64);

  const studioArm = getIsoArtifact('studio', 'arm64', 'eu');
  assert.equal(studioArm.filename, 'deguos-26.12-studio-arm64.iso');
  assert.ok(studioArm.mirrorUrl.includes('eu.cdn.deguos.org'));
  assert.notEqual(studioArm.sha256, desktopX86.sha256);
});

test('getPageFromPath and getPathForPage map clean URLs deterministically', () => {
  assert.equal(getPageFromPath('/'), 'overview');
  assert.equal(getPageFromPath('/marketplace'), 'marketplace');
  assert.equal(getPageFromPath('/marketplace/'), 'marketplace');
  assert.equal(getPageFromPath('/blog'), 'blog');
  assert.equal(getPageFromPath('/blog/'), 'blog');
  assert.equal(getPageFromPath('/blog/release/26.12'), 'blog-release-26-12');
  assert.equal(getPageFromPath('/blog/release/26.12/'), 'blog-release-26-12');
  assert.equal(getPageFromPath('/blog/how-to-install'), 'blog-how-to-install');
  assert.equal(getPageFromPath('/blog/how-to-install/'), 'blog-how-to-install');
  assert.equal(getPageFromPath('/blog/palestine'), 'blog-palestine');
  assert.equal(getPageFromPath('/blog/palestine/'), 'blog-palestine');
  assert.equal(getPageFromPath('/communities'), 'communities');
  assert.equal(getPageFromPath('/communities/'), 'communities');
  assert.equal(getPageFromPath('/about'), 'about');
  assert.equal(getPageFromPath('/requirements'), 'requirements');
  assert.equal(getPageFromPath('/requirements/'), 'requirements');
  assert.equal(getPageFromPath('/download'), 'download');
  assert.equal(getPageFromPath('/support'), 'support');
  assert.equal(getPageFromPath('/privacy'), 'privacy');
  assert.equal(getPageFromPath('/terms'), 'terms');
  assert.equal(getPageFromPath('/404'), '404');
  assert.equal(getPageFromPath('/unknown'), '404');

  assert.equal(getPathForPage('overview'), '/');
  assert.equal(getPathForPage('marketplace'), '/marketplace');
  assert.equal(getPathForPage('blog'), '/blog');
  assert.equal(getPathForPage('blog-release-26-12'), '/blog/release/26.12');
  assert.equal(getPathForPage('blog-how-to-install'), '/blog/how-to-install');
  assert.equal(getPathForPage('blog-palestine'), '/blog/palestine');
  assert.equal(getPathForPage('communities'), '/communities');
  assert.equal(getPathForPage('about'), '/about');
  assert.equal(getPathForPage('requirements'), '/requirements');
  assert.equal(getPathForPage('download'), '/download');
  assert.equal(getPathForPage('support'), '/support');
  assert.equal(getPathForPage('privacy'), '/privacy');
  assert.equal(getPathForPage('terms'), '/terms');
  assert.equal(getPathForPage('404'), '/404');

  assert.equal(getPageFromPath('/deguos/', '/deguos'), 'overview');
  assert.equal(getPageFromPath('/deguos/marketplace', '/deguos'), 'marketplace');
  assert.equal(getPageFromPath('/deguos/blog', '/deguos'), 'blog');
  assert.equal(getPageFromPath('/deguos/blog/release/26.12', '/deguos'), 'blog-release-26-12');
  assert.equal(getPageFromPath('/deguos/blog/how-to-install', '/deguos'), 'blog-how-to-install');
  assert.equal(getPageFromPath('/deguos/blog/palestine', '/deguos'), 'blog-palestine');
  assert.equal(getPageFromPath('/deguos/communities', '/deguos'), 'communities');
  assert.equal(getPageFromPath('/deguos/requirements/', '/deguos'), 'requirements');
  assert.equal(getPageFromPath('/deguos/support', '/deguos'), 'support');
  assert.equal(getPathForPage('overview', '/deguos'), '/deguos/');
  assert.equal(getPathForPage('blog-release-26-12', '/deguos'), '/deguos/blog/release/26.12');
  assert.equal(getPathForPage('blog-how-to-install', '/deguos'), '/deguos/blog/how-to-install');
  assert.equal(getPathForPage('blog-palestine', '/deguos'), '/deguos/blog/palestine');
  assert.equal(getPathForPage('communities', '/deguos'), '/deguos/communities');
  assert.equal(getPathForPage('download', '/deguos'), '/deguos/download');
  assert.equal(getPathForPage('support', '/deguos'), '/deguos/support');
});

test('DeguOS data contains zero forbidden brand terms', () => {
  const serialized = JSON.stringify({
    SHOWCASE_SCENES,
    PERFORMANCE_METRICS,
    CAPABILITIES,
    COMMUNITY_CHANNELS,
    COMMUNITY_GROUPS,
    MARKETPLACE_APPS,
    OS_EDITIONS,
    DOWNLOAD_MIRRORS,
    ABOUT_PRINCIPLES,
    HARDWARE_SUPPORT,
    BLOG_POSTS,
    RELEASE_QUICK_ANSWER,
    DEGUOS_ALL_BENEFITS,
    KDE_PLASMA_FIGURES,
    DEGUOS_COMPARISON_ROWS,
    RELEASE_FAQS,
    INSTALL_QUICK_ANSWER,
    INSTALL_USB_TOOLS,
    CALAMARES_INSTALL_STEPS,
    POST_INSTALL_CHECKLIST,
    INSTALL_FAQS,
    PALESTINE_STATEMENT,
  });
  assert.equal(containsForbiddenBrandTerms(serialized), false);
});
