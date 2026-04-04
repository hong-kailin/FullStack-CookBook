# 05-DOM操作与事件

## 学习目标

- [x] 理解 DOM 树结构和节点类型
- [x] 掌握元素选择方法（getElement/querySelector）
- [x] 学会操作元素属性和样式
- [x] 理解事件流（冒泡和捕获）
- [x] 掌握事件监听器的使用
- [x] 学会使用事件委托

---

## 一、DOM 简介

### 1.1 什么是 DOM？

DOM（Document Object Model，文档对象模型）是 HTML 和 XML 文档的编程接口。它将文档解析为一个由节点和对象（包含属性和方法）组成的结构化的树。

```
HTML 文档 → DOM 树

<!DOCTYPE html>
<html>
  <head>
    <title>页面标题</title>
  </head>
  <body>
    <div id="container">
      <p class="text">Hello</p>
    </div>
  </body>
</html>

          document
             │
           html
          /    \
      head     body
       │         │
    title     div#container
                │
              p.text
```

### 1.2 节点类型

| 节点类型 | 常量值 | 说明 |
|---------|-------|------|
| 元素节点 | 1 | HTML 标签 |
| 属性节点 | 2 | 元素的属性 |
| 文本节点 | 3 | 标签内的文本 |
| 注释节点 | 8 | HTML 注释 |
| 文档节点 | 9 | document 对象 |

```javascript
// 检查节点类型
element.nodeType;  // 1
attr.nodeType;     // 2
text.nodeType;     // 3
comment.nodeType;  // 8
document.nodeType; // 9
```

---

## 二、元素选择

### 2.1 传统方法

```javascript
// 通过 ID 选择（单个元素）
const header = document.getElementById('header');

// 通过类名选择（HTMLCollection）
const items = document.getElementsByClassName('item');

// 通过标签名选择（HTMLCollection）
const divs = document.getElementsByTagName('div');

// 通过 name 属性选择（NodeList）
const inputs = document.getElementsByName('username');
```

### 2.2 现代方法（推荐）

```javascript
// querySelector - 返回第一个匹配的元素
const container = document.querySelector('#container');
const firstItem = document.querySelector('.item');
const firstP = document.querySelector('p');

// querySelectorAll - 返回所有匹配的元素（NodeList）
const allItems = document.querySelectorAll('.item');
const allP = document.querySelectorAll('p');

// 复杂选择器
const btnInNav = document.querySelector('nav button');
const evenRows = document.querySelectorAll('tr:nth-child(even)');
const checkedBoxes = document.querySelectorAll('input[type="checkbox"]:checked');
```

### 2.3 遍历 DOM

```javascript
// 父节点
const parent = element.parentNode;
const parentElement = element.parentElement;

// 子节点
const children = element.childNodes;        // 包含文本节点
const childElements = element.children;     // 仅元素节点
const firstChild = element.firstChild;
const firstElementChild = element.firstElementChild;
const lastChild = element.lastChild;
const lastElementChild = element.lastElementChild;

// 兄弟节点
const next = element.nextSibling;
const nextElement = element.nextElementSibling;
const previous = element.previousSibling;
const previousElement = element.previousElementSibling;

// 查找最近的祖先
const closestDiv = element.closest('div');

// 检查是否包含某个元素
const isContained = parent.contains(child);
```

---

## 三、操作元素

### 3.1 内容和文本

```javascript
// innerHTML - HTML 内容（可解析标签）
element.innerHTML = '<strong>加粗文本</strong>';

// textContent - 纯文本（不解析 HTML，性能更好）
element.textContent = '<strong>显示为纯文本</strong>';

// innerText - 渲染后的文本（考虑 CSS）
element.innerText = '文本内容';

// outerHTML - 包含元素本身的 HTML
console.log(element.outerHTML);
```

### 3.2 属性操作

```javascript
// 标准属性
const id = element.id;
element.className = 'new-class';
element.title = '提示文本';

// 通用方法
element.getAttribute('data-id');     // 获取属性
element.setAttribute('data-id', '123'); // 设置属性
element.removeAttribute('data-id');  // 删除属性
element.hasAttribute('data-id');     // 检查属性

// 自定义数据属性（data-*）
// HTML: <div data-user-id="123" data-role="admin">
const userId = element.dataset.userId;  // "123"
const role = element.dataset.role;      // "admin"
element.dataset.status = 'active';      // 设置 data-status="active"
```

### 3.3 样式操作

```javascript
// 直接操作 style（内联样式）
element.style.color = 'red';
element.style.backgroundColor = 'blue';  // 驼峰命名
element.style.fontSize = '16px';
element.style.cssText = 'color: red; font-size: 16px;';

// 操作 class
element.className = 'class1 class2';     // 直接设置
element.classList.add('active');         // 添加类
element.classList.remove('active');      // 移除类
element.classList.toggle('active');      // 切换类
element.classList.contains('active');    // 检查类
element.classList.replace('old', 'new'); // 替换类

// 获取计算样式
const styles = window.getComputedStyle(element);
const color = styles.color;
```

### 3.4 创建和删除元素

```javascript
// 创建元素
const newDiv = document.createElement('div');
newDiv.textContent = '新元素';
newDiv.className = 'my-class';

// 插入元素
parent.appendChild(newDiv);                    // 末尾添加
parent.insertBefore(newDiv, referenceNode);    // 在参考节点前插入
parent.append(newDiv, '文本', anotherElement); // 插入多个（ES6）
parent.prepend(newDiv);                        // 开头插入

element.before(newDiv);   // 在元素前插入
element.after(newDiv);    // 在元素后插入

// 删除元素
element.remove();                    // 自我移除（ES6）
parent.removeChild(element);         // 通过父元素移除

// 替换元素
parent.replaceChild(newElement, oldElement);
oldElement.replaceWith(newElement);

// 克隆元素
const clone = element.cloneNode(true);  // true = 深克隆（包含子元素）
const shallow = element.cloneNode();    // false = 浅克隆（仅元素本身）
```

---

## 四、事件处理

### 4.1 事件监听器

```javascript
// 添加事件监听
button.addEventListener('click', function(event) {
  console.log('被点击了！');
});

// 使用箭头函数
button.addEventListener('click', (e) => {
  console.log('被点击了！', e.target);
});

// 命名函数（便于移除）
function handleClick(e) {
  console.log('点击处理');
}
button.addEventListener('click', handleClick);

// 移除事件监听
button.removeEventListener('click', handleClick);

// 一次性事件
button.addEventListener('click', function(e) {
  console.log('只执行一次');
}, { once: true });

// 捕获阶段监听
button.addEventListener('click', handler, true);
// 或
button.addEventListener('click', handler, { capture: true });
```

### 4.2 常用事件类型

#### 鼠标事件
```javascript
element.addEventListener('click', handler);      // 单击
element.addEventListener('dblclick', handler);   // 双击
element.addEventListener('mousedown', handler);  // 按下
element.addEventListener('mouseup', handler);    // 释放
element.addEventListener('mousemove', handler);  // 移动
element.addEventListener('mouseenter', handler); // 进入（不冒泡）
element.addEventListener('mouseleave', handler); // 离开（不冒泡）
element.addEventListener('mouseover', handler);  // 进入（冒泡）
element.addEventListener('mouseout', handler);   // 离开（冒泡）
element.addEventListener('contextmenu', handler);// 右键菜单
```

#### 键盘事件
```javascript
document.addEventListener('keydown', (e) => {
  console.log('按键按下:', e.key);
  console.log('键码:', e.code);      // "KeyA"
  console.log('ASCII:', e.keyCode);  // 65（已废弃）
  console.log('Ctrl:', e.ctrlKey);   // 是否按住 Ctrl
  console.log('Shift:', e.shiftKey); // 是否按住 Shift
  console.log('Alt:', e.altKey);     // 是否按住 Alt
});

// 阻止默认行为
document.addEventListener('keydown', (e) => {
  if (e.key === 'F5') {
    e.preventDefault();  // 阻止刷新
  }
});
```

#### 表单事件
```javascript
input.addEventListener('focus', handler);     // 获得焦点
input.addEventListener('blur', handler);      // 失去焦点
input.addEventListener('input', handler);     // 输入内容变化
input.addEventListener('change', handler);    // 值改变（失焦后）
form.addEventListener('submit', handler);     // 表单提交
form.addEventListener('reset', handler);      // 表单重置
```

#### 窗口事件
```javascript
window.addEventListener('load', handler);           // 页面加载完成
window.addEventListener('resize', handler);         // 窗口大小改变
window.addEventListener('scroll', handler);         // 滚动
window.addEventListener('beforeunload', handler);   // 离开页面前
document.addEventListener('DOMContentLoaded', handler); // DOM 加载完成
```

### 4.3 事件对象

```javascript
element.addEventListener('click', function(event) {
  event.target;       // 触发事件的元素
  event.currentTarget;// 绑定事件的元素（通常是 this）
  event.type;         // 事件类型 "click"
  event.timeStamp;    // 事件发生时间
  
  // 鼠标位置
  event.clientX;      // 视口 X 坐标
  event.clientY;      // 视口 Y 坐标
  event.pageX;        // 页面 X 坐标（含滚动）
  event.pageY;        // 页面 Y 坐标（含滚动）
  event.offsetX;      // 相对于目标元素的 X
  event.offsetY;      // 相对于目标元素的 Y
  
  // 阻止默认行为
  event.preventDefault();
  
  // 阻止事件冒泡
  event.stopPropagation();
  
  // 立即停止（阻止冒泡 + 同类型监听器）
  event.stopImmediatePropagation();
});
```

---

## 五、事件流

### 5.1 事件传播的三个阶段

```
1. 捕获阶段（Capture Phase）
   document → html → body → ... → 目标元素的父元素

2. 目标阶段（Target Phase）
   事件到达目标元素

3. 冒泡阶段（Bubble Phase）
   目标元素 → 父元素 → ... → body → html → document
```

```javascript
// 默认在冒泡阶段触发
parent.addEventListener('click', handler);
child.addEventListener('click', handler);
// 点击 child 时：先执行 child 的处理，再执行 parent 的处理

// 在捕获阶段触发
parent.addEventListener('click', handler, true);
// 点击 child 时：先执行 parent（捕获），再执行 child（目标）
```

### 5.2 阻止冒泡和默认行为

```javascript
element.addEventListener('click', function(e) {
  // 阻止事件冒泡
  e.stopPropagation();
  
  // 阻止默认行为
  e.preventDefault();
  
  // 两者一起阻止（旧版 IE）
  return false;
});
```

---

## 六、事件委托

事件委托利用事件冒泡机制，将事件监听器添加到父元素，而不是每个子元素。

```javascript
// ❌ 不好的做法：给每个按钮添加监听器
const buttons = document.querySelectorAll('button');
buttons.forEach(btn => {
  btn.addEventListener('click', handleClick);
});

// ✅ 好的做法：事件委托
const container = document.getElementById('container');
container.addEventListener('click', function(e) {
  // 检查点击的是否是按钮
  if (e.target.matches('button')) {
    handleClick(e);
  }
  
  // 或使用 closest
  const button = e.target.closest('button');
  if (button) {
    handleClick(e);
  }
});
```

**事件委托的优势**：
- ✅ 内存效率：一个监听器代替多个
- ✅ 动态元素：新添加的元素自动拥有事件处理
- ✅ 代码简洁：统一管理

---

## 七、综合示例

### 示例1：动态表格
```javascript
function createTable(data) {
  const table = document.createElement('table');
  const thead = document.createElement('thead');
  const tbody = document.createElement('tbody');
  
  // 表头
  const headerRow = document.createElement('tr');
  Object.keys(data[0]).forEach(key => {
    const th = document.createElement('th');
    th.textContent = key;
    headerRow.appendChild(th);
  });
  thead.appendChild(headerRow);
  
  // 表体
  data.forEach(item => {
    const row = document.createElement('tr');
    Object.values(item).forEach(value => {
      const td = document.createElement('td');
      td.textContent = value;
      row.appendChild(td);
    });
    tbody.appendChild(row);
  });
  
  table.appendChild(thead);
  table.appendChild(tbody);
  return table;
}
```

### 示例2：拖拽功能
```javascript
const draggable = document.getElementById('draggable');
let isDragging = false;
let startX, startY, initialLeft, initialTop;

draggable.addEventListener('mousedown', (e) => {
  isDragging = true;
  startX = e.clientX;
  startY = e.clientY;
  initialLeft = draggable.offsetLeft;
  initialTop = draggable.offsetTop;
  draggable.style.cursor = 'grabbing';
});

document.addEventListener('mousemove', (e) => {
  if (!isDragging) return;
  
  const dx = e.clientX - startX;
  const dy = e.clientY - startY;
  
  draggable.style.left = `${initialLeft + dx}px`;
  draggable.style.top = `${initialTop + dy}px`;
});

document.addEventListener('mouseup', () => {
  isDragging = false;
  draggable.style.cursor = 'grab';
});
```

---

## 八、知识点速查表

### 元素选择
```javascript
document.getElementById('id');
document.getElementsByClassName('class');
document.getElementsByTagName('tag');
document.querySelector('selector');
document.querySelectorAll('selector');
```

### 内容操作
```javascript
element.innerHTML;      // HTML 内容
element.textContent;    // 文本内容
element.innerText;      // 渲染后文本
```

### 属性操作
```javascript
element.getAttribute('attr');
element.setAttribute('attr', 'value');
element.removeAttribute('attr');
element.dataset.custom;  // data-custom
```

### 样式操作
```javascript
element.style.property = 'value';
element.classList.add('class');
element.classList.remove('class');
element.classList.toggle('class');
element.classList.contains('class');
```

### 事件监听
```javascript
element.addEventListener('event', handler);
element.removeEventListener('event', handler);
element.addEventListener('event', handler, { once: true });
```

### 事件对象
```javascript
event.target;              // 触发元素
event.preventDefault();    // 阻止默认
event.stopPropagation();   // 阻止冒泡
```

---

## 下一章预告

👉 [06-异步编程](../06-异步编程/)

---

**完成本章学习后，你应该能够：**
- ✅ 使用各种方法选择 DOM 元素
- ✅ 操作元素的内容、属性和样式
- ✅ 创建和删除 DOM 元素
- ✅ 添加和移除事件监听器
- ✅ 理解事件冒泡和捕获
- ✅ 使用事件委托优化性能
