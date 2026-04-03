# Chapter 09: 响应式设计

## 学习目标

- 理解什么是响应式设计以及为什么需要它
- 掌握 viewport 元标签的作用
- 掌握相对单位：%、em、rem、vw、vh、vmin、vmax
- 掌握媒体查询 @media 的语法和常用断点
- 理解 Mobile-first 与 Desktop-first 两种策略
- 掌握响应式图片、响应式排版技术
- 掌握 CSS 自定义属性（变量）和 calc() 函数
- 能够实现响应式导航栏、卡片网格、页脚等常见组件

---

## 1. 什么是响应式设计？

响应式设计（Responsive Web Design, RWD）是一种让网页在**不同设备**和**不同屏幕尺寸**下都能良好展示的设计方法。

### 为什么需要响应式设计？

- 用户使用各种设备访问网页：手机、平板、笔记本、大屏显示器
- 屏幕尺寸从 320px（老旧手机）到 2560px+（4K 显示器）不等
- 一个网站不可能为每种设备单独开发一套页面
- 谷歌搜索排名优先展示对移动设备友好的网站

### 响应式设计三大核心技术

1. **弹性布局**：使用相对单位（%、em、rem、vw）代替固定像素
2. **媒体查询**：根据屏幕宽度应用不同的 CSS 规则
3. **弹性媒体**：图片和视频自动缩放，不超出容器

---

## 2. Viewport 元标签

```html
<meta name="viewport" content="width=device-width, initial-scale=1.0">
```

这行代码是响应式设计的**第一步**，必须写在 HTML 的 `<head>` 中。

| 属性              | 作用                         |
|-------------------|------------------------------|
| `width=device-width` | 让页面宽度等于设备屏幕宽度     |
| `initial-scale=1.0`  | 初始缩放比例为 1（不缩放）     |

如果没有这行代码，移动端浏览器会假设页面宽度为 980px，然后缩小整个页面以适应屏幕——导致文字极小、无法正常阅读。

---

## 3. 相对单位

### 3.1 百分比 %

相对于**父元素**的尺寸：

```css
.child {
  width: 50%;     /* 父元素宽度的 50% */
  padding: 5%;    /* padding 的百分比相对于父元素的宽度 */
}
```

### 3.2 em

相对于**当前元素**的 `font-size`（如果用在 font-size 上，则相对于**父元素**的 font-size）：

```css
.parent {
  font-size: 16px;
}

.child {
  font-size: 1.5em;   /* 16px × 1.5 = 24px */
  padding: 2em;        /* 24px × 2 = 48px（相对于自身 font-size） */
}
```

> **注意**：em 会层层叠加——嵌套越深，计算越复杂，容易出错。

### 3.3 rem（推荐）

相对于**根元素**（`<html>`）的 `font-size`：

```css
html {
  font-size: 16px;  /* 浏览器默认值 */
}

.box {
  font-size: 1.5rem;  /* 16px × 1.5 = 24px */
  padding: 2rem;       /* 16px × 2 = 32px */
  margin: 1rem;        /* 16px × 1 = 16px */
}
```

rem 不受嵌套影响，**推荐用于字体大小和间距**。

### 3.4 vw 和 vh

相对于**视口**（浏览器窗口）的尺寸：

| 单位   | 含义                    | 计算方式              |
|--------|------------------------|----------------------|
| `1vw`  | 视口宽度的 1%           | 视口宽度 1200px → 1vw = 12px |
| `1vh`  | 视口高度的 1%           | 视口高度 800px → 1vh = 8px  |
| `1vmin`| vw 和 vh 中**较小**的值  | 适合正方形元素         |
| `1vmax`| vw 和 vh 中**较大**的值  | 较少使用              |

```css
.hero {
  width: 100vw;    /* 占满整个视口宽度 */
  height: 100vh;   /* 占满整个视口高度 */
}

.title {
  font-size: 5vw;  /* 字体大小随窗口宽度变化 */
}
```

### 3.5 单位选择建议

| 场景         | 推荐单位    | 原因                     |
|-------------|-----------|--------------------------|
| 字体大小     | `rem`     | 不受嵌套影响，可整体缩放    |
| 间距和内边距  | `rem`     | 与字体大小保持一致          |
| 容器宽度     | `%` / `vw`| 相对于父元素或视口          |
| 全屏布局     | `vh` / `vw`| 相对于浏览器窗口           |
| 边框和阴影   | `px`      | 细节不需要响应式缩放        |

---

## 4. 媒体查询 @media

媒体查询是响应式设计的核心——根据屏幕条件应用不同的 CSS 规则。

### 4.1 基本语法

```css
@media (条件) {
  /* 满足条件时应用的样式 */
}
```

### 4.2 常用条件

```css
/* 最大宽度：屏幕宽度 ≤ 768px 时生效 */
@media (max-width: 768px) {
  .sidebar { display: none; }
}

/* 最小宽度：屏幕宽度 ≥ 768px 时生效 */
@media (min-width: 768px) {
  .container { max-width: 720px; }
}

/* 范围查询：768px ~ 1024px 之间 */
@media (min-width: 768px) and (max-width: 1024px) {
  .card { width: 50%; }
}
```

### 4.3 常用断点

| 断点名称     | 宽度范围       | 典型设备           |
|-------------|---------------|-------------------|
| 手机         | 0 ~ 576px     | iPhone SE、小屏手机 |
| 大手机       | 576px ~ 768px | iPhone Plus、大屏手机|
| 平板         | 768px ~ 992px | iPad 竖屏          |
| 小桌面       | 992px ~ 1200px| iPad 横屏、小笔记本  |
| 大桌面       | 1200px+       | 桌面显示器          |

> 这些断点并非固定标准，不同框架（Bootstrap、Tailwind）的断点略有差异。根据你的项目和目标用户调整。

---

## 5. Mobile-first vs Desktop-first

### 5.1 Mobile-first（移动优先）—— 推荐

先写**手机端**的样式，然后用 `min-width` 逐步为更大屏幕添加样式：

```css
/* 基础样式 = 手机端样式 */
.container {
  padding: 10px;
}

.card-grid {
  display: grid;
  grid-template-columns: 1fr;   /* 手机：1 列 */
}

/* 平板及以上 */
@media (min-width: 768px) {
  .card-grid {
    grid-template-columns: repeat(2, 1fr);  /* 2 列 */
  }
}

/* 桌面及以上 */
@media (min-width: 1200px) {
  .card-grid {
    grid-template-columns: repeat(4, 1fr);  /* 4 列 */
  }
}
```

### 5.2 Desktop-first（桌面优先）

先写**桌面端**的样式，然后用 `max-width` 逐步为更小屏幕覆盖：

```css
/* 基础样式 = 桌面端样式 */
.card-grid {
  grid-template-columns: repeat(4, 1fr);  /* 4 列 */
}

/* 平板 */
@media (max-width: 1199px) {
  .card-grid {
    grid-template-columns: repeat(2, 1fr);  /* 2 列 */
  }
}

/* 手机 */
@media (max-width: 767px) {
  .card-grid {
    grid-template-columns: 1fr;  /* 1 列 */
  }
}
```

### 为什么推荐 Mobile-first？

1. **性能更好**：手机端加载最少的 CSS
2. **渐进增强**：从简单到复杂，不容易遗漏
3. **行业趋势**：超过 60% 的网页流量来自移动设备
4. **代码更简洁**：基础样式就是最简的布局

---

## 6. 响应式图片

### 6.1 基本响应式图片

```css
img {
  max-width: 100%;  /* 不超出容器宽度 */
  height: auto;      /* 保持宽高比 */
  display: block;
}
```

### 6.2 object-fit

控制图片在容器中的填充方式（类似背景图的 background-size）：

```css
.image-container img {
  width: 100%;
  height: 200px;
  object-fit: cover;   /* 裁剪填满容器，保持比例 */
}
```

| 值         | 效果                         |
|-----------|------------------------------|
| `fill`    | 拉伸填满（可能变形）           |
| `contain` | 完整显示，可能留白             |
| `cover`   | 裁剪填满，保持比例（最常用）    |
| `none`    | 保持原尺寸                    |

---

## 7. 响应式排版

### 7.1 使用 rem 基础字号

```css
html {
  font-size: 16px;  /* 默认基础字号 */
}

@media (max-width: 768px) {
  html {
    font-size: 14px;  /* 小屏减小基础字号，所有 rem 单位自动缩小 */
  }
}
```

### 7.2 clamp() 实现流体排版（推荐）

`clamp(最小值, 首选值, 最大值)` 可以让字体大小在一个范围内自动缩放：

```css
h1 {
  /* 最小 24px，首选 5vw，最大 60px */
  font-size: clamp(24px, 5vw, 60px);
}

p {
  /* 最小 14px，首选 1.2vw + 0.5rem，最大 18px */
  font-size: clamp(14px, calc(1.2vw + 0.5rem), 18px);
}
```

`clamp()` 的优势是**不需要媒体查询**就能实现流畅的字体缩放。

---

## 8. CSS 自定义属性（CSS 变量）

### 8.1 声明和使用

```css
/* 在 :root 中声明全局变量 */
:root {
  --primary-color: #27ae60;
  --text-color: #333;
  --spacing: 20px;
  --border-radius: 8px;
}

/* 使用变量 */
.button {
  background-color: var(--primary-color);
  color: white;
  padding: var(--spacing);
  border-radius: var(--border-radius);
}
```

### 8.2 带默认值

```css
.box {
  /* 如果 --box-color 未定义，使用 #999 作为默认值 */
  color: var(--box-color, #999);
}
```

### 8.3 在媒体查询中修改变量

这是 CSS 变量最强大的用法——只需修改变量值，所有引用该变量的地方自动更新：

```css
:root {
  --container-padding: 40px;
  --font-size-heading: 36px;
  --grid-columns: 4;
}

@media (max-width: 768px) {
  :root {
    --container-padding: 15px;
    --font-size-heading: 24px;
    --grid-columns: 1;
  }
}
```

### 8.4 CSS 变量 vs 预处理器变量

| 特性         | CSS 变量（--var）        | Sass/Less 变量（$var）  |
|-------------|------------------------|------------------------|
| 运行时修改   | 可以（通过 JS 或媒体查询）| 不可以（编译时确定）      |
| 级联和继承   | 支持                    | 不支持                  |
| 浏览器兼容   | 现代浏览器全部支持        | 需要编译工具             |
| 作用域       | 可以局部作用域           | 全局                    |

---

## 9. calc() 函数

`calc()` 可以在 CSS 中进行数学运算，并且**支持混合单位**：

```css
.sidebar {
  width: 250px;
}

.main-content {
  /* 总宽度减去侧边栏宽度和间距 */
  width: calc(100% - 250px - 20px);
}

.element {
  /* rem 和 px 混合计算 */
  padding: calc(1rem + 10px);

  /* vw 和 px 混合 */
  font-size: calc(16px + 0.5vw);

  /* 百分比和固定值混合 */
  height: calc(100vh - 60px);  /* 视口高度减去导航栏高度 */
}
```

### 运算符规则

- `+` 和 `-` 两边**必须有空格**：`calc(100% - 20px)`（正确）`calc(100%-20px)`（错误）
- `*` 和 `/` 不强制空格，但建议加上
- 可以嵌套：`calc(calc(100% - 40px) / 3)`

---

## 10. 响应式布局模式

### 10.1 Flexbox 响应式

```css
.flex-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
}

.flex-grid .item {
  flex: 1 1 300px;  /* 最小 300px，自动换行 */
}
```

### 10.2 Grid 响应式（auto-fill / auto-fit）

```css
.grid {
  display: grid;
  gap: 20px;
  /* 自动填充列，每列最小 250px，最大 1fr */
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
}
```

`auto-fill` vs `auto-fit`：

- `auto-fill`：尽可能多放列，即使有空列也保留空间
- `auto-fit`：尽可能多放列，空列被折叠（项目会拉伸填满）

### 10.3 Grid + 媒体查询

```css
.grid {
  display: grid;
  gap: 20px;
  grid-template-columns: 1fr;              /* 手机：1 列 */
}

@media (min-width: 768px) {
  .grid {
    grid-template-columns: repeat(2, 1fr); /* 平板：2 列 */
  }
}

@media (min-width: 1200px) {
  .grid {
    grid-template-columns: repeat(4, 1fr); /* 桌面：4 列 */
  }
}
```

---

## 11. 实用案例

### 11.1 响应式导航栏

桌面端显示完整链接，移动端隐藏链接显示汉堡按钮（需配合 JS 展开）：

```css
.nav-links {
  display: flex;
  gap: 20px;
}

.hamburger {
  display: none;
}

@media (max-width: 768px) {
  .nav-links {
    display: none;     /* 手机端隐藏链接 */
  }

  .hamburger {
    display: block;    /* 手机端显示汉堡按钮 */
  }
}
```

### 11.2 响应式卡片网格

使用 Grid 的 `auto-fill` + `minmax()` 实现零媒体查询的自适应网格：

```css
.card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 20px;
}
```

### 11.3 响应式页脚

```css
.footer-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 30px;
}

@media (max-width: 768px) {
  .footer-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 480px) {
  .footer-grid {
    grid-template-columns: 1fr;
  }
}
```

---

## 12. 属性速查表

### 媒体查询

| 写法                                    | 含义                        |
|-----------------------------------------|----------------------------|
| `@media (max-width: 768px)`             | 屏幕宽度 ≤ 768px 时生效      |
| `@media (min-width: 768px)`             | 屏幕宽度 ≥ 768px 时生效      |
| `@media (min-width: 768px) and (max-width: 1024px)` | 768px ~ 1024px 之间 |
| `@media (orientation: portrait)`        | 竖屏时生效                   |
| `@media (orientation: landscape)`       | 横屏时生效                   |

### 相对单位

| 单位    | 相对于            | 典型用途          |
|--------|------------------|------------------|
| `%`    | 父元素            | 容器宽度          |
| `em`   | 当前元素 font-size | 组件内间距         |
| `rem`  | 根元素 font-size   | 全局字体和间距     |
| `vw`   | 视口宽度           | 全屏宽度          |
| `vh`   | 视口高度           | 全屏高度          |
| `vmin` | vw/vh 较小值       | 正方形元素         |
| `vmax` | vw/vh 较大值       | 较少使用          |

### CSS 函数

| 函数      | 语法                              | 用途               |
|----------|-----------------------------------|--------------------|
| `calc()` | `calc(100% - 60px)`              | 混合单位计算         |
| `clamp()`| `clamp(16px, 4vw, 48px)`         | 限制值的范围         |
| `var()`  | `var(--name, fallback)`           | 使用 CSS 变量       |
| `min()`  | `min(50vw, 600px)`               | 取较小值            |
| `max()`  | `max(300px, 30vw)`               | 取较大值            |

---

## 配套练习

打开 `index.html` 查看完整的响应式设计演示。尝试：

1. **缩放浏览器窗口**，观察卡片从 4 列 → 2 列 → 1 列的变化
2. 观察页面顶部的"当前断点"指示器随窗口宽度变化
3. 使用 F12 开发者工具的**设备模拟模式**（手机图标）测试不同设备
4. 修改 `:root` 中的 CSS 变量值，观察全局样式变化
5. 尝试将 `clamp()` 中的值修改为不同范围，观察字体缩放效果
6. 在开发者工具中切换设备视口大小，观察导航栏从完整链接变为汉堡菜单
