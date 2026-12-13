# 工具许可证清单

> 本项目自身为 **MIT** 许可（见 [LICENSE](../LICENSE)）。
> 以下工具**各自遵循其许可证**，用户自行确认合规。
> 标记「需自行下载」的工具，`build.js` 只放下载指引，**不打包二进制**。

**核实日期：2026-12-13**（数据来源见各条「核实依据」；未核实项已明确标注）

---

## 许可证总表

| 工具 | 许可证 | 允许再分发 | 来源 URL | 核实日期 |
|---|---|---|---|---|
| QGIS | GPL-2.0 | 是（须附许可证与源码途径） | https://qgis.org/download/ | 2026-12-13 |
| Organic Maps | Apache-2.0（代码）；数据另见 DATA_LICENSE.txt | 是（须保留 LICENSE/NOTICE）；**数据许可需另核** | https://organicmaps.app/ | 2026-12-13 |
| OsmAnd | GPL-3.0（代码）+ CC-BY-NC-ND 4.0（美术）+ 其他 | **需自行下载**（混合许可，见下方说明） | https://osmand.net/ | 2026-12-13 |
| SumatraPDF | GPL-3.0 | 是（须附许可证与源码途径） | https://www.sumatrapdfreader.org/download-free-pdf-viewer | 2026-12-13 |
| LibreOffice | MPL-2.0（官网口径，见下方说明） | 是（须附许可证与源码途径） | https://www.libreoffice.org/download/ | 2026-12-13 |
| Calibre | GPL-3.0 | 是（须附许可证与源码途径） | https://calibre-ebook.com/download | 2026-12-13 |
| 7-Zip | LGPL-2.1 + BSD-3-Clause + BSD-2-Clause + unRAR 限制 | 是（**必须随包复制 license.txt 全文**） | https://www.7-zip.org/download.html | 2026-12-13 |
| Notepad++ | GPL-3.0 | 是（须附许可证与源码途径） | https://notepad-plus-plus.org/ | 2026-12-13 |
| Rufus | GPL-3.0 | 是（须附许可证与源码途径） | https://rufus.ie | 2026-12-13 |
| Ventoy | GPL-3.0 | 是（须附许可证与源码途径） | https://www.ventoy.net | 2026-12-13 |
| llama.cpp | MIT | 是（须保留版权与许可声明） | https://github.com/ggml-org/llama.cpp/releases | 2026-12-13 |
| Ollama | MIT | 是（须保留版权与许可声明） | https://ollama.com | 2026-12-13 |
| Jan | Apache-2.0 | 是（须保留 LICENSE/NOTICE 并在用户可见文档署名） | https://jan.ai/ | 2026-12-13 |
| Meshenger | GPL-3.0 | 是（须附许可证与源码途径） | https://github.com/meshenger-app/meshenger-android/releases | 2026-12-13 |
| Briar | GPL-3.0 | 是（须附许可证与源码途径） | https://briarproject.org/ | 2026-12-13 |
| Meshtastic | GPL-3.0 | 是（须附许可证与源码途径） | https://meshtastic.org | 2026-12-13 |
| GoldenDict-ng | GPL-3.0（程序）；**词典文件许可需逐个核实** | 是（程序）；词典另核 | https://github.com/xiaoyifang/goldendict-ng/releases | 2026-12-13 |
| Argos Translate | MIT（程序）；**语言模型包许可需逐包核实** | 是（程序）；模型包另核 | https://github.com/argosopentech/argos-translate/releases | 2026-12-13 |

---

## 本项目不打包任何二进制

`scripts/build.js` **只复制文档**（`.md` / `.json` / `.txt`），不复制任何可执行文件、固件、模型或数据文件。

所有工具均需用户**自行从上方官方 URL 下载**。这是刻意的设计：

1. 避免许可证风险（GPL 要求附许可证与源码途径，混合许可更复杂）
2. 避免镜像分发旧版本带来的安全问题
3. 让用户始终从官方渠道拿到当前版本

`build.js` 会在目标目录生成 `tools/DOWNLOADS.md`，列出需自行下载的工具与官方地址。

---

## 需要特别注意的条目

### 🔴 OsmAnd —— 标记为「需自行下载」

**许可证为混合结构**（核实依据：仓库 `LICENSE` 文件原文 18,882 B）：

- **代码**：GPLv3
- **美术/图标资源**：CC-BY-NC-ND 4.0（禁止商用与改编）
- 另有专有许可的语音文件、LGPL 第三方库、Public Domain 图标

**再分发限制（LICENSE 原文）**：

> "Publishing applications using the OsmAnd UI/UX code to Google Play, Amazon Market, or Apple Store must be done with written permission."

**本项目判定**：代码层面 GPL-3.0 可再分发，但**含 OsmAnd UI/UX 的官方二进制上架应用商店需书面许可**，且美术资源为 NC-ND。混合许可下再分发官方二进制存在风险，故**只给下载指引，不打包**。

**核实依据**：`https://api.github.com/repos/osmandapp/OsmAnd`（`license` 字段为 `NOASSERTION`）；仓库根目录 `LICENSE` 原文。

---

### 🟡 LibreOffice —— 许可证双口径

**存在口径差异，本项目以官网为准**：

| 来源 | 声明 |
|---|---|
| 官网许可页 https://www.libreoffice.org/licenses/ | **MPL-2.0** |
| GitHub API `LibreOffice/core` | GPL-3.0 |

**官网原文**：

> "LibreOffice is made available subject to the terms of the Mozilla Public License v2.0"

同页说明其基于 Apache OpenOffice（Apache-2.0），且：

> "includes software which differs from version to version under a large variety of other Open Sources licenses"

**官方要求**：查阅**安装目录内的 LICENSE 文件**或软件内「Help > License Information」。

**本项目判定**：以官网 MPL-2.0 为准；**再分发前请以实际安装目录中的 LICENSE 为最终依据**。

---

### 🟡 7-Zip —— 条件再分发

**许可证以官网 `license.txt` 为准**（GitHub 仓库 `license` 字段为 **null**，不可作为判断依据）：

- **主许可（7z.dll 等）**：GNU LGPL v2.1 或更高
- 部分代码：LGPL + **unRAR license restriction**
- 部分代码：BSD-3-Clause / BSD-2-Clause
- 其他文件：GNU LGPL

**再分发关键条款（license.txt 原文）**：

> "Redistributions in binary form must reproduce related license information from this file."

**使用许可原文**：

> "You can use 7-Zip on any computer, including a computer in a commercial organization. You don't need to register or pay for 7-Zip."

**本项目判定**：允许再分发，条件是**必须随包附带 `license.txt` 全文**。
**unRAR 限制**：不得用于重造 RAR 压缩算法（正常使用解压不受影响）。

---

### 🟡 Organic Maps —— 数据许可未核实

- **程序**：Apache-2.0（仓库 `LICENSE` 文件原文；GitHub API 的 `license` 字段为 `NOASSERTION`，以 LICENSE 原文为准）
- **数据**：仓库含 `DATA_LICENSE.txt`（3,315 B）与 `LICENSES/` 目录，**本次未核实其具体条款**

**本项目判定**：程序允许再分发（须保留 LICENSE 与 NOTICE）。**地图数据若要再分发，必须先单独确认数据许可。**

---

### 🟡 GoldenDict-ng —— 词典文件许可需逐个核实

- **程序**：GPL-3.0（仓库 `LICENSE.txt` 35,727 B 原文，Copyright 2008–2012 Konstantin Isakov；GitHub API 字段为 `NOASSERTION`）
- **词典文件**：各词典许可差异很大，**部分商业词典的电子版明确禁止再分发**

**本项目不提供也不推荐任何具体词典文件。** 下载任何词典前必须确认其许可。

---

### 🟡 Argos Translate —— 语言模型包许可未核实

- **程序**：MIT（GitHub API `license.spdx_id = MIT`）
- **语言模型包（`.argosmodel`）**：**各有独立许可，本次未逐包核实**

**本项目不打包、不推荐任何模型包。** 下载任何模型包前必须逐个确认许可条款。

---

### 🟡 本地 AI 模型 —— 许可必须单独确认

`local-ai/README.md` 提到的模型档位**不构成对任何具体模型的许可背书**。

不同模型及其不同版本许可差异很大，**选型时必须查阅该模型官方模型卡**确认：

1. 是否允许你的使用场景（个人 / 商业 / 再分发）
2. 是否有使用限制条款
3. 量化版本是否与原模型同许可

**本项目不随包分发任何模型文件。**

---

## GPL 系列工具的再分发条件

以下工具均为 GPL 系列，**允许再分发，但必须满足 GPL 条件**：

QGIS、SumatraPDF、Calibre、Notepad++、Rufus、Ventoy、Meshenger、Briar、Meshtastic、GoldenDict-ng、OsmAnd（代码部分）

**GPL 再分发二进制的基本要求**：

1. **随包附带许可证全文**
2. **提供源码获取途径**（通常是在文档中给出源码仓库地址，或随包提供源码）
3. 不得附加额外限制

**本项目不打包这些工具**，因此不涉及本项目层面的 GPL 义务。**但用户若自行打包分发，必须自行满足上述条件。**

---

## 核实方法说明

本清单的许可证信息通过以下方式核实（核实日期 2026-12-13）：

1. **GitHub REST API**：`https://api.github.com/repos/<owner>/<repo>` 的 `license.spdx_id` 字段
2. **仓库 LICENSE 文件原文**：对 API 返回 `NOASSERTION` 或 `null` 的仓库，直接读取 LICENSE / LICENSE.txt 原文
3. **官网许可页与下载页原文**：确认许可证声明、体积数值、离线可用性说明
4. **Release 资产列表**：读取实际二进制体积与校验和

**判断优先级**：**仓库 LICENSE 文件原文 / 官网许可页 > GitHub API 的 `license` 字段**。
GitHub API 的 license 字段由平台自动识别，可能与实际许可证不一致（如 LibreOffice、7-Zip、Organic Maps、OsmAnd、Notepad++、Briar、GoldenDict-ng、Jan 均出现此情况）。

---

## 未核实项清单

以下项目**本次未核实**，使用前请自行确认：

1. **体积未读到**：QGIS、Organic Maps、OsmAnd、7-Zip、Briar、llama.cpp（正式 Release 页仅含 `nightly-tag.txt`）、Qwen 单个量化文件。
2. **下载页抓取失败**：organicmaps.app/download/、osmand.net/download/。下载入口以主站为准。
3. **许可证未逐项核实**：
   - Argos Translate 各语言模型包
   - GoldenDict-ng 词典文件
   - Organic Maps 的 `DATA_LICENSE.txt` 具体条款
4. **本地 AI 模型的显存/内存需求**：官方 README 未给出具体数值，需自行实测。
5. **LibreOffice 最终许可**：以实际安装目录内 LICENSE 为准。

---

## 声明

> 本项目自身为 MIT。以下工具各自遵循其许可证，用户自行确认合规。
> 标记「需自行下载」的工具，build.js 只放下载指引，不打包二进制。
> 本清单为编制时的核实结果，**许可证可能变更**。再分发任何工具前，请以该工具官方渠道的最新声明为准。
> 本项目不对任何第三方工具的功能、安全性、可用性作任何担保（见 [DISCLAIMER.md](../DISCLAIMER.md) 第 7 节）。
