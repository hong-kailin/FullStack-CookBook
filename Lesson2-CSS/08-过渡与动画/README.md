# Chapter 08: 过渡与动画

## 学习目标

- 掌握 CSS Transition（过渡）的四个子属性及简写
- 理解常见的时间函数（timing function）及其视觉效果
- 了解哪些 CSS 属性可以被过渡
- 掌握 CSS Transform（变换）的 2D 和 3D 操作
- 理解 transform-origin 和多重变换的组合
- 掌握 CSS Animation（动画）与 @keyframes 的完整用法
- 理解 animation-fill-mode 的四种模式
- 能够实现常见的动画效果：按钮悬停、加载动画、卡片翻转、弹跳球、打字机

---

## 1. CSS Transition（过渡）

过渡是最简单的 CSS 动画方式——**当属性值发生变化时，让变化平滑过渡而非瞬间跳变**。

### 1.1 四个子属性

```css
.box {
  /* 1. 要过渡哪个属性 */
  transition-property: background-color;

  /* 2. 过渡持续多长时间 */
  transition-duration: 0.3s;

  /* 3. 速度曲线（缓动函数） */
  transition-timing-function: ease;

  /* 4. 延迟多久后开始过渡 */
  transition-delay: 0s;
}
```

| 属性 | 说明 | 默认值 |
|------|------|--------|
| `transition-property` | 需要过渡的属性名 | `all` |
| `transition-duration` | 过渡持续时间 | `0s` |
| `transition-timing-function` | 速度曲线 | `ease` |
| `transition-delay` | 延迟时间 | `0s` |

### 1.2 transition 简写

```css
/* 简写格式：property duration timing-function delay */
.box {
  transition: background-color 0.3s ease 0s;
}

/* 多个属性用逗号分隔 */
.box {
  transition: background-color 0.3s ease,
              transform 0.5s ease-out,
              box-shadow 0.3s ease;
}

/* 所有可过渡属性统一设置 */
.box {
  transition: all 0.3s ease;
}
```

> **提示**：`transition: all` 虽然方便，但在性能敏感场景中应尽量指定具体属性。

### 1.3 基本用法

```css
.button {
  background-color: #3498db;
  color: white;
  padding: 10px 20px;
  transition: background-color 0.3s ease;
}

.button:hover {
  background-color: #2980b9;
}
```

过渡的触发条件可以是：
- `:hover`、`:focus`、`:active` 等伪类
- JavaScript 添加/移除 class
- 媒体查询变化

---

## 2. 时间函数（Timing Function）

时间函数决定了过渡/动画的**速度变化曲线**。

### 2.1 预设关键字

| 关键字 | 说明 | 特点 |
|--------|------|------|
| `ease` | 默认值 | 慢→快→慢，最自然 |
| `linear` | 线性 | 匀速运动，无加减速 |
| `ease-in` | 缓入 | 慢慢开始，越来越快 |
| `ease-out` | 缓出 | 快速开始，慢慢结束 |
| `ease-in-out` | 缓入缓出 | 两端慢、中间快 |

```css
.box1 { transition-timing-function: ease; }
.box2 { transition-timing-function: linear; }
.box3 { transition-timing-function: ease-in; }
.box4 { transition-timing-function: ease-out; }
.box5 { transition-timing-function: ease-in-out; }
```

### 2.2 cubic-bezier() 自定义曲线

所有预设关键字都是 `cubic-bezier()` 的简写：

```css
ease       → cubic-bezier(0.25, 0.1, 0.25, 1.0)
linear     → cubic-bezier(0.0, 0.0, 1.0, 1.0)
ease-in    → cubic-bezier(0.42, 0, 1.0, 1.0)
ease-out   → cubic-bezier(0, 0, 0.58, 1.0)
ease-in-out→ cubic-bezier(0.42, 0, 0.58, 1.0)
```

自定义弹性效果：

```css
/* 弹跳效果（超出目标值再回弹） */
.box {
  transition-timing-function: cubic-bezier(0.68, -0.55, 0.27, 1.55);
}
```

### 2.3 steps() 阶梯函数

```css
/* 分5步完成，每步瞬间跳到下一帧 */
.box {
  transition-timing-function: steps(5, end);
}
```

`steps()` 常用于逐帧动画（如精灵图动画、打字机效果）。

---

## 3. 哪些属性可以被过渡？

**可过渡属性**必须有**可计算的中间值**。

### 常见可过渡属性

| 类别 | 属性 |
|------|------|
| 尺寸 | `width`, `height`, `max-width`, `max-height`, `padding`, `margin` |
| 颜色 | `color`, `background-color`, `border-color`, `outline-color` |
| 透明度 | `opacity` |
| 位置 | `top`, `right`, `bottom`, `left` |
| 变换 | `transform`（包括 translate/rotate/scale/skew） |
| 阴影 | `box-shadow`, `text-shadow` |
| 边框 | `border-width`, `border-radius` |
| 字体 | `font-size`, `letter-spacing`, `line-height` |

### 不可过渡属性

- `display`（block ↔ none 无法过渡）
- `font-family`
- `background-image`（渐变除外）
- `position`（static ↔ relative 等）

> **技巧**：想隐藏元素时用 `opacity: 0` + `visibility: hidden` 代替 `display: none`，这样可以实现过渡效果。

---

## 4. CSS Transform（变换）

Transform 用于对元素进行**几何变换**，不会影响文档流（不会推动其他元素）。

### 4.1 2D 变换函数

#### translate（位移）

```css
transform: translateX(50px);     /* 水平右移50px */
transform: translateY(-30px);    /* 垂直上移30px */
transform: translate(50px, -30px); /* 同时设置X和Y */
```

#### rotate（旋转）

```css
transform: rotate(45deg);       /* 顺时针旋转45度 */
transform: rotate(-90deg);      /* 逆时针旋转90度 */
```

#### scale（缩放）

```css
transform: scaleX(1.5);         /* 水平放大1.5倍 */
transform: scaleY(0.5);         /* 垂直缩小到0.5倍 */
transform: scale(1.5);          /* 等比放大1.5倍 */
transform: scale(1.5, 0.8);     /* 水平1.5倍，垂直0.8倍 */
```

#### skew（倾斜）

```css
transform: skewX(15deg);        /* 水平倾斜15度 */
transform: skewY(10deg);        /* 垂直倾斜10度 */
transform: skew(15deg, 10deg);  /* 同时设置X和Y */
```

### 4.2 transform-origin（变换原点）

默认变换原点是元素的**中心**（50% 50%）。可以改变原点位置：

```css
transform-origin: center center;   /* 默认：中心 */
transform-origin: top left;        /* 左上角 */
transform-origin: bottom right;    /* 右下角 */
transform-origin: 0 0;             /* 等同于 top left */
transform-origin: 100% 100%;       /* 等同于 bottom right */
transform-origin: 50px 30px;       /* 具体坐标 */
```

```css
/* 从左上角旋转（像开门一样） */
.door {
  transform-origin: left top;
  transition: transform 0.5s ease;
}
.door:hover {
  transform: rotate(-45deg);
}
```

### 4.3 多重变换

多个变换函数写在同一个 `transform` 属性中，用空格分隔：

```css
/* 先向右移动100px，再旋转45度，再放大1.2倍 */
transform: translateX(100px) rotate(45deg) scale(1.2);
```

> **注意**：变换的顺序很重要！`translate` 再 `rotate` 与 `rotate` 再 `translate` 的效果不同，因为后续变换是基于前一步变换后的坐标系。

---

## 5. 3D 变换

### 5.1 perspective（透视距离）

`perspective` 定义观察者与 z=0 平面的距离，数值越小透视效果越强烈：

```css
/* 方式一：设置在父元素上（推荐，子元素共享同一个透视点） */
.parent {
  perspective: 800px;
}

/* 方式二：设置在元素自身 */
.box {
  transform: perspective(800px) rotateY(45deg);
}
```

### 5.2 3D 旋转

```css
transform: rotateX(45deg);    /* 绕X轴旋转（上下翻转） */
transform: rotateY(45deg);    /* 绕Y轴旋转（左右翻转） */
transform: rotateZ(45deg);    /* 绕Z轴旋转（等同于 rotate()） */
transform: rotate3d(1, 1, 0, 45deg);  /* 自定义轴旋转 */
```

### 5.3 3D 位移与其他

```css
transform: translateZ(100px);          /* 沿Z轴移动（靠近/远离观察者） */
transform: translate3d(50px, 30px, 100px);

transform: scaleZ(2);                  /* Z轴缩放 */
```

### 5.4 transform-style

```css
.parent {
  transform-style: preserve-3d;  /* 子元素保留3D空间 */
}
```

### 5.5 backface-visibility

```css
.card-face {
  backface-visibility: hidden;   /* 背面不可见（用于卡片翻转） */
}
```

---

## 6. CSS Animation（动画）

动画比过渡更强大——它可以**自动播放**，不需要触发条件，且支持**多个关键帧**。

### 6.1 @keyframes 定义关键帧

```css
/* 方式一：from / to */
@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

/* 方式二：百分比（更灵活） */
@keyframes bounce {
  0%   { transform: translateY(0); }
  30%  { transform: translateY(-50px); }
  50%  { transform: translateY(0); }
  70%  { transform: translateY(-25px); }
  100% { transform: translateY(0); }
}
```

### 6.2 animation 子属性

```css
.box {
  animation-name: fadeIn;              /* 动画名称（对应 @keyframes） */
  animation-duration: 1s;             /* 持续时间 */
  animation-timing-function: ease;    /* 速度曲线 */
  animation-delay: 0.5s;              /* 延迟 */
  animation-iteration-count: infinite;/* 播放次数（infinite = 无限） */
  animation-direction: alternate;     /* 播放方向 */
  animation-fill-mode: forwards;      /* 结束后保持最终帧 */
  animation-play-state: running;      /* 播放状态 */
}
```

| 属性 | 说明 | 常用值 |
|------|------|--------|
| `animation-name` | 动画名称 | `@keyframes` 中定义的名称 |
| `animation-duration` | 持续时间 | `1s`, `500ms` |
| `animation-timing-function` | 速度曲线 | `ease`, `linear`, `cubic-bezier(...)` |
| `animation-delay` | 延迟时间 | `0s`, `0.5s`, `-1s`（提前开始） |
| `animation-iteration-count` | 播放次数 | `1`, `3`, `infinite` |
| `animation-direction` | 播放方向 | `normal`, `reverse`, `alternate`, `alternate-reverse` |
| `animation-fill-mode` | 填充模式 | `none`, `forwards`, `backwards`, `both` |
| `animation-play-state` | 播放/暂停 | `running`, `paused` |

### 6.3 animation-direction 详解

| 值 | 说明 |
|----|------|
| `normal` | 正向播放（0% → 100%） |
| `reverse` | 反向播放（100% → 0%） |
| `alternate` | 奇数次正向，偶数次反向（来回播放） |
| `alternate-reverse` | 奇数次反向，偶数次正向 |

### 6.4 animation-fill-mode 详解

`fill-mode` 控制动画**播放前和播放后**元素的状态：

| 值 | 播放前 | 播放后 |
|----|--------|--------|
| `none` | 使用元素原始样式 | 回到元素原始样式 |
| `forwards` | 使用元素原始样式 | **保持最后一帧** |
| `backwards` | **应用第一帧**（延迟期间可见） | 回到元素原始样式 |
| `both` | **应用第一帧** | **保持最后一帧** |

```css
/* 常见场景：淡入后保持可见 */
.box {
  opacity: 0;
  animation: fadeIn 1s ease forwards;
}
```

### 6.5 animation 简写

```css
/* 简写格式：name duration timing-function delay iteration-count direction fill-mode */
.box {
  animation: fadeIn 1s ease 0.5s infinite alternate forwards;
}

/* 多个动画用逗号分隔 */
.box {
  animation: fadeIn 1s ease,
             slideUp 0.5s ease-out 0.3s forwards;
}
```

---

## 7. Transition vs Animation

| 对比 | Transition | Animation |
|------|-----------|-----------|
| 触发方式 | 需要状态变化触发（如 :hover） | 可以自动播放 |
| 关键帧 | 只有起始和结束两个状态 | 可以定义多个关键帧 |
| 循环 | 不能循环 | 支持无限循环 |
| 播放控制 | 无法暂停 | 可以暂停/恢复 |
| 适用场景 | 简单的悬停效果、状态切换 | 复杂动画、自动播放、加载动画 |

> **选择原则**：简单的交互反馈用 Transition，复杂的自主动画用 Animation。

---

## 8. 实用案例

### 8.1 按钮悬停效果

```css
.btn {
  padding: 12px 30px;
  background-color: #3498db;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.btn:hover {
  background-color: #2980b9;
  transform: translateY(-3px);
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
}
```

### 8.2 加载旋转器（Spinner）

```css
@keyframes spin {
  from { transform: rotate(0deg); }
  to   { transform: rotate(360deg); }
}

.spinner {
  width: 40px;
  height: 40px;
  border: 4px solid #ecf0f1;
  border-top-color: #3498db;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}
```

### 8.3 卡片翻转

```css
.card-container {
  perspective: 800px;
  width: 200px;
  height: 260px;
}

.card {
  width: 100%;
  height: 100%;
  position: relative;
  transform-style: preserve-3d;
  transition: transform 0.6s ease;
}

.card-container:hover .card {
  transform: rotateY(180deg);
}

.card-front, .card-back {
  position: absolute;
  width: 100%;
  height: 100%;
  backface-visibility: hidden;
  border-radius: 10px;
}

.card-back {
  transform: rotateY(180deg);
}
```

### 8.4 弹跳球

```css
@keyframes bounce {
  0%, 100% {
    transform: translateY(0);
    animation-timing-function: ease-out;
  }
  50% {
    transform: translateY(-120px);
    animation-timing-function: ease-in;
  }
}

.ball {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: #e74c3c;
  animation: bounce 0.8s infinite;
}
```

### 8.5 打字机效果

```css
@keyframes typing {
  from { width: 0; }
  to   { width: 100%; }
}

@keyframes blink {
  50% { border-color: transparent; }
}

.typing-text {
  font-family: Consolas, monospace;
  overflow: hidden;
  white-space: nowrap;
  border-right: 3px solid #333;
  width: 0;
  animation: typing 3s steps(20, end) forwards,
             blink 0.7s step-end infinite;
}
```

---

## 9. 性能优化建议

1. **优先使用 `transform` 和 `opacity`** 做动画——它们由 GPU 加速，性能最好
2. **避免动画 `width`、`height`、`top`、`left`** 等触发布局重计算的属性
3. 使用 `will-change` 提前告知浏览器哪些属性会变化：
   ```css
   .box {
     will-change: transform, opacity;
   }
   ```
4. 动画结束后移除 `will-change`，避免长期占用 GPU 内存
5. 使用 `transform: translateZ(0)` 或 `transform: translate3d(0,0,0)` 触发 GPU 加速（hack 方式）

---

## 10. 属性速查总结

### Transition 属性

| 属性 | 说明 | 示例 |
|------|------|------|
| `transition-property` | 过渡属性 | `all`, `transform`, `opacity` |
| `transition-duration` | 持续时间 | `0.3s`, `500ms` |
| `transition-timing-function` | 速度曲线 | `ease`, `linear`, `cubic-bezier(...)` |
| `transition-delay` | 延迟时间 | `0s`, `0.2s` |
| `transition` | 简写 | `all 0.3s ease 0s` |

### Transform 属性

| 函数 | 说明 | 示例 |
|------|------|------|
| `translate(x, y)` | 位移 | `translate(50px, 20px)` |
| `rotate(angle)` | 旋转 | `rotate(45deg)` |
| `scale(x, y)` | 缩放 | `scale(1.5)` |
| `skew(x, y)` | 倾斜 | `skew(15deg, 5deg)` |
| `rotateX/Y/Z` | 3D 旋转 | `rotateY(180deg)` |
| `perspective()` | 透视 | `perspective(800px)` |
| `transform-origin` | 变换原点 | `center`, `top left` |

### Animation 属性

| 属性 | 说明 | 示例 |
|------|------|------|
| `animation-name` | 动画名称 | `fadeIn`, `bounce` |
| `animation-duration` | 持续时间 | `1s`, `500ms` |
| `animation-timing-function` | 速度曲线 | `ease`, `steps(5, end)` |
| `animation-delay` | 延迟时间 | `0s`, `0.5s` |
| `animation-iteration-count` | 播放次数 | `1`, `infinite` |
| `animation-direction` | 方向 | `normal`, `alternate` |
| `animation-fill-mode` | 填充模式 | `none`, `forwards`, `both` |
| `animation` | 简写 | `fadeIn 1s ease forwards` |

---

## 配套练习

打开 `index.html` 查看所有过渡与动画效果的交互式演示。尝试：

1. 悬停各个演示方块，观察不同过渡效果
2. 对比不同时间函数（ease / linear / ease-in 等）的速度差异
3. 观察各种 Transform 变换的视觉效果
4. 悬停翻转卡片，体验 3D 变换
5. 观察自动播放的动画（旋转器、脉冲、弹跳球、打字机）
6. 使用浏览器 F12 开发者工具，在 Animation 面板查看和调试动画
