/**
 * SOGTM 3D Agent Office (8 Job-Role Collaborating Crew), Live Knowledge Graph + SQLite FTS5 CRUD,
 * Transparent 3-Metric Cost Engine, Smart Notifications, @routellm Bridge & Studio :4173 Sidecar.
 */
import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  BRAIN_FULL_HTML,
  buildCrewHandoffBus,
  crudMemory,
  getState,
  openExternalTarget,
  setOfficeConfig,
  toggleRouter,
} from './forensic-engine.mjs';

const __dirname = dirname(fileURLToPath(import.meta.url));
export const buildState = getState;

const isMain = process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (process.argv.includes('--selftest')) {
  const idx = process.argv.indexOf('--selftest');
  const testConv = process.argv[idx + 1] && !process.argv[idx + 1].startsWith('-') ? process.argv[idx + 1] : '';
  const t0 = performance.now();
  const s = await getState(testConv, 'auto');
  const coldMs = +(performance.now() - t0).toFixed(3);
  const t1 = performance.now();
  await getState(testConv, 'auto');
  const hotMs = +(performance.now() - t1).toFixed(3);
  console.log(
    JSON.stringify(
      {
        selftest: 'ok',
        forensicVersion: s.forensicVersion,
        coldMs,
        hotCacheMs: hotMs,
        conversationId: s.conversationId,
        sessionTitle: s.sessionTitle,
        status: s.status,
        routerEnabled: s.routerEnabled,
        routerTier: s.routerInfo?.activeTier,
        crewCount: s.studioCrew.length,
        memoriesCount: s.secondBrain?.memories?.length || 0,
        notificationsCount: s.notifications?.length || 0,
        pureHppRp: s.costs.pureHppRp,
        modalPerOutputRp: s.costs.modalPerOutputRp,
        sessionCostRp: s.costs.sessionCostRp,
        studio4173Online: s.studio4173.online,
      },
      null,
      2
    )
  );
  process.exit(0);
} else if (isMain) {
  const { SidecarApp, Response } = await import('sidecar_sdk');
  const app = new SidecarApp();

  app.page('/', () => readFileSync(join(__dirname, 'index.html'), 'utf-8'));
  app.api('/styles.css', () => new Response(readFileSync(join(__dirname, 'styles.css'), 'utf-8'), { contentType: 'text/css' }), 'GET');
  app.api('/three-bundle.js', () => new Response(readFileSync(join(__dirname, 'three-bundle.js'), 'utf-8'), { contentType: 'application/javascript' }), 'GET');
  app.api('/app.js', () => new Response(readFileSync(join(__dirname, 'app.js'), 'utf-8'), { contentType: 'application/javascript' }), 'GET');
  app.api('/logo.png', () => new Response(readFileSync(join(__dirname, 'logo.png')), { contentType: 'image/png' }), 'GET');
  app.api('/brain-full', () => new Response(readFileSync(BRAIN_FULL_HTML, 'utf-8'), { contentType: 'text/html' }), 'GET');
  app.api('/api/state', (data) => getState(data.conversationId || app.config?.conversationId || '', data.mode || 'auto'), 'GET');
  app.api('/api/toggle-router', (data) => toggleRouter(data.enabled), 'GET');
  app.api('/api/set-config', (data) => setOfficeConfig(data), 'GET');
  app.api('/api/memory', (data) => crudMemory(data), 'GET');
  app.api('/api/memory', (data) => crudMemory(data), 'POST');
  app.api('/api/crew-audit', (data) => ({ ok: true, bus: buildCrewHandoffBus(data.slug || '', true) }), 'GET');
  app.api('/api/open-external', (data) => openExternalTarget(data.kind, data.slug), 'GET');
  app.api('/api/set-budget', () => ({ ok: true, deprecated: true }), 'GET');

  app.run();
}
