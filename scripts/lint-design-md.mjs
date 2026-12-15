// 빌드된 DESIGN.md 전부를 공식 검사기(@google/design.md)로 검사한다. 먼저 `npm run build`를 실행해야 한다.
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const dir = join(import.meta.dirname, '..', 'dist', 'themes');
if (!existsSync(dir)) {
  console.error('dist/themes가 없습니다. 먼저 npm run build를 실행하세요.');
  process.exit(1);
}

let failed = 0;
for (const id of readdirSync(dir).sort()) {
  const file = join(dir, id, 'DESIGN.md');
  if (!existsSync(file)) continue;
  let out;
  try {
    out = execFileSync('npx', ['--no-install', 'designmd', 'lint', file], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
  } catch (e) {
    out = e.stdout || String(e);
  }
  let report;
  try {
    report = JSON.parse(out);
  } catch {
    console.log(`${id}: 검사 결과를 읽지 못했습니다\n${out}`);
    failed++;
    continue;
  }
  const { errors, warnings } = report.summary;
  console.log(`${errors ? '✗' : '✓'} ${id}: 오류 ${errors}, 경고 ${warnings}`);
  for (const f of report.findings) if (f.severity !== 'info') console.log(`    [${f.severity}] ${f.path ?? ''} ${f.message}`);
  if (errors) failed++;
}
process.exit(failed ? 1 : 0);
