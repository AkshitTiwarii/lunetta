import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdtempSync, writeFileSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const bin = join(dirname(fileURLToPath(import.meta.url)), '../bin/lunetta.js');
const png = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==', 'base64');

test('the command line tool lists frames and wraps a picture', () => {
  const dir = mkdtempSync(join(tmpdir(), 'lunetta-'));
  try {
    const shot = join(dir, 'shot.png'), out = join(dir, 'out.svg');
    writeFileSync(shot, png);
    assert.match(execFileSync('node', [bin, 'list', 'wearable'], { encoding: 'utf8' }), /watch-round/);
    execFileSync('node', [bin, shot, '-f', 'browser', '-o', out, '--url', 'example.com', '--background', 'moon']);
    const svg = readFileSync(out, 'utf8');
    assert.ok(svg.startsWith('<svg'));
    assert.ok(svg.includes('data:image/png;base64,'));
    assert.ok(svg.includes('example.com'));
    const scene = join(dir, 'scene.svg');
    execFileSync('node', [bin, shot, '--scene', 'trio', '-o', scene]);
    assert.ok(readFileSync(scene, 'utf8').startsWith('<svg'));
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('the command line tool fails with a clear sentence', () => {
  const missing = spawnSync('node', [bin, 'does-not-exist.png'], { encoding: 'utf8' });
  assert.notEqual(missing.status, 0);
  assert.match(missing.stderr, /does-not-exist\.png/);
  assert.ok(!/at .*\(node:/.test(missing.stderr), 'no stack trace');
  const dir = mkdtempSync(join(tmpdir(), 'lunetta-'));
  try {
    const shot = join(dir, 'shot.png');
    writeFileSync(shot, png);
    const bad = spawnSync('node', [bin, shot, '-f', 'nope'], { encoding: 'utf8' });
    assert.notEqual(bad.status, 0);
    assert.match(bad.stderr, /no frame called "nope"/);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
