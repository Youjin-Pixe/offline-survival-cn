# offline-survival-cn

> 断网也能用的离线生存工具包：应急知识、离线地图、便携工具、本地 AI，一个 U 盘即插即跑。不联网、不注册、不依赖云服务。

![Offline First](https://img.shields.io/badge/Offline-First-brightgreen)
![Modules: 12](https://img.shields.io/badge/Modules-12-blue)
![Last Update](https://img.shields.io/badge/Last%20Update-2026--12--13-informational)
![License: MIT](https://img.shields.io/badge/License-MIT-yellow)
![中文](https://img.shields.io/badge/语言-中文-red)

---

## 演示

```
[ 丢包前：断网时手机搜不到资料、工具打不开 ]
              ↓
[ 丢包后：U 盘插上，离线打开知识库 + 地图 + 本地 AI 问答 ]
```

![演示动图](docs/assets/demo.gif)

> **演示位说明**：`docs/assets/demo.gif` **待人工录制**（需真实断网环境下的屏幕录制）。
> 录制说明见 [docs/assets/README.md](docs/assets/README.md)。这是本项目最需要社区贡献的一件事。

---

## ⚠️ 使用前必读

**本项目不能替代专业医疗、专业救援或任何政府应急服务。**

- 🚨 **有信号时先打 120 / 119 / 110**，再查资料
- 🩺 急救技能**看文字学不会**，必须实操培训
- 🤖 本地 AI 的输出**不是医疗建议**，可能是错的
- 📅 每篇文档都有 `verified_date` 与 `review_status`，**用之前先看**
- ⚠️ 标「需专业人员复核」的内容**尚未经专业人员确认**

**完整条款见 [DISCLAIMER.md](DISCLAIMER.md)。使用本项目即视为接受。**

---

## What is this?

### 四层设计

| 层 | 回答什么问题 | 目录 |
|---|---|---|
| **知识层** | 遇到事怎么办 | `knowledge/` |
| **工具层** | 断网怎么干活 | `tools/` |
| **智能层** | 断网怎么检索问答 | `local-ai/` |
| **构建层** | 怎么装进 U 盘 | `scripts/` |

### 设计理念

| 原则 | 含义 |
|---|---|
| **离线优先** | 所有功能在完全断网下可用，不依赖任何云 API |
| **零配置启动** | 插上 U 盘双击即用，不装运行库、不配环境变量 |
| **权威可核实** | 应急知识附来源与日期，不确定就标注复核 |
| **许可证干净** | 本项目 MIT；工具各自许可证单独列明，用户自行确认 |

### 与对标项目的对比

| 维度 | project-nomad | offline-survival-cn |
|---|---|---|
| 语言场景 | 英文 / 末世求生语境 | 中文 / 国内应急流程 |
| 应急电话 | 海外号码 | 国内 110/119/120 + 地方应急 |
| 地图方案 | 国际方案 | 国内可用的离线地图 |
| 本地 AI | 支持 | 支持，按 8GB 显存 / 16GB 内存档位给配置 |
| 打包方式 | 镜像 | 目录 / U 盘 |

---

## Quick Start

```bash
git clone https://github.com/Youjin-Pixe/offline-survival-cn
cd offline-survival-cn
node scripts/build.js --target E:/survival-pack
```

完成后 `E:/survival-pack` 即为可用离线包。**拔掉网线**验证：

1. 打开 `index.html` —— 知识库可查
2. 启动本地 AI —— 断网能问答
3. 打开离线地图 —— 可缩放定位

### U 盘建议

- **格式**：建议 exFAT（支持大文件、跨平台）
- **容量**：纯知识 + 工具指引约 1 MB 量级；带模型可达数 GB
- **实际体积**：以 `build.js` 输出的体积报告为准

### 其他命令

```bash
node scripts/build.js --target E:/survival-pack --clean   # 清空旧产物后重新打包
node scripts/check.js                                       # 仓库自检
node scripts/check.js --json                                # 输出 JSON 结果
```

> **打包全程不联网、不下载任何资源、不修改源目录。**
> 工具二进制**不打进包**（许可证风险），`build.js` 会在目标目录生成 `tools/DOWNLOADS.md` 下载指引。

---

## Modules

> 共 **12** 个模块，**15** 篇知识文档，**18** 个工具指引。
> ⚠️ 知识文档中 **6 篇已核实，9 篇标「需专业人员复核」**——详见各文档的「核实状态」章节。

### 急救与医疗

- **心肺复苏** — 成人 CPR 步骤与 AED 使用，附卫健委与红十字会来源
- **创伤急救** — 直接压迫止血、止血带七条要点、骨折固定八条原则
- **烧烫伤处理** — 「冲、脱、泡、盖、送」五步与禁忌清单
- **气道异物梗阻** — 2026 年更新版「背5冲5」，含婴儿与孕妇分型

### 自然灾害

- **地震应急** — 避险原则、应急避难场所官方平台、震后处置
- **洪水台风** — 官方预警查询入口、转移时机与物资
- **火灾逃生** — 火场处置原则与已核实的一氧化碳防范要点

### 户外与求生

- **户外迷路** — 停止、定位、求救与离线地图用法
- **户外缺水** — 饮水安全与脱水处置
- **户外失温** — 识别、保温与求助判断
- **雷击避险** — 避险原则与雷击后处置

### 备灾与物资

- **家庭备灾清单** — 物资分类框架、有效期管理、分层存放
- **断电照明方案** — 照明、充电、取暖安全（含一氧化碳防范）
- **重要文档备份** — 证件、药品清单、纸质紧急联系人卡

### 应急流程

- **应急电话与报警话术** — 国内号码、受理范围、报警怎么说

### 离线工具

- **离线地图** — QGIS、Organic Maps、OsmAnd
- **离线文档** — SumatraPDF、LibreOffice、Calibre
- **便携工具集** — 7-Zip、Notepad++、Rufus、Ventoy、llama.cpp、Ollama、Jan
- **离线通信** — Meshenger、Briar、Meshtastic
- **离线翻译** — GoldenDict-ng、Argos Translate

### 本地智能

- **本地 AI 断网问答** — 模型档位、配置模板、应急场景 prompt

### 构建

- **一键打包脚本** — `build.js` 产出可用目录，`check.js` 校验仓库，`manifest.json` 登记模块

---

## Tool Licenses

**本项目自身为 MIT 许可。** 本项目引用、介绍的第三方工具**各自遵循其许可证**，用户自行确认合规。

👉 **完整清单见 [tools/LICENSES.md](tools/LICENSES.md)**

要点：

- 本项目不打包任何第三方二进制。工具需用户自行从官方地址下载。
- OsmAnd 标记为「需自行下载」—— 混合许可（GPL-3.0 代码 + CC-BY-NC-ND 美术资源），再分发官方二进制有风险。
- 7-Zip 允许再分发，但必须随包附带 `license.txt` 全文。
- LibreOffice 许可证存在双口径 —— 官网声明 MPL-2.0，GitHub API 返回 GPL-3.0，项目以官网为准。
- Argos Translate 的语言模型包与 GoldenDict-ng 的词典文件，许可需逐个核实。
- 本地 AI 模型的许可必须单独确认。

---

## Local AI

⚠️ **本地 AI 不是医疗建议来源，它的输出可能是错的。**
合理用途只有一个：**在断网时帮你检索、汇总本项目已有的知识文档，并附原文出处供你核对。**

| 档位 | 显存 / 内存要求 | 适用 | 模型体积（磁盘） | 核实状态 |
|---|---|---|---|---|
| 入门 | 4GB 显存，**或** 8GB 内存（纯 CPU） | 纯文本问答 | 约 1.5–2.5 GB（Q4 量化） | ⚠️ 经验估算，**需实测** |
| 标准 | 8GB 显存 / 16GB 内存 | 应急知识检索（本项目推荐档） | 约 5–6 GB（Q4 量化） | ⚠️ 经验估算，**需实测** |
| 增强 | 16GB 显存 | 长上下文、图文理解 | 约 10–20 GB | ⚠️ 经验估算，**需实测** |

> **⚠️ 上表体积与硬件门槛是经验估算，未经本项目实测。**
> 选型前请查阅**模型官方模型卡**确认参数量、量化版本、上下文长度与许可条款。
> **本项目不随包分发任何模型文件。**

**选型要点**（按顺序判断）：许可证 → 中文能力 → 参数量与量化 → 上下文长度 → 是否支持纯 CPU。

**配置与 prompt**：

- [`local-ai/config/system-prompt.txt`](local-ai/config/system-prompt.txt) —— **必须原样使用**，含「不得编造」「必须给出来源」「不确定就说不知道」三条硬约束
- [`local-ai/config/params.json`](local-ai/config/params.json) —— 采样参数建议值
- [`local-ai/prompts/`](local-ai/prompts/) —— 症状定位、报警整理、物资查询

**推理运行时**：llama.cpp（MIT，体积小、纯 CPU 友好）、Ollama（MIT，1.77 GB，更易上手）、Jan（Apache-2.0，图形界面）。

---

## Contributing

**欢迎贡献，尤其是这三类：**

1. **🔴 补全未核实的知识文档** —— 9 篇文档标「需专业人员复核」，用浏览器人工访问官方页面读正文后提交 PR。**这是最有价值的贡献。**
2. **🔴 贡献 `docs/assets/demo.gif`** —— 真实断网环境录屏，见 [docs/assets/README.md](docs/assets/README.md)
3. **🟡 新增模块/工具** —— 按模板填写，登记许可证

**提交前请跑**：

```bash
node scripts/check.js
```

**必须全绿才能提交。** 详见 [CONTRIBUTING.md](CONTRIBUTING.md)。

> **如果你是有资质的医疗/急救/应急专业人员**，欢迎直接修正知识文档。
> **错误的应急信息可能致命，纠错是最高优先级的贡献。**

---

## License & Disclaimer

**本项目自身：MIT** —— 见 [LICENSE](LICENSE)

**第三方工具：各自许可证** —— 见 [tools/LICENSES.md](tools/LICENSES.md)

**免责声明** —— 见 [DISCLAIMER.md](DISCLAIMER.md)

要点重申：

- 本项目按「现状」提供，**不提供任何担保**
- **不能替代专业医疗、专业救援或任何政府应急服务**
- 急救内容仅为公开权威资料的整理与索引
- 本地 AI 的输出不作为任何决策依据
- 作者与贡献者不是你的医生、救援人员或顾问

---

## FAQ

**Q：为什么不直接用 project-nomad？**
A：它是英文/末日语境，国内应急流程、电话、地图方案不匹配。本项目做中文场景。

**Q：打包后多大？**
A：取决于本地 AI 模型档位。纯知识 + 工具指引约 1 MB 量级；带模型可达数 GB。`build.js` 会输出体积报告。

**Q：U 盘需要什么格式？**
A：建议 exFAT（支持大文件、跨平台）。

**Q：知识内容可信吗？**
A：每条标注来源与核实日期。**但请注意：15 篇知识文档中 9 篇标「需专业人员复核」**——关键处置内容未能从权威页面读到原文。紧急情况以专业机构指引为准。详见 [DISCLAIMER.md](DISCLAIMER.md)。

**Q：为什么这么多文档标「需专业人员复核」？**
A：本项目把「不编造急救/医疗/灾害数据」视为唯一红线。中国地震局与应急管理部的科普正文分别以脚本加载和微信公众号形式发布，本次未能取得文字内容。**我们宁可留空并标注，也不凭记忆填写——错误的应急指引会害死人。** 各文档的「核实状态」章节给出了具体补救步骤。

**Q：为什么不打包工具二进制？**
A：许可证风险。GPL 要求随包附许可证与源码途径，混合许可更复杂；镜像旧版本还有安全问题。**用户从官方渠道下载最新版本更安全。**

**Q：本地 AI 能不能用于医疗决策？**
A：**不能。** 它会产生看似合理但完全错误的内容（幻觉）。它的唯一用途是检索与汇总本项目已有文档，并附出处供你核对。

---

## 目录结构

```
offline-survival-cn/
├─ README.md
├─ LICENSE                    # MIT（本项目自身）
├─ DISCLAIMER.md              # 必读
├─ CONTRIBUTING.md
├─ docs/
│  ├─ assets/                 # demo.gif 与录制说明
│  └─ scenarios.md            # 典型使用场景
├─ knowledge/                 # 应急知识（15 篇）
│  ├─ README.md               # 索引
│  ├─ _TEMPLATE/KNOWLEDGE.md
│  ├─ first-aid/              # 急救（4）
│  ├─ disaster/               # 灾害（3）
│  ├─ emergency-contacts/     # 应急电话（1）
│  ├─ wilderness/             # 户外（4）
│  └─ preparedness/           # 备灾（3）
├─ tools/                     # 离线工具（17 个）
│  ├─ _TEMPLATE/TOOL.md
│  ├─ maps/                   # 3
│  ├─ documents/              # 3
│  ├─ utilities/              # 6
│  ├─ communication/          # 3
│  ├─ translation/            # 2
│  └─ LICENSES.md             # 必填
├─ local-ai/
│  ├─ README.md
│  ├─ config/
│  └─ prompts/
├─ scripts/
│  ├─ build.js
│  ├─ check.js
│  └─ manifest.json
└─ data/
   ├─ sources.json
   └─ contacts.json
```

---

**最后更新：2026-12-13** · **核实日期：2026-12-13**

> 记住：断网时这份资料可能有用，但**有信号时，专业电话永远优先**。
> 最好的准备，是提前拿到急救培训证书，并**今晚就做一张纸质应急卡**。
