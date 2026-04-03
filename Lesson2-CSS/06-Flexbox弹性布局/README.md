# Chapter 06: Flexbox 弹性布局

## 学习目标

- 理解 Flexbox 布局的核心概念：主轴与交叉轴
- 掌握 Flex 容器属性：flex-direction、flex-wrap、justify-content、align-items、align-content、gap
- 掌握 Flex 项目属性：flex-grow、flex-shrink、flex-basis、flex 简写、align-self、order
- 能够使用 Flexbox 实现常见布局：导航栏、卡片布局、圣杯布局、居中技巧

---

## 1. 什么是 Flexbox？

Flexbox（弹性盒子布局）是 CSS3 中引入的一种**一维布局模型**，专门用于在**一个方向**上（水平或垂直）排列元素。

### 为什么使用 Flexbox？

在 Flexbox 出现之前，我们使用浮动（float）和定位（position）来做布局，这两种方式都有明显的缺点：

- 浮动需要手动清除，容易导致父元素高度塌陷
- 垂直居中非常困难
- 等高列布局需要各种 hack
- 元素顺序受限于 HTML 结构

Flexbox 解决了这些问题：

- **自动分配空间**：子元素可以自动伸缩来填充或收缩
- **轻松居中**：水平垂直居中只需两行代码
- **灵活排序**：无需修改 HTML 就能改变显示顺序
- **等高布局**：同行元素自动等高

---

## 2. 核心概念：容器与项目

```
                    主轴方向（main axis）
              ─────────────────────────────────→

        ┌─────────────────────────────────────┐   ↑
   ↓    │  ┌─────┐  ┌─────┐  ┌─────┐        │   │
   交    │  │  1  │  │  2  │  │  3  │        │   │ 交叉轴
   叉    │  └─────┘  └─────┘  └─────┘        │   │ （cross axis）
   轴    │                                     │   │
        └─────────────────────────────────────┘   ↓

        ↑ Flex 容器（display: flex 的父元素）
             ↑ Flex 项目（容器的直接子元素）
```

- **Flex 容器**：设置了 `display: flex` 的元素
- **Flex 项目**：容器的**直接子元素**（自动成为 flex 项目）
- **主轴（Main Axis）**：项目排列的方向（默认水平从左到右）
- **交叉轴（Cross Axis）**：垂直于主轴的方向

---

## 3. 开启 Flex 布局

```css
.container {
  display: flex;        /* 块级弹性容器 */
}

/* 或 */
.container {
  display: inline-flex; /* 行内弹性容器 */
}
```

一旦设置了 `display: flex`，子元素会默认：
- 沿主轴（水平方向）排列
- 不换行
- 自动收缩以适应容器

---

## 4. 容器属性

### 4.1 flex-direction —— 主轴方向

```css
.container {
  flex-direction: row;            /* 默认值：水平从左到右 → */
  flex-direction: row-reverse;    /* 水平从右到左 ← */
  flex-direction: column;         /* 垂直从上到下 ↓ */
  flex-direction: column-reverse; /* 垂直从下到上 ↑ */
}
```

| 值               | 主轴方向    | 起点   |
|------------------|-----------|--------|
| `row`            | 水平 →    | 左侧   |
| `row-reverse`    | 水平 ←    | 右侧   |
| `column`         | 垂直 ↓    | 顶部   |
| `column-reverse` | 垂直 ↑    | 底部   |

### 4.2 flex-wrap —— 是否换行

```css
.container {
  flex-wrap: nowrap;       /* 默认值：不换行，项目可能被压缩 */
  flex-wrap: wrap;         /* 换行，第一行在上方 */
  flex-wrap: wrap-reverse; /* 换行，第一行在下方 */
}
```

### 4.3 flex-flow —— 简写

```css
.container {
  flex-flow: row wrap;  /* = flex-direction: row + flex-wrap: wrap */
}
```

### 4.4 justify-content —— 主轴对齐

控制项目在**主轴**上的对齐方式：

```css
.container {
  justify-content: flex-start;    /* 默认值：靠主轴起点 */
  justify-content: flex-end;      /* 靠主轴终点 */
  justify-content: center;        /* 居中 */
  justify-content: space-between; /* 两端对齐，中间等距 */
  justify-content: space-around;  /* 每个项目两侧等距 */
  justify-content: space-evenly;  /* 所有间距完全相等 */
}
```

**图解：**

```
flex-start:     |■ ■ ■          |
flex-end:       |          ■ ■ ■|
center:         |     ■ ■ ■     |
space-between:  |■      ■      ■|
space-around:   |  ■    ■    ■  |
space-evenly:   |   ■   ■   ■   |
```

### 4.5 align-items —— 交叉轴对齐（单行）

控制项目在**交叉轴**上的对齐方式：

```css
.container {
  align-items: stretch;    /* 默认值：拉伸填满容器高度 */
  align-items: flex-start; /* 靠交叉轴起点（顶部） */
  align-items: flex-end;   /* 靠交叉轴终点（底部） */
  align-items: center;     /* 交叉轴居中 */
  align-items: baseline;   /* 按文字基线对齐 */
}
```

### 4.6 align-content —— 交叉轴对齐（多行）

当有**多行**项目时（flex-wrap: wrap），控制各行在交叉轴上的分布：

```css
.container {
  flex-wrap: wrap;  /* 必须换行才生效 */
  align-content: flex-start;    /* 行紧靠顶部 */
  align-content: flex-end;      /* 行紧靠底部 */
  align-content: center;        /* 行居中 */
  align-content: space-between; /* 两端对齐 */
  align-content: space-around;  /* 每行两侧等距 */
  align-content: stretch;       /* 默认值：行拉伸填满 */
}
```

> **注意**：`align-items` 控制的是**单行内**项目的对齐，`align-content` 控制的是**多行之间**的分布。

### 4.7 gap —— 项目间距

```css
.container {
  gap: 10px;              /* 行间距和列间距都是 10px */
  gap: 10px 20px;         /* 行间距 10px，列间距 20px */
  row-gap: 10px;          /* 只设置行间距 */
  column-gap: 20px;       /* 只设置列间距 */
}
```

`gap` 比给每个项目设置 margin 更简洁，而且不会产生多余的外边距。

---

## 5. 项目属性

### 5.1 flex-grow —— 放大比例

```css
.item {
  flex-grow: 0;  /* 默认值：不放大 */
  flex-grow: 1;  /* 等比例分配剩余空间 */
}
```

**原理**：当容器有剩余空间时，`flex-grow` 决定每个项目分配多少剩余空间。

```
容器宽度 600px，3 个项目各 100px，剩余 300px

item1: flex-grow: 1  → 100 + 300*(1/6) = 150px
item2: flex-grow: 2  → 100 + 300*(2/6) = 200px
item3: flex-grow: 3  → 100 + 300*(3/6) = 250px
```

### 5.2 flex-shrink —— 缩小比例

```css
.item {
  flex-shrink: 1;  /* 默认值：等比例缩小 */
  flex-shrink: 0;  /* 不缩小 */
}
```

当容器空间不足时，`flex-shrink` 决定项目如何缩小。

### 5.3 flex-basis —— 初始大小

```css
.item {
  flex-basis: auto;  /* 默认值：按内容或 width 决定 */
  flex-basis: 200px; /* 设置初始宽度为 200px */
  flex-basis: 30%;   /* 设置初始宽度为容器的 30% */
}
```

`flex-basis` 优先级高于 `width`（在主轴为水平方向时）。

### 5.4 flex —— 简写属性（重要）

```css
.item {
  flex: 0 1 auto;  /* 默认值：不放大、等比缩小、自动宽度 */
  flex: 1;         /* = flex: 1 1 0%（等比放大，等比缩小，初始 0） */
  flex: auto;      /* = flex: 1 1 auto */
  flex: none;      /* = flex: 0 0 auto（不伸缩） */
}
```

**推荐使用 `flex` 简写而不是分开写三个属性。**

常见用法：

```css
/* 所有项目等分空间 */
.item { flex: 1; }

/* 固定宽度，不参与伸缩 */
.sidebar { flex: 0 0 250px; }

/* 填充剩余空间 */
.main { flex: 1; }
```

### 5.5 align-self —— 单个项目的交叉轴对齐

覆盖容器的 `align-items` 设置，让某个项目有不同的对齐方式：

```css
.item {
  align-self: auto;       /* 默认值：继承容器的 align-items */
  align-self: flex-start;
  align-self: flex-end;
  align-self: center;
  align-self: stretch;
  align-self: baseline;
}
```

### 5.6 order —— 排列顺序

```css
.item {
  order: 0;   /* 默认值，数值越小越靠前 */
  order: -1;  /* 排在最前面 */
  order: 99;  /* 排在最后面 */
}
```

`order` 只影响视觉顺序，不改变 DOM 结构和 Tab 键顺序。

---

## 6. 实用布局案例

### 6.1 水平垂直居中

最简单的居中方案——只需三行：

```css
.center-container {
  display: flex;
  justify-content: center;  /* 水平居中 */
  align-items: center;      /* 垂直居中 */
}
```

### 6.2 响应式导航栏

```css
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 20px;
  height: 60px;
  background-color: #2c3e50;
}

.nav-links {
  display: flex;
  gap: 20px;
  list-style: none;
}
```

### 6.3 卡片布局（自动换行）

```css
.card-container {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
}

.card {
  flex: 1 1 280px;  /* 最小 280px，自动换行 */
}
```

### 6.4 圣杯布局（经典三栏）

```css
.holy-grail {
  display: flex;
  min-height: 100vh;
}

.left-sidebar {
  flex: 0 0 200px;   /* 固定 200px */
}

.main-content {
  flex: 1;           /* 自适应填充 */
}

.right-sidebar {
  flex: 0 0 200px;   /* 固定 200px */
}
```

### 6.5 页脚固定在底部（Sticky Footer）

```css
body {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

main {
  flex: 1;  /* 内容区填满剩余空间，把 footer 推到底部 */
}
```

---

## 7. Flexbox 属性速查表

### 容器属性

| 属性              | 作用         | 常用值                                              |
|-------------------|------------|-----------------------------------------------------|
| `display`         | 开启 flex   | `flex`、`inline-flex`                                |
| `flex-direction`  | 主轴方向     | `row`、`row-reverse`、`column`、`column-reverse`     |
| `flex-wrap`       | 是否换行     | `nowrap`、`wrap`、`wrap-reverse`                     |
| `justify-content` | 主轴对齐     | `flex-start`、`center`、`space-between`、`space-evenly` |
| `align-items`     | 交叉轴对齐   | `stretch`、`flex-start`、`center`、`baseline`        |
| `align-content`   | 多行对齐     | `flex-start`、`center`、`space-between`、`stretch`   |
| `gap`             | 项目间距     | `10px`、`10px 20px`                                  |

### 项目属性

| 属性          | 作用         | 默认值    | 常用值                  |
|--------------|------------|----------|------------------------|
| `flex-grow`  | 放大比例     | `0`      | `0`、`1`、`2`           |
| `flex-shrink`| 缩小比例     | `1`      | `0`、`1`                |
| `flex-basis` | 初始大小     | `auto`   | `auto`、`0%`、`200px`   |
| `flex`       | 简写        | `0 1 auto`| `1`、`auto`、`none`     |
| `align-self` | 单独对齐     | `auto`   | `center`、`flex-end`    |
| `order`      | 排列顺序     | `0`      | `-1`、`0`、`1`          |

---

## 配套练习

打开 `index.html` 查看所有 Flexbox 属性的交互式演示。尝试：

1. 观察 flex-direction 改变时，主轴方向的变化
2. 对比 justify-content 的六种对齐方式
3. 修改 flex-grow 数值，观察项目如何分配空间
4. 使用 F12 开发者工具的 Flexbox 调试面板
5. 尝试修改 order 值，观察项目重排效果
