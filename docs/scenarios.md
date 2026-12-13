# 典型使用场景

本文件说明离线包在哪些真实场景下有用，以及每个场景下**先做什么、用哪些模块**。

> **使用前必读**：任何场景下，**有信号时先打专业电话（120 / 119 / 110），再查资料**。
> 本项目不能替代专业医疗与救援，详见 [DISCLAIMER.md](../DISCLAIMER.md)。

---

## 场景总览

| 场景 | 核心需求 | 首要模块 | 本项目能提供 |
|---|---|---|---|
| 断网查资料 | 找不到之前存的信息 | `knowledge/README.md` | 分类索引 + 全文搜索 |
| 停电 | 照明、充电、取暖、食品安全 | `knowledge/preparedness/power.md` | 断电处置与安全要点 |
| 地震 | 避险、震后检查、余震 | `knowledge/disaster/earthquake.md` | 避险原则与检查清单 |
| 洪水台风 | 预警识别、转移时机 | `knowledge/disaster/flood-typhoon.md` | 预警等级与转移判断 |
| 户外迷路 | 定位、找路、求救 | `tools/maps/` + `knowledge/wilderness/` | 离线地图 + 户外处置 |
| 家人突发状况 | 现场处置判断 | `knowledge/first-aid/` | 急救步骤与禁忌（**先打 120**） |
| 需要写/算/存档 | 文档处理 | `tools/documents/` | 离线办公套件 |
| 想用 AI 汇总资料 | 快速定位文档 | `local-ai/` | 本地检索问答 |
| 通信中断 | 与他人联络 | `tools/communication/` | 局域网点对点通信 |
| 平时准备 | 物资与文档 | `knowledge/preparedness/` | 备灾清单与文档备份 |

---

## 场景一：断网查资料

**情境**：家里宽带断了，手机信号也没有，但电脑能用。想起之前存过一份应急清单，找不到在哪。

**先做什么**
1. 确认不是设备问题（路由器、手机欠费、局部故障）
2. 有信号时先打 120 / 119 / 110 确认不是紧急情况

**用哪些模块**
- 打开 `index.html` → 应急知识 → 按分类浏览
- 用浏览器 `Ctrl+F` 搜关键词
- 想快速定位 → `local-ai/` 提问，让它给出文档路径

**注意**
- **本地 AI 给的文档路径可能编造，务必点开确认文件存在**
- 关键数字一律以原文为准

---

## 场景二：停电

**情境**：大面积停电，不知道什么时候恢复。

**先做什么**
1. 确认是自家跳闸还是大面积停电（看邻居、看物业）
2. 拔掉可能受损的电器插头
3. **不要在室内用明火或燃气取暖**（一氧化碳中毒风险）

**用哪些模块**
- `knowledge/preparedness/power.md` —— 断电照明方案
- `knowledge/preparedness/checklist.md` —— 物资清单
- `knowledge/preparedness/documents.md` —— 停电时能拿到的纸质应急卡

**注意**
- **燃气、燃煤、生物质取暖必须通风**，参考「一隔离、二通风、三报警」
- 冰箱食物保质时间会缩短，**不确定就扔**
- 电动门、电梯、车库门在停电时可能打不开，**别把自己关在里面**

---

## 场景三：地震

**情境**：正在室内，突然强烈晃动。

**先做什么**
1. **别跑**——晃动时往门外跑最危险
2. 就地避险，护住头颈
3. 晃动停止后再有序撤离

**用哪些模块**
- `knowledge/disaster/earthquake.md` —— 避险位置与震后检查
- `data/contacts.json` —— 应急电话
- `tools/maps/` —— 找应急避难场所

**注意**
- **震后要检查燃气、电、水**，发现泄漏立即关阀并撤离，不要开关电器
- **余震可能比主震更危险**，危房不要回去拿东西
- 应急避难场所位置以当地应急管理部门公告为准，可查 https://bncs.mem.gov.cn/

---

## 场景四：洪水台风

**情境**：收到暴雨/台风预警，或已经在下大雨。

**先做什么**
1. **看官方预警**——中国气象局 https://weather.cma.cn/web/alarm/map.html
2. **收到转移通知立即转移**，不要因为「看起来还好」而拖延
3. 提前把物资和证件打包放门口

**用哪些模块**
- `knowledge/disaster/flood-typhoon.md` —— 预警等级与转移时机
- `knowledge/preparedness/checklist.md` —— 转移物资
- `knowledge/preparedness/documents.md` —— 证件备份

**注意**
- **本地应急管理部门的预警与指令优先级高于本项目任何内容**
- 不要在预警期间去河边、地下空间、低洼地带
- **不要涉水**——水下情况不明，可能有井盖、漏电、陡坎

---

## 场景五：户外迷路

**情境**：徒步进山，走错路，天色渐暗，手机没信号。

**先做什么**
1. **停**——不要继续乱走消耗体力
2. 回到最后确认的位置
3. 有信号时打 110 / 120
4. 无信号时用离线地图确认位置

**用哪些模块**
- `tools/maps/organic-maps.md` 或 `tools/maps/osmand.md` —— 离线地图
- `knowledge/wilderness/lost.md` —— 迷路处置
- `knowledge/wilderness/water.md` —— 缺水
- `knowledge/wilderness/hypothermia.md` —— 失温
- `tools/communication/meshtastic.md` —— 无信号通信（需提前准备硬件）

**注意**
- **离线地图必须提前下好区域数据**，到了山里才发现没下就晚了
- **手机没电一切归零**，充电宝是户外装备里最不可省的一件
- 户外饮水与失温处置**请以专业户外培训为准**，本项目内容仅作参考

---

## 场景六：家人突发状况

**情境**：家里有人突然倒地、意识不清，或严重外伤。

**先做什么**

1. **立即拨打 120**——这是第一件事，不是查资料
2. **听 120 调度员指挥**，他会在电话里指导你
3. 同时让旁边的人去拿本项目查资料，**不要一个人既打电话又翻文档**
4. 找 AED（公共场所多有配置），按语音提示操作

**用哪些模块**
- `knowledge/first-aid/cpr.md` —— 心肺复苏与 AED
- `knowledge/first-aid/trauma.md` —— 创伤止血
- `knowledge/first-aid/burns.md` —— 烧烫伤
- `data/contacts.json` —— 应急电话
- `local-ai/prompts/emergency-report.md` —— 整理报警话术

**注意**
- ⚠️ **本项目的急救内容不能替代专业急救培训**。心肺复苏、止血、包扎必须经过实操训练才能安全实施。
- ⚠️ **不要让本地 AI 参与任何医疗判断**。它的输出可能是错的。
- ⚠️ 用药、剂量、诊断一律问执业医师，本项目不提供。
- 心搏骤停的现场处置窗口很短，**时间优先于查资料**。

---

## 场景七：需要写、算、存档

**情境**：断网但要处理文档——记录情况、算物资、做纸质应急卡。

**用哪些模块**
- `tools/documents/libreoffice.md` —— 文字、表格、导出 PDF
- `tools/documents/sumatrapdf.md` —— 看 PDF（最轻，9.57 MB）
- `tools/utilities/notepad-plus-plus.md` —— 改配置、看数据
- `tools/utilities/7-zip.md` —— 打包备份

**注意**
- LibreOffice 体积大（359 MB），**空间紧张时只装 SumatraPDF + Notepad++**
- 重要文档**同时存一份 PDF**，避免格式兼容问题
- 纸质备份最可靠——**打印出来的东西不依赖电**

---

## 场景八：用本地 AI 汇总资料

**情境**：几十篇文档，不想逐篇翻，想让 AI 帮忙定位。

**用哪些模块**
- `local-ai/README.md` —— 档位与部署
- `local-ai/config/system-prompt.txt` —— **必须原样使用**
- `local-ai/prompts/` —— 各场景 prompt
- `tools/utilities/llama-cpp.md` / `ollama.md` / `jan.md` —— 推理运行时

**注意**
- ⚠️ **本地 AI 会编造**。它给的文档路径、数字、结论一律要点开原文核对。
- ⚠️ **绝不用它做医疗决策**。
- 它说「需要就医」时当真；它说「不用去医院」时别信。
- 按 `local-ai/README.md` 的「断网验证」清单实测后再依赖它。

---

## 场景九：通信中断

**情境**：基站故障或停电，手机打不出电话，但要和家人/队友联络。

**用哪些模块**
- `tools/communication/meshenger.md` —— 局域网语音/视频（Android）
- `tools/communication/briar.md` —— 蓝牙/Wi-Fi 直连文字消息（Android）
- `tools/communication/meshtastic.md` —— LoRa 远距离文字（需硬件）

**注意**
- **三者都必须在断网前装好并实测**，临时下载不了
- **Briar 必须提前互加联系人**，没加过的人联系不上
- **Meshenger 要求同一局域网**，隔着网段用不了
- **Meshtastic 需要提前买硬件并烧录固件**
- **手机没电全部失效**——充电宝是前提

---

## 场景十：平时准备

**情境**：没有紧急情况，就是想提前备好。

**用哪些模块**
- `knowledge/preparedness/checklist.md` —— 物资清单与有效期
- `knowledge/preparedness/documents.md` —— 证件、药品清单、紧急联系人卡
- `knowledge/preparedness/power.md` —— 照明与充电方案
- `knowledge/emergency-contacts/` —— 把号码手抄下来

**建议顺序**
1. **先做紧急联系人卡**，打印出来放钱包、贴冰箱（不依赖电）
2. **再备 72 小时物资**，按清单逐项补齐
3. **然后建离线包**，跑 `node scripts/build.js --target <路径>`
4. **实测断网可用性**：拔网线，打开 `index.html`，走一遍
5. **提前装好并测试通信工具**，别等出事才第一次打开

**注意**
- **清单是通用建议，不是针对你所在地点的方案**。按本地气候、建筑、人口结构调整。
- 特殊人群（婴幼儿、孕妇、老人、慢性病患者）的物资需求请额外咨询专业人员。
- **有效期要定期检查**，设提醒。

---

## 通用纪律

任何场景下都成立的几条：

1. **有信号先打专业电话**，再查资料。
2. **现场专业人员在场时，听他们的。**
3. **本地应急管理部门的预警与指令优先于本项目内容。**
4. **本地 AI 的输出不作为任何决策依据。**
5. **每篇知识文档的 `verified_date` 与 `review_status` 都要看。**
6. **标「需专业人员复核」的内容，可靠性更低。**
7. **不确定就往保守方向选**——多打一个电话、多跑一趟医院，代价远小于判断错。

---

## 相关文件

- [DISCLAIMER.md](../DISCLAIMER.md) —— **必读**
- [README.md](../README.md) —— 项目总览与 Quick Start
- [knowledge/README.md](../knowledge/README.md) —— 知识索引
- [data/contacts.json](../data/contacts.json) —— 应急电话数据
