# Chapter 01: CSS 基础 - 语法、选择器与引入方式

## 学习目标

- 理解什么是 CSS 以及它的作用
- 掌握 CSS 的三种引入方式
- 掌握 CSS 基本语法结构
- 学会使用常见的 CSS 选择器

---

## 1. 什么是 CSS？

CSS（Cascading Style Sheets，层叠样式表）用于控制 HTML 元素的**外观和布局**。

如果把 HTML 比作房子的骨架（结构），那 CSS 就是装修（样式）。

---

## 2. CSS 的三种引入方式

### 2.1 行内样式（Inline Style）

直接写在 HTML 标签的 `style` 属性中：

```html
<p style="color: red; font-size: 20px;">我是红色文字</p>
```

**优先级最高，但不推荐大量使用**，因为难以维护。

### 2.2 内部样式（Internal Style）

写在 `<head>` 标签内的 `<style>` 标签中：

```html
<head>
  <style>
    p {
      color: blue;
      font-size: 18px;
    }
  </style>
</head>
```

**适合单页面练习**，但不利于多页面复用。

### 2.3 外部样式（External Style） -- 推荐

创建独立的 `.css` 文件，通过 `<link>` 标签引入：

```html
<head>
  <link rel="stylesheet" href="style.css">
</head>
```

**这是实际开发中最常用的方式**，实现了结构与样式的分离。

---

## 3. CSS 基本语法

```css
选择器 {
  属性: 值;
  属性: 值;
}
```

示例：

```css
h1 {
  color: red;       /* 文字颜色 */
  font-size: 24px;  /* 字体大小 */
}
```

- **选择器**：指定要装饰的 HTML 元素
- **属性**：要改变的样式（如颜色、大小）
- **值**：属性的具体设定
- 每条声明以 `;` 结尾
- 使用 `/* */` 添加注释

---

## 4. CSS 选择器

### 4.1 元素选择器（标签选择器）

选中所有指定标签的元素：

```css
p { color: green; }       /* 所有 <p> 标签 */
h1 { font-size: 32px; }   /* 所有 <h1> 标签 */
```

### 4.2 类选择器（Class Selector）

选中所有拥有指定 class 的元素，使用 `.` 开头：

```css
.highlight { background-color: yellow; }
.big-text { font-size: 24px; }
```

```html
<p class="highlight">高亮文字</p>
<p class="highlight big-text">高亮大文字</p>
```

**一个元素可以有多个 class，一个 class 可以被多个元素使用。**

### 4.3 ID 选择器

选中拥有指定 id 的**唯一**元素，使用 `#` 开头：

```css
#header { background-color: black; }
#main-title { color: white; }
```

```html
<div id="header">头部</div>
```

**ID 在页面中应该是唯一的。**

### 4.4 通配符选择器

选中页面上**所有**元素：

```css
* {
  margin: 0;
  padding: 0;
}
```

### 4.5 后代选择器

选中某元素**内部的**指定元素（用空格分隔）：

```css
div p { color: red; }       /* div 内的所有 p */
.nav a { text-decoration: none; }  /* .nav 内的所有 a */
```

### 4.6 子元素选择器

只选中**直接子元素**（用 `>` 分隔）：

```css
div > p { color: blue; }    /* div 的直接子 p，不包括孙子 */
```

### 4.7 群组选择器

同时选中多个选择器（用 `,` 分隔）：

```css
h1, h2, h3 {
  font-family: "微软雅黑";
  color: #333;
}
```

### 4.8 伪类选择器（常用）

根据元素的**状态**来选择：

```css
a:hover { color: orange; }     /* 鼠标悬停 */
a:visited { color: purple; }   /* 已访问 */
input:focus { border-color: blue; } /* 获得焦点 */
li:first-child { font-weight: bold; } /* 第一个子元素 */
li:last-child { color: gray; }  /* 最后一个子元素 */
```

---

## 5. 选择器优先级（权重）

当多个样式作用于同一元素时，优先级决定谁生效：

```
!important > 行内样式 > ID选择器 > 类选择器 > 元素选择器 > 通配符
   最高        1000      100        10          1          0
```

示例：

```css
p { color: black; }            /* 权重: 1 */
.text { color: blue; }         /* 权重: 10 */
#intro { color: red; }         /* 权重: 100 */
```

```html
<p class="text" id="intro">我是什么颜色？</p>
<!-- 答案：红色，因为 ID 选择器权重最高 -->
```

---

## 6. CSS 继承

某些 CSS 属性会从父元素**继承**到子元素：

```css
body {
  font-family: "微软雅黑";  /* 所有子元素都会继承这个字体 */
  color: #333;              /* 所有子元素都会继承这个颜色 */
}
```

**可继承的属性**（常见）：`color`, `font-*`, `text-*`, `line-height`
**不可继承的属性**（常见）：`border`, `margin`, `padding`, `background`, `width`, `height`

---

## 配套练习

请打开 `index.html` 文件在浏览器中查看效果，并尝试修改 `style.css` 中的样式。

### 练习建议

1. 尝试修改颜色值，观察变化
2. 给元素添加新的 class，编写对应样式
3. 尝试用后代选择器精确选中某个元素
4. 故意制造优先级冲突，观察哪个样式生效
