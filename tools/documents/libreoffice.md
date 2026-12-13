---
name: LibreOffice
category: 文档
license: MPL-2.0
redistributable: 允许再分发
source: https://www.libreoffice.org/download/
offline_capable: 完全离线
size: 359 MB（Windows x86-64 MSI）
platform: 跨平台
verified_date: 2026-12-13
---

# LibreOffice

## 解决什么问题

断网时仍然能写、能改、能算。写应急情况记录、算物资数量、改表格清单、把文档转 PDF 打印——停电断网时手上有工具能处理文档，不至于只能拿纸笔。

## 离线可用性

**完全离线**，但有一处要留意：

- 离线可用：Writer（文字）、Calc（表格）、Impress（演示）、Draw（绘图）、Base（数据库）、导出 PDF
- **离线帮助文档需另装**：默认安装不带完整中文帮助包，**要离线帮助必须额外下载 `helppack_zh-CN.msi`（3.7 MB）**
- 需联网：检查更新、在线模板库、扩展下载

## 安装与配置

1. 在有网络时访问 https://www.libreoffice.org/download/
2. 下载对应平台的安装包（Windows x86-64 MSI 官网镜像目录标注 **359M**）
3. **额外下载中文帮助包** `helppack_zh-CN.msi`（3.7 MB），否则离线没有帮助文档
4. 离线环境安装主程序，再安装帮助包
5. **离线验证**：拔网线 → 启动 Writer → 新建文档 → 按 F1 确认帮助能离线打开

> 体积数据核实日期 2026-12-13，读自官方镜像目录索引：`LibreOffice_26.8.3_Win_x86-64.msi` = 359M。

## 使用方法

**场景一：记录现场情况**
Writer 新建文档 → 按时间顺序记录发生了什么、做了什么、谁在场 → 保存并导出 PDF 备份。

**场景二：清点物资**
Calc 打开物资清单模板 → 填实际数量与有效期 → 用条件格式标出临期项。

**场景三：做一张纸质应急卡**
Writer 排版紧急联系人 + 应急电话 + 过敏史 → 打印 → 放进钱包、贴冰箱。

## 已知限制

1. **体积大（359 MB）**，是本项目工具里最重的之一。U 盘空间紧张时优先装 SumatraPDF（9.57 MB）和 Notepad++（8.37 MB）。
2. **许可证存在双口径**：GitHub API（`LibreOffice/core`）返回 `GPL-3.0`，而**官网许可页声明为 MPL-2.0**。本项目**以官网为准**，但**安装目录内含 LICENSE 文件，且官方说明各版本包含大量其他开源许可的组件**——再分发前请以实际安装目录中的 LICENSE 为准。
3. **离线帮助需单独安装**，漏装则断网时按 F1 报错。
4. 对 Microsoft Office 格式（`.docx` / `.xlsx`）兼容但不完全一致，**复杂排版可能走样**。重要文档建议同时存一份 PDF。

## 许可证与来源

- **许可证**：MPL-2.0（核实日期 2026-12-13）
- **官方许可页原文**（https://www.libreoffice.org/licenses/）：
  > "LibreOffice is made available subject to the terms of the Mozilla Public License v2.0"
  
  同页说明其基于 Apache OpenOffice（Apache-2.0），且 "includes software which differs from version to version under a large variety of other Open Source licenses"，官方要求查阅安装目录内的 LICENSE 文件或软件内「Help > License Information」。
- **GitHub API 口径差异**：`https://api.github.com/repos/LibreOffice/core` 返回 `spdx_id = GPL-3.0`。**本项目以官网声明的 MPL-2.0 为准**，并提示用户以安装目录内 LICENSE 为最终依据。
- **允许再分发**：是。MPL-2.0 第 3.2 条允许分发可执行形式，须提供源码获取途径。
- **官方下载**：https://www.libreoffice.org/download/
- 本项目**不打包二进制**，用户自行下载。已在 `tools/LICENSES.md` 登记。
