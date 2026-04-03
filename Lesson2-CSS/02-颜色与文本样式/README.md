# Chapter 02: 颜色与文本样式

## 学习目标

- 掌握 CSS 中各种颜色表示方法
- 学会常用的文本样式属性
- 理解字体设置与 Web 字体
- 掌握文本排版技巧

---

## 1. 颜色表示法

### 1.1 颜色关键词

CSS 预定义了 147 种颜色名称：

```css
color: red;
color: blue;
color: tomato;
color: cornflowerblue;
```

### 1.2 十六进制（Hex）

以 `#` 开头，后接 6 位或 3 位十六进制数：

```css
color: #ff0000;    /* 红色 */
color: #f00;       /* 红色（简写） */
color: #336699;    /* 蓝灰色 */
color: #33669980;  /* 带透明度（8位写法） */
```

### 1.3 RGB / RGBA

使用红、绿、蓝三个通道值（0-255）：

```css
color: rgb(255, 0, 0);          /* 红色 */
color: rgb(100, 150, 200);      /* 蓝灰色 */
color: rgba(255, 0, 0, 0.5);    /* 半透明红色 */
```

`a` 代表透明度（alpha），取值 0（全透明）到 1（不透明）。

### 1.4 HSL / HSLA

使用色相(H)、饱和度(S)、亮度(L)：

```css
color: hsl(0, 100%, 50%);       /* 红色 */
color: hsl(120, 100%, 50%);     /* 绿色 */
color: hsl(240, 100%, 50%);     /* 蓝色 */
color: hsla(0, 100%, 50%, 0.5); /* 半透明红色 */
```

- H：色相（0-360，色环角度）
- S：饱和度（0%-100%，灰到鲜艳）
- L：亮度（0%-100%，黑到白）

---

## 2. 文本颜色与背景颜色

```css
.element {
  color: #333;                   /* 文字颜色 */
  background-color: #f0f0f0;    /* 背景颜色 */
}
```

---

## 3. 字体属性

### 3.1 font-family（字体族）

```css
body {
  /* 按优先级列出，浏览器会使用第一个可用的字体 */
  font-family: "Microsoft YaHei", "PingFang SC", Arial, sans-serif;
}
```

**通用字体族**：
- `serif` - 衬线字体（如宋体、Times）
- `sans-serif` - 无衬线字体（如微软雅黑、Arial）
- `monospace` - 等宽字体（如 Consolas、Courier）

### 3.2 font-size（字体大小）

```css
p { font-size: 16px; }     /* 像素 - 最常用 */
p { font-size: 1.2em; }    /* 相对父元素的字体大小 */
p { font-size: 1.2rem; }   /* 相对根元素(html)的字体大小 - 推荐 */
```

### 3.3 font-weight（字体粗细）

```css
p { font-weight: normal; }   /* 正常 = 400 */
p { font-weight: bold; }     /* 粗体 = 700 */
p { font-weight: 100; }      /* 极细 */
p { font-weight: 900; }      /* 极粗 */
```

### 3.4 font-style（字体风格）

```css
p { font-style: normal; }    /* 正常 */
p { font-style: italic; }    /* 斜体 */
```

### 3.5 font 简写

```css
/* font: style weight size/line-height family; */
p {
  font: italic bold 16px/1.5 "Microsoft YaHei", sans-serif;
}
```

---

## 4. 文本属性

### 4.1 text-align（对齐方式）

```css
p { text-align: left; }      /* 左对齐（默认） */
p { text-align: center; }    /* 居中 */
p { text-align: right; }     /* 右对齐 */
p { text-align: justify; }   /* 两端对齐 */
```

### 4.2 text-decoration（文本装饰）

```css
a { text-decoration: none; }           /* 去掉下划线 */
p { text-decoration: underline; }      /* 下划线 */
p { text-decoration: line-through; }   /* 删除线 */
p { text-decoration: overline; }       /* 上划线 */
```

### 4.3 text-transform（大小写转换）

```css
p { text-transform: uppercase; }    /* 全大写 */
p { text-transform: lowercase; }    /* 全小写 */
p { text-transform: capitalize; }   /* 首字母大写 */
```

### 4.4 line-height（行高）

```css
p { line-height: 1.5; }      /* 无单位（推荐）：字体大小的 1.5 倍 */
p { line-height: 24px; }     /* 固定值 */
p { line-height: 150%; }     /* 百分比 */
```

### 4.5 letter-spacing / word-spacing

```css
p { letter-spacing: 2px; }   /* 字母/字间距 */
p { word-spacing: 5px; }     /* 单词间距 */
```

### 4.6 text-indent（首行缩进）

```css
p { text-indent: 2em; }      /* 首行缩进两个字符 */
```

### 4.7 text-shadow（文字阴影）

```css
/* text-shadow: 水平偏移 垂直偏移 模糊半径 颜色; */
h1 { text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3); }
```

---

## 5. 文本溢出处理

```css
.ellipsis {
  white-space: nowrap;        /* 不换行 */
  overflow: hidden;           /* 隐藏溢出内容 */
  text-overflow: ellipsis;    /* 显示省略号 */
}
```

---

## 配套练习

请打开 `index.html` 在浏览器中查看效果，修改 `style.css` 中的值观察变化。
