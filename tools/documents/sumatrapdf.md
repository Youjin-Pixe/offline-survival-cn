---
name: SumatraPDF
category: 文档
license: GPL-3.0
redistributable: 允许再分发
source: https://www.sumatrapdfreader.org/download-free-pdf-viewer
offline_capable: 完全离线
size: 9.57 MB（64 位便携版）
platform: Windows/macOS/Linux
verified_date: 2026-12-13
---

# SumatraPDF

## 解决什么问题

断网时打开本项目打包出的知识文档。**官方明确提供「Portable = single .exe for USB drives; no registry writes」的便携版**——单个 exe，不写注册表，直接放 U 盘双击即用，是离线包最合适的 PDF 阅读器。

## 离线可用性

**完全离线**。

- 离线可用：打开 PDF / ePub / MOBI / CHM / DjVu / XPS / CBZ / CBR，缩放、搜索、书签、打印
- 需联网：检查更新（可关闭）
- 便携版不写注册表、不需安装、不需运行库

## 安装与配置

1. 在有网络时访问 https://www.sumatrapdfreader.org/download-free-pdf-viewer
2. 下载 **64 位便携版 zip**（官网标注体积 **9.57 MB**）
3. 解压到 U 盘的 `tools/sumatrapdf/` 目录
4. 双击 `SumatraPDF.exe` 即可使用
5. **离线验证**：拔网线 → 双击 exe → 打开一篇知识文档 PDF → 确认能正常显示与搜索

> 官网实测体积（核实日期 2026-12-13）：
> - 64 位：安装包 10.56 MB / **便携 zip 9.57 MB**
> - ARM64：安装包 9.87 MB / 便携 zip 8.89 MB
> - 32 位：安装包 9.75 MB / 便携 zip 8.94 MB

## 使用方法

**场景一：查应急知识**
打开本项目打包的 PDF 知识文档 → Ctrl+F 搜索关键词 → 快速定位章节。

**场景二：看扫描版证件/图纸**
离线查看事先扫描存档的证件、房屋图纸、保险单。

**场景三：读电子书格式的应急手册**
支持 ePub / MOBI，可离线读提前准备的手册。

## 已知限制

1. **只有阅读功能，没有编辑/注释/表单填写能力**。要编辑 PDF 用 LibreOffice（见 `tools/documents/libreoffice.md`）。
2. **官方 GitHub Release 页资产为空**，实际二进制在官网 `/dl/rel/` 路径下——不要去 GitHub Releases 找。
3. Windows 为主，macOS / Linux 版本功能与体积可能有差异（本次未核实这两个平台的体积）。
4. 默认可能开启更新检查，离线环境建议在设置里关闭。

## 许可证与来源

- **许可证**：GPL-3.0（GitHub `sumatrapdfreader/sumatrapdf` 的 `license.spdx_id = GPL-3.0`，stars 18,206，核实日期 2026-12-13）
- **允许再分发**：是。GPL-3.0 允许再分发二进制，条件是**随包附带许可证全文并提供源码获取途径**。
- **官方下载**：https://www.sumatrapdfreader.org/download-free-pdf-viewer
- **核实页面**：`https://api.github.com/repos/sumatrapdfreader/sumatrapdf`；官网下载页（体积数值与便携版说明均读自该页原文）
- 本项目**不打包二进制**（`build.js` 只复制文档），用户自行下载。已在 `tools/LICENSES.md` 登记。
