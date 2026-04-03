# Chapter 04: 背景与边框（Backgrounds & Borders）

## 学习目标

- 掌握 CSS 背景相关属性（颜色、图片、重复、定位、大小、固定）
- 学会使用 background 简写属性
- 理解线性渐变和径向渐变的用法
- 掌握多重背景的叠加技巧
- 深入了解 box-shadow 阴影效果
- 学会高级 border-radius（椭圆圆角）
- 理解 outline 和 border 的区别

---

## 1. background-color 背景颜色

设置元素的背景颜色，支持所有 CSS 颜色格式：

```css
.box {
  background-color: #3498db;           /* 十六进制 */
  background-color: rgb(52, 152, 219); /* RGB */
  background-color: rgba(52, 152, 219, 0.5); /* RGBA 半透明 */
  background-color: hsl(204, 70%, 53%);      /* HSL */
}
```

> 注意：背景颜色会填充 content + padding 区域（在 border 之内）。

---

## 2. background-image 背景图片

用图片或渐变作为元素的背景：

```css
/* 使用图片 */
.box {
  background-image: url("images/bg.jpg");
}

/* 使用渐变代替图片 */
.box {
  background-image: linear-gradient(to right, #3498db, #2ecc71);
}
```

> 如果同时设置了 `background-color` 和 `background-image`，图片会覆盖在颜色上方。

---

## 3. background-repeat 背景重复

控制背景图片的重复方式：

```css
.box {
  background-repeat: repeat;     /* 默认，水平和垂直都重复 */
  background-repeat: repeat-x;   /* 仅水平方向重复 */
  background-repeat: repeat-y;   /* 仅垂直方向重复 */
  background-repeat: no-repeat;  /* 不重复 */
  background-repeat: space;      /* 均匀分布，不裁切 */
  background-repeat: round;      /* 缩放后平铺，不留缝隙 */
}
```

---

## 4. background-position 背景定位

控制背景图片在元素中的位置：

```css
.box {
  /* 关键字 */
  background-position: center;           /* 居中 */
  background-position: top right;        /* 右上角 */
  background-position: bottom left;      /* 左下角 */

  /* 精确数值 */
  background-position: 50px 100px;       /* 距左 50px，距上 100px */

  /* 百分比 */
  background-position: 50% 50%;          /* 居中（等同于 center） */
}
```

---

## 5. background-size 背景大小

控制背景图片的尺寸：

```css
.box {
  background-size: cover;        /* 覆盖整个容器，可能裁切 */
  background-size: contain;      /* 完整显示，可能留空白 */
  background-size: 200px 100px;  /* 指定宽高 */
  background-size: 50% auto;     /* 宽度 50%，高度自动 */
}
```

### cover vs contain

| 属性 | 行为 | 适用场景 |
|------|------|----------|
| `cover` | 图片填满整个容器，保持比例，可能被裁切 | 全屏背景、卡片封面 |
| `contain` | 图片完整显示在容器内，保持比例，可能有空白 | Logo、图标展示 |

---

## 6. background-attachment 背景固定

控制背景图片是否随页面滚动：

```css
.box {
  background-attachment: scroll;  /* 默认，随元素滚动 */
  background-attachment: fixed;   /* 固定在视口，产生视差效果 */
  background-attachment: local;   /* 随元素内容滚动 */
}
```

> `fixed` 常用于制作视差滚动（Parallax）效果。

---

## 7. background 简写属性

将多个背景属性合并为一行：

```css
/* 完整写法 */
.box {
  background-color: #f0f0f0;
  background-image: url("bg.jpg");
  background-repeat: no-repeat;
  background-position: center;
  background-size: cover;
}

/* 简写（推荐） */
.box {
  background: #f0f0f0 url("bg.jpg") no-repeat center / cover;
}
```

### 简写语法

```
background: [color] [image] [repeat] [position] / [size] [attachment];
```

> 注意：`position` 和 `size` 之间用 `/` 分隔。

---

## 8. 线性渐变 linear-gradient

创建沿直线方向的颜色过渡：

```css
/* 从上到下（默认） */
.box { background: linear-gradient(#3498db, #2ecc71); }

/* 指定方向 */
.box { background: linear-gradient(to right, #3498db, #2ecc71); }
.box { background: linear-gradient(to bottom right, #e74c3c, #f39c12); }

/* 使用角度 */
.box { background: linear-gradient(45deg, #e74c3c, #f39c12); }

/* 多个颜色停靠点 */
.box {
  background: linear-gradient(
    to right,
    #e74c3c,       /* 红色 */
    #f39c12 30%,   /* 30% 处橙色 */
    #2ecc71 70%,   /* 70% 处绿色 */
    #3498db        /* 蓝色 */
  );
}

/* 硬边渐变（色块效果） */
.box {
  background: linear-gradient(
    to right,
    #e74c3c 33%,
    #f39c12 33% 66%,
    #2ecc71 66%
  );
}
```

---

## 9. 径向渐变 radial-gradient

创建从中心向外的圆形/椭圆渐变：

```css
/* 默认椭圆渐变 */
.box { background: radial-gradient(#3498db, #2c3e50); }

/* 圆形渐变 */
.box { background: radial-gradient(circle, #3498db, #2c3e50); }

/* 指定大小 */
.box { background: radial-gradient(circle 100px, #3498db, #2c3e50); }

/* 指定中心位置 */
.box { background: radial-gradient(circle at top left, #e74c3c, #2c3e50); }

/* 多个颜色 */
.box {
  background: radial-gradient(
    circle,
    #f39c12,
    #e74c3c 40%,
    #8e44ad 70%,
    #2c3e50
  );
}
```

---

## 10. 多重背景

CSS 允许为一个元素设置多个背景，用逗号分隔，先写的在上层：

```css
.box {
  background:
    linear-gradient(45deg, rgba(255,0,0,0.3), transparent) no-repeat,
    radial-gradient(circle at 30% 50%, rgba(0,150,255,0.4), transparent) no-repeat,
    #f0f0f0;
}
```

> 多重背景的叠加顺序：第一个在最上层，最后一个在最下层。

---

## 11. box-shadow 盒阴影

为元素添加阴影效果：

```css
/* 基本阴影 */
.box {
  box-shadow: 5px 5px 10px rgba(0, 0, 0, 0.3);
  /* 水平偏移 垂直偏移 模糊半径 颜色 */
}

/* 带扩展半径 */
.box {
  box-shadow: 5px 5px 10px 2px rgba(0, 0, 0, 0.3);
  /* 水平 垂直 模糊 扩展 颜色 */
}

/* 内阴影 */
.box {
  box-shadow: inset 0 0 10px rgba(0, 0, 0, 0.3);
}

/* 多重阴影 */
.box {
  box-shadow:
    3px 3px 5px rgba(0, 0, 0, 0.2),
    -3px -3px 5px rgba(255, 255, 255, 0.5);
}
```

### box-shadow 参数说明

| 参数 | 说明 |
|------|------|
| `h-offset` | 水平偏移，正值向右 |
| `v-offset` | 垂直偏移，正值向下 |
| `blur` | 模糊半径，值越大越模糊 |
| `spread` | 扩展半径，正值放大阴影 |
| `color` | 阴影颜色 |
| `inset` | 可选，内阴影 |

---

## 12. 高级 border-radius（椭圆圆角）

`border-radius` 不仅能设置圆形圆角，还能创建椭圆圆角：

```css
/* 圆形圆角 */
.box { border-radius: 20px; }

/* 椭圆圆角：水平半径 / 垂直半径 */
.box { border-radius: 50px / 20px; }

/* 四个角分别设置椭圆 */
.box {
  border-radius: 50px 20px 50px 20px / 20px 50px 20px 50px;
}

/* 单个角的椭圆 */
.box {
  border-top-left-radius: 50px 20px;  /* 水平 50px，垂直 20px */
}
```

### 创意形状示例

```css
/* 蛋形 */
.egg { border-radius: 50% 50% 50% 50% / 60% 60% 40% 40%; }

/* 叶子形 */
.leaf { border-radius: 0 50% 0 50%; }

/* 半圆 */
.semicircle {
  width: 100px;
  height: 50px;
  border-radius: 50px 50px 0 0;
}
```

---

## 13. outline vs border

`outline` 和 `border` 看起来相似，但有重要区别：

```css
.box {
  border: 2px solid #3498db;   /* 边框，占据空间 */
  outline: 2px solid #e74c3c;  /* 轮廓，不占据空间 */
  outline-offset: 5px;         /* 轮廓偏移 */
}
```

### 关键区别

| 特性 | border | outline |
|------|--------|---------|
| 占据空间 | 是（影响布局） | 否（不影响布局） |
| 可设单边 | 是（border-top 等） | 否（只能设置全部） |
| 圆角 | 支持 border-radius | 部分浏览器支持 |
| 常见用途 | 装饰、分隔 | 聚焦状态（:focus） |

> 小技巧：`outline: none;` 常用来去除表单元素的默认聚焦轮廓，但出于无障碍性（Accessibility）考虑，应该提供替代的聚焦样式。

---

## 配套练习

打开 `index.html` 查看所有背景与边框属性的可视化演示，尝试在浏览器开发者工具中修改属性值，观察效果变化。
