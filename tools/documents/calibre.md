---
name: Calibre
category: 文档
license: GPL-3.0
redistributable: 允许再分发
source: https://calibre-ebook.com/download
offline_capable: 完全离线
size: 264.5 MB（Windows 便携版）
platform: 跨平台
verified_date: 2026-12-13
---

# Calibre

## 解决什么问题

断网时管理本地电子书与文档库：格式互转、批量整理、全文检索。把一堆杂乱的应急手册 PDF / ePub / MOBI 统一成可搜索的本地书库，出事时能秒搜关键词。

## 离线可用性

**完全离线**。

- 离线可用：书库管理、格式转换（PDF/ePub/MOBI/AZW3/DOCX 等）、全文检索、批量改元数据、导出、阅读
- 需联网：获取书籍封面与元数据、新闻下载、插件更新
- **离线检索是核心价值**：书库建立后，断网也能对全部文档做全文搜索

## 安装与配置

1. 在有网络时访问 https://calibre-ebook.com/download
2. Windows 建议下载**便携版** `calibre-portable-installer-*.exe`（实测 **264,527,112 B ≈ 264.5 MB**），装到 U 盘或移动硬盘
3. 启动后新建书库，**把书库目录设在 U 盘/移动硬盘上**（不要放系统盘）
4. 批量导入应急手册、说明书、药品说明书扫描件
5. **离线验证**：拔网线 → 打开书库 → 用搜索框搜一个关键词 → 确认能搜到结果

> 实测体积（核实日期 2026-12-13，来源 GitHub Release v9.20.0 资产）：
> - Windows 64 MSI：296,718,336 B（296.7 MB）
> - **Windows 便携版：264,527,112 B（264.5 MB）**
> - Windows ARM64 MSI：269,877,248 B（269.9 MB）

## 使用方法

**场景一：断网搜手册**
打开书库 → 搜索框输入关键词（如「止血」「中暑」）→ 结果按相关度列出 → 点开原文。

**场景二：格式转换**
手里只有某格式的文档，设备读不了 → 选中 → 转换书籍 → 选目标格式 → 导出。

**场景三：整理药品说明书**
把家里所有药品说明书扫描成 PDF 导入 → 统一加标签 → 需要时按药名检索。

## 已知限制

1. **体积大（264.5 MB 便携版）**，且**书库本身还要占空间**。U 盘容量紧张时慎选。
2. **书库放 U 盘上有速度与寿命代价**：U 盘随机读写慢，大书库首次打开与全文索引可能很慢；频繁写入会消耗闪存寿命。
3. **全文检索质量取决于文档质量**：扫描件 PDF 若无文字层，Calibre 搜不到内容（只能搜到文件名）。扫描件需事先做 OCR。
4. 联网抓取元数据/封面的功能离线不可用，会导致书籍信息不完整——不影响阅读与检索。

## 许可证与来源

- **许可证**：GPL-3.0（GitHub `kovidgoyal/calibre` 的 `license.spdx_id = GPL-3.0`，stars 26,714，核实日期 2026-12-13）
- **允许再分发**：是。GPL-3.0 允许再分发二进制，条件是**随包附带许可证全文并提供源码获取途径**。
- **官方下载**：https://calibre-ebook.com/download （官网提供各平台与便携版入口，并提供安装包签名）
- **核实页面**：`https://api.github.com/repos/kovidgoyal/calibre`；`https://api.github.com/repos/kovidgoyal/calibre/releases/latest`（体积数值读自 Release v9.20.0 资产列表）
- 本项目**不打包二进制**，用户自行下载。已在 `tools/LICENSES.md` 登记。
