---
name: 7-Zip
category: 实用工具
license: LGPL-2.1
redistributable: 允许再分发
source: https://www.7-zip.org/download.html
offline_capable: 完全离线
size: 需实测
platform: 跨平台
verified_date: 2026-12-13
---

# 7-Zip

## 解决什么问题

断网时解压、压缩、打包分卷。本项目的离线包和各类工具安装包大多是压缩格式，手上没有解压工具就等于拿不到里面的东西——这是离线包的底层依赖。

## 离线可用性

**完全离线**。

- 离线可用：解压 7z / ZIP / RAR / TAR / GZIP / ISO 等格式，创建压缩包，分卷压缩，加密压缩，校验哈希
- 需联网：无（更新检查可选）
- 官方提供 **Extra 独立控制台版**，无需安装即可用

## 安装与配置

1. 在有网络时访问 https://www.7-zip.org/download.html
2. 下载对应架构的安装包（x64 / x86 / ARM64，提供 exe 与 msi）
3. **想要免安装：下载 Extra 独立控制台版**，解压即用，不写注册表
4. 离线环境双击安装，或直接用 Extra 版里的 `7za.exe`
5. **离线验证**：拔网线 → 右键一个 zip 文件 → 7-Zip → 提取到当前文件夹 → 确认能解出内容

> 体积：**需实测**（官网下载页本次未读到具体数值）。

## 使用方法

**场景一：解压本项目离线包**
右键 zip → 7-Zip → 提取到指定文件夹 → 得到 `index.html` 与各目录。

**场景二：把物资清单压缩备份**
选中文件夹 → 7-Zip → 添加到压缩包 → 设密码 → 分卷（按 U 盘容量切分）。

**场景三：校验文件是否损坏**
右键文件 → 7-Zip → 校验存档 → 若报错说明文件不完整，需重新下载。

## 已知限制

1. **再分发有条件**：二进制再分发**必须随包复制 `license.txt` 中的全部许可信息**（见下方许可证章节）。漏拷许可文本即违规。
2. **unRAR 限制**：部分代码含 unRAR license restriction，**不得用于重造 RAR 压缩算法**。正常使用解压不受影响。
3. **GitHub 仓库未设 license 元数据**（API 返回 `license: null`），许可证以官网 `license.txt` 为准——不要按 GitHub 页面判断。
4. 官方仅提供 Windows 正式包；Linux / macOS 用系统自带的 p7zip 或其他实现（本次未核实这些实现的许可证）。

## 许可证与来源

- **许可证**：混合结构，以官网 https://www.7-zip.org/license.txt 原文为准（核实日期 2026-12-13）
  - **主许可（7z.dll 等）**：GNU LGPL v2.1 或更高
  - 部分代码：LGPL + unRAR license restriction
  - 部分代码：BSD-3-Clause / BSD-2-Clause
  - 其他文件：GNU LGPL
- **再分发关键条款（license.txt 原文）**：
  > "Redistributions in binary form must reproduce related license information from this file."
  
  使用许可原文：
  > "You can use 7-Zip on any computer, including a computer in a commercial organization. You don't need to register or pay for 7-Zip."
- **本项目判定：`允许再分发`**，条件是**必须随包附带 `license.txt` 全文**。
- **注意**：GitHub API `https://api.github.com/repos/ip7z/7zip` 的 `license` 字段为 **null**，不可作为判断依据。
- **官方下载**：https://www.7-zip.org/download.html
- 本项目**不打包二进制**，用户自行下载。已在 `tools/LICENSES.md` 登记。
