---
name: Jan
category: 实用工具
license: Apache-2.0
redistributable: 允许再分发
source: https://jan.ai/
offline_capable: 完全离线
size: 571.7 MB（Windows x64 setup）
platform: 跨平台
verified_date: 2026-12-13
---

# Jan

## 解决什么问题

断网时用**图形界面**跑本地 AI 模型。官方自述「an open source alternative to ChatGPT that runs 100% offline on your computer」——双击即用，不用敲命令，是不熟悉命令行的人跑本地 AI 的选择。

## 离线可用性

**完全离线，但必须预置模型**。

- 离线可用：模型加载、对话、模型管理、导出
- 需联网：**下载模型**、检查更新
- **模型文件必须提前下载好**，程序本身不含模型

## 安装与配置

1. 在有网络时访问 https://jan.ai/ 或 GitHub Releases
2. 下载对应平台安装包（Windows x64 setup 实测 571.7 MB）
3. 安装到本机
4. **在有网时下载模型文件**并放入 Jan 的模型目录
5. 在设置里配置系统提示词（用 `local-ai/config/system-prompt.txt` 的内容）
6. **离线验证**：拔网线 → 启动 Jan → 选模型 → 提问 → 确认能生成且不报网络错误

> 实测体积（核实日期 2026-12-13，来源 GitHub Release v0.8.8 资产）：
> - Windows x64 setup：571.7 MB
> - Windows arm64 setup：335.6 MB
> - macOS universal dmg：115.9 MB
> - Linux deb：1.06 GB
> 
> **注意**：Release 说明提到 Windows 版对非英文用户名有已知问题（已在 v0.8.8 修复）。

## 使用方法

**场景一：图形界面问答**
启动 Jan → 选模型 → 输入 `local-ai/prompts/symptom-lookup.md` 的问题 → 核对返回的文档路径。

**场景二：换模型**
设置 → 模型 → 切换不同档位的模型 → 界面直接操作，不用命令行。

**场景三：把模型放在移动硬盘**
模型目录指向移动硬盘 → 换机器时不用重新下载（**需自行确认各版本是否支持改模型目录**）。

## 已知限制

1. **安装包体积大（571.7 MB）**，加上模型（数 GB），U 盘压力很大。
2. **模型必须联网预下载**，离线环境下载不了。
3. **Windows 版历史上有非英文用户名问题**（v0.8.8 已修复）。中文用户名用户请确认使用 v0.8.8 或更新版本。
4. **不同平台体积差异极大**（115.9 MB 至 1.06 GB），选包时注意。
5. **模型许可证必须单独确认**，见 `local-ai/README.md`。
6. **显存/内存需求本次未核实官方数值**，需自行实测。
7. 图形界面启动通常比命令行慢，应急时刻可能更想用 llama.cpp。

## 许可证与来源

- **许可证**：Apache-2.0（仓库 `LICENSE` 文件 728 B 原文为 Apache License, Version 2.0，Copyright 2025 Menlo Research；GitHub API 的 `license` 字段为 `NOASSERTION`，以 LICENSE 原文为准，核实日期 2026-12-13）
- **署名要求（LICENSE 原文）**：
  > "Attribution is requested in user-facing documentation and materials"
- **允许再分发**：是。Apache-2.0 允许再分发，条件是**保留 LICENSE 与 NOTICE**，并在面向用户的文档中署名。
- **⚠️ 模型文件不在本许可范围内**，每个模型的许可证必须单独确认。
- **官方地址**：https://jan.ai/ （及 GitHub Releases）
- **核实页面**：`https://api.github.com/repos/janhq/jan`；仓库 `LICENSE`；该仓库 Releases（体积来源）
- 本项目**不打包程序二进制，也不提供任何模型文件**。已在 `tools/LICENSES.md` 登记。
