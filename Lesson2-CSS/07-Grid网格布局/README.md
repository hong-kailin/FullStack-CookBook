# Chapter 07: Grid 网格布局

## 学习目标

- 理解 CSS Grid 的核心概念：网格容器、网格项目、网格线、网格轨道、网格单元
- 掌握 `display: grid` 创建网格容器
- 掌握 `grid-template-columns` 和 `grid-template-rows` 定义网格结构
- 熟练使用 `fr` 单位、`repeat()` 函数、`minmax()` 函数
- 学会使用网格线编号进行项目定位（grid-column / grid-row）
- 掌握 `grid-template-areas` 命名区域布局
- 理解对齐属性：justify-items、align-items、justify-content、align-content
- 掌握 `auto-fill` 和 `auto-fit` 实现响应式网格
- 能够区分 Grid 和 Flexbox 的适用场景
- 能够实现常见布局：页面布局、图片画廊、仪表盘

---

## 1. 什么是 CSS Grid？

CSS Grid（网格布局）是一种**二维布局系统**，可以同时控制行和列。它是 CSS 中最强大的布局工具。

### Grid vs Flexbox

| 特性 | Flexbox（弹性盒） | Grid（网格） |
|------|-----------------|-------------|
| 维度 | **一维**（行或列） | **二维**（行和列同时控制） |
| 适用场景 | 单行/单列排列、导航栏、按钮组 | 整体页面布局、复杂网格结构 |
| 方向 | 主轴 + 交叉轴 | 行轴 + 列轴 |
| 对齐 | 沿一个方向对齐 | 行和列两个方向同时对齐 |

> **简单记忆**：一维用 Flexbox，二维用 Grid。实际开发中两者经常配合使用。

### 核心术语

```
Grid Container（网格容器）  —— 设置 display: grid 的元素
Grid Item（网格项目）       —— 网格容器的直接子元素
Grid Line（网格线）         —— 划分网格的水平线和垂直线（从1开始编号）
Grid Track（网格轨道）      —— 两条相邻网格线之间的空间（即一行或一列）
Grid Cell（网格单元）       —— 行和列交叉形成的最小单位
Grid Area（网格区域）       —— 一个或多个网格单元组成的矩形区域
```

```
       列1        列2        列3
      ←————————→←————————→←————————→
  线1  ┌────────┬────────┬────────┐  线1
      │ 单元1  │ 单元2  │ 单元3  │
  线2  ├────────┼────────┼────────┤  线2
      │ 单元4  │ 单元5  │ 单元6  │
  线3  └────────┴────────┴────────┘  线3
     线1      线2      线3      线4
```

---

## 2. 创建网格容器

```css
.container {
  display: grid;          /* 块级网格容器 */
}

.container-inline {
  display: inline-grid;   /* 行内网格容器 */
}
```

设置 `display: grid` 后，容器的**直接子元素**自动成为网格项目。

---

## 3. 定义网格结构

### 3.1 grid-template-columns（定义列）

```css
.container {
  display: grid;
  grid-template-columns: 200px 200px 200px;  /* 3列，每列200px */
}
```

### 3.2 grid-template-rows（定义行）

```css
.container {
  display: grid;
  grid-template-columns: 200px 200px 200px;
  grid-template-rows: 100px 100px;           /* 2行，每行100px */
}
```

### 3.3 混合单位

```css
.container {
  grid-template-columns: 200px 50% auto;
  /* 第1列固定200px，第2列占50%，第3列自动填充剩余空间 */
}
```

---

## 4. fr 单位（弹性分数）

`fr`（fraction）表示网格容器中**可用空间的一份**。类似于 Flexbox 中的 `flex-grow`。

```css
.container {
  grid-template-columns: 1fr 1fr 1fr;    /* 3列，等分宽度 */
}

.container {
  grid-template-columns: 1fr 2fr 1fr;    /* 3列，比例 1:2:1 */
}

.container {
  grid-template-columns: 200px 1fr 1fr;  /* 第1列固定200px，剩余空间2等分 */
}
```

> `fr` 分配的是**减去固定尺寸后**的剩余空间。

---

## 5. repeat() 函数

当多列/多行的尺寸相同时，使用 `repeat()` 简化写法：

```css
/* 等同于 grid-template-columns: 1fr 1fr 1fr 1fr; */
grid-template-columns: repeat(4, 1fr);

/* 等同于 grid-template-columns: 100px 1fr 100px 1fr; */
grid-template-columns: repeat(2, 100px 1fr);

/* 混合使用 */
grid-template-columns: 200px repeat(3, 1fr);
```

---

## 6. minmax() 函数

`minmax(min, max)` 定义一个取值范围，让网格轨道在最小值和最大值之间自适应：

```css
.container {
  grid-template-columns: minmax(200px, 1fr) 1fr 1fr;
  /* 第1列最小200px，最大1fr（自适应） */
}

.container {
  grid-template-columns: repeat(3, minmax(150px, 1fr));
  /* 每列最小150px，最大平均分配 */
}
```

---

## 7. gap 间距

```css
.container {
  gap: 20px;                  /* 行间距和列间距都是20px */
  gap: 20px 10px;             /* 行间距20px，列间距10px */

  row-gap: 20px;              /* 仅行间距 */
  column-gap: 10px;           /* 仅列间距 */
}
```

> 早期写法为 `grid-gap`、`grid-row-gap`、`grid-column-gap`，现在推荐使用不带 `grid-` 前缀的写法。

---

## 8. 网格线与项目放置

### 8.1 网格线编号

网格线从 **1** 开始编号。一个 3 列的网格有 4 条列网格线（1、2、3、4）。

```
    线1   线2   线3   线4
     |     |     |     |
     | 列1 | 列2 | 列3 |
     |     |     |     |
```

### 8.2 grid-column-start / grid-column-end

```css
.item {
  grid-column-start: 1;   /* 从第1条列线开始 */
  grid-column-end: 3;     /* 到第3条列线结束（跨2列） */
}
```

### 8.3 grid-row-start / grid-row-end

```css
.item {
  grid-row-start: 1;      /* 从第1条行线开始 */
  grid-row-end: 3;        /* 到第3条行线结束（跨2行） */
}
```

### 8.4 简写：grid-column / grid-row

```css
.item {
  grid-column: 1 / 3;     /* 等同于 start: 1, end: 3（跨2列） */
  grid-row: 1 / 3;        /* 等同于 start: 1, end: 3（跨2行） */
}
```

### 8.5 使用 span 关键字

```css
.item {
  grid-column: 1 / span 2;  /* 从第1条线开始，跨2列 */
  grid-row: span 3;         /* 跨3行（起始位置自动） */
}
```

### 8.6 负数编号

```css
.item {
  grid-column: 1 / -1;    /* 从第1列到最后一列（占满整行） */
}
```

---

## 9. grid-area

`grid-area` 是 grid-row-start / grid-column-start / grid-row-end / grid-column-end 的简写：

```css
.item {
  grid-area: 1 / 1 / 3 / 4;
  /* 行开始 / 列开始 / 行结束 / 列结束 */
  /* 即：第1-2行，第1-3列 */
}
```

---

## 10. grid-template-areas（命名区域）

这是 Grid 最直观、最强大的功能之一——用名称来定义布局：

```css
.container {
  display: grid;
  grid-template-columns: 200px 1fr 1fr;
  grid-template-rows: 60px 1fr 50px;
  grid-template-areas:
    "header header header"
    "sidebar main main"
    "footer footer footer";
}

.header  { grid-area: header; }
.sidebar { grid-area: sidebar; }
.main    { grid-area: main; }
.footer  { grid-area: footer; }
```

### 规则：

- 每行用引号包裹，多行之间不需要逗号分隔
- 区域名称必须是矩形
- 用 `.` 表示空白区域：`"header header ."`
- 区域名称不需要引号

> 命名区域非常适合复杂的页面布局，代码可读性极高。

---

## 11. 网格项目对齐

### 11.1 justify-items（水平对齐——所有项目）

```css
.container {
  justify-items: start;    /* 左对齐（默认 stretch） */
  justify-items: center;   /* 水平居中 */
  justify-items: end;      /* 右对齐 */
  justify-items: stretch;  /* 拉伸填满单元格（默认） */
}
```

### 11.2 align-items（垂直对齐——所有项目）

```css
.container {
  align-items: start;      /* 顶部对齐 */
  align-items: center;     /* 垂直居中 */
  align-items: end;        /* 底部对齐 */
  align-items: stretch;    /* 拉伸填满单元格（默认） */
}
```

### 11.3 place-items（简写）

```css
.container {
  place-items: center;           /* align-items 和 justify-items 都为 center */
  place-items: center start;     /* align: center, justify: start */
}
```

### 11.4 justify-content / align-content（整个网格的对齐）

当网格总尺寸小于容器尺寸时，可以控制**整个网格**在容器中的位置：

```css
.container {
  justify-content: center;       /* 网格整体水平居中 */
  align-content: center;         /* 网格整体垂直居中 */

  justify-content: space-between;/* 列之间均匀分布 */
  align-content: space-around;   /* 行之间均匀分布 */
  
  justify-content: space-evenly; /* 列之间+两端均匀分布 */
}
```

### 11.5 place-content（简写）

```css
.container {
  place-content: center;         /* 网格整体居中 */
  place-content: center start;   /* 垂直居中，水平靠左 */
}
```

---

## 12. 单个项目对齐

```css
.item {
  justify-self: center;   /* 该项目水平居中 */
  align-self: end;        /* 该项目垂直靠下 */
  place-self: center end; /* 简写 */
}
```

---

## 13. auto-fill 与 auto-fit

这两个关键字用于 `repeat()` 中，实现**响应式网格**：

### auto-fill

```css
.container {
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  /* 自动填充尽可能多的列，每列最小200px */
  /* 多余空间保留为空列 */
}
```

### auto-fit

```css
.container {
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  /* 自动填充尽可能多的列，每列最小200px */
  /* 多余空间拉伸现有列来填充（不保留空列） */
}
```

### 区别

- **auto-fill**：尽量放更多列，空间富余时保留空轨道
- **auto-fit**：尽量放更多列，空间富余时**折叠空轨道**，让现有列自动扩展

> 在大多数情况下，`auto-fit` 的效果更符合期望，因为项目少时不会留下空白。

---

## 14. 隐式网格

当项目数量超过显式定义的网格时，浏览器会自动创建**隐式**行或列：

```css
.container {
  grid-template-columns: repeat(3, 1fr);
  grid-template-rows: 100px 100px;           /* 只定义了2行 */
  grid-auto-rows: 80px;                      /* 隐式行的高度 */
  grid-auto-columns: 100px;                  /* 隐式列的宽度 */
}
```

---

## 15. 实用布局案例

### 15.1 经典页面布局

```css
.page {
  display: grid;
  grid-template-columns: 200px 1fr;
  grid-template-rows: 60px 1fr 40px;
  grid-template-areas:
    "header header"
    "sidebar main"
    "footer footer";
  min-height: 100vh;
}
```

### 15.2 响应式图片画廊

```css
.gallery {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 15px;
}
```

### 15.3 仪表盘布局

```css
.dashboard {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  grid-template-rows: auto;
  gap: 20px;
}

.widget-large {
  grid-column: span 2;
  grid-row: span 2;
}

.widget-wide {
  grid-column: span 2;
}
```

---

## 16. Grid 属性速查表

### 容器属性

| 属性 | 说明 | 示例 |
|-----|------|------|
| `display` | 定义网格容器 | `grid` / `inline-grid` |
| `grid-template-columns` | 定义列 | `1fr 1fr 1fr` |
| `grid-template-rows` | 定义行 | `100px auto 100px` |
| `grid-template-areas` | 命名区域 | `"header header"` |
| `gap` | 间距 | `20px` / `20px 10px` |
| `justify-items` | 项目水平对齐 | `start/center/end/stretch` |
| `align-items` | 项目垂直对齐 | `start/center/end/stretch` |
| `justify-content` | 网格水平对齐 | `start/center/end/space-between` |
| `align-content` | 网格垂直对齐 | `start/center/end/space-between` |
| `grid-auto-rows` | 隐式行高 | `100px` / `minmax(100px, auto)` |
| `grid-auto-columns` | 隐式列宽 | `100px` |

### 项目属性

| 属性 | 说明 | 示例 |
|-----|------|------|
| `grid-column` | 列位置 | `1 / 3` / `span 2` |
| `grid-row` | 行位置 | `1 / 3` / `span 2` |
| `grid-area` | 区域 | `header` / `1 / 1 / 3 / 4` |
| `justify-self` | 单项水平对齐 | `start/center/end/stretch` |
| `align-self` | 单项垂直对齐 | `start/center/end/stretch` |

---

## 配套练习

打开 `index.html` 查看所有 Grid 布局效果的交互式演示。尝试：

1. 观察 fr 单位如何弹性分配空间
2. 对比 auto-fill 和 auto-fit 在不同宽度下的表现差异
3. 理解网格线编号与项目跨列/跨行的关系
4. 用 grid-template-areas 创建自己的页面布局
5. 使用浏览器 F12 开发者工具，开启"Grid 覆盖层"查看网格线
