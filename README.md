# Window skin / 窗口皮肤

![Window skin settings](./docs/images/settings-zh.webp)

为 DeepSeek Harness 的整个窗口添加背景皮肤。支持多张图片自动轮播、分钟级切换间隔、透明度和图片填充方式。

## 功能

- 整个窗口背景，不遮挡点击和滚动
- 多张图片按顺序或随机轮播
- 切换间隔 1–1440 分钟
- 透明度 0%–100%，默认 45%
- 覆盖、完整显示、拉伸三种填充方式
- 图片上传、拖拽导入、删除确认和当前图片选择
- 自动切换开关；系统开启「减少动态效果」时保持静态图片
- 设置与图片保存在本机，跨窗口共享

## 使用方法

1. 安装并启用插件。
2. 打开 **设置 → 窗口皮肤**。
3. 添加至少一张图片，然后按需调整透明度和轮播参数。

插件在 Settings 中注册独立分区，没有悬浮按钮，也不会修改 DSH 的原始主题；关闭皮肤后会恢复原窗口。

## 安装

在 DSH 的 **插件** 页面选择「添加插件」，填入本仓库地址：

```
https://github.com/Nu11P0interExcepti0n/dsh-window-skin
```

也可以克隆到本地后，在「插件」页面选择「添加插件」并指定本地目录。

## 本地数据

图片和设置保存在：

```
~/.dsh/storages/window-skin
```

插件不读取聊天内容，也不发起模型请求。

## English

A whole-window background skin for DeepSeek Harness with automatic picture rotation, adjustable intervals in minutes, opacity control, and three image-fit modes.

### Features

- Full-window background that never blocks clicks or scrolling
- Sequential or shuffled rotation across multiple pictures
- Rotation interval from 1 to 1440 minutes
- Opacity from 0% to 100%, default 45%
- Cover, contain, and stretch image-fit modes
- Picture upload, drag-and-drop import, delete confirmation, and manual selection
- An automatic-rotation switch; reduced-motion preferences keep a still picture
- Settings and pictures stored locally and shared across windows

### Usage

1. Install and enable the plugin.
2. Open **Settings → Window skin**.
3. Add at least one picture, then adjust opacity and rotation as needed.

The plugin adds a section to DSH Settings. It has no floating button and does not modify the active theme; turning the skin off restores the normal window.

### Installation

In DSH, open **Plugins → Add plugin** and use this repository URL:

```
https://github.com/Nu11P0interExcepti0n/dsh-window-skin
```

You can also clone the repository and install the local directory from the same page.

### Local data

Pictures and settings are stored in:

```
~/.dsh/storages/window-skin
```

The plugin never reads chat content and makes no model requests.

## License

MIT