# 地铁车辆车轮轮径演化规律分析与趋势预测软件设计

黄柯景 · 北京交通大学电子信息工程学院 · 通信工程

**[访问毕业设计主页](https://dybdlj.github.io/wheel-diameter-project/)**

本项目研究地铁车轮轮径随走行里程的变化。主页介绍检测数据处理、CNN-LSTM 与 DSC-Transformer 两种预测方法，并展示历史实验汇总和预测软件界面。

- **交互曲线**　可放大预测区间，移动指针或用方向键逐点查看两种模型的预测结果。
- **实验结果**　汇总统计的样本范围和评价限制见主页。当前软件的预测精度仍需独立回测。
- **软件展示**　可切换趋势曲线和预测明细，点击截图放大。

曲线和截图使用合成样例。本仓库仅包含静态展示页，数据导入及模型推理在本机软件中完成。

## 本地预览与发布

下载本仓库并解压，用浏览器打开 `index.html`。网页结构、样式和交互分别由 `index.html`、`project.css` 和 `project.js` 提供。GitHub Pages 从 `main` 分支根目录发布。

## 致谢

页面改编自 [Academic Project Page Template](https://github.com/eliahuhorwitz/Academic-project-page-template) 和 [Nerfies](https://nerfies.github.io/)，模板沿用 [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) 许可。
