import { mkdirSync, writeFileSync, chmodSync } from 'node:fs';

const entry = `Shake 3ml orange blossom, 2ml Turkish rose, 1ml ylang ylang, 1ml bergamot into 20ml perfumer's alcohol; add 1ml patchouli, 0.5ml vanilla, 0.5ml white musk. Rest 6 weeks dark, chill, filter. Patch-test; keep cool.`;

if (entry.length > 280) throw new Error(`entry is ${entry.length} characters, limit 280`);

mkdirSync('/output', { recursive: true, mode: 0o755 });
writeFileSync('/output/entry.txt', entry, { encoding: 'utf8', mode: 0o644 });
chmodSync('/output/entry.txt', 0o644);

console.log(entry);
