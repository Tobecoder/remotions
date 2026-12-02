# 八格动效展示 · 自带动画

默认有声波脉冲、逐字对比、曲线展开、文字翻转、卡片展开、进度推进、盖章回弹和缩略图进度轴。打开即播，默认素材都用代码绘制。外层复用第 19 段的两排布局、入场和依次亮边。视觉状态待确认。

可以直接运行 [独立 Remotion 入口](./index.tsx)，也可以在 [Example.tsx](./Example.tsx) 的传参处改标题及任意一格。格子的键按显示顺序为 `wave`、`typing`、`curve`、`flip`、`fan`、`progress`、`stamp`、`strip`。每格可传 `label`、`text`、`color`。要替换成视频，把文件放到当前 Remotion 项目的公开素材目录，再传 `video` 文件名。短视频会静音循环。

```tsx
<AnimatedGridExample
  title="交付流程"
  tiles={{
    progress: {label: '打样进度', text: '制作中', color: '#4577cd'},
    stamp: {text: '验收'},
    strip: {label: '我的预览', video: 'my-preview.mp4'},
  }}
/>
```

复用时保留左到右的亮边顺序及其他格子继续播放的效果。建议视频为 16:9。默认入口可以用 `node examples/component-examples/animated-grid/render.mjs` 导出预览。
