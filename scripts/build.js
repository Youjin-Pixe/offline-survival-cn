#!/usr/bin/env node
/**
 * offline-survival-cn / scripts/build.js
 *
 * 一键打包：把知识库 + 工具指引 + 本地 AI 配置复制到目标目录/U 盘，
 * 生成离线可开的 index.html 导航页，并输出体积报告。
 *
 * 设计约束（见 SKELETON.md 6.1）：
 *   - 全程不联网，不下载任何资源
 *   - 不修改源目录
 *   - 许可证不允许再分发的工具只输出下载指引，不复制二进制
 *
 * 用法：
 *   node scripts/build.js --target E:/survival-pack
 *   node scripts/build.js --target E:/survival-pack --clean
 *   node scripts/build.js --help
 */

'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');

// ───────────────────────────── 工具函数 ─────────────────────────────

function parseArgs(argv) {
  const opts = { target: null, clean: false, help: false };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--target' || a === '-t') opts.target = argv[++i] || null;
    else if (a.startsWith('--target=')) opts.target = a.slice('--target='.length);
    else if (a === '--clean') opts.clean = true;
    else if (a === '--help' || a === '-h') opts.help = true;
    else if (!opts.target && !a.startsWith('-')) opts.target = a;
  }
  return opts;
}

function usage() {
  process.stdout.write(`offline-survival-cn 打包脚本

用法:
  node scripts/build.js --target <目标路径> [--clean]

参数:
  --target, -t   目标目录（必填）。可以是 U 盘路径，如 E:/survival-pack
  --clean        打包前清空目标目录中由本脚本创建的同名顶层条目
  --help, -h     显示本帮助

行为:
  1. 复制 knowledge/ docs/ local-ai/ data/ 与根目录文档
  2. 复制 tools/ 文档；许可证不允许再分发的工具只生成下载指引
  3. 生成 index.html 离线导航页（纯静态，无外链资源）
  4. 输出体积报告

全程不联网。
`);
}

/** 读取 markdown frontmatter，返回 { meta, body }。解析失败返回 null。 */
function parseFrontmatter(text) {
  if (!text.startsWith('---')) return null;
  const end = text.indexOf('\n---', 3);
  if (end === -1) return null;
  const raw = text.slice(3, end);
  const body = text.slice(end + 4).replace(/^\r?\n/, '');
  const meta = {};
  let currentKey = null;
  for (const line of raw.split(/\r?\n/)) {
    if (!line.trim()) continue;
    const listItem = line.match(/^\s*-\s+(.*)$/);
    if (listItem && currentKey) {
      if (!Array.isArray(meta[currentKey])) meta[currentKey] = [];
      meta[currentKey].push(listItem[1].trim());
      continue;
    }
    const kv = line.match(/^([A-Za-z_][A-Za-z0-9_]*):\s*(.*)$/);
    if (kv) {
      currentKey = kv[1];
      const val = kv[2].trim();
      meta[currentKey] = val === '' ? '' : val;
    }
  }
  return { meta, body };
}

function walk(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (e.name === '.git' || e.name === 'node_modules') continue;
      walk(p, out);
    } else {
      out.push(p);
    }
  }
  return out;
}

function dirSize(dir) {
  let total = 0;
  let count = 0;
  for (const f of walk(dir)) {
    try {
      total += fs.statSync(f).size;
      count++;
    } catch (_) { /* 文件在扫描过程中消失，忽略 */ }
  }
  return { total, count };
}

function humanSize(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  const units = ['KB', 'MB', 'GB', 'TB'];
  let v = bytes / 1024;
  let i = 0;
  while (v >= 1024 && i < units.length - 1) { v /= 1024; i++; }
  return `${v.toFixed(v >= 100 ? 0 : v >= 10 ? 1 : 2)} ${units[i]}`;
}

function ensureDir(p) {
  fs.mkdirSync(p, { recursive: true });
}

function copyFile(src, dest) {
  ensureDir(path.dirname(dest));
  fs.copyFileSync(src, dest);
}

function copyTree(srcDir, destDir, filter) {
  let n = 0;
  if (!fs.existsSync(srcDir)) return n;
  for (const f of walk(srcDir)) {
    const rel = path.relative(srcDir, f);
    if (filter && !filter(rel, f)) continue;
    copyFile(f, path.join(destDir, rel));
    n++;
  }
  return n;
}

/** 原子写入：先写临时文件再改名，避免写一半被读取。 */
function writeFileAtomic(dest, content) {
  ensureDir(path.dirname(dest));
  const tmp = `${dest}.tmp-${process.pid}`;
  fs.writeFileSync(tmp, content, 'utf8');
  fs.renameSync(tmp, dest);
}

function esc(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// ───────────────────────────── 数据采集 ─────────────────────────────

/** 收集 knowledge/ 下的知识文档（跳过 _TEMPLATE 与 README）。 */
function collectKnowledge() {
  const base = path.join(ROOT, 'knowledge');
  const docs = [];
  for (const f of walk(base)) {
    if (!f.endsWith('.md')) continue;
    const rel = path.relative(ROOT, f).split(path.sep).join('/');
    if (rel.includes('/_TEMPLATE/')) continue;
    if (path.basename(f).toLowerCase() === 'readme.md') continue;
    const parsed = parseFrontmatter(fs.readFileSync(f, 'utf8'));
    docs.push({
      rel,
      name: (parsed && parsed.meta.name) || path.basename(f, '.md'),
      category: (parsed && parsed.meta.category) || '未分类',
      severity: (parsed && parsed.meta.severity) || '常规',
      review: (parsed && parsed.meta.review_status) || '未标注',
      verified: (parsed && parsed.meta.verified_date) || '未标注',
    });
  }
  return docs.sort((a, b) => a.rel.localeCompare(b.rel));
}

/** 收集 tools/ 下的工具文档（跳过 _TEMPLATE 与 LICENSES.md）。 */
function collectTools() {
  const base = path.join(ROOT, 'tools');
  const tools = [];
  for (const f of walk(base)) {
    if (!f.endsWith('.md')) continue;
    const rel = path.relative(ROOT, f).split(path.sep).join('/');
    if (rel.includes('/_TEMPLATE/')) continue;
    if (path.basename(f).toLowerCase() === 'licenses.md') continue;
    const parsed = parseFrontmatter(fs.readFileSync(f, 'utf8'));
    const m = (parsed && parsed.meta) || {};
    tools.push({
      rel,
      name: m.name || path.basename(f, '.md'),
      category: m.category || '未分类',
      license: m.license || '未标注',
      redistributable: m.redistributable || '未标注',
      source: m.source || '',
      offline: m.offline_capable || '未标注',
      size: m.size || '需实测',
      platform: m.platform || '未标注',
    });
  }
  return tools.sort((a, b) => a.rel.localeCompare(b.rel));
}

/** 判断某工具文档是否允许把二进制一起打包。 */
function isPackable(redistributable) {
  const v = String(redistributable || '').trim();
  return v === '允许再分发';
}

// ───────────────────────────── index.html ─────────────────────────────

function buildIndexHtml(ctx) {
  const { knowledge, tools, generatedAt, version } = ctx;

  const groupBy = (arr, key) => {
    const map = new Map();
    for (const it of arr) {
      const k = it[key] || '未分类';
      if (!map.has(k)) map.set(k, []);
      map.get(k).push(it);
    }
    return map;
  };

  const kGroups = groupBy(knowledge, 'category');
  const tGroups = groupBy(tools, 'category');

  const severityClass = (s) => {
    if (s === '紧急') return 'sev-crit';
    if (s === '重要') return 'sev-warn';
    return 'sev-info';
  };

  const knowledgeHtml = [...kGroups.entries()].map(([cat, docs]) => `
      <section class="card">
        <h3>${esc(cat)} <span class="count">${docs.length}</span></h3>
        <ul>
${docs.map((d) => `          <li>
            <a href="${esc(d.rel)}">${esc(d.name)}</a>
            <span class="tag ${severityClass(d.severity)}">${esc(d.severity)}</span>
            <span class="meta">核实 ${esc(d.verified)} · ${esc(d.review)}</span>
          </li>`).join('\n')}
        </ul>
      </section>`).join('\n');

  const toolsHtml = [...tGroups.entries()].map(([cat, list]) => `
      <section class="card">
        <h3>${esc(cat)} <span class="count">${list.length}</span></h3>
        <ul>
${list.map((t) => `          <li>
            <a href="${esc(t.rel)}">${esc(t.name)}</a>
            <span class="tag">${esc(t.license)}</span>
            <span class="meta">${esc(t.offline)} · ${esc(t.size)} · ${esc(t.platform)}</span>
          </li>`).join('\n')}
        </ul>
      </section>`).join('\n');

  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>offline-survival-cn 离线包 v${esc(version)}</title>
<style>
  :root { color-scheme: light dark; }
  * { box-sizing: border-box; }
  body {
    margin: 0; padding: 24px;
    font-family: -apple-system, "Segoe UI", "Microsoft YaHei", "PingFang SC", sans-serif;
    line-height: 1.6; background: #f6f7f9; color: #1c1e21;
  }
  @media (prefers-color-scheme: dark) {
    body { background: #16181c; color: #e6e8eb; }
    .card { background: #1f2227 !important; border-color: #333a44 !important; }
    .warn { background: #3a2a12 !important; border-color: #7a5317 !important; }
    a { color: #7ab8ff; }
    .meta, .count { color: #9aa3ad; }
  }
  .wrap { max-width: 1000px; margin: 0 auto; }
  h1 { margin: 0 0 4px; font-size: 1.6rem; }
  h2 { margin: 32px 0 12px; font-size: 1.2rem; border-bottom: 1px solid #d9dde2; padding-bottom: 6px; }
  h3 { margin: 0 0 10px; font-size: 1rem; display: flex; align-items: center; gap: 8px; }
  .sub { color: #6b7480; font-size: .9rem; margin-bottom: 16px; }
  .warn {
    background: #fff6e5; border: 1px solid #f0d08a; border-radius: 8px;
    padding: 12px 14px; margin: 16px 0; font-size: .9rem;
  }
  .warn strong { display: block; margin-bottom: 4px; }
  .card {
    background: #fff; border: 1px solid #e2e5e9; border-radius: 10px;
    padding: 16px; margin-bottom: 12px;
  }
  ul { list-style: none; margin: 0; padding: 0; }
  li { padding: 7px 0; border-top: 1px solid #eef0f3; }
  li:first-child { border-top: none; }
  a { color: #0b5fcc; text-decoration: none; }
  a:hover { text-decoration: underline; }
  .tag {
    display: inline-block; margin-left: 8px; padding: 1px 7px;
    font-size: .75rem; border-radius: 10px; background: #e8ecf1; color: #45505c;
  }
  .sev-crit { background: #fde3e3; color: #a01b1b; }
  .sev-warn { background: #fff0d4; color: #8a5a00; }
  .sev-info { background: #e3f0ff; color: #0b4f9c; }
  .meta { display: block; font-size: .8rem; color: #6b7480; margin-top: 2px; }
  .count { font-size: .8rem; color: #6b7480; font-weight: normal; }
  footer { margin-top: 36px; font-size: .8rem; color: #6b7480; }
</style>
</head>
<body>
<div class="wrap">
  <h1>offline-survival-cn 离线包</h1>
  <p class="sub">版本 v${esc(version)} · 生成时间 ${esc(generatedAt)} · 完全离线，无外部资源</p>

  <div class="warn">
    <strong>使用前必读</strong>
    本包内容不能替代专业医疗与救援。急救知识仅供现场自救互救参考，紧急情况立即拨打 120 / 119 / 110。
    详见 <a href="DISCLAIMER.md">DISCLAIMER.md</a>。
  </div>

  <h2>应急知识 <span class="count">共 ${knowledge.length} 篇</span></h2>
${knowledgeHtml || '  <p class="sub">（无知识文档）</p>'}

  <h2>离线工具指引 <span class="count">共 ${tools.length} 个</span></h2>
  <p class="sub">工具二进制未随包分发，按各文档内的官方链接自行下载。许可证见 <a href="tools/LICENSES.md">tools/LICENSES.md</a>。</p>
${toolsHtml || '  <p class="sub">（无工具文档）</p>'}

  <h2>本地 AI</h2>
  <section class="card">
    <p>模型档位、显存/内存要求与配置模板见 <a href="local-ai/README.md">local-ai/README.md</a>，
    应急场景 prompt 见 <a href="local-ai/prompts/">local-ai/prompts/</a>。</p>
  </section>

  <h2>其他</h2>
  <section class="card">
    <ul>
      <li><a href="README.md">README.md</a><span class="meta">项目说明</span></li>
      <li><a href="docs/scenarios.md">docs/scenarios.md</a><span class="meta">典型使用场景</span></li>
      <li><a href="data/contacts.json">data/contacts.json</a><span class="meta">国内应急电话数据</span></li>
      <li><a href="data/sources.json">data/sources.json</a><span class="meta">权威来源与核实日期</span></li>
    </ul>
  </section>

  <footer>
    本项目 MIT 许可；各工具遵循其自身许可证。本页由 scripts/build.js 生成。
  </footer>
</div>
</body>
</html>
`;
}

// ───────────────────────────── 主流程 ─────────────────────────────

function main() {
  const opts = parseArgs(process.argv.slice(2));

  if (opts.help || !opts.target) {
    usage();
    process.exit(opts.help ? 0 : 1);
  }

  const target = path.resolve(opts.target);
  const log = (s) => process.stdout.write(s + '\n');

  // 安全检查：不要把包写回源目录
  const relToRoot = path.relative(ROOT, target);
  if (relToRoot === '' || (!relToRoot.startsWith('..') && !path.isAbsolute(relToRoot))) {
    process.stderr.write(`[错误] 目标路径不能是仓库自身或其子目录：${target}\n`);
    process.exit(1);
  }

  log(`\n离线包打包开始`);
  log(`  源目录  ${ROOT}`);
  log(`  目标目录 ${target}\n`);

  ensureDir(target);

  if (opts.clean) {
    const managed = ['knowledge', 'tools', 'docs', 'local-ai', 'data', 'index.html',
      'README.md', 'LICENSE', 'DISCLAIMER.md', 'CONTRIBUTING.md', 'BUILD-INFO.json'];
    for (const name of managed) {
      const p = path.join(target, name);
      if (fs.existsSync(p)) fs.rmSync(p, { recursive: true, force: true });
    }
    log('  [--clean] 已清空旧产物\n');
  }

  const report = { modules: [], skipped: [] };

  // 1) 根目录文档
  for (const f of ['README.md', 'LICENSE', 'DISCLAIMER.md', 'CONTRIBUTING.md']) {
    const src = path.join(ROOT, f);
    if (fs.existsSync(src)) {
      copyFile(src, path.join(target, f));
      const s = fs.statSync(src).size;
      report.modules.push({ name: f, files: 1, bytes: s });
    } else {
      report.skipped.push(`${f}（源文件不存在）`);
    }
  }

  // 2) knowledge / docs / local-ai / data
  for (const dir of ['knowledge', 'docs', 'local-ai', 'data']) {
    const src = path.join(ROOT, dir);
    if (!fs.existsSync(src)) { report.skipped.push(`${dir}/（源目录不存在）`); continue; }
    const n = copyTree(src, path.join(target, dir));
    const { total } = dirSize(path.join(target, dir));
    report.modules.push({ name: `${dir}/`, files: n, bytes: total });
  }

  // 3) tools：只复制文档（.md / .json），不复制任何二进制
  const toolsSrc = path.join(ROOT, 'tools');
  if (fs.existsSync(toolsSrc)) {
    let n = 0;
    for (const f of walk(toolsSrc)) {
      const ext = path.extname(f).toLowerCase();
      if (ext !== '.md' && ext !== '.json' && ext !== '.txt') continue;
      const rel = path.relative(toolsSrc, f);
      copyFile(f, path.join(target, 'tools', rel));
      n++;
    }
    const { total } = dirSize(path.join(target, 'tools'));
    report.modules.push({ name: 'tools/', files: n, bytes: total });
  }

  // 4) 生成下载指引清单（列出不允许再分发 / 需自行下载的工具）
  const tools = collectTools();
  const downloadList = tools.filter((t) => !isPackable(t.redistributable) && t.source);
  if (downloadList.length) {
    const lines = [
      '# 工具下载指引',
      '',
      '以下工具的二进制未随离线包分发。请在有网络时，从官方地址下载后放入本目录对应子目录。',
      '许可证信息见 `tools/LICENSES.md`。',
      '',
      '| 工具 | 许可证 | 再分发 | 官方地址 |',
      '|---|---|---|---|',
      ...downloadList.map((t) =>
        `| ${t.name} | ${t.license} | ${t.redistributable} | ${t.source} |`),
      '',
    ];
    writeFileAtomic(path.join(target, 'tools', 'DOWNLOADS.md'), lines.join('\n'));
  }

  // 5) index.html
  let version = '0.1.0';
  const manifestPath = path.join(ROOT, 'scripts', 'manifest.json');
  if (fs.existsSync(manifestPath)) {
    try {
      version = JSON.parse(fs.readFileSync(manifestPath, 'utf8')).version || version;
    } catch (e) {
      process.stderr.write(`[警告] manifest.json 解析失败，使用默认版本号：${e.message}\n`);
    }
  }

  const knowledge = collectKnowledge();
  const generatedAt = new Date().toISOString().replace('T', ' ').slice(0, 19) + ' UTC';

  const html = buildIndexHtml({ knowledge, tools, generatedAt, version });
  writeFileAtomic(path.join(target, 'index.html'), html);
  report.modules.push({ name: 'index.html', files: 1, bytes: Buffer.byteLength(html, 'utf8') });

  // 6) BUILD-INFO.json
  const total = report.modules.reduce((s, m) => s + m.bytes, 0);
  const totalFiles = report.modules.reduce((s, m) => s + m.files, 0);
  const buildInfo = {
    version,
    generated_at: generatedAt,
    source_root: ROOT,
    target,
    knowledge_docs: knowledge.length,
    tool_docs: tools.length,
    total_files: totalFiles,
    total_bytes: total,
    total_human: humanSize(total),
    modules: report.modules.map((m) => ({ ...m, human: humanSize(m.bytes) })),
    tools_not_bundled: downloadList.map((t) => ({ name: t.name, license: t.license, source: t.source })),
  };
  writeFileAtomic(path.join(target, 'BUILD-INFO.json'), JSON.stringify(buildInfo, null, 2) + '\n');

  // 7) 体积报告
  log('  体积报告');
  log('  ' + '-'.repeat(52));
  for (const m of report.modules) {
    const name = m.name.padEnd(18, ' ');
    const files = String(m.files).padStart(5, ' ');
    const size = humanSize(m.bytes).padStart(11, ' ');
    log(`  ${name} ${files} 个文件 ${size}`);
  }
  log('  ' + '-'.repeat(52));
  log(`  ${'合计'.padEnd(18, ' ')} ${String(totalFiles).padStart(5, ' ')} 个文件 ${humanSize(total).padStart(11, ' ')}`);
  log('');

  if (downloadList.length) {
    log(`  未打包二进制（仅下载指引）: ${downloadList.length} 个`);
    for (const t of downloadList) log(`    - ${t.name} (${t.license})`);
    log('  详见  tools/DOWNLOADS.md');
    log('');
  }
  if (report.skipped.length) {
    log('  跳过项:');
    for (const s of report.skipped) log(`    - ${s}`);
    log('');
  }

  log(`  知识文档 ${knowledge.length} 篇 · 工具指引 ${tools.length} 个`);
  log(`  导航页   ${path.join(target, 'index.html')}`);
  log(`\n打包完成。拔掉网线后双击 index.html 验证可用性。\n`);
}

try {
  main();
} catch (err) {
  process.stderr.write(`[错误] 打包失败: ${err && err.stack ? err.stack : err}\n`);
  process.exit(1);
}
