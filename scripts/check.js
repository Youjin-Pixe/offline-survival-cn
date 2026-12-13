#!/usr/bin/env node
/**
 * offline-survival-cn / scripts/check.js
 *
 * 仓库自检。按 SKELETON.md 6.2 实现 6 类校验：
 *   1. 每个 knowledge 下的 .md 有 sources 和 verified_date
 *   2. 每个 tools 下的 .md 有 license、source、redistributable
 *   3. tools/LICENSES.md 里每个工具都有对应条目
 *   4. sources.json 里的 URL 在知识文档里被引用
 *   5. 无 <!-- TODO --> 或 [占位] 残留
 *   6. Modules 条目数与目录数一致
 *
 * 另加本项目红线校验：
 *   7. 急救类文档必须有非空 sources，且 review_status 合法
 *   8. frontmatter 字段齐全（知识 6 字段 / 工具 9 字段）
 *
 * 用法：
 *   node scripts/check.js
 *   node scripts/check.js --json
 */

'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');

const KNOWLEDGE_FIELDS = ['name', 'category', 'severity', 'sources', 'verified_date', 'review_status'];
const TOOL_FIELDS = ['name', 'category', 'license', 'redistributable', 'source',
  'offline_capable', 'size', 'platform', 'verified_date'];
const VALID_REVIEW = ['已核实', '需专业人员复核'];

const results = { pass: [], fail: [], warn: [] };
const add = (list, id, msg) => list.push({ id, msg });

// ───────────────────────────── 基础工具 ─────────────────────────────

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

function rel(p) {
  return path.relative(ROOT, p).split(path.sep).join('/');
}

/** 解析 frontmatter。支持多行数组（sources）与空值。 */
function parseFrontmatter(text) {
  if (!text.startsWith('---')) return null;
  const end = text.indexOf('\n---', 3);
  if (end === -1) return null;
  const raw = text.slice(3, end);
  const body = text.slice(end + 4);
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
  return { meta, body, raw };
}

function isFilled(v) {
  if (Array.isArray(v)) return v.length > 0 && v.every((x) => x && x.trim());
  return typeof v === 'string' && v.trim() !== '';
}

/** 提取文档里所有 http(s) URL。 */
function extractUrls(text) {
  const m = text.match(/https?:\/\/[^\s<>()\[\]"'`，。、；：]+/g);
  return m ? [...new Set(m)] : [];
}

// ───────────────────────────── 校验 1/7/8：知识文档 ─────────────────────────────

function checkKnowledge() {
  const base = path.join(ROOT, 'knowledge');
  const files = walk(base).filter((f) => f.endsWith('.md'));
  const docs = [];

  for (const f of files) {
    const r = rel(f);
    if (r.includes('/_TEMPLATE/')) continue;          // 模板单独检查
    if (path.basename(f).toLowerCase() === 'readme.md') continue;  // 索引无 frontmatter

    const text = fs.readFileSync(f, 'utf8');
    const parsed = parseFrontmatter(text);

    if (!parsed) {
      add(results.fail, 'knowledge-frontmatter', `${r} 缺少 frontmatter`);
      continue;
    }
    docs.push({ file: f, r, text, meta: parsed.meta, body: parsed.body });

    // 校验 8：知识文档 6 字段
    const missing = KNOWLEDGE_FIELDS.filter((k) => !isFilled(parsed.meta[k]));
    if (missing.length) {
      add(results.fail, 'knowledge-fields', `${r} 缺少字段: ${missing.join(', ')}`);
    }

    // 校验 1：sources + verified_date
    if (!isFilled(parsed.meta.sources)) {
      add(results.fail, 'knowledge-sources', `${r} 缺少 sources`);
    }
    if (!isFilled(parsed.meta.verified_date)) {
      add(results.fail, 'knowledge-verified', `${r} 缺少 verified_date`);
    } else if (!/^\d{4}-\d{2}-\d{2}$/.test(String(parsed.meta.verified_date))) {
      add(results.fail, 'knowledge-verified', `${r} verified_date 格式应为 YYYY-MM-DD，实际: ${parsed.meta.verified_date}`);
    }

    // 校验 7：review_status 合法 + 急救类必须有来源
    const rs = parsed.meta.review_status;
    if (rs && !VALID_REVIEW.includes(rs)) {
      add(results.fail, 'knowledge-review', `${r} review_status 非法: "${rs}"（应为 ${VALID_REVIEW.join(' / ')}）`);
    }
    const isMedical = /^(急救|first-aid)/i.test(String(parsed.meta.category || ''))
      || r.includes('/first-aid/');
    if (isMedical && !isFilled(parsed.meta.sources)) {
      add(results.fail, 'first-aid-sources', `${r} 是急救文档但 sources 为空（红线）`);
    }

    // 正文不应为空
    if (!parsed.body.trim()) {
      add(results.fail, 'knowledge-body', `${r} 正文为空`);
    }
  }

  if (docs.length === 0) add(results.fail, 'knowledge-count', 'knowledge/ 下没有任何知识文档');
  else add(results.pass, 'knowledge-count', `知识文档 ${docs.length} 篇，frontmatter 校验完成`);

  return docs;
}

/** 模板文件自身保留 <!-- TODO --> 说明是允许的；这里只确认模板存在且格式完整。 */
function checkTemplate() {
  const tpl = path.join(ROOT, 'knowledge', '_TEMPLATE', 'KNOWLEDGE.md');
  if (!fs.existsSync(tpl)) {
    add(results.fail, 'template', 'knowledge/_TEMPLATE/KNOWLEDGE.md 不存在');
  } else {
    const text = fs.readFileSync(tpl, 'utf8');
    const parsed = parseFrontmatter(text);
    const required = ['## 何时用', '## 关键步骤', '## 重要禁忌', '## 所需物资', '## 何时必须求助专业', '## 来源与核实'];
    const miss = required.filter((h) => !text.includes(h));
    if (miss.length) add(results.fail, 'template', `知识模板缺少章节: ${miss.join(', ')}`);
    else if (!parsed) add(results.fail, 'template', '知识模板缺少 frontmatter');
    else add(results.pass, 'template', 'knowledge/_TEMPLATE/KNOWLEDGE.md 章节与 frontmatter 完整');
  }

  const ttpl = path.join(ROOT, 'tools', '_TEMPLATE', 'TOOL.md');
  if (!fs.existsSync(ttpl)) {
    add(results.fail, 'template', 'tools/_TEMPLATE/TOOL.md 不存在');
  } else {
    const text = fs.readFileSync(ttpl, 'utf8');
    const required = ['## 解决什么问题', '## 离线可用性', '## 安装与配置', '## 使用方法', '## 已知限制', '## 许可证与来源'];
    const miss = required.filter((h) => !text.includes(h));
    if (miss.length) add(results.fail, 'template', `工具模板缺少章节: ${miss.join(', ')}`);
    else add(results.pass, 'template', 'tools/_TEMPLATE/TOOL.md 章节完整');
  }
}

// ───────────────────────────── 校验 2/8：工具文档 ─────────────────────────────

function checkTools() {
  const base = path.join(ROOT, 'tools');
  const files = walk(base).filter((f) => f.endsWith('.md'));
  const tools = [];

  for (const f of files) {
    const r = rel(f);
    if (r.includes('/_TEMPLATE/')) continue;
    if (path.basename(f).toLowerCase() === 'licenses.md') continue;

    const text = fs.readFileSync(f, 'utf8');
    const parsed = parseFrontmatter(text);
    if (!parsed) {
      add(results.fail, 'tool-frontmatter', `${r} 缺少 frontmatter`);
      continue;
    }
    tools.push({ file: f, r, text, meta: parsed.meta });

    // 校验 8：工具 9 字段
    const missing = TOOL_FIELDS.filter((k) => !isFilled(parsed.meta[k]));
    if (missing.length) {
      add(results.fail, 'tool-fields', `${r} 缺少字段: ${missing.join(', ')}`);
    }

    // 校验 2：license / source / redistributable
    for (const k of ['license', 'source', 'redistributable']) {
      if (!isFilled(parsed.meta[k])) add(results.fail, 'tool-required', `${r} 缺少 ${k}`);
    }

    if (isFilled(parsed.meta.source) && !/^https?:\/\//.test(String(parsed.meta.source))) {
      add(results.fail, 'tool-source', `${r} source 不是合法 URL: ${parsed.meta.source}`);
    }

    const red = String(parsed.meta.redistributable || '');
    const allowed = ['允许再分发', '仅自用', '需用户自行下载'];
    if (red && !allowed.includes(red)) {
      add(results.fail, 'tool-redist', `${r} redistributable 非法: "${red}"（应为 ${allowed.join(' / ')}）`);
    }
  }

  if (tools.length === 0) add(results.fail, 'tool-count', 'tools/ 下没有任何工具文档');
  else add(results.pass, 'tool-count', `工具文档 ${tools.length} 个，frontmatter 校验完成`);

  return tools;
}

// ───────────────────────────── 校验 3：LICENSES.md ─────────────────────────────

function checkLicenses(tools) {
  const p = path.join(ROOT, 'tools', 'LICENSES.md');
  if (!fs.existsSync(p)) {
    add(results.fail, 'licenses', 'tools/LICENSES.md 不存在');
    return;
  }
  const text = fs.readFileSync(p, 'utf8');

  // 只解析表格行：| 工具 | 许可证 | ... |
  const rows = text.split(/\r?\n/)
    .filter((l) => l.trim().startsWith('|') && l.includes('|'))
    .map((l) => l.split('|').map((c) => c.trim()))
    .filter((cells) => cells.length >= 6 && cells[1] && !/^[-:]+$/.test(cells[1]))
    .filter((cells) => !/工具/.test(cells[1]));

  const registered = new Set(rows.map((c) => c[1]));

  const missing = tools.filter((t) => !registered.has(String(t.meta.name).trim()));
  if (missing.length) {
    for (const t of missing) {
      add(results.fail, 'licenses', `tools/LICENSES.md 缺少条目: ${t.meta.name}（${t.r}）`);
    }
  } else {
    add(results.pass, 'licenses', `tools/LICENSES.md 已登记全部 ${tools.length} 个工具`);
  }

  // 反向：登记了但没有文档
  const names = new Set(tools.map((t) => String(t.meta.name).trim()));
  for (const n of registered) {
    if (!names.has(n)) add(results.warn, 'licenses', `LICENSES.md 登记了但无对应文档: ${n}`);
  }

  // 许可证列不能为空，且不能是禁止再分发还写"是"
  for (const cells of rows) {
    const [name, license, canRedist] = [cells[1], cells[2], cells[3]];
    if (!license) add(results.fail, 'licenses', `LICENSES.md 条目 "${name}" 许可证列为空`);
    if (!canRedist) add(results.fail, 'licenses', `LICENSES.md 条目 "${name}" "允许再分发"列为空`);
  }
}

// ───────────────────────────── 校验 4：sources.json 交叉引用 ─────────────────────────────

function checkSourcesJson(knowledgeDocs) {
  const p = path.join(ROOT, 'data', 'sources.json');
  if (!fs.existsSync(p)) {
    add(results.fail, 'sources-json', 'data/sources.json 不存在');
    return;
  }
  let data;
  try {
    data = JSON.parse(fs.readFileSync(p, 'utf8'));
  } catch (e) {
    add(results.fail, 'sources-json', `data/sources.json 解析失败: ${e.message}`);
    return;
  }
  const list = Array.isArray(data.sources) ? data.sources : [];
  if (!list.length) {
    add(results.fail, 'sources-json', 'data/sources.json 的 sources 数组为空');
    return;
  }

  const allDocText = knowledgeDocs.map((d) => d.text).join('\n');
  const docUrls = new Set(extractUrls(allDocText));
  const ids = new Set();

  for (const s of list) {
    if (!s.id) { add(results.fail, 'sources-json', 'sources.json 存在缺少 id 的条目'); continue; }
    if (ids.has(s.id)) add(results.fail, 'sources-json', `sources.json id 重复: ${s.id}`);
    ids.add(s.id);

    for (const k of ['title', 'url', 'category', 'authority', 'verified_date']) {
      if (!s[k]) add(results.fail, 'sources-json', `sources.json 条目 ${s.id} 缺少 ${k}`);
    }
    if (s.verified_date && !/^\d{4}-\d{2}-\d{2}$/.test(s.verified_date)) {
      add(results.fail, 'sources-json', `sources.json 条目 ${s.id} verified_date 格式错误`);
    }
    // 校验 4：每条 URL 必须被至少一篇知识文档引用
    if (s.url && !docUrls.has(s.url)) {
      add(results.fail, 'sources-json', `sources.json 条目 ${s.id} 的 URL 未被任何知识文档引用: ${s.url}`);
    }
  }

  add(results.pass, 'sources-json', `sources.json ${list.length} 条来源，字段与交叉引用校验完成`);

  // 反向：知识文档 sources 里出现的 URL 必须能在 sources.json 找到
  const jsonUrls = new Set(list.map((s) => s.url).filter(Boolean));
  for (const d of knowledgeDocs) {
    const frontUrls = extractUrls(JSON.stringify(d.meta.sources || ''));
    for (const u of frontUrls) {
      if (!jsonUrls.has(u)) {
        add(results.fail, 'sources-json', `${d.r} 的 sources URL 不在 data/sources.json 中: ${u}`);
      }
    }
  }
}

// ───────────────────────────── 校验 5：TODO / 占位残留 ─────────────────────────────

function checkTodo() {
  // 排除清单：这些文件本身就是在讨论/校验 TODO，属于元文档
  const META_DOCS = ['SKELETON.md', 'CONTRIBUTING.md', 'scripts/check.js'];
  const files = walk(ROOT).filter((f) => {
    const r = rel(f);
    if (META_DOCS.some((m) => r === m || r.startsWith(m))) return false;
    return /\.(md|json|js|html|txt)$/i.test(r);
  });

  // _TEMPLATE 下的模板保留 TODO 注释作为填写指引，属于允许
  const isTemplate = (r) => r.includes('/_TEMPLATE/');

  let hits = 0;
  for (const f of files) {
    const r = rel(f);
    const text = fs.readFileSync(f, 'utf8');
    const lines = text.split(/\r?\n/);
    lines.forEach((line, i) => {
      if (isTemplate(r)) return;
      if (line.includes('<!-- TODO -->') || line.includes('[占位]')) {
        add(results.fail, 'todo', `${r}:${i + 1} 残留 TODO/占位: ${line.trim().slice(0, 80)}`);
        hits++;
      }
    });
  }
  if (hits === 0) add(results.pass, 'todo', '无 <!-- TODO --> / [占位] 残留（模板目录除外）');
}

// ───────────────────────────── 校验 6：Modules 与目录数一致 ─────────────────────────────

function checkManifest() {
  const mp = path.join(ROOT, 'scripts', 'manifest.json');
  if (!fs.existsSync(mp)) {
    add(results.fail, 'manifest', 'scripts/manifest.json 不存在');
    return;
  }
  let m;
  try {
    m = JSON.parse(fs.readFileSync(mp, 'utf8'));
  } catch (e) {
    add(results.fail, 'manifest', `manifest.json 解析失败: ${e.message}`);
    return;
  }
  if (!m.version) add(results.fail, 'manifest', 'manifest.json 缺少 version');
  if (!Array.isArray(m.modules) || !m.modules.length) {
    add(results.fail, 'manifest', 'manifest.json 的 modules 为空');
    return;
  }

  let ok = true;
  for (const mod of m.modules) {
    for (const k of ['id', 'name', 'path']) {
      if (!mod[k]) { add(results.fail, 'manifest', `manifest 模块缺少 ${k}: ${JSON.stringify(mod)}`); ok = false; }
    }
    const dir = path.join(ROOT, mod.path || '');
    if (!fs.existsSync(dir)) {
      add(results.fail, 'manifest', `manifest 模块 ${mod.id} 指向的目录不存在: ${mod.path}`);
      ok = false;
      continue;
    }
    // 条目数与实际目录中的文档数一致（排除 README / 模板 / 清单）
    const all = walk(dir);
    const md = all.filter((f) => f.endsWith('.md'))
      .filter((f) => path.basename(f).toLowerCase() !== 'readme.md')
      .filter((f) => !rel(f).includes('/_TEMPLATE/'))
      .filter((f) => path.basename(f).toLowerCase() !== 'licenses.md');
    const code = all.filter((f) => /\.(js|json)$/i.test(f))
      .filter((f) => path.basename(f).toLowerCase() !== 'manifest.json');

    const declared = mod.docs !== undefined ? mod.docs
      : mod.tools !== undefined ? mod.tools
      : mod.files;

    if (declared === undefined) {
      add(results.fail, 'manifest', `manifest 模块 ${mod.id} 未声明 docs/tools/files 数量`);
      ok = false;
      continue;
    }
    const actual = mod.files !== undefined ? code.length : md.length;
    const kind = mod.files !== undefined ? '个脚本文件' : '篇文档';
    if (declared !== actual) {
      add(results.fail, 'manifest',
        `manifest 模块 ${mod.id} 声明 ${declared} ${kind}，实际目录有 ${actual} ${kind}（${mod.path}）`);
      ok = false;
    }
  }
  if (m.modules.length < 12) {
    add(results.fail, 'manifest', `模块数 ${m.modules.length} 少于要求的 12 个`);
    ok = false;
  }
  if (ok) add(results.pass, 'manifest', `manifest.json ${m.modules.length} 个模块，条目数与目录一致`);

  // README Modules 表条目数与 manifest 一致
  const rp = path.join(ROOT, 'README.md');
  if (!fs.existsSync(rp)) {
    add(results.fail, 'readme', 'README.md 不存在');
  } else {
    const text = fs.readFileSync(rp, 'utf8');
    const bullets = text.split(/\r?\n/).filter((l) => /^- \*\*[^*]+\*\* —/.test(l)).length;
    const declared = m.readme_entries !== undefined ? m.readme_entries : m.modules.length;
    if (bullets !== declared) {
      add(results.fail, 'readme',
        `README Modules 条目 ${bullets} 条，与 manifest 声明 ${declared} 条不一致` +
        `（新增条目需同步更新 manifest.json 的 readme_entries）`);
    } else {
      add(results.pass, 'readme', `README Modules ${bullets} 条，与 manifest 一致`);
    }
    // README 9 章节存在性
    const sections = ['What is this', 'Quick Start', 'Modules', 'Tool Licenses', 'Local AI', 'Contributing', 'License'];
    const miss = sections.filter((s) => !text.includes(s));
    if (miss.length) add(results.fail, 'readme', `README 缺少章节: ${miss.join(', ')}`);
  }
}

// ───────────────────────────── 附加：必备文件与数据 ─────────────────────────────

function checkRequiredFiles() {
  const required = [
    'README.md', 'LICENSE', 'DISCLAIMER.md', 'CONTRIBUTING.md',
    'knowledge/README.md',
    'knowledge/_TEMPLATE/KNOWLEDGE.md',
    'tools/_TEMPLATE/TOOL.md',
    'tools/LICENSES.md',
    'local-ai/README.md',
    'scripts/build.js', 'scripts/check.js', 'scripts/manifest.json',
    'data/sources.json', 'data/contacts.json',
    'docs/scenarios.md',
  ];
  const missing = required.filter((f) => !fs.existsSync(path.join(ROOT, f)));
  if (missing.length) add(results.fail, 'required-files', `缺少文件: ${missing.join(', ')}`);
  else add(results.pass, 'required-files', `必备文件 ${required.length} 个全部存在`);

  // demo.gif 允许缺失（需人工录制），但必须有录制说明
  const demo = path.join(ROOT, 'docs', 'assets', 'demo.gif');
  if (!fs.existsSync(demo)) {
    const doc = path.join(ROOT, 'docs', 'assets', 'README.md');
    if (fs.existsSync(doc)) add(results.pass, 'demo', 'demo.gif 待人工录制，已提供 docs/assets/README.md 录制说明');
    else add(results.fail, 'demo', 'demo.gif 缺失且无 docs/assets/README.md 录制说明');
  } else {
    add(results.pass, 'demo', 'docs/assets/demo.gif 存在');
  }

  // contacts.json 结构
  const cp = path.join(ROOT, 'data', 'contacts.json');
  if (fs.existsSync(cp)) {
    try {
      const c = JSON.parse(fs.readFileSync(cp, 'utf8'));
      const arr = c.contacts || c.numbers;
      if (!Array.isArray(arr) || !arr.length) {
        add(results.fail, 'contacts', 'data/contacts.json 的 contacts 数组为空');
      } else {
        const bad = arr.filter((x) => !x.number || !x.name || !x.verified_date);
        if (bad.length) add(results.fail, 'contacts', `contacts.json ${bad.length} 条缺少 name/number/verified_date`);
        else add(results.pass, 'contacts', `contacts.json ${arr.length} 条应急电话数据完整`);
      }
    } catch (e) {
      add(results.fail, 'contacts', `contacts.json 解析失败: ${e.message}`);
    }
  }
}

// ───────────────────────────── 主流程 ─────────────────────────────

function main() {
  const asJson = process.argv.includes('--json');

  const knowledgeDocs = checkKnowledge();
  const tools = checkTools();
  checkTemplate();
  checkLicenses(tools);
  checkSourcesJson(knowledgeDocs);
  checkTodo();
  checkManifest();
  checkRequiredFiles();

  if (asJson) {
    process.stdout.write(JSON.stringify(results, null, 2) + '\n');
  } else {
    const out = process.stdout;
    out.write('\n检查结果\n');
    out.write('='.repeat(60) + '\n\n');
    for (const p of results.pass) out.write(`  [通过] ${p.msg}\n`);
    if (results.warn.length) {
      out.write('\n');
      for (const w of results.warn) out.write(`  [提示] ${w.msg}\n`);
    }
    out.write('\n');
    if (results.fail.length) {
      for (const f of results.fail) out.write(`  [失败] ${f.msg}\n`);
      out.write('\n' + '='.repeat(60) + '\n');
      out.write(`共 ${results.pass.length} 项通过，${results.fail.length} 项失败，${results.warn.length} 项提示\n`);
      out.write('请修复失败项后重跑： node scripts/check.js\n\n');
    } else {
      out.write('='.repeat(60) + '\n');
      out.write(`全部通过：${results.pass.length} 项通过，0 项失败，${results.warn.length} 项提示\n\n`);
    }
  }

  process.exit(results.fail.length ? 1 : 0);
}

try {
  main();
} catch (err) {
  process.stderr.write(`[错误] 检查器自身异常: ${err && err.stack ? err.stack : err}\n`);
  process.exit(2);
}
