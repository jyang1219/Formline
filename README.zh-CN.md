# Formline

**[在线使用 Formline](https://jyang1219.github.io/Formline/)** · [English](README.md) · [第三方许可说明](THIRD_PARTY_NOTICES.md)

Formline 是在浏览器中运行的服装设计工作台。从中英文设计描述出发，可以编辑纸样、实时试穿、调整尺码，最后导出供版师打样复核的资料。

| [试穿 T 恤](https://jyang1219.github.io/Formline/#try/tee) | [试穿连帽卫衣](https://jyang1219.github.io/Formline/#try/hoodie) | [试穿长裤](https://jyang1219.github.io/Formline/#try/pants) | [试穿毛衣](https://jyang1219.github.io/Formline/#try/sweater) |
| --- | --- | --- | --- |
| ![T-shirt](docs/tee.jpg) | ![Hoodie](docs/hoodie.jpg) | ![Pants](docs/pants.jpg) | ![Sweater](docs/sweater.jpg) |

图中为 Formline 按内置版型渲染的 M 码样衣。

## 设计流程

1. **设计**　每类服装有三种基础版型，支持识别文字描述中的款式与部分尺寸。
2. **纸样**　对照 2D 纸样和 3D 人台，输入目标尺寸或 `+1`、`-1/4` 等增减量，可选择只改当前码或调整全部尺码。
3. **面料**　选择面料、克重与颜色，估算用量和成本。
4. **试穿**　支持美版 XXS 至 XXXL。换成衣尺码时保留同一人台，支持单独设置人体胸围，裤装可调净腰围和净臀围。点击衣服选择部位，拖动旋转，切换到手形工具可拉动布料。手机上双指捏合缩放、双指拖动平移。电脑上用滚轮缩放，按住 Alt 或 Option 拖动平移。
5. **摄影棚**　四款都能按当前 3D 模型出图。选择角度、画幅与裁切位置，单独下载的 JPG 与资料包内的样图构图一致。连帽卫衣还可以切换为参考图。
6. **生产资料**　导出的 ZIP 内含五页 PDF 工艺单、尺寸表及物料清单 CSV、以毫米为单位的 DXF 纸样和 JPG 样图。

项目保存在当前浏览器对应网址的本地存储中，支持中英文和厘米、英寸切换。无需云端账号或 API 密钥。

### 备份或换设备

打开「我的项目」，下载 `.formline` 文件。换设备或切换到另一个网址后，在「我的项目」里选择「导入项目」。每次导入会生成可独立编辑的副本，保留各尺码的调整、参考图与摄影棚设置。清除浏览器数据前请先备份。也可以在首页选好品类和尺码，点击「3D 试穿」直接查看上身效果。

## 本机运行

已在 Node.js 24 和 npm 11 下验证。在仓库根目录运行以下命令。

```sh
npm ci
npm run dev
```

打开 Vite 输出的本地地址。执行 `npm run build` 可构建静态站点，网页入口位于 `dist/client/index.html`。执行 `npm run build:offline` 可生成单文件离线版 `standalone/index.html`。

## 验证与精度

- `npm test` 构建项目并运行自动测试。
- `npm run test:stress` 将四类服装的快速换码和拉扯测试扩展至 1,300 帧。
- `npm run check:fit` 检查 306 组初始摆放，并对另外 600 帧的仿真及显示网格进行交叉检查。

求解器使用预摆放网格、位置约束和连续碰撞检测，强接触时可对局部位移限幅。布料计算优先在后台线程运行，支持 WebGL2 和软件渲染。

面料物性是估算值，口袋与刺绣随前片运动，毛衣采用针织面料裁片。测试覆盖有限，极端折叠仍可能穿透。投产前需由版师复核纸样、放码和缝份，并使用实际面料打样确认。

## 授权范围

本仓库公开供查阅。**Formline 原创代码与素材暂未授予开源许可。** 第三方组件保留各自的许可，详见[第三方许可说明](THIRD_PARTY_NOTICES.md)。
