#!/usr/bin/env node
// Exporte une page HTML en PNG dans .docs/designs/maquettes/{feature}-{page}.png
// Usage : node export-maquette.mjs <page.html> <feature> <page> [--width 1280] [--force]
// Sans dépendance : pilote Chromium (cache Playwright, ou CHROME_PATH) via le protocole DevTools.
import { spawn } from 'node:child_process';
import { existsSync, globSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { homedir, tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { parseArgs } from 'node:util';

const SCALE = 2; // 1280 px CSS → PNG de 2560 px, comme les maquettes existantes
const TIMEOUT_MS = 30_000;
const root = resolve(dirname(fileURLToPath(import.meta.url)), '../../../..');

function fail(message) {
  console.error(`Erreur : ${message}`);
  process.exit(1);
}

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: { width: { type: 'string', default: '1280' }, force: { type: 'boolean', default: false } },
});
const [html, feature, page] = positionals;
const width = Number(values.width);

if (positionals.length !== 3) fail('usage : export-maquette.mjs <page.html> <feature> <page> [--width 1280] [--force]');
if (!existsSync(html)) fail(`fichier HTML introuvable : ${html}`);
if (!Number.isInteger(width) || width < 320) fail('--width doit être un entier supérieur ou égal à 320.');
for (const name of [feature, page]) {
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(name)) fail(`nom invalide : « ${name} ». Utiliser des minuscules sans accent, des chiffres et des tirets.`);
}

const output = join(root, '.docs/designs/maquettes', `${feature}-${page}.png`);
if (existsSync(output) && !values.force) fail(`${output} existe déjà. Ajouter --force pour le remplacer.`);

const browser =
  process.env.CHROME_PATH ??
  globSync(join(homedir(), '.cache/ms-playwright/chromium_headless_shell-*/*/{chrome-headless-shell,headless_shell}')).sort().at(-1);
if (!browser) fail('Chromium introuvable. Lancer « npx playwright install chromium-headless-shell », ou définir CHROME_PATH.');

const profile = mkdtempSync(join(tmpdir(), 'maquette-'));
const chrome = spawn(browser, ['--headless', '--remote-debugging-port=0', `--user-data-dir=${profile}`, 'about:blank'], {
  stdio: ['ignore', 'ignore', 'pipe'],
});
const timer = setTimeout(() => {
  chrome.kill('SIGKILL');
  fail(`pas de réponse de Chromium après ${TIMEOUT_MS / 1000} s.`);
}, TIMEOUT_MS);

try {
  const endpoint = await new Promise((ok, ko) => {
    let log = '';
    chrome.stderr.on('data', (chunk) => {
      log += chunk;
      const match = log.match(/DevTools listening on (ws:\S+)/);
      if (match) ok(match[1]);
    });
    chrome.on('error', ko);
    chrome.on('exit', () => ko(new Error(`Chromium s'est arrêté.\n${log}`)));
  });

  const targets = await (await fetch(`http://${new URL(endpoint).host}/json/list`)).json();
  const socket = new WebSocket(targets.find((target) => target.type === 'page').webSocketDebuggerUrl);
  await new Promise((ok, ko) => {
    socket.onopen = ok;
    socket.onerror = () => ko(new Error('connexion à Chromium impossible.'));
  });

  let nextId = 0;
  const pending = new Map();
  let onLoad;
  const loaded = new Promise((ok) => (onLoad = ok));
  socket.onmessage = ({ data }) => {
    const message = JSON.parse(data);
    if (message.method === 'Page.loadEventFired') onLoad();
    if (!pending.has(message.id)) return;
    const { ok, ko } = pending.get(message.id);
    pending.delete(message.id);
    message.error ? ko(new Error(message.error.message)) : ok(message.result);
  };
  const send = (method, params = {}) =>
    new Promise((ok, ko) => {
      pending.set(++nextId, { ok, ko });
      socket.send(JSON.stringify({ id: nextId, method, params }));
    });

  await send('Page.enable');
  await send('Emulation.setDeviceMetricsOverride', { width, height: 800, deviceScaleFactor: SCALE, mobile: false });
  // Sans animation : la capture montre toujours l'état final.
  await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
  const { errorText } = await send('Page.navigate', { url: pathToFileURL(resolve(html)).href });
  if (errorText) throw new Error(errorText);
  await loaded;
  const { result } = await send('Runtime.evaluate', {
    expression: 'document.fonts.ready.then(() => document.documentElement.scrollWidth)',
    awaitPromise: true,
  });
  if (result.value > width) console.warn(`Attention : le contenu (${result.value} px) dépasse la largeur de ${width} px.`);

  const { cssContentSize } = await send('Page.getLayoutMetrics');
  const { data } = await send('Page.captureScreenshot', {
    format: 'png',
    captureBeyondViewport: true,
    clip: { x: 0, y: 0, width, height: Math.ceil(cssContentSize.height), scale: 1 },
  });
  mkdirSync(dirname(output), { recursive: true });
  writeFileSync(output, Buffer.from(data, 'base64'));
  console.log(output);
  socket.close();
} catch (error) {
  console.error(`Erreur : ${error.message}`);
  process.exitCode = 1;
} finally {
  clearTimeout(timer);
  if (chrome.exitCode === null && chrome.pid) {
    const exited = new Promise((ok) => chrome.once('exit', ok));
    chrome.kill();
    await exited;
  }
  rmSync(profile, { recursive: true, force: true, maxRetries: 3 });
}
