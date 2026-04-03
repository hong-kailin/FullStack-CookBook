# Chapter 03: 盒模型（Box Model）

## 学习目标

- 理解 CSS 盒模型的概念和组成部分
- 掌握 content、padding、border、margin 四个区域
- 理解 box-sizing 的两种模式
- 学会使用浏览器开发者工具查看盒模型

---

## 1. 什么是盒模型？

在 CSS 中，**每个 HTML 元素都被看作一个矩形的盒子**。盒模型由内到外包含四个部分：

```
┌─────────────────────────────────────┐
│              margin（外边距）         │
│  ┌───────────────────────────────┐  │
│  │          border（边框）        │  │
│  │  ┌───────────────────────┐    │  │
│  │  │     padding（内边距）   │    │  │
│  │  │  ┌─────────────────┐  │    │  │
│  │  │  │   content（内容）  │  │    │  │
│  │  │  └─────────────────┘  │    │  │
│  │  └───────────────────────┘    │  │
│  └───────────────────────────────┘  │
└─────────────────────────────────────┘
```

---

## 2. Content（内容区）

元素的实际内容区域，可以设置 `width` 和 `height`：

```css
.box {
  width: 200px;
  height: 100px;
}
```

---

## 3. Padding（内边距）

内容与边框之间的空间：

```css
/* 四个方向分别设置 */
.box {
  padding-top: 10px;
  padding-right: 20px;
  padding-bottom: 10px;
  padding-left: 20px;
}

/* 简写形式 */
.box { padding: 10px; }              /* 四个方向都是 10px */
.box { padding: 10px 20px; }         /* 上下 10px，左右 20px */
.box { padding: 10px 20px 15px; }    /* 上 10px，左右 20px，下 15px */
.box { padding: 10px 20px 15px 5px; }/* 上 右 下 左（顺时针） */
```

---

## 4. Border（边框）

包围 padding 和 content 的边框：

```css
.box {
  border: 2px solid #333;    /* 宽度 样式 颜色 */
}

/* 单独设置 */
.box {
  border-width: 2px;
  border-style: solid;       /* solid | dashed | dotted | double | none */
  border-color: #333;
}

/* 单独一边 */
.box {
  border-top: 3px solid red;
  border-bottom: 1px dashed blue;
}
```

---

## 5. Margin（外边距）

元素与其他元素之间的空间：

```css
/* 写法和 padding 一样 */
.box { margin: 20px; }              /* 四个方向 */
.box { margin: 20px auto; }        /* 上下 20px，左右自动（水平居中！） */
.box { margin: 10px 20px 15px 5px; }/* 上 右 下 左 */
```

### margin 的特殊行为

**外边距折叠（Margin Collapsing）**：相邻的垂直 margin 会合并，取较大值：

```css
.box1 { margin-bottom: 30px; }
.box2 { margin-top: 20px; }
/* 它们之间的实际间距是 30px，不是 50px */
```

**负 margin**：margin 可以为负值，让元素反向移动：

```css
.box { margin-top: -10px; }  /* 向上移动 10px */
```

---

## 6. box-sizing（关键概念）

### 6.1 content-box（默认）

`width/height` 只包含 content，总宽度 = width + padding + border：

```css
.box {
  box-sizing: content-box;  /* 默认值 */
  width: 200px;
  padding: 20px;
  border: 5px solid;
}
/* 实际占据宽度 = 200 + 20*2 + 5*2 = 250px */
```

### 6.2 border-box（推荐）

`width/height` 包含 content + padding + border：

```css
.box {
  box-sizing: border-box;
  width: 200px;
  padding: 20px;
  border: 5px solid;
}
/* 实际占据宽度 = 200px（padding 和 border 向内挤压 content） */
```

### 全局设置（最佳实践）

```css
*, *::before, *::after {
  box-sizing: border-box;
}
```

---

## 7. display 属性基础

### 块级元素（block）

独占一行，可以设置宽高：`div`, `p`, `h1`-`h6`, `ul`, `li`

### 行内元素（inline）

不独占一行，宽高由内容决定：`span`, `a`, `strong`, `em`

### 行内块元素（inline-block）

不独占一行，但可以设置宽高：`img`, `input`

```css
.inline { display: inline; }
.block { display: block; }
.inline-block { display: inline-block; }
```

---

## 配套练习

打开 `index.html` 查看盒模型的可视化演示，使用浏览器 F12 开发者工具查看每个元素的盒模型。
