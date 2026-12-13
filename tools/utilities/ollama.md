---
name: Ollama
category: 实用工具
license: MIT
redistributable: 允许再分发
source: https://ollama.com
offline_capable: 完全离线
size: 1.77 GB（Windows amd64 zip）
platform: 跨平台
verified_date: 2026-12-13
---

# Ollama

## 解决什么问题

断网时跑本地 AI 模型的推理运行时。比 llama.cpp 更好上手——一条命令拉模型、一条命令起服务，模型管理不用手动搬文件。

## 离线可用性

**完全离线，但必须预置模型**。

- 离线可用：模型加载、推理、本地 HTTP 服务、模型切换
- 需联网：**`ollama pull` 拉模型必须联网**。模型必须提前下载到本地
- 离线时不要执行 `ollama pull`，会卡住

## 安装与配置

1. 在有网络时访问 https://ollama.com 或 GitHub Releases
2. 下载对应平台的包（Windows amd64 zip 实测 1,770,695,005 B ≈ 1.77 GB）
3. 安装或解压到 U 盘/移动硬盘
4. **在有网时拉好模型**：
   ```bash
   ollama pull qwen3:8b
   ```
5. **确认模型已落盘**（模型目录在本地，不是 U 盘的话要注意空间）
6. 启动服务并配系统提示词：
   ```bash
   ollama serve
   ```
7. **离线验证**：拔网线 → `ollama run qwen3:8b` → 提问 → 确认能生成

> 实测体积（核实日期 2026-12-13，来源 GitHub Release v0.40.22 资产）：
> - **Windows amd64 zip：1,770,695,005 B（1.77 GB）**
> - OllamaSetup.exe：2,044,830,112 B（2.04 GB）
> - Windows arm64 zip：463.8 MB

## 使用方法

**场景一：断网问答**
`ollama run qwen3:8b` → 输入 `local-ai/prompts/symptom-lookup.md` 里的问题 → 核对返回的文档路径。

**场景二：起本地服务给前端调用**
`ollama serve` → 本地端口可用 → `index.html` 或其他前端调用它。

**场景三：切换不同档位模型**
`ollama run <模型名>` → 按机器性能换模型。

## 已知限制

1. **程序体积大（1.77 GB）**，远大于 llama.cpp。加上模型（数 GB），U 盘空间压力很大。**体积紧张时优先考虑 llama.cpp。**
2. **模型必须联网预拉**，离线环境拉不了。
3. **模型默认存系统盘用户目录**，不一定跟着 U 盘走。多台机器使用同一 U 盘时，每台都要重新拉模型——**这一点在「U 盘即插即跑」场景下是硬伤**。
4. **模型许可证必须单独确认**，见 `local-ai/README.md`。
5. **显存/内存需求本次未核实官方数值**，需按具体模型与量化自行实测。
6. Windows arm64 版本体积（463.8 MB）明显小于 amd64（1.77 GB），按架构选。

## 许可证与来源

- **许可证**：MIT（GitHub `ollama/ollama` 的 `license.spdx_id = MIT`，stars 190,078，核实日期 2026-12-13）
- **允许再分发**：是。MIT 允许再分发，条件是保留版权与许可声明。
- **⚠️ 模型文件不在本许可范围内**，每个模型的许可证必须单独确认。
- **官方地址**：https://ollama.com （及 GitHub Releases）
- **核实页面**：`https://api.github.com/repos/ollama/ollama`；该仓库 Releases（体积来源）
- 本项目**不打包推理二进制，也不提供任何模型文件**。已在 `tools/LICENSES.md` 登记。
