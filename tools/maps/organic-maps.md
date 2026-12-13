---
name: Organic Maps
category: 地图
license: Apache-2.0
redistributable: 允许再分发
source: https://organicmaps.app/
offline_capable: 完全离线
size: 需实测
platform: Android/iOS
verified_date: 2026-12-13
---

# Organic Maps

## 解决什么问题

断网时手机上仍能导航。地图数据整包下载到手机本地，之后飞行模式下照样能查地点、看等高线、算路线——这是手机端离线地图里上手成本最低的选择之一。

## 离线可用性

**完全离线**，前提是**预先下载好所在区域的地图包**。

- 离线可用：地图浏览、地点搜索、路线规划（含步行/骑行/驾车）、等高线、书签、GPS 定位
- 需联网：下载/更新地图包、在线搜索建议
- **地图包必须提前下载**，这是最关键的一步

项目自述为「offline maps app…No ads, no tracking, no data collection」。

## 安装与配置

1. 在有网络时从 https://organicmaps.app/ 下载安装应用
2. 打开应用 → 下载你所在省/区域的地图包（**建议连带周边区域一起下**）
3. 把重要地点（家、医院、避难场所、集合点）**加为书签**
4. **离线验证**：开飞行模式 → 打开应用 → 确认地图能显示、搜索能工作、路线能规划

> 应用体积与地图包体积：**需实测**（官网下载页本次抓取失败，未读到数值）。

## 使用方法

**场景一：断网时找最近医院**
打开应用 → 搜索「医院」→ 列表按距离排序 → 点选后规划步行路线。

**场景二：户外徒步看地形**
地图样式切到「等高线/户外」→ 查坡度与海拔 → 规划避开陡坡的路线。

**场景三：约定集合点**
把约定地点存为书签 → 口头或短信告知对方名称 → 双方离线都能导航到同一书签。

## 已知限制

1. **只支持 Android / iOS**，没有桌面版。电脑上用 QGIS（见 `tools/maps/qgis.md`）。
2. **地图包占手机存储**，全国地图体积较大，需按存储空间取舍。
3. **地图数据的许可证与程序许可证分开**：程序为 Apache-2.0，但仓库另有 `DATA_LICENSE.txt` 与 `LICENSES/` 目录，**地图数据条款需单独核对**。若你要再分发地图数据，必须先确认数据许可。
4. 官网下载页本次抓取失败，下载入口以 https://organicmaps.app/ 为准。

## 许可证与来源

- **许可证**：Apache-2.0（仓库 `LICENSE` 文件原文为 Apache License Version 2.0；GitHub API 的 `license` 字段为 `NOASSERTION`，以仓库 LICENSE 原文为准，核实日期 2026-12-13）
- **允许再分发**：是。Apache-2.0 允许再分发，条件是**保留 LICENSE 与 NOTICE 文件**。
- **数据许可**：仓库含 `DATA_LICENSE.txt`（3,315 B）与 `LICENSES/` 目录，**本次未核实其具体条款**。再分发地图数据前必须单独确认。
- **官方地址**：https://organicmaps.app/
- **核实页面**：`https://api.github.com/repos/organicmaps/organicmaps`；仓库根目录 `LICENSE`
- 本项目**不打包二进制与地图数据**，仅提供文档指引。已在 `tools/LICENSES.md` 登记。
