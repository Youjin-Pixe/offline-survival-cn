---
name: Briar
category: 通信
license: GPL-3.0
redistributable: 允许再分发
source: https://briarproject.org/
offline_capable: 部分离线
size: 需实测
platform: Android
verified_date: 2026-12-13
---

# Briar

## 解决什么问题

断网时的**点对点加密文字通信**。手机之间靠蓝牙或 Wi-Fi 直连同步消息，不需要基站、不需要互联网——比语音通话更省电、更适合长时间保持联络。

## 离线可用性

**部分离线**，这是必须说清的地方。

- **离线可用**：蓝牙 / Wi-Fi 直连同步消息（README 原文："If the Internet's down, Briar can sync via Bluetooth or Wi-Fi"）
- **需联网**：通过 Tor 网络同步（README 原文："If the Internet's up, Briar can sync via the Tor network"）
- 两种模式自动切换，取决于当时有没有网

> 离线场景下**只有蓝牙 / Wi-Fi 直连模式可用**，Tor 模式不可用。

## 安装与配置

1. 在有网络时访问 https://briarproject.org/ （提供 F-Droid、Google Play 与**官网 APK 直链** https://briarproject.org/apk ）
2. 把 APK 传到手机，**提前安装**
3. 首次启动创建账户（**记住账户信息**，重装会丢）
4. **必须先互相添加联系人**（面对面扫码添加最可靠）
5. **提前在有网时测试一次同步**
6. **离线验证**：关掉 Wi-Fi 与移动数据 → 两台手机靠近 → 用蓝牙互连 → 发一条消息 → 确认对方收到

> 体积：**需实测**（GitHub Releases 查询返回 404，该镜像仓库无 Release，未读到数值）。
> 官网提供 **Reproducible builds** 的 Docker 镜像，可自行验证构建。

## 使用方法

**场景一：断网后家人互报平安**
双方提前加好联系人 → 断网 → 手机靠近时自动通过蓝牙同步消息 → 报位置与状态。

**场景二：现场小组文字协调**
小组内两两加联系人 → 消息在设备间传递扩散 → 不需要都在同一局域网。

**场景三：有网时走 Tor**
网络恢复后自动用 Tor 同步 → 补齐断网期间的消息。

## 已知限制

1. **仅 Android**，iOS 无官方版本。
2. **必须提前互加联系人**，没加过的人在断网时联系不上——这是最容易被忽略的前置条件。
3. **离线模式下同步有距离与时间限制**：蓝牙/Wi-Fi 直连需要设备在一定范围内，且同步不是即时的。
4. **只支持文字与附件，不支持语音视频通话**。要通话用 Meshenger。
5. **账户信息丢失会导致联系人关系失效**，重装或换机前务必确认能恢复。
6. GitHub API 的 `license` 字段为 `NOASSERTION`，许可证以仓库 `LICENSE.txt` 原文（GNU GPL v3）为准。

## 许可证与来源

- **许可证**：GPL-3.0（仓库 `LICENSE.txt` 33,250 B 原文为 GNU GPL v3；GitHub API 的 `license` 字段为 `NOASSERTION`，以 LICENSE.txt 原文为准，核实日期 2026-12-13）
- **允许再分发**：是。GPL-3.0 允许再分发二进制，条件是**随包附带许可证全文并提供源码获取途径**。
- **官方地址**：https://briarproject.org/ （含 F-Droid / Google Play / 官网 APK 直链）
- **核实页面**：`https://api.github.com/repos/briar/briar`；仓库 `LICENSE.txt`；仓库 README（离线能力原文出处）
- **体积**：需实测（该仓库 Releases 查询返回 404）
- 本项目**不打包二进制**，用户自行下载。已在 `tools/LICENSES.md` 登记。
