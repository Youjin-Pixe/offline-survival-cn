---
name: Meshtastic
category: 通信
license: GPL-3.0
redistributable: 允许再分发
source: https://meshtastic.org
offline_capable: 完全离线
size: 固件各架构 0.28–46.3 MB
platform: ESP32/nRF52/RP2040/RP2350/STM32
verified_date: 2026-12-13
---

# Meshtastic

## 解决什么问题

**不依赖任何基础设施的远距离文字通信。** LoRa 无线电自组网，不需基站、不需 Wi-Fi、不需手机信号——基站全挂、停电断网时，它可能是唯一还能把消息传出几公里的方案。

这是本项目工具里**唯一不依赖手机信号与互联网的通信手段**，代价是需要提前买硬件。

## 离线可用性

**完全离线（LoRa 离网）**。

- 离线可用：设备间文本消息、位置广播、多跳中继、频道群组
- 需联网：初始固件烧录（需提前做）、手机 App 配对（蓝牙本地，无需网络）
- **必须提前烧录固件并组网测试**，灾难时没网重刷固件

## 安装与配置

1. **提前采购硬件**：支持 LoRa 的开发板（ESP32 / nRF52840 / RP2040 / RP2350 / STM32 系列），按人数与覆盖范围准备
2. 在有网络时访问 https://meshtastic.org 或 GitHub Releases，下载对应芯片架构的固件包
3. 烧录固件到设备（**此步需联网下载工具，务必提前完成**）
4. 手机安装 Meshtastic App，通过蓝牙配对设备
5. **设置相同频道与加密密钥**（所有设备必须一致才能互通）
6. **离线验证**：断掉所有网络 → 两台设备相隔一定距离 → 发一条消息 → 确认对方收到

> 固件包实测体积（核实日期 2026-12-13，来源 GitHub Release v2.7.26.54e0d8d 资产）：
> - esp32：40.7 MB
> - esp32c3：5.2 MB
> - esp32c6：4.7 MB
> - nrf52840：46.3 MB
> - rp2040：3.0 MB
> - rp2350：1.7 MB
> - stm32：0.28 MB
> 
> **注意**：该 Release 标注为 **Beta**。

## 使用方法

**场景一：基站全断后的队伍联络**
每人带一台设备 → 相同频道 → 短消息互报位置与状态 → 靠多跳中继覆盖更远。

**场景二：位置广播**
开启位置广播 → 队友在 App 里能看到彼此位置 → 迷路时能互相定位。

**场景三：区域预警接力**
一处发现危险 → 群组消息 → 多跳扩散到整个覆盖区。

## 已知限制

1. **需要额外硬件成本**，不是装个 App 就能用。这是它与 Meshenger / Briar 的根本区别。
2. **带宽极低，只适合短文本**，传不了图片、语音、视频。
3. **覆盖范围受地形与天线影响极大**，城市、山区、室内的表现差别很大。**不要相信宣传距离，以自己实测为准。**
4. **需提前烧录固件与配对**，临时抱佛脚做不了。
5. **所用固件 Release 标注为 Beta**，稳定性可能有问题。关键场景建议多备一台设备。
6. **无线电使用受当地法规约束**，请自行确认频段与发射功率合规。

## 许可证与来源

- **许可证**：GPL-3.0（GitHub `meshtastic/firmware` 的 `license.spdx_id = GPL-3.0`，stars 8,730，核实日期 2026-12-13）
- **仓库名变更说明**：原 `meshtastic/Meshtastic-device` 已重定向到 **`meshtastic/firmware`**（API 返回 `full_name: meshtastic/firmware`，description "The official firmware for Meshtastic, an open-source, off-grid mesh communication system"）
- **允许再分发**：是。GPL-3.0 允许再分发二进制，条件是**随包附带许可证全文并提供源码获取途径**。
- **官方地址**：https://meshtastic.org （及 GitHub Releases）
- **核实页面**：`https://api.github.com/repos/meshtastic/firmware`；该仓库 Releases（固件体积来源）
- 本项目**不打包固件二进制**，用户自行下载。已在 `tools/LICENSES.md` 登记。
