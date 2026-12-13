---
name: llama.cpp
category: 实用工具
license: MIT
redistributable: 允许再分发
source: https://github.com/ggml-org/llama.cpp/releases
offline_capable: 完全离线
size: 需实测
platform: 跨平台
verified_date: 2026-12-13
---

# llama.cpp

## 解决什么问题

断网时在本机跑本地 AI 模型的推理引擎。MIT 许可、跨平台、支持纯 CPU 推理——**没有独显的机器也能跑**，是本项目入门档（4GB 显存或 8GB 内存）的实现基础。

## 离线可用性

**完全离线，但必须预置模型文件**。

- 离线可用：模型加载、推理生成、命令行交互、HTTP 本地服务
- 需联网：**下载模型**（`huggingface-cli` 或浏览器），以及首次下载推理二进制
- **模型文件（GGUF）必须提前放好**，程序本身不含任何模型

## 安装与配置

1. 在有网络时访问 https://github.com/ggml-org/llama.cpp/releases
2. 下载对应平台的预编译二进制（**实际二进制在 nightly build 标签下**，正式 Release 页只含 `nightly-tag.txt`）
3. 解压到 U 盘的 `tools/llamacpp/`
4. **把 GGUF 模型文件放到 U 盘**（如 Qwen3-8B 或 Qwen2.5-7B-Instruct 的 Q4_K_M 量化版）
5. 用本项目的系统提示词启动：
   ```bash
   ./llama-server -m model.gguf -c 8192 \
     --system-prompt-file local-ai/config/system-prompt.txt
   ```
6. **离线验证**：拔网线 → 启动服务 → 打开本地页面 → 提问 → 确认能生成且不报网络错误

> 体积：**需实测**。Release 页仅含 `nightly-tag.txt`（7 B），实际二进制在 nightly build（b12977）标签下，本次未读到具体体积。

## 使用方法

**场景一：断网检索知识库**
启动 `llama-server` → 浏览器开 `localhost` 页面 → 按 `local-ai/prompts/symptom-lookup.md` 提问 → 核对它给出的文档路径。

**场景二：命令行快速问答**
`./llama-cli -m model.gguf -p "..."` → 直接出结果，适合脚本化调用。

**场景三：作为本地服务给其他工具用**
跑起 HTTP 服务 → 本项目的 `index.html` 或其他前端可调用它。

## 已知限制

1. **不自带模型**，没有 GGUF 文件就完全无用。模型体积（数 GB）远大于程序本身。
2. **正式 Release 页找不到二进制**，要去 nightly build 标签。nightly 版本稳定性不如正式版。
3. **纯 CPU 推理很慢**。入门档在 8GB 内存机器上生成速度可能只有个位数 token/秒，**应急场景下要能忍受等待**。
4. **模型许可证必须单独确认**。见 `local-ai/README.md` 的选型要点。
5. **显存/内存需求本次未核实官方数值**，需按具体模型与量化自行实测。
6. 命令行操作有门槛，不熟悉的人可能起不来。图形化方案见 `local-ai/README.md` 的部署方式对比。

## 许可证与来源

- **许可证**：MIT（GitHub `ggml-org/llama.cpp` 的 `license.spdx_id = MIT`，stars 139,094，核实日期 2026-12-13）
- **允许再分发**：是。MIT 允许再分发，条件是保留版权与许可声明。
- **⚠️ 模型文件不在本许可范围内**，每个模型的许可证必须单独确认。
- **官方下载**：https://github.com/ggml-org/llama.cpp/releases
- **核实页面**：`https://api.github.com/repos/ggml-org/llama.cpp`；该仓库 Releases（仅含 `nightly-tag.txt`，体积需实测）
- 本项目**不打包推理二进制，也不提供任何模型文件**。已在 `tools/LICENSES.md` 登记。
