# 贡献指南 / CONTRIBUTING

> **错误的应急信息可能致命。** 提交任何知识文档前，请确认你写下的每个数字都能在来源页面读到原文。
> **本项目把「不编造急救/医疗/灾害数据」视为唯一红线。**

---

## 贡献优先级

| 优先级 | 贡献类型 | 为什么 |
|---|---|---|
| 🔴 **最高** | **补全未核实的知识文档** | 9 篇文档标「需专业人员复核」，关键处置内容缺失 |
| 🔴 **最高** | **贡献 `docs/assets/demo.gif`** | README 顶部演示位，最大涨星杠杆 |
| 🔴 高 | **修正已核实文档中的错误** | 纠错优先于新增 |
| 🟡 中 | 新增知识文档 | 按模板，附权威来源 |
| 🟡 中 | 新增工具文档 | 许可证必须核实 |
| 🟢 低 | 修正错别字、改进排版 | 欢迎 |

---

## 🔴 补全未核实的知识文档（最高优先级）

### 当前状况

`knowledge/` 下 15 篇文档中，**9 篇标 `review_status: 需专业人员复核`**：

| 文档 | 未核实的关键内容 |
|---|---|
| `disaster/earthquake.md` | 避险位置、震后检查清单、余震应对 |
| `disaster/flood-typhoon.md` | 预警等级划分、转移时机、涉水自救 |
| `disaster/fire.md` | 低姿撤离、湿毛巾、缓降器、灭火器操作 |
| `wilderness/lost.md` | 迷路处置原则、求救信号标准形式 |
| `wilderness/water.md` | 饮水量、水源处理方法、脱水判断 |
| `wilderness/hypothermia.md` | 失温识别分级、核心体温数值、复温方法 |
| `wilderness/lightning.md` | 避险位置与姿势、安全距离数值 |
| `preparedness/checklist.md` | 物资清单与数量、人均水粮量、有效期 |
| `preparedness/power.md` | 冰箱保质时间、照明续航、充电参数 |

### 为什么没核实

中国地震局科普正文以脚本动态加载，应急管理部科普正文通过微信公众号发布，本次抓取均未能取得文字内容。

**我们没有凭记忆填写——因为错误的避险指引会害死人。**

### 怎么补

1. **打开目标文档**，看「⚠️ 核实状态」章节，它列出了具体缺什么
2. **用浏览器人工访问**文档里给出的官方 URL（脚本抓不到，浏览器能）
3. **复制正文原文**，对照「⚠️ 核实状态」表逐项补全
4. **标注核实日期** —— `verified_date` 改成你实际核对的日期
5. **改 `review_status`** —— 全部核实后改为 `已核实`；仍有未核实项就保留 `需专业人员复核`
6. **在「来源与核实」章节加条目** —— 格式：`- [信息点] —— [来源 URL]（核实：YYYY-MM-DD）`
7. **往 `data/sources.json` 加新来源**（如果是新 URL）
8. **跑 `node scripts/check.js`** —— 必须全绿
9. **提交 PR**

### 推荐的权威来源

按优先级：

1. **中国红十字会** —— https://www.redcross.org.cn/
2. **应急管理部** —— https://www.mem.gov.cn/ （科普栏目 `/kp/`）
3. **国家卫生健康委员会** —— https://www.nhc.gov.cn/
4. **中国地震局** —— https://www.cea.gov.cn/ （地震科普栏目）
5. **中国气象局** —— https://www.cma.gov.cn/
6. **国家疾控局** —— https://www.ndcpa.gov.cn/
7. **国家消防救援局** —— https://www.119.gov.cn/
8. **各级卫生健康委员会、应急管理局**（政府域名）
9. **中国政府网** —— https://www.gov.cn/

**不接受的来源**：个人博客、自媒体、非官方转载、无作者署名的汇总站、内容农场。

---

## 🔴 贡献 demo.gif

`docs/assets/demo.gif` 是 README 顶部演示位，**目前缺失**。

**要求**：

- **必须真的断网录制**（拔网线或飞行模式）—— 不要演
- 15–30 秒，分三段：丢包前 → 插入 U 盘 → 丢包后
- 宽度约 800px，15–20 fps，体积控制在 5–10 MB
- **不要露出真实姓名、地址、手机号、病历、账号**
- 关键步骤加简短中文字幕

详细说明见 [docs/assets/README.md](docs/assets/README.md)。

---

## 新增知识文档

### 步骤

1. **复制模板** `knowledge/_TEMPLATE/KNOWLEDGE.md` 到目标分类目录
2. **文件名用英文小写连字符** —— 如 `knowledge/first-aid/snake-bite.md`
3. **填 frontmatter 6 个字段**，一个都不能空：

```yaml
---
name: 文档名（如 "成人心肺复苏"）
category: 急救 / 灾害 / 户外 / 备灾 / 应急流程
severity: 紧急 / 重要 / 常规
sources:
  - 权威来源 URL 1
  - 权威来源 URL 2
verified_date: YYYY-MM-DD
review_status: 已核实 / 需专业人员复核
---
```

4. **填 6 个章节**，顺序与标题不可改：
   - `## 何时用`
   - `## 关键步骤`
   - `## 重要禁忌`
   - `## 所需物资`
   - `## 何时必须求助专业`
   - `## 来源与核实`

5. **往 `data/sources.json` 添加每个 sources URL** —— 否则 `check.js` 会失败
6. **往 `scripts/manifest.json` 更新对应模块的 `docs` 数量**
7. **往 `knowledge/README.md` 更新分类表格与统计**
8. **跑 `node scripts/check.js`** —— 必须全绿
9. **提交 PR**

### 硬性要求

| 要求 | 说明 |
|---|---|
| **数字必须有来源** | 深度、频率、时间、剂量、比例、温度、距离、号码，逐个登记在「来源与核实」 |
| **不凭记忆写数字** | 记忆值必须标「需专业人员复核」或干脆不写 |
| **重要禁忌不少于 3 条** | 这节最有价值 |
| **拿不准就标复核** | `review_status: 需专业人员复核` 是诚实，不是失败 |
| **不提供用药建议** | 药名、剂量、给药途径一律不写 |
| **正文不留 TODO** | `<!-- TODO -->` 与 `[占位]` 必须清零（模板目录除外） |
| **删除模板提示块** | 不要连「本文件是模板」一起提交 |

### 好文档的标准

- **每步一个动作**，每步不超过 2 行
- **禁忌写清「为什么错」**
- **可观察的判断条件**，不用需要专业判断的术语
- **不写废话**，紧急时刻没时间读散文

---

## 新增工具文档

### 步骤

1. **复制模板** `tools/_TEMPLATE/TOOL.md` 到目标分类目录
2. **文件名用工具名** —— 如 `tools/maps/gpsbabel.md`
3. **填 frontmatter 9 个字段**，一个都不能空：

```yaml
---
name: 工具名
category: 地图 / 文档 / 实用工具 / 通信 / 翻译
license: 许可证名（SPDX ID，如 GPL-3.0 / MIT / Apache-2.0）
redistributable: 允许再分发 / 仅自用 / 需用户自行下载
source: 官方下载 URL
offline_capable: 完全离线 / 需首次联网激活 / 部分离线
size: 体积（如 120MB）查不到写「需实测」
platform: Windows / macOS / Linux / 跨平台
verified_date: YYYY-MM-DD
---
```

4. **填 6 个章节**，顺序与标题不可改：
   - `## 解决什么问题`
   - `## 离线可用性`
   - `## 安装与配置`
   - `## 使用方法`
   - `## 已知限制`
   - `## 许可证与来源`

5. **往 `tools/LICENSES.md` 添加对应行** —— 否则 `check.js` 会失败
6. **往 `scripts/manifest.json` 更新对应模块的 `tools` 数量**
7. **往 `README.md` 的 Modules 更新条目**（条目数必须与 manifest 模块数一致）
8. **跑 `node scripts/check.js`** —— 必须全绿
9. **提交 PR**

### 许可证核实方法（重要）

**判断优先级：仓库 LICENSE 文件原文 / 官网许可页 > GitHub API 的 `license` 字段**

GitHub API 的 license 字段由平台自动识别，**可能与实际许可证不一致**。本项目已遇到多次：

| 工具 | API 返回 | 实际（以 LICENSE 原文为准） |
|---|---|---|
| LibreOffice | GPL-3.0 | **MPL-2.0**（官网声明） |
| 7-Zip | `null` | LGPL-2.1 + BSD + unRAR 限制（官网 license.txt） |
| Organic Maps | `NOASSERTION` | Apache-2.0（仓库 LICENSE） |
| OsmAnd | `NOASSERTION` | GPL-3.0 代码 + CC-BY-NC-ND 美术（仓库 LICENSE） |
| Notepad++ / Briar / GoldenDict-ng / Jan | `NOASSERTION` | GPL-3.0 / Apache-2.0（仓库 LICENSE） |

**核实步骤**：

1. `web_fetch` 调 `https://api.github.com/repos/<owner>/<repo>`，读 `license.spdx_id`
2. 如果是 `NOASSERTION` 或 `null`，**必须读仓库 LICENSE 文件原文**
3. **官网许可页再确认一次** —— 有的仓库 LICENSE 允许，但官网安装包另有条款
4. **注意数据/模型/词典的许可与程序许可分开**
5. **拿不准就标 `需用户自行下载`**

### 不收录的工具

| 不收录 | 原因 |
|---|---|
| **闭源、禁止再分发的软件** | 许可证风险。只放下载指引 |
| **许可证未核实的工具** | 核实清楚再提交 |
| **恶意工具、破解工具** | 违背项目定位 |
| **必须联网才能用的工具** | 违背「离线优先」 |
| **文件/目录名含中文的工具** | 跨平台兼容 |

---

## PR 检查项

提交前逐项确认：

### 通用

- [ ] 跑过 `node scripts/check.js`，**全绿**（退出码 0）
- [ ] 没有残留 `<!-- TODO -->` 或 `[占位]`（`_TEMPLATE/` 除外）
- [ ] 没有改动目录结构、章节顺序、文件命名规范
- [ ] 新文件名**全小写、英文、连字符分隔**
- [ ] 没有把真实个人信息写进文档

### 知识文档

- [ ] frontmatter 6 字段齐全，无空值
- [ ] 每个 `sources` URL 在 `data/sources.json` 有对应条目
- [ ] `data/sources.json` 里新加的条目有 `id` / `title` / `url` / `category` / `authority` / `verified_date`
- [ ] `verified_date` 是**我实际核对来源的日期**，不是复制别人的
- [ ] `review_status` 合法（`已核实` / `需专业人员复核`）
- [ ] 6 个章节都有实际内容
- [ ] 「重要禁忌」不少于 3 条
- [ ] **所有数字都能在来源页面读到原文**，不是凭记忆
- [ ] 拿不准的内容已标「需专业人员复核」
- [ ] 全文没有用药建议、剂量、诊断
- [ ] 已删除模板提示块
- [ ] `scripts/manifest.json` 对应模块的 `docs` 数量已更新
- [ ] `knowledge/README.md` 分类表格与统计已更新

### 工具文档

- [ ] frontmatter 9 字段齐全，无空值
- [ ] `license` 是准确的 SPDX ID（**以 LICENSE 原文/官网为准，不盲信 GitHub API**）
- [ ] `redistributable` 合法（`允许再分发` / `仅自用` / `需用户自行下载`）
- [ ] `source` 是**官方**下载页 URL，不是镜像站
- [ ] `offline_capable` **诚实**，没把「有离线模式」写成「完全离线」
- [ ] `tools/LICENSES.md` 有对应行，许可证与「允许再分发」列非空
- [ ] 6 个章节都有实际内容
- [ ] 「已知限制」不少于 2 条，没写「暂无」
- [ ] 已删除模板提示块
- [ ] `scripts/manifest.json` 对应模块的 `tools` 数量已更新
- [ ] `README.md` Modules 条目已更新（条目数与 manifest 模块数一致）

---

## 校验器说明

`scripts/check.js` 校验 8 类：

1. 每个 `knowledge/**/*.md` 有 `sources` 和 `verified_date`
2. 每个 `tools/**/*.md` 有 `license`、`source`、`redistributable`
3. `tools/LICENSES.md` 里每个工具都有对应条目
4. `data/sources.json` 里的 URL 在知识文档里被引用
5. 无 `<!-- TODO -->` 或 `[占位]` 残留（`_TEMPLATE/` 与 `SKELETON.md` 除外）
6. Modules 条目数与目录数一致
7. 急救类文档必须有非空 `sources`，`review_status` 合法
8. frontmatter 字段齐全（知识 6 字段 / 工具 9 字段）

**退出码**：0 = 全绿；1 = 有失败项；2 = 校验器自身异常。

**注意**：`check.js` 只能校验格式与引用一致性，**无法判断内容是否正确**。
内容正确性靠你的核实与 PR 评审。

---

## 专业人员的特殊欢迎

**如果你是有资质的医疗 / 急救 / 应急专业人员：**

- 欢迎直接修正任何知识文档
- 欢迎对未核实内容给出专业意见
- 提交 PR 时注明你的专业资质（**可选**，仅用于帮助评审者判断）

**纠错是最高优先级的贡献。** 发现可疑内容请立即开 Issue，即使你不确定对不对。

---

## 报告问题

### 发现可疑的急救/医疗内容

**不要依赖该内容做决策**，然后：

1. 开 Issue
2. 指出**具体文件**与**具体句子**
3. 说明你认为的问题
4. **附上你认为正确的来源**

### 工具许可证问题

开 Issue 指出哪个工具、许可证哪里不对、正确的是什么。

### 其他问题

- 脚本 bug
- 文档错别字
- 结构改进建议

都欢迎开 Issue。

---

## 行为准则

- **对事不对人。** 纠错是善意行为。
- **不确定就说不确定。** 标「需专业人员复核」是诚实，不是能力不足。
- **不凭记忆填数据。** 这是本项目唯一的红线。
- **对新手友好。** 第一次提 PR 的朋友欢迎来。

---

## 相关文件

- [DISCLAIMER.md](DISCLAIMER.md) —— **必读**
- [README.md](README.md) —— 项目总览
- [knowledge/_TEMPLATE/KNOWLEDGE.md](knowledge/_TEMPLATE/KNOWLEDGE.md) —— 知识文档模板
- [tools/_TEMPLATE/TOOL.md](tools/_TEMPLATE/TOOL.md) —— 工具文档模板
- [tools/LICENSES.md](tools/LICENSES.md) —— 许可证清单
- [data/sources.json](data/sources.json) —— 权威来源清单
- [docs/assets/README.md](docs/assets/README.md) —— demo.gif 录制说明
