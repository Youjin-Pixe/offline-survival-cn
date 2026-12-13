---
name: GoldenDict-ng
category: 翻译
license: GPL-3.0
redistributable: 允许再分发
source: https://github.com/xiaoyifang/goldendict-ng/releases
offline_capable: 完全离线
size: 9.04 MB（Windows exe-only）
platform: Windows/macOS/Linux
verified_date: 2026-12-13
---

# GoldenDict-ng

## 解决什么问题

断网时查词典。**主程序很小（最小 9.04 MB），真正的体积在词典文件上**——词典要提前下好，之后完全离线可查。

## 离线可用性

**完全离线，但必须预置词典文件**。

- 离线可用：查词、划词、取词、多词典并行检索、发音（本地音频文件）
- 需联网：**在线词典源不可用**。断网时只有本地词典能查
- **词典文件需自行下载并放入指定目录**，这是使用前提

## 安装与配置

1. 在有网络时访问 https://github.com/xiaoyifang/goldendict-ng/releases
2. 下载 Windows **exe-only 版**（实测 9,037,824 B ≈ 9.04 MB，体积最小）
3. 解压到 U 盘的 `tools/goldendict/`
4. **另行下载词典文件**并放入词典目录
5. 启动程序 → 编辑 → 词典 → 添加词典目录 → 扫描
6. **离线验证**：拔网线 → 启动 → 输入一个词 → 确认能查到释义

> 实测体积（核实日期 2026-12-13，来源 GitHub Release v26.11.2 资产）：
> - Windows 安装包：156,394,209 B（156.4 MB）
> - Windows .7z：151,696,158 B（151.7 MB）
> - **Windows exe-only：9,037,824 B（9.04 MB）**（最小体积，推荐离线包使用）
> - macOS arm64 dmg：157,787,196 B（157.8 MB）

## 使用方法

**场景一：查外文药品说明书**
说明书上有外文术语 → 划词取词 → 看中文释义。

**场景二：查设备手册术语**
进口设备的手册里有不认识的专业词 → 查词典 → 理解操作含义。

**场景三：多词典对照**
同时配置多部词典 → 一次查询看多方释义 → 避免单一词典的偏差。

## 已知限制

1. **主程序不含任何词典**。没下词典就只是个空壳。
2. **词典文件的许可证需单独核实**。不同词典（尤其商业词典的电子版）许可差异很大，部分明确禁止再分发。**本项目不提供也不推荐任何具体词典文件。**
3. **词典体积通常远大于主程序**，大词典可达数百 MB 至数 GB，U 盘容量要算进去。
4. **在线词典源在断网时全部失效**，只有本地词典可用。
5. 完整安装包体积大（156 MB）但 exe-only 版只有 9.04 MB——**离线包用 exe-only 版即可**。
6. 划词取词功能在部分程序上可能失效，取决于目标程序的权限设置。

## 许可证与来源

- **许可证**：GPL-3.0（仓库 `LICENSE.txt` 35,727 B 原文为 GNU GPL v3，Copyright 2008–2012 Konstantin Isakov；GitHub API 的 `license` 字段为 `NOASSERTION`，以 LICENSE.txt 原文为准，核实日期 2026-12-13）
- **允许再分发**：是。GPL-3.0 允许再分发**程序**二进制，条件是**随包附带许可证全文并提供源码获取途径**。
- **词典文件不在本许可范围内**，每个词典的许可证必须单独确认。
- **官方下载**：https://github.com/xiaoyifang/goldendict-ng/releases
- **核实页面**：`https://api.github.com/repos/xiaoyifang/goldendict-ng`；仓库 `LICENSE.txt`；该仓库 Releases（体积来源）
- 本项目**不打包程序二进制，也不提供任何词典文件**。已在 `tools/LICENSES.md` 登记。
