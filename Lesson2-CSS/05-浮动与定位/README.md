# Chapter 05: 浮动与定位（Float & Position）

## 学习目标

- 理解正常文档流的概念
- 掌握浮动（float）的使用与清除浮动的技巧
- 理解五种定位方式：static、relative、absolute、fixed、sticky
- 掌握 z-index 层叠上下文
- 能够实现常见布局效果：粘性导航、固定侧边栏、弹窗遮罩层

---

## 1. 正常文档流（Normal Flow）

在没有使用 float 或 position 的情况下，HTML 元素按照**正常文档流**排列：

- **块级元素**（div、p、h1 等）：从上到下，每个独占一行
- **行内元素**（span、a、strong 等）：从左到右，在同一行内排列

```
块级元素1（独占一行）
块级元素2（独占一行）
[行内1] [行内2] [行内3]（同一行）
```

> 浮动和定位的作用就是**打破正常文档流**，让元素按我们的意愿排列。

---

## 2. 浮动（Float）

### 2.1 基本用法

`float` 让元素脱离正常文档流，向左或向右浮动：

```css
.float-left {
  float: left;   /* 向左浮动 */
}

.float-right {
  float: right;  /* 向右浮动 */
}
```

### 2.2 浮动的特点

1. 浮动元素会脱离正常文档流
2. 浮动元素会向左/向右移动，直到碰到父元素边缘或其他浮动元素
3. 后面的块级元素会上移占据浮动元素原来的位置
4. 行内内容（文字）会环绕浮动元素

### 2.3 浮动带来的问题：父元素高度塌陷

当所有子元素都浮动时，父元素的高度会变为 0：

```css
.parent {
  /* 高度塌陷！因为子元素全部浮动脱离了文档流 */
}
.child {
  float: left;
}
```

### 2.4 清除浮动的方法

**方法一：clear 属性**

```css
.clear-element {
  clear: both;  /* 清除左右两侧的浮动 */
}
```

**方法二：clearfix 技巧（推荐）**

```css
.clearfix::after {
  content: "";
  display: block;
  clear: both;
}
```

给父元素添加 `.clearfix` 类即可解决高度塌陷问题。

**方法三：overflow 触发 BFC**

```css
.parent {
  overflow: hidden;  /* 或 overflow: auto */
}
```

---

## 3. 定位（Position）

### 3.1 static —— 默认定位

```css
.box {
  position: static;  /* 默认值，元素在正常文档流中 */
}
```

- 不受 `top`、`right`、`bottom`、`left` 影响
- 不受 `z-index` 影响

### 3.2 relative —— 相对定位

```css
.box {
  position: relative;
  top: 20px;    /* 相对于自身原来的位置，向下移动 20px */
  left: 30px;   /* 相对于自身原来的位置，向右移动 30px */
}
```

**特点：**
- 相对于**自身原来的位置**偏移
- **不脱离文档流**，原来的位置仍然保留（占位）
- 常用作 absolute 定位的参考容器

### 3.3 absolute —— 绝对定位

```css
.parent {
  position: relative;  /* 成为定位参考 */
}

.child {
  position: absolute;
  top: 0;
  right: 0;     /* 定位到父元素的右上角 */
}
```

**特点：**
- **脱离文档流**，不占据原来的位置
- 相对于**最近的已定位祖先元素**（position 不是 static 的祖先）
- 如果没有已定位的祖先，则相对于 `<html>` 元素
- 最常见搭配：**父相子绝**（父元素 relative，子元素 absolute）

### 3.4 fixed —— 固定定位

```css
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;    /* 固定在视口顶部 */
}
```

**特点：**
- **脱离文档流**
- 相对于**浏览器视口（viewport）**定位
- **滚动页面时位置不变**
- 常用于：固定导航栏、固定侧边栏、返回顶部按钮

### 3.5 sticky —— 粘性定位

```css
.header {
  position: sticky;
  top: 0;         /* 滚动到距顶部 0px 时"粘住" */
}
```

**特点：**
- 是 relative 和 fixed 的**混合体**
- 正常情况下表现为 relative（在文档流中）
- 当滚动到指定阈值时，表现为 fixed（固定在视口中）
- 必须指定 `top`、`right`、`bottom`、`left` 中至少一个值
- 粘性效果仅在其**父元素范围内**有效

---

## 4. z-index 层叠上下文

当定位元素发生重叠时，使用 `z-index` 控制层叠顺序：

```css
.box-a {
  position: relative;
  z-index: 1;     /* 在下层 */
}

.box-b {
  position: relative;
  z-index: 10;    /* 在上层（数值越大越靠前） */
}
```

### 规则：

1. `z-index` 只对**已定位元素**有效（position 不是 static）
2. 数值越大，越在上面
3. 相同 z-index 时，后面的元素在上面
4. `z-index` 可以为负值

### 层叠上下文：

以下属性会创建新的层叠上下文：
- `position: relative/absolute/fixed` + `z-index` 值不为 auto
- `opacity` 小于 1
- `transform`、`filter` 等

---

## 5. 实用布局案例

### 5.1 粘性导航栏（Sticky Header）

```css
.sticky-header {
  position: sticky;
  top: 0;
  background-color: #16a085;
  color: white;
  padding: 15px;
  z-index: 100;
}
```

### 5.2 固定侧边栏（Fixed Sidebar）

```css
.sidebar {
  position: fixed;
  top: 0;
  right: 0;
  width: 200px;
  height: 100vh;
  background-color: #2c3e50;
}
```

### 5.3 弹窗遮罩层（Overlay Modal）

```css
.overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: 999;
}

.modal {
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 1000;
}
```

### 5.4 角标/徽章（Badge）

```css
.avatar-container {
  position: relative;
  display: inline-block;
}

.badge {
  position: absolute;
  top: -5px;
  right: -5px;
  background-color: red;
  color: white;
  border-radius: 50%;
  width: 20px;
  height: 20px;
  text-align: center;
  line-height: 20px;
  font-size: 12px;
}
```

---

## 6. 定位方式对比总结

| 属性值     | 是否脱离文档流 | 参考基准                   | 典型用途            |
|-----------|-------------|--------------------------|-------------------|
| `static`  | 否          | —（不可偏移）              | 默认，无需特殊定位     |
| `relative`| 否          | 自身原来的位置              | 微调位置、作为定位容器   |
| `absolute`| 是          | 最近的已定位祖先            | 徽章、下拉菜单、工具提示  |
| `fixed`   | 是          | 浏览器视口                 | 固定导航、侧边栏、弹窗   |
| `sticky`  | 否（触发前）  | 视口 + 父元素范围           | 粘性标题、表格表头      |

---

## 配套练习

打开 `index.html` 查看所有浮动与定位效果的交互式演示。尝试：

1. 观察浮动元素的环绕效果和父元素高度塌陷
2. 拖动滚动条，感受 fixed 和 sticky 的区别
3. 点击按钮打开弹窗遮罩层
4. 使用浏览器 F12 开发者工具，修改各元素的 position 和 z-index 值
