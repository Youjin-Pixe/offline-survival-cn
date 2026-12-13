---
name: Argos Translate
category: 翻译
license: MIT
redistributable: 允许再分发
source: https://github.com/argosopentech/argos-translate/releases
offline_capable: 完全离线
size: 192.9 MB（macOS app zip）
platform: macOS/Windows/Linux
verified_date: 2026-12-13
---

# Argos Translate

## 解决什么问题

断网时**整句翻译**。与 GoldenDict-ng 查单词不同，Argos Translate 做的是句子级机器翻译——看外文说明书、读外国机构的灾情通报、跟外籍人员沟通，都用得上。

## 离线可用性

**完全离线，但必须预置语言模型包**。

- 离线可用：整句翻译、文档翻译（依赖已下载的模型包）
- 需联网：下载语言模型包、PyPI 安装
- **模型包必须提前下载**，没下模型程序什么也翻译不了

## 安装与配置

1. 在有网络时访问 https://github.com/argosopentech/argos-translate/releases （或 PyPI）
2. macOS 可下 `argostranslate.app.zip`（实测 192,859,758 B ≈ 192.9 MB）；其他平台走 Python 安装
3. **下载所需语言对的模型包**（`.argosmodel` 文件），这是关键一步
4. 把模型包放到固定目录，配置程序指向它
5. **离线验证**：拔网线 → 启动 → 选语言对 → 输入一句外文 → 确认能出译文

> 实测体积（核实日期 2026-12-13，来源 GitHub Release v1.4.0）：
> - `argostranslate.app.zip`：192,859,758 B（192.9 MB），**macOS，2021 年发布，已较旧**
> 
> **注意**：该 Release 资产较旧（2021 年），其他平台的最新版本本次未核实体积。Python 方式安装的体积需实测。

## 使用方法

**场景一：读外文设备说明书**
整段外文 → 选中 → 翻译 → 理解操作步骤（**涉及安全操作的说明，务必对照原文核实关键数值**）。

**场景二：看外国机构灾情通报**
断网时若能收到外文通报 → 翻译了解大致情况 → **不作为决策依据**。

**场景三：与外籍人员沟通**
写中文 → 译成对方语言 → 对方写回复 → 译回中文。比划手快不了多少，但准确。

## 已知限制

1. **⚠️ 语言模型包许可未核实。** 程序是 MIT，但**各 `.argosmodel` 模型包有独立许可，本次未逐包核实**。下载和再分发任何模型包前，**必须逐个确认其许可条款**。这是本工具最大的不确定项。
2. **机器翻译会出错**，医疗、安全、数值相关的译文**不可直接采信**。关键数字必须回原文核对。
3. **Release 资产较旧（2021 年 macOS 包）**，功能可能落后于当前 PyPI 版本。
4. **非 macOS 平台需 Python 环境**，不符合本项目「解压即用、不装运行库」的目标——这是它相对其他工具的明显劣势。
5. **离线不下载模型就完全无用**，模型包体积需按语言对数量累加。

## 许可证与来源

- **许可证**：MIT（GitHub `argosopentech/argos-translate` 的 `license.spdx_id = MIT`，stars 6,730，description "Open-source offline translation library written in Python"，核实日期 2026-12-13）
- **允许再分发**：**程序**是——MIT 允许再分发，条件是保留版权与许可声明。
- **⚠️ 语言模型包：未核实**，须逐包确认许可。**本项目不打包、不推荐任何模型包。**
- **官方下载**：https://github.com/argosopentech/argos-translate/releases （及 PyPI）
- **核实页面**：`https://api.github.com/repos/argosopentech/argos-translate`；该仓库 Releases（体积来源）
- 本项目**不打包程序二进制，也不提供任何模型包**。已在 `tools/LICENSES.md` 登记，模型许可标注为「需自行核实」。
