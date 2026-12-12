<picture>
  <source media="(max-width: 600px) and (prefers-reduced-motion: reduce)" srcset="./assets/hero-mobile-v2.png">
  <source media="(prefers-reduced-motion: reduce)" srcset="./assets/hero-v2.png">
  <source media="(max-width: 600px)" srcset="./assets/hero-mobile-flight.svg">
  <img src="./assets/hero-flight.svg" width="100%" alt="accelerate · 感知世界，自主飞行。四旋翼无人机悬停在激光雷达点云上方。">
</picture>

<p align="right">
  <a href="#about">关于我</a> &nbsp; / &nbsp;
  <a href="#projects">代表项目</a> &nbsp; / &nbsp;
  <a href="#contact">联系交流 ↗</a>
</p>

我是 **accelerate**，关注 **无人机自主系统、机器人感知与嵌入式开发**。从雷达点云、可靠建图到飞控通信与任务执行，我喜欢把算法接到真实硬件上，记录调试过程，也把经验整理成可以复用的代码与文档。

*Building aerial robots, from perception to flight.*

<a name="about"></a>

## 关于我

- **工程实践** · 在 CUADC 多旋翼无人机侦察与救援项目中，积累系统集成、备赛与实机调试经验。
- **当前关注** · ROS 2 感知链路、LiDAR–IMU 建图、ArduPilot 接入，以及机器人实验数据工具。
- **开源记录** · 分享源码、部署步骤和验证记录，让后续开发有据可查。

**常用技术** &nbsp; `C++` · `Python` · `ROS / ROS 2` · `Linux` · `MAVLink`<br>
**硬件与工具** &nbsp; `NVIDIA Jetson` · `Livox MID360` · `ArduPilot` · `Gazebo` · `RViz`

<a name="projects"></a>

## 代表项目

### 01 / [2026 CUADC ↗](https://github.com/Accelerate11/2026CUADC)
**从备赛日志到实机任务。**

哈尔滨工业大学多旋翼无人机侦察与救援项目的技术记录，整理技术路线、任务代码与调试经验，为后续队伍保留可追溯的工程资料。

**2026 赛季团队成绩** · 北部赛区冠军；国赛一机组、二机组均获国一，团体第四（国三）。

`无人机系统集成` · `任务执行` · `实机调试` · `技术传承`

---

### 02 / [AeroHalo360 ↗](https://github.com/Accelerate11/AeroHalo360)
**让飞控读懂雷达周围的障碍物。**

把 Livox MID360 点云转换为 **72 个水平扇区距离**，通过 MAVLink 接入 ArduPilot，连接 ROS 2 感知与飞控近距感知链路。

`ROS 2` · `Livox MID360` · `MAVLink` · `ArduPilot`

**Alpha** · 已完成台架链路与初步实飞验证，更多工况的量化测试仍在推进。

---

### 03 / [MID360 Reliable Mapper ↗](https://github.com/Accelerate11/MID360-Reliable-Mapper)
**为导航准备更可信的地图输入。**

基于 **FAST-LIO2 + 点云质量门控**，减少异常观测对地图的污染，同时输出三维点云地图与二维占据栅格，并提供 Jetson Orin Nano 部署说明。

`ROS 2` · `FAST-LIO2` · `LiDAR–IMU` · `3D / 2D Mapping`

聚焦建图前端与数据质量，完整导航闭环仍需结合下游系统实现。

---

### 04 / [LabScope ↗](https://github.com/Accelerate11/LabScope)
**把机器人实验数据放到同一条时间线上。**

面向 ROS 2 的本地实验工作站，支持点云与图像可视化、MCAP 录制回放，以及 AI 辅助分析。已发布 Windows / Linux **公开 Beta**。

`TypeScript` · `Electron` · `ROS 2` · `MCAP`

<br>

**长期探索 · [OpenAerial ↗](https://github.com/Accelerate11/OpenAerial)**<br>
面向开放空中智能平台，逐步整理机械设计、系统集成、仿真与部署资料。当前处于规划与文档框架阶段。

<a name="contact"></a>

## 联系交流

欢迎交流无人机、机器人感知、嵌入式开发与开源工程，也欢迎反馈项目使用中的问题。

**[邮件联系 ↗](mailto:3062811267@qq.com)** &nbsp; · &nbsp; **[浏览全部仓库 ↗](https://github.com/Accelerate11?tab=repositories)**

---

<p align="center"><sub>accelerate · 从点云到地图，从代码到飞行。</sub></p>
