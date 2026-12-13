---
name: Notepad++
category: 实用工具
license: GPL-3.0
redistributable: 允许再分发
source: https://notepad-plus-plus.org/
offline_capable: 完全离线
size: 8.37 MB（x64 便携版 zip）
platform: Windows
verified_date: 2026-12-13
---

# Notepad++

## 解决什么问题

断网时快速打开、改写纯文本文件：配置文件、JSON 数据、日志、清单。体积小、启动快、支持大文件，是断网时改配置和看数据最省事的工具。

## 离线可用性

**完全离线**。

- 离线可用：打开/编辑纯文本、语法高亮、搜索替换（含正则）、多标签、大文件、多编码
- 需联网：插件管理器下载插件、检查更新（可关闭）
- 官方提供**便携版 zip**，不写注册表，适合放 U 盘

## 安装与配置

1. 在有网络时访问 https://notepad-plus-plus.org/ （或 GitHub Releases）
2. 下载 **x64 便携版 zip**（实测 8,369,720 B ≈ 8.37 MB）
3. 解压到 U 盘的 `tools/notepadpp/` 目录
4. 双击 `notepad++.exe` 即用
5. **离线验证**：拔网线 → 打开 `data/contacts.json` → 确认能正常显示中文与语法高亮

> 实测体积（核实日期 2026-12-13，来源 GitHub Release v8.9.9.1 资产）：
> - x64 安装包：7,048,536 B（7.05 MB）
> - x64 MSI：7,933,952 B（7.93 MB）
> - **x64 便携 zip：8,369,720 B（8.37 MB）**
> - x64 便携 minimalist 7z：**4,089,162 B（4.09 MB）**（最省空间）
> 
> Release 附带 SHA256 校验文件，下载后可校验完整性。

## 使用方法

**场景一：改本地 AI 配置**
打开 `local-ai/config/params.json` → 改 `context_size` → 保存 → 重启推理运行时。

**场景二：查应急电话数据**
打开 `data/contacts.json` → Ctrl+F 搜号码或名称 → 直接看结构化数据。

**场景三：看大日志文件**
打开几十 MB 的系统日志 → 不卡 → 正则搜索定位异常行。

## 已知限制

1. **仅支持 Windows**，macOS / Linux 无官方版本。
2. **只能处理纯文本**，不能打开 `.docx` / `.pdf` / `.xlsx`。那几类用 LibreOffice 或 SumatraPDF。
3. **插件需联网下载**，离线环境无法临时装插件——需要的插件必须提前装好。
4. 编辑 JSON / 配置文件时**没有语法校验**，写错不会提示。改完建议用对应程序验证能否加载。
5. GitHub API 的 `license` 字段为 `NOASSERTION`，许可证以仓库 `LICENSE` 文件原文（GPL v3）为准。

## 许可证与来源

- **许可证**：GPL-3.0（仓库 `LICENSE` 文件 35,500 B 原文为 GNU GPL v3："either version 3 of the License, or (at your option) any later version"；GitHub API 的 `license` 字段为 `NOASSERTION`，以 LICENSE 原文为准，核实日期 2026-12-13）
- **允许再分发**：是。GPL-3.0 允许再分发二进制，条件是**随包附带许可证全文并提供源码获取途径**。
- **官方地址**：https://notepad-plus-plus.org/
- **核实页面**：`https://api.github.com/repos/notepad-plus-plus/notepad-plus-plus`；仓库 `LICENSE`；`https://api.github.com/repos/notepad-plus-plus/notepad-plus-plus/releases/latest`（体积数值来源）
- 本项目**不打包二进制**，用户自行下载。已在 `tools/LICENSES.md` 登记。
