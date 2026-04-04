# 01-JS基础-变量与数据类型

## 学习目标

- [x] 理解 JavaScript 是什么以及它在网页中的作用
- [x] 掌握三种变量声明方式（var、let、const）的区别
- [x] 熟悉 JavaScript 的 7 种基本数据类型
- [x] 学会使用 typeof 检测数据类型
- [x] 掌握显式和隐式类型转换
- [x] 学会使用 console、alert、prompt 进行基本交互

---

## 一、JavaScript 简介

### 1.1 什么是 JavaScript？

JavaScript（简称 JS）是一种**轻量级、解释型、多范式**的编程语言，主要用于网页开发。

**在网页中的角色**：
- **HTML** = 结构（骨架）
- **CSS** = 样式（外观）
- **JavaScript** = 行为（交互）

```
┌─────────────────────────────────────────┐
│              网页三层结构                │
├─────────────┬─────────────┬─────────────┤
│    HTML     │    CSS      │ JavaScript  │
│   (结构层)   │   (表现层)   │   (行为层)   │
├─────────────┼─────────────┼─────────────┤
│  定义内容    │  美化样式    │  实现交互    │
│  标题/段落   │  颜色/字体   │  点击/动画   │
│  图片/链接   │  布局/定位   │  数据处理    │
└─────────────┴─────────────┴─────────────┘
```

### 1.2 JavaScript 能做什么？

- ✅ 响应用户操作（点击、输入、滚动）
- ✅ 修改页面内容和样式
- ✅ 发送网络请求（AJAX/Fetch）
- ✅ 验证表单数据
- ✅ 创建动画效果
- ✅ 存储数据（LocalStorage）
- ✅ 构建完整的单页应用（SPA）

### 1.3 引入 JavaScript 的三种方式

```html
<!-- 1. 行内式（不推荐） -->
<button onclick="alert('Hello!')">点击我</button>

<!-- 2. 内部式 -->
<script>
  console.log('Hello from internal JS');
</script>

<!-- 3. 外部式（推荐） -->
<script src="script.js"></script>
```

**最佳实践**：
- 将 `<script>` 放在 `</body>` 结束标签前
- 或使用 `defer` 属性放在 `<head>` 中

```html
<!DOCTYPE html>
<html>
<head>
  <!-- 推荐：defer 确保 DOM 加载后再执行 -->
  <script src="script.js" defer></script>
</head>
<body>
  <!-- 页面内容 -->
</body>
</html>
```

---

## 二、变量（Variable）

### 2.1 什么是变量？

变量是**存储数据的容器**，可以理解为带有标签的盒子。

```
┌─────────────┐
│   变量名     │  ← 标签
├─────────────┤
│    数据      │  ← 内容
└─────────────┘

let username = "张三";
//   ↑           ↑
// 变量名      变量值
```

### 2.2 三种声明方式

| 声明方式 | 作用域 | 能否重复声明 | 能否重新赋值 | 推荐使用 |
|---------|--------|-------------|-------------|---------|
| `var`   | 函数级  | ✅ 可以      | ✅ 可以      | ❌ 不推荐 |
| `let`   | 块级    | ❌ 不可以    | ✅ 可以      | ✅ 推荐 |
| `const` | 块级    | ❌ 不可以    | ❌ 不可以    | ✅ 默认选择 |

```javascript
// var - 函数作用域，存在变量提升问题
var name = "Alice";
var name = "Bob";     // ✅ 可以重复声明
name = "Charlie";     // ✅ 可以重新赋值

// let - 块级作用域，现代JS首选
let age = 25;
// let age = 30;      // ❌ 错误：不能重复声明
age = 30;             // ✅ 可以重新赋值

// const - 常量，声明后不能修改
const PI = 3.14159;
// PI = 3.14;         // ❌ 错误：不能重新赋值
// const PI = 3.14;   // ❌ 错误：不能重复声明
```

### 2.3 变量命名规则

**必须遵守的规则**：
1. 只能包含字母、数字、下划线 `_`、美元符号 `$`
2. 不能以数字开头
3. 不能使用关键字和保留字

```javascript
// ✅ 有效的变量名
let userName;
let _private;
let $element;
let name1;
let 用户名;      // 支持中文但不推荐

// ❌ 无效的变量名
let 1name;       // 不能以数字开头
let user-name;   // 不能包含连字符
let var;         // 不能使用关键字
let class;       // 不能使用保留字
```

**命名约定（Camel Case）**：
```javascript
// 小驼峰命名法（推荐用于变量和函数）
let userName = "张三";
let totalPrice = 199.99;
let isLoggedIn = true;

// 大驼峰命名法（推荐用于类名）
class UserAccount {}

// 全大写（推荐用于常量）
const MAX_SIZE = 100;
const API_BASE_URL = "https://api.example.com";
```

### 2.4 关键字与保留字

不能用作变量名的关键字：
```
break    case     catch    class    const    continue
debugger default  delete   do       else     export
extends  finally  for      function if       import
in       instanceof let    new      return   super
switch   this     throw    try      typeof   var
void     while    with     yield    enum     await
```

---

## 三、数据类型（Data Types）

JavaScript 有 **7 种基本数据类型**：

```
┌─────────────────────────────────────────┐
│         JavaScript 数据类型              │
├─────────────────────────────────────────┤
│  基本类型（Primitive）                   │
│  ├── String    字符串                    │
│  ├── Number    数字                      │
│  ├── Boolean   布尔值                    │
│  ├── Undefined 未定义                    │
│  ├── Null      空值                      │
│  ├── Symbol    符号（ES6+）              │
│  └── BigInt    大整数（ES2020）          │
├─────────────────────────────────────────┤
│  引用类型（Reference）                   │
│  └── Object    对象（包含 Array, Function等）│
└─────────────────────────────────────────┘
```

### 3.1 String（字符串）

用于表示文本数据，用引号包裹。

```javascript
// 三种引号方式
let single = '单引号字符串';
let double = "双引号字符串";
let template = `模板字符串`;  // ES6，支持多行和插值

// 字符串拼接
let firstName = "张";
let lastName = "三";
let fullName = firstName + lastName;        // "张三"
let fullName2 = `${firstName}${lastName}`;  // "张三"（推荐）

// 转义字符
let quote = "他说：\"你好\"";
let newline = "第一行\n第二行";
let tab = "列1\t列2\t列3";

// 常用属性与方法
let str = "Hello JavaScript";
str.length;              // 16，字符串长度
str.toUpperCase();       // "HELLO JAVASCRIPT"
str.toLowerCase();       // "hello javascript"
str.indexOf("Java");     // 6，查找子串位置
str.includes("Script");  // true，判断是否包含
str.slice(0, 5);         // "Hello"，截取子串
str.replace("Java", "Type");  // "Hello TypeScript"
```

### 3.2 Number（数字）

JavaScript 不区分整数和浮点数，统一使用 Number 类型。

```javascript
// 整数
let integer = 42;
let negative = -10;

// 浮点数（小数）
let float = 3.14159;
let scientific = 2.5e6;   // 2500000

// 特殊数值
let infinity = Infinity;  // 正无穷大
let negInfinity = -Infinity;  // 负无穷大
let notANumber = NaN;     // 非数字（Not a Number）

// 数值运算
let sum = 10 + 5;         // 15
let difference = 10 - 5;  // 5
let product = 10 * 5;     // 50
let quotient = 10 / 5;    // 2
let remainder = 10 % 3;   // 1，取余（模运算）
let power = 2 ** 3;       // 8，幂运算（ES2016）

// 常用方法
let num = 3.14159;
num.toFixed(2);           // "3.14"，保留2位小数（返回字符串）
num.toString();           // "3.14159"，转为字符串
parseInt("42");           // 42，字符串转整数
parseFloat("3.14");       // 3.14，字符串转浮点数
```

### 3.3 Boolean（布尔值）

只有两个值：`true`（真）和 `false`（假）。

```javascript
let isActive = true;
let isCompleted = false;
let hasPermission = true;

// 布尔值常用于条件判断
if (isActive) {
  console.log("用户已激活");
}
```

### 3.4 Undefined（未定义）

表示变量已声明但未赋值。

```javascript
let user;
console.log(user);        // undefined
console.log(typeof user); // "undefined"

// 函数无返回值时，默认返回 undefined
function doNothing() {}
console.log(doNothing()); // undefined
```

### 3.5 Null（空值）

表示**有意**的"空值"或"无"。

```javascript
let user = null;          // 明确表示 user 目前没有值
console.log(user);        // null
console.log(typeof user); // "object"（历史遗留bug）

// undefined vs null 的区别
let a;                    // undefined - 未赋值
let b = null;             // null - 已赋值，但值为空
```

### 3.6 Symbol（符号）- ES6+

表示唯一的标识符，主要用于对象属性的键。

```javascript
const sym1 = Symbol('description');
const sym2 = Symbol('description');

console.log(sym1 === sym2);  // false，每个 Symbol 都是唯一的

// 应用场景：防止属性名冲突
const id = Symbol('id');
let user = {
  [id]: 123,
  name: "张三"
};
```

### 3.7 BigInt（大整数）- ES2020

用于表示超出 Number 安全范围的大整数。

```javascript
// Number 的最大安全整数
console.log(Number.MAX_SAFE_INTEGER);  // 9007199254740991

// BigInt 可以表示更大的数
const bigNumber = 9007199254740992n;
const anotherBig = BigInt("9007199254740993");

// 注意：BigInt 不能与 Number 直接运算
// bigNumber + 1  // ❌ 错误
bigNumber + 1n;   // ✅ 正确
```

### 3.8 Object（对象）- 引用类型

对象是**键值对**的集合，是更复杂的数据结构。

```javascript
// 对象字面量
let user = {
  name: "张三",
  age: 25,
  isStudent: false,
  hobbies: ["读书", "游泳", "编程"]
};

// 访问属性
console.log(user.name);      // "张三"（点表示法）
console.log(user["age"]);    // 25（括号表示法）

// 修改属性
user.age = 26;
user["isStudent"] = true;

// 数组也是对象
let fruits = ["苹果", "香蕉", "橙子"];
console.log(Array.isArray(fruits));  // true
console.log(fruits.length);          // 3
```

---

## 四、typeof 操作符

用于检测变量的数据类型。

```javascript
console.log(typeof "Hello");      // "string"
console.log(typeof 42);           // "number"
console.log(typeof 3.14);         // "number"
console.log(typeof true);         // "boolean"
console.log(typeof undefined);    // "undefined"
console.log(typeof null);         // "object"（历史bug）
console.log(typeof Symbol());     // "symbol"
console.log(typeof 123n);         // "bigint"
console.log(typeof {});           // "object"
console.log(typeof []);           // "object"
console.log(typeof function(){}); // "function"

// 判断 null 的正确方式
let value = null;
console.log(value === null);      // true
```

**typeof 速查表**：

| 值 | typeof 结果 |
|---|------------|
| `"text"` | `"string"` |
| `123` | `"number"` |
| `NaN` | `"number"` |
| `Infinity` | `"number"` |
| `true` | `"boolean"` |
| `undefined` | `"undefined"` |
| `null` | `"object"`（注意！） |
| `Symbol()` | `"symbol"` |
| `123n` | `"bigint"` |
| `{}` | `"object"` |
| `[]` | `"object"` |
| `function(){}` | `"function"` |

---

## 五、类型转换（Type Conversion）

### 5.1 显式转换（强制转换）

主动调用方法进行类型转换。

```javascript
// 转为字符串
String(123);              // "123"
String(true);             // "true"
(456).toString();         // "456"

// 转为数字
Number("123");            // 123
Number("3.14");           // 3.14
Number("");               // 0
Number("   ");            // 0
Number("abc");            // NaN
Number(true);             // 1
Number(false);            // 0
Number(null);             // 0
Number(undefined);        // NaN

// 简写方式
+"123";                   // 123
parseInt("123.45");       // 123
parseFloat("123.45");     // 123.45

// 转为布尔值
Boolean(1);               // true
Boolean(0);               // false
Boolean("");              // false
Boolean("Hello");         // true
Boolean(null);            // false
Boolean(undefined);       // false
Boolean([]);              // true（空数组也是true）
Boolean({});              // true（空对象也是true）

// 简写方式（双重否定）
!!"Hello";                // true
!!0;                      // false
```

### 5.2 隐式转换（自动转换）

JavaScript 在运算时自动进行的类型转换。

```javascript
// 字符串 + 其他 = 字符串
"10" + 5;                 // "105"
"Hello" + 123;            // "Hello123"

// 其他运算符会尝试转为数字
"10" - 5;                 // 5
"10" * 2;                 // 20
"10" / 2;                 // 5
"10" % 3;                 // 1

// 比较运算符
"5" == 5;                 // true（松散相等，会转换类型）
"5" === 5;                // false（严格相等，不转换类型）

// 逻辑运算符
0 || "default";           // "default"
"text" && 42;             // 42
!"text";                  // false
```

### 5.3  truthy 和 falsy 值

在布尔上下文中会被转为 `false` 的值：

```javascript
// Falsy 值（6个）
false
0
"" 或 '' 或 ``（空字符串）
null
undefined
NaN

// 其余都是 Truthy
if ("0") { /* 会执行 - 字符串"0"是truthy */ }
if ([]) { /* 会执行 - 空数组是truthy */ }
if ({}) { /* 会执行 - 空对象是truthy */ }
if (-1) { /* 会执行 - 负数是truthy */ }
```

---

## 六、基本交互方法

### 6.1 console.log() - 控制台输出

最常用的调试方法。

```javascript
// 基本输出
console.log("Hello World");
console.log(123);
console.log(true);

// 输出多个值
console.log("姓名:", "张三", "年龄:", 25);

// 格式化输出
console.log("姓名: %s, 年龄: %d", "张三", 25);

// 输出对象和数组
console.log({ name: "张三", age: 25 });
console.log(["苹果", "香蕉"]);

// 其他 console 方法
console.error("错误信息");      // 红色错误
console.warn("警告信息");       // 黄色警告
console.info("信息提示");       // 蓝色信息
console.table([{a:1,b:2},{a:3,b:4}]);  // 表格形式
console.time("计时");           // 开始计时
console.timeEnd("计时");        // 结束计时
```

### 6.2 alert() - 警告对话框

显示一个警告对话框，用户必须点击"确定"才能继续。

```javascript
alert("欢迎使用 JavaScript!");
alert("当前时间: " + new Date().toLocaleString());
```

**注意**：会阻塞代码执行，现代开发中较少使用。

### 6.3 confirm() - 确认对话框

显示带有"确定"和"取消"按钮的对话框，返回布尔值。

```javascript
let result = confirm("确定要删除吗？");
if (result) {
  console.log("用户点击了确定");
} else {
  console.log("用户点击了取消");
}
```

### 6.4 prompt() - 输入对话框

显示带有输入框的对话框，返回用户输入的字符串。

```javascript
let name = prompt("请输入您的姓名：", "匿名");
if (name !== null) {
  console.log("你好, " + name + "!");
  alert("欢迎, " + name + "!");
}

// 转换为数字
let age = prompt("请输入您的年龄：");
age = Number(age);  // 或 parseInt(age)
console.log("明年您将 " + (age + 1) + " 岁");
```

---

## 七、综合示例

### 示例1：用户信息收集

```javascript
// 收集用户信息
let userName = prompt("请输入您的姓名：");
let userAge = prompt("请输入您的年龄：");
let userEmail = prompt("请输入您的邮箱：");

// 转换年龄为数字
userAge = Number(userAge);

// 输出信息
console.log("=== 用户信息 ===");
console.log("姓名:", userName);
console.log("年龄:", userAge);
console.log("邮箱:", userEmail);
console.log("数据类型:");
console.log("  userName:", typeof userName);
console.log("  userAge:", typeof userAge);
console.log("  userEmail:", typeof userEmail);

// 验证数据
let isValid = userName !== null && userName !== "" && 
              !isNaN(userAge) && userAge > 0;
console.log("数据有效:", isValid);
```

### 示例2：简单的计算器

```javascript
let num1 = Number(prompt("请输入第一个数字："));
let num2 = Number(prompt("请输入第二个数字："));

console.log(num1 + " + " + num2 + " = " + (num1 + num2));
console.log(num1 + " - " + num2 + " = " + (num1 - num2));
console.log(num1 + " * " + num2 + " = " + (num1 * num2));
console.log(num1 + " / " + num2 + " = " + (num1 / num2));
console.log(num1 + " % " + num2 + " = " + (num1 % num2));
```

---

## 八、动手练习

打开本节的 `index.html` 文件，完成以下练习：

### 练习1：变量声明
```javascript
// 使用 let 声明一个变量，存储你的姓名
// 使用 const 声明一个常量，存储你的出生年份
// 尝试重新赋值，观察报错信息
```

### 练习2：数据类型检测
```javascript
// 创建不同类型的变量
// 使用 typeof 检测每个变量的类型
// 注意 null 的 typeof 结果
```

### 练习3：类型转换
```javascript
// 将字符串 "100" 转换为数字
// 将数字 42 转换为字符串
// 将空字符串 "" 转换为布尔值
// 将字符串 "false" 转换为布尔值（注意结果）
```

### 练习4：用户信息程序
```javascript
// 使用 prompt 收集用户姓名、年龄、城市
// 使用 confirm 确认信息是否正确
// 在控制台输出格式化的用户信息
```

---

## 九、常见问题（FAQ）

**Q1: var 和 let 的主要区别是什么？**

A: 主要区别在于作用域和变量提升。var 是函数作用域，存在变量提升；let 是块级作用域，不存在变量提升。现代 JavaScript 推荐使用 let 和 const。

**Q2: undefined 和 null 有什么区别？**

A: undefined 表示变量已声明但未赋值；null 表示变量已赋值，但值是"空"。typeof undefined 返回 "undefined"，而 typeof null 返回 "object"（这是历史遗留的 bug）。

**Q3: 为什么 0.1 + 0.2 !== 0.3？**

A: 这是因为 JavaScript 使用 IEEE 754 标准表示浮点数，某些小数无法精确表示。可以使用 `Number.EPSILON` 进行比较，或转为整数运算。

```javascript
console.log(0.1 + 0.2 === 0.3);  // false
console.log(0.1 + 0.2);          // 0.30000000000000004

// 解决方案
console.log(Math.abs(0.1 + 0.2 - 0.3) < Number.EPSILON);  // true
```

**Q4: == 和 === 有什么区别？**

A: `==` 是松散相等，会进行类型转换后比较；`===` 是严格相等，要求值和类型都相同。推荐始终使用 `===`。

```javascript
"5" == 5;    // true（转换后相等）
"5" === 5;   // false（类型不同）
```

---

## 十、知识点速查表

### 变量声明
```javascript
let variable = value;       // 可变变量
const CONSTANT = value;     // 常量（不可重新赋值）
```

### 数据类型
```javascript
"string"                    // 字符串
123 / 3.14                  // 数字
true / false                // 布尔值
undefined                   // 未定义
null                        // 空值
Symbol()                    // 符号
123n                        // 大整数
{ key: value }              // 对象
```

### typeof 检测
```javascript
typeof value                // 返回类型字符串
value === null              // 检测 null
Array.isArray(value)        // 检测数组
```

### 类型转换
```javascript
String(value)               // 转字符串
Number(value)               // 转数字
Boolean(value)              // 转布尔值
parseInt(string)            // 字符串转整数
parseFloat(string)          // 字符串转浮点数
```

### 交互方法
```javascript
console.log(msg)            // 控制台输出
alert(msg)                  // 警告对话框
confirm(msg)                // 确认对话框（返回boolean）
prompt(msg, default)        // 输入对话框（返回string）
```

---

## 下一章预告

👉 [02-运算符与控制流](../02-运算符与控制流/)

你将学习：
- 算术、比较、逻辑运算符
- 条件语句（if/else、switch）
- 循环语句（for、while、do...while）
- 流程控制（break、continue）

---

**完成本章学习后，你应该能够：**
- ✅ 理解 JavaScript 在网页中的作用
- ✅ 正确使用 let/const 声明变量
- ✅ 识别 7 种基本数据类型
- ✅ 使用 typeof 检测数据类型
- ✅ 进行显式和隐式类型转换
- ✅ 使用 console、alert、prompt 进行基本交互
