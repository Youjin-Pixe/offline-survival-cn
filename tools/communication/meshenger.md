---
name: Meshenger
category: 通信
license: GPL-3.0
redistributable: 允许再分发
source: https://github.com/meshenger-app/meshenger-android/releases
offline_capable: 完全离线
size: 19.4 MB（meshenger-4.4.8.apk）
platform: Android
verified_date: 2026-12-13
---

# Meshenger

## 解决什么问题

**断网但有局域网时，手机之间直接语音/视频通话。** 基站挂了、宽带断了，只要手机连着同一个 Wi-Fi（或开热点互连），就能通话——这是它唯一但很关键的用途。

## 离线可用性

**完全离线（局域网 P2P，WebRTC）**。

- 离线可用：局域网内语音通话、视频通话、文字消息、联系人发现
- 需联网：**无**。它不走互联网，只走本地网络
- **前提**：所有手机必须连在同一个局域网——可用一台手机开热点，其余连它

## 安装与配置

1. 在有网络时访问 https://github.com/meshenger-app/meshenger-android/releases ，下载 `meshenger-4.4.8.apk`（实测 19,380,324 B ≈ 19.4 MB，sha256 前缀 `83506e19…`）
2. 把 APK 传到手机（**提前装好并测试**，灾难时没网装不了 APK）
3. 安装时允许「安装未知来源应用」
4. 每台手机都装，然后**统一连到同一局域网**（一台开热点，其余连它）
5. 首次启动允许麦克风、摄像头、通讯录权限
6. **离线验证**：断掉外网 → 手机互连热点 → 打开应用 → 确认能看到对方联系人 → 试一次通话

> 平台仅 Android。iOS 用户用 Briar（见 `tools/communication/briar.md`），但 Briar 的机制不同。

## 使用方法

**场景一：楼宇内互相确认位置**
地震后同楼的人 → 连同一热点 → Meshenger 通话 → 逐层确认人员情况。

**场景二：队伍分散时的现场协调**
几台手机开热点组局域网 → 各点语音报情况 → 比跑腿快。

**场景三：视频看伤情**
能视频通话时，让对方拍给你看现场情况（**仅用于判断现场态势，不用于医疗判断**）。

## 已知限制

1. **仅 Android**，iOS 无官方版本。
2. **必须在同一局域网**。隔着路由器的不同网段、或距离太远收不到热点，就用不了。**它不能替代对讲机。**
3. **手机没电就全废**。这是所有手机端离线通信方案的共同死穴——**务必配充电宝**。
4. **需要提前安装并测试**。灾难发生时没有网络下载 APK，没装过的手机用不上。
5. 依赖 WebRTC，个别国产定制系统可能限制后台运行或权限，导致收不到呼叫。**装完必须实测。**
6. 通话内容在局域网内明文传输，敏感信息不要通过它讲。

## 许可证与来源

- **许可证**：GPL-3.0（GitHub `meshenger-app/meshenger-android` 的 `license.spdx_id = GPL-3.0`，stars 976，description "P2P Voice/Video phone App for local networks"，核实日期 2026-12-13）
- **允许再分发**：是。GPL-3.0 允许再分发二进制，条件是**随包附带许可证全文并提供源码获取途径**。
- **官方下载**：https://github.com/meshenger-app/meshenger-android/releases
- **核实页面**：`https://api.github.com/repos/meshenger-app/meshenger-android`；该仓库 Releases（体积与 sha256 来源，Release v4.4.8 唯一资产即该 APK）
- 本项目**不打包二进制**，用户自行下载。已在 `tools/LICENSES.md` 登记。
