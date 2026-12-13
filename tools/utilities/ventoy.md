---
name: Ventoy
category: 实用工具
license: GPL-3.0
redistributable: 允许再分发
source: https://www.ventoy.net
offline_capable: 完全离线
size: 16.6 MB（Windows zip）
platform: Windows/Linux
verified_date: 2026-12-13
---

# Ventoy

## 解决什么问题

一个 U 盘装多个镜像，不用反复格式化。**把 ISO 文件直接拷进 U 盘就能启动**——灾难场景下要在几台机器上试不同救援环境时，这是最省事的方式。

## 离线可用性

**完全离线**。

- 离线可用：安装到 U 盘、拷贝 ISO、多镜像启动菜单、Legacy BIOS 与 UEFI 启动、持久化存储
- 需联网：无（更新检查可选）
- **关键区别**：与传统启动盘制作工具不同，Ventoy **只需把 ISO 文件复制到 U 盘**，不需要「写入」过程

## 安装与配置

1. 在有网络时访问 https://www.ventoy.net 或 GitHub Releases，下载 Windows zip（实测 16,644,654 B ≈ 16.6 MB）
2. 解压到任意位置（**不要解压到目标 U 盘**）
3. 插入目标 U 盘 → 运行 Ventoy2Disk → 选中设备 → 安装
4. **注意：安装会清空该 U 盘**，先备份数据
5. 把 ISO 文件直接复制到 U 盘的根目录或任意子目录
6. **离线验证**：拔网线 → 目标机器插 U 盘 → 从 U 盘启动 → 确认出现镜像选择菜单

> 实测体积（核实日期 2026-12-13，来源 GitHub Release v1.1.19 资产）：
> - **Windows zip：16,644,654 B（16.6 MB）**
> - LiveCD ISO：195,952,640 B（196 MB）
> - Linux tar.gz：20,287,824 B
> 
> Release 附 `sha256.txt`，下载后可校验。

## 使用方法

**场景一：做多镜像救援 U 盘**
一个 U 盘放 PE 救援镜像、系统安装镜像、Linux Live 镜像 → 启动时菜单选 → 不用来回重做启动盘。

**场景二：给 U 盘里的离线包留空间**
Ventoy 装完后 U 盘仍可当普通存储用 → 剩余空间放本项目的知识库与工具。

**场景三：不同机器兼容**
同一 U 盘既支持老机器的 Legacy BIOS，也支持新机器的 UEFI → 家里几台不同年代的电脑都能用。

## 已知限制

1. **安装会清空目标 U 盘**，这是不可逆操作。选错设备会毁数据。
2. **不支持所有 ISO**。个别镜像（尤其带特殊引导结构的）可能无法启动，需实际测试。
3. **仅 Windows 与 Linux**，macOS 无官方版本。
4. **U 盘读写速度影响启动与运行速度**，用劣质 U 盘体验很差。
5. 与 Rufus 是两种不同思路：Rufus 做「一盘一镜像」，Ventoy 做「一盘多镜像」。两者可按需选，但同一 U 盘不要混用两种方式。
6. 部分安全软件可能对修改引导区的行为报警。

## 许可证与来源

- **许可证**：GPL-3.0（GitHub `ventoy/Ventoy` 的 `license.spdx_id = GPL-3.0`，stars 81,857，核实日期 2026-12-13）
- **允许再分发**：是。GPL-3.0 允许再分发二进制，条件是**随包附带许可证全文并提供源码获取途径**。
- **官方地址**：https://www.ventoy.net （及 GitHub Releases）
- **核实页面**：`https://api.github.com/repos/ventoy/Ventoy`；`https://api.github.com/repos/ventoy/Ventoy/releases/latest`（体积数值来源）
- 本项目**不打包二进制与任何镜像**，用户自行下载。已在 `tools/LICENSES.md` 登记。
