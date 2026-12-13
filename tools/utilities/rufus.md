---
name: Rufus
category: 实用工具
license: GPL-3.0
redistributable: 允许再分发
source: https://rufus.ie
offline_capable: 完全离线
size: 1.99 MB（rufus-4.16.exe）
platform: Windows
verified_date: 2026-12-13
---

# Rufus

## 解决什么问题

断网时把系统镜像做成可启动 U 盘。电脑系统崩了、家里只有一台机器又没网——Rufus 加一个提前下好的 ISO 就能重装或进 PE 救援环境。

## 离线可用性

**程序本身完全离线，但有一处必须处理**。

- 离线可用：制作启动 U 盘（BIOS/UEFI）、写 ISO、写磁盘镜像、格式化为 FAT32/NTFS/exFAT、GPT/MBR 分区
- **需联网且需关闭**：更新检查（UEFI DBX 吊销列表更新、CA 根证书更新）。离线环境必须关闭自动更新，否则会卡在连接失败或弹错误。
- **注意**：DBX 与 CA 更新在联网时做是有安全意义的（防止被吊销的引导程序/证书被信任）。离线制作时关闭它意味着接受这一风险。

## 安装与配置

1. 在有网络时访问 https://rufus.ie 或 GitHub Releases，下载 `rufus-4.16.exe`（实测 1,985,016 B ≈ 1.99 MB）
2. **提前把需要的系统 ISO / PE 镜像下载好**（这是关键，Rufus 本身不含镜像）
3. 放到 U 盘的 `tools/rufus/`，ISO 单独放 `iso/` 目录
4. **离线环境先关闭自动更新**（设置里关掉检查更新）
5. 插入目标 U 盘 → 选择设备 → 选择 ISO → 选择分区方案（GPT/UEFI 或 MBR/BIOS）→ 开始
6. **离线验证**：拔网线 → 运行 Rufus → 选 ISO → 确认能走到「准备就绪」并完成写入

> 实测体积（核实日期 2026-12-13，来源 GitHub Release v4.16 资产）：
> - **rufus-4.16.exe：1,985,016 B（1.99 MB）**，sha256 前缀 `8351a56c…`
> - x86 版：1,929,720 B
> - ARM64 版：5,490,168 B
> 
> Release 附 `.sig` 签名文件。

## 使用方法

**场景一：做系统救援 U 盘**
下载 PE 镜像 ISO → Rufus 写入 U 盘 → 电脑从 U 盘启动 → 进 PE 环境做备份/修复。

**场景二：重装系统**
提前下好系统 ISO → 断网也能写入 U 盘 → 装机。

**场景三：格式化 U 盘**
U 盘分区表坏了 → Rufus 重新格式化并重建分区 → 恢复可用。

## 已知限制

1. **仅支持 Windows**，macOS / Linux 无官方版本。
2. **不自带任何镜像**，没有 ISO 就没有用。镜像体积远大于 Rufus 本身，且镜像许可证需单独确认。
3. **写 U 盘会清空整个设备**。选错设备会毁掉数据——操作前务必确认选中的目标盘。
4. **离线必须关自动更新**，否则联网检查失败可能影响使用；代价是放弃 DBX/CA 安全更新。
5. x86 与 ARM64 版本体积不同（1.93 MB / 5.49 MB），按架构选。

## 许可证与来源

- **许可证**：GPL-3.0（GitHub `pbatard/rufus` 的 `license.spdx_id = GPL-3.0`，stars 38,680，核实日期 2026-12-13）
- **允许再分发**：是。GPL-3.0 允许再分发二进制，条件是**随包附带许可证全文并提供源码获取途径**。
- **官方地址**：https://rufus.ie （及 GitHub Releases）
- **核实页面**：`https://api.github.com/repos/pbatard/rufus`；`https://api.github.com/repos/pbatard/rufus/releases/latest`（体积与 sha256 来源）
- 本项目**不打包二进制与任何镜像**，用户自行下载。已在 `tools/LICENSES.md` 登记。
