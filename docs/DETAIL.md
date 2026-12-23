# 窗口皮肤 / Window skin

打开 DSH「设置」，在左侧选择「窗口皮肤」，即可管理图片、透明度和轮播。

- **启用皮肤**：关闭后立即恢复原窗口，图片和设置保留。
- **透明度**：0% 到 100%，默认 45%。数值越低，背景越淡。
- **填充方式**：覆盖（裁切多余部分）、完整显示（可能留白）、拉伸（填满但可能变形）。
- **自动轮播**：用「自动切换图片」开关暂停或恢复轮播；间隔 1 到 1440 分钟，支持顺序和随机切换。系统开启「减少动态效果」时默认静态展示，只有一张图时也不切换。
- **图片**：支持 PNG、JPEG、GIF、WebP，单张不超过 12 MB，最多 30 张。可以多选上传，或把图片拖到「添加图片」区域。

皮肤铺在窗口内容区域，位于各面板背景之上、文字和控件之下，不挡住任何点击和滚动。
设置与图片保存在本机 `~/.dsh/storages/window-skin`，所有窗口共用；插件不读取聊天内容。

---

Open DSH **Settings** and select **Window skin** in the left navigation to manage pictures, opacity and rotation.

- **Enable skin**: turning it off restores the normal window while keeping pictures and settings.
- **Opacity**: 0% to 100%, default 45%. Lower values fade the background.
- **Fit**: cover (crops overflow), contain (may leave empty bands), or stretch (fills but may distort).
- **Automatic rotation**: the Rotate pictures automatically switch pauses or resumes it. Intervals run from 1 to 1440 minutes, in order or shuffled. Reduced motion keeps a still picture, and one picture never rotates.
- **Pictures**: PNG, JPEG, GIF, or WebP, up to 12 MB each and 30 in total. Select several at once or drop them onto the Add pictures area.

The skin paints over the window's panel backgrounds and below text and controls, and never blocks clicks or scrolling.
Settings and pictures stay on this computer in `~/.dsh/storages/window-skin`, shared by every window. The plugin never reads chat content.