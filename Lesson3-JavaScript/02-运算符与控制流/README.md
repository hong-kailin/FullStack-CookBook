# 02-运算符与控制流

## 学习目标

- [x] 掌握算术运算符、赋值运算符、比较运算符和逻辑运算符
- [x] 理解运算符优先级和结合性
- [x] 熟练使用条件语句（if/else、switch）
- [x] 掌握三种循环语句（for、while、do...while）
- [x] 学会使用 break 和 continue 控制流程
- [x] 掌握三元运算符和短路求值

---

## 一、运算符（Operators）

运算符用于对操作数执行操作，JavaScript 有多种类型的运算符。

### 1.1 算术运算符

用于执行数学计算。

| 运算符 | 名称 | 示例 | 结果 | 说明 |
|-------|------|------|------|------|
| `+` | 加法 | `5 + 3` | `8` | |
| `-` | 减法 | `5 - 3` | `2` | |
| `*` | 乘法 | `5 * 3` | `15` | |
| `/` | 除法 | `5 / 3` | `1.666...` | |
| `%` | 取余 | `5 % 3` | `2` | 模运算 |
| `**` | 幂运算 | `2 ** 3` | `8` | ES2016 |
| `++` | 自增 | `let a = 5; a++` | `6` | 后置先使用再+1 |
| `--` | 自减 | `let a = 5; a--` | `4` | 后置先使用再-1 |
| `+` | 正号 | `+"5"` | `5` | 转为数字 |
| `-` | 负号 | `-5` | `-5` | 取反 |

```javascript
// 基本运算
console.log(10 + 5);     // 15
console.log(10 - 5);     // 5
console.log(10 * 5);     // 50
console.log(10 / 3);     // 3.333...
console.log(10 % 3);     // 1（10除以3余1）
console.log(2 ** 10);    // 1024（2的10次方）

// 自增/自减
let count = 5;
console.log(count++);    // 5（先输出，后+1）
console.log(count);      // 6
console.log(++count);    // 7（先+1，后输出）

let num = 10;
console.log(num--);      // 10
console.log(--num);      // 8
```

**注意：浮点数精度问题**
```javascript
console.log(0.1 + 0.2);  // 0.30000000000000004，不是0.3！
console.log(0.1 + 0.2 === 0.3);  // false

// 解决方案
console.log(Math.abs(0.1 + 0.2 - 0.3) < Number.EPSILON);  // true
console.log((0.1 * 10 + 0.2 * 10) / 10);  // 0.3
```

### 1.2 赋值运算符

用于给变量赋值。

| 运算符 | 示例 | 等价于 | 说明 |
|-------|------|--------|------|
| `=` | `x = 5` | `x = 5` | 基本赋值 |
| `+=` | `x += 5` | `x = x + 5` | 加后赋值 |
| `-=` | `x -= 5` | `x = x - 5` | 减后赋值 |
| `*=` | `x *= 5` | `x = x * 5` | 乘后赋值 |
| `/=` | `x /= 5` | `x = x / 5` | 除后赋值 |
| `%=` | `x %= 5` | `x = x % 5` | 取余后赋值 |
| `**=` | `x **= 3` | `x = x ** 3` | 幂运算后赋值 |

```javascript
let x = 10;

x += 5;   // x = 15
x -= 3;   // x = 12
x *= 2;   // x = 24
x /= 4;   // x = 6
x %= 4;   // x = 2
x **= 3;  // x = 8

// 连续赋值（从右到左）
let a, b, c;
a = b = c = 10;  // a=10, b=10, c=10
```

### 1.3 比较运算符

用于比较两个值，返回布尔值。

| 运算符 | 名称 | 示例 | 说明 |
|-------|------|------|------|
| `==` | 松散相等 | `5 == "5"` | 比较前会转换类型 |
| `===` | 严格相等 | `5 === 5` | 值和类型都相同 |
| `!=` | 松散不等 | `5 != "5"` | 比较前会转换类型 |
| `!==` | 严格不等 | `5 !== "5"` | 值或类型不同 |
| `>` | 大于 | `5 > 3` | |
| `<` | 小于 | `5 < 3` | |
| `>=` | 大于等于 | `5 >= 5` | |
| `<=` | 小于等于 | `5 <= 5` | |

```javascript
// 严格相等 vs 松散相等
console.log(5 == "5");    // true（类型转换后相等）
console.log(5 === "5");   // false（类型不同）
console.log(0 == false);  // true
console.log(0 === false); // false

console.log(null == undefined);   // true
console.log(null === undefined);  // false

// 推荐始终使用 === 和 !==
```

**字符串比较**：按 Unicode 编码逐字符比较
```javascript
console.log("a" < "b");           // true
console.log("A" < "a");           // true（大写编码小）
console.log("apple" < "banana");  // true
console.log("10" < "5");          // true（字符串比较）
```

### 1.4 逻辑运算符

用于组合布尔值或进行逻辑运算。

| 运算符 | 名称 | 示例 | 说明 |
|-------|------|------|------|
| `&&` | 逻辑与 | `A && B` | 两者都为 true 才为 true |
| `\|\|` | 逻辑或 | `A \|\| B` | 有一个为 true 就为 true |
| `!` | 逻辑非 | `!A` | 取反 |
| `??` | 空值合并 | `A ?? B` | ES2020，A为null/undefined时返回B |

```javascript
// 逻辑与
console.log(true && true);   // true
console.log(true && false);  // false
console.log(false && true);  // false（短路，不会检查右边）

// 逻辑或
console.log(true || false);  // true（短路，不会检查右边）
console.log(false || true);  // true
console.log(false || false); // false

// 逻辑非
console.log(!true);          // false
console.log(!false);         // true
console.log(!"hello");       // false（truthy取反）
console.log(!0);             // true（falsy取反）

// 双重否定转为布尔值
console.log(!!"hello");      // true
console.log(!!0);            // false
```

**短路求值**：利用逻辑运算符的短路特性进行条件赋值
```javascript
// && 短路：左边为 falsy 时返回左边，否则返回右边
let user = null;
let name = user && user.name;  // null（短路，不访问 user.name）

// || 短路：左边为 truthy 时返回左边，否则返回右边
let username = "" || "匿名用户";  // "匿名用户"
let age = 0 || 18;              // 18
let value = "hello" || "world"; // "hello"

// ?? 空值合并：左边为 null/undefined 时返回右边
let count = null ?? 0;          // 0
let zero = 0 ?? 10;             // 0（0不是null/undefined）
let empty = "" ?? "default";    // ""（空字符串不是null/undefined）
```

### 1.5 位运算符（了解）

对二进制位进行操作，前端开发较少使用。

| 运算符 | 名称 | 示例 |
|-------|------|------|
| `&` | 按位与 | `5 & 3` → `1` |
| `\|` | 按位或 | `5 \| 3` → `7` |
| `^` | 按位异或 | `5 ^ 3` → `6` |
| `~` | 按位非 | `~5` → `-6` |
| `<<` | 左移 | `5 << 1` → `10` |
| `>>` | 右移 | `5 >> 1` → `2` |
| `>>>` | 无符号右移 | `-5 >>> 1` → `2147483645` |

```javascript
// 实际应用：判断奇偶
console.log(5 & 1);   // 1（奇数）
console.log(4 & 1);   // 0（偶数）

// 实际应用：交换两个数（不借助临时变量）
let a = 5, b = 3;
a = a ^ b;
b = a ^ b;
a = a ^ b;
console.log(a, b);  // 3, 5
```

### 1.6 其他运算符

```javascript
// 三元运算符（条件运算符）
let age = 18;
let status = age >= 18 ? "成年" : "未成年";

// 逗号运算符（返回最后一个值）
let result = (1, 2, 3);  // 3

// typeof 运算符
console.log(typeof "hello");  // "string"

// instanceof 运算符
console.log([] instanceof Array);  // true

// in 运算符
console.log("name" in { name: "张三" });  // true

// delete 运算符
let obj = { a: 1, b: 2 };
delete obj.a;
console.log(obj);  // { b: 2 }
```

### 1.7 运算符优先级

优先级高的先执行，可以使用括号 `()` 改变优先级。

```
优先级从高到低：

18. ()                    分组
17. . [] ()               成员访问、计算属性、函数调用
16. new                   new
15. ++ --                 后置自增/自减
14. ! ~ + - typeof void delete  一元运算符
13. **                    幂运算
12. * / %                 乘除模
11. + -                   加减
10. << >> >>>             位移
9.  < <= > >= instanceof in     比较
8.  == != === !==         相等
7.  &                     按位与
6.  ^                     按位异或
5.  |                     按位或
4.  &&                    逻辑与
3.  || ??                 逻辑或、空值合并
2.  ?:                    三元
1.  = += -= ...           赋值
0.  ,                     逗号
```

```javascript
// 优先级示例
console.log(1 + 2 * 3);        // 7（先乘后加）
console.log((1 + 2) * 3);      // 9（括号改变优先级）
console.log(5 > 3 && 3 > 1);   // true（先比较，后逻辑与）
console.log(5 > 3 || 3 > 5 && 2 > 1);  // true（&&优先级高于||）
```

---

## 二、条件语句（Conditional Statements）

根据条件执行不同的代码块。

### 2.1 if...else 语句

```javascript
// 基本形式
if (条件) {
  // 条件为 true 时执行
}

// if...else
if (条件) {
  // 条件为 true 时执行
} else {
  // 条件为 false 时执行
}

// if...else if...else
if (条件1) {
  // 条件1为 true
} else if (条件2) {
  // 条件2为 true
} else if (条件3) {
  // 条件3为 true
} else {
  // 以上条件都不满足
}
```

**示例：成绩评级**
```javascript
let score = 85;

if (score >= 90) {
  console.log("优秀");
} else if (score >= 80) {
  console.log("良好");
} else if (score >= 70) {
  console.log("中等");
} else if (score >= 60) {
  console.log("及格");
} else {
  console.log("不及格");
}
```

**条件中的隐式转换**
```javascript
// 以下值会被转为 false（falsy）
if (0) { /* 不执行 */ }
if ("") { /* 不执行 */ }
if (null) { /* 不执行 */ }
if (undefined) { /* 不执行 */ }
if (NaN) { /* 不执行 */ }
if (false) { /* 不执行 */ }

// 以下值会被转为 true（truthy）
if ("0") { /* 执行 */ }
if ([]) { /* 执行 */ }
if ({}) { /* 执行 */ }
if (-1) { /* 执行 */ }
```

### 2.2 三元运算符

简洁的条件表达式，适合简单的二选一逻辑。

```javascript
// 语法：条件 ? 值1 : 值2
// 条件为 true 返回值1，否则返回值2

let age = 20;
let status = age >= 18 ? "成年" : "未成年";

// 嵌套三元（谨慎使用，可读性较差）
let score = 85;
let grade = score >= 90 ? "A" :
            score >= 80 ? "B" :
            score >= 70 ? "C" :
            score >= 60 ? "D" : "F";
```

### 2.3 switch 语句

当需要对同一个表达式进行多个值比较时使用。

```javascript
switch (表达式) {
  case 值1:
    // 表达式 === 值1 时执行
    break;
  case 值2:
    // 表达式 === 值2 时执行
    break;
  // 可以有任意数量的 case
  default:
    // 以上都不匹配时执行
}
```

**示例：星期几**
```javascript
let day = new Date().getDay();  // 0-6

switch (day) {
  case 0:
    console.log("星期日");
    break;
  case 1:
    console.log("星期一");
    break;
  case 2:
    console.log("星期二");
    break;
  case 3:
    console.log("星期三");
    break;
  case 4:
    console.log("星期四");
    break;
  case 5:
    console.log("星期五");
    break;
  case 6:
    console.log("星期六");
    break;
  default:
    console.log("未知");
}
```

**注意 break**：没有 break 会发生"穿透"
```javascript
let grade = "B";

switch (grade) {
  case "A":
  case "B":
  case "C":
    console.log("通过！");  // A、B、C都会执行这里
    break;
  case "D":
  case "F":
    console.log("未通过！");
    break;
  default:
    console.log("无效成绩");
}
```

---

## 三、循环语句（Loops）

重复执行代码块直到满足条件。

### 3.1 for 循环

最常用的循环，适合已知循环次数的情况。

```javascript
// 语法
for (初始化; 条件; 迭代) {
  // 循环体
}

// 示例：打印 1 到 5
for (let i = 1; i <= 5; i++) {
  console.log(i);
}

// 示例：遍历数组
let fruits = ["苹果", "香蕉", "橙子"];
for (let i = 0; i < fruits.length; i++) {
  console.log(fruits[i]);
}

// 反向遍历
for (let i = fruits.length - 1; i >= 0; i--) {
  console.log(fruits[i]);
}

// 步长为2
for (let i = 0; i < 10; i += 2) {
  console.log(i);  // 0, 2, 4, 6, 8
}
```

**for 循环的变体**
```javascript
// 省略初始化（在外部定义）
let i = 0;
for (; i < 5; i++) {
  console.log(i);
}

// 省略条件（需要在内部 break）
for (let i = 0; ; i++) {
  if (i >= 5) break;
  console.log(i);
}

// 省略迭代（在内部更新）
for (let i = 0; i < 5; ) {
  console.log(i);
  i++;
}

// 全部省略（等价于 while(true)）
for (;;) {
  // 无限循环，需要内部 break
}
```

### 3.2 while 循环

先检查条件，条件为 true 才执行循环体。适合未知循环次数的情况。

```javascript
// 语法
while (条件) {
  // 循环体
}

// 示例：用户输入验证
let input;
while (input !== "quit") {
  input = prompt("输入内容（输入 quit 退出）：");
  console.log("你输入了：", input);
}

// 示例：计算阶乘
let n = 5;
let result = 1;
while (n > 0) {
  result *= n;
  n--;
}
console.log(result);  // 120
```

### 3.3 do...while 循环

先执行一次循环体，再检查条件。保证至少执行一次。

```javascript
// 语法
do {
  // 循环体
} while (条件);

// 示例：菜单选择
let choice;
do {
  choice = prompt("选择操作：\n1. 查看\n2. 添加\n3. 删除\n0. 退出");
  switch (choice) {
    case "1": console.log("查看操作"); break;
    case "2": console.log("添加操作"); break;
    case "3": console.log("删除操作"); break;
    case "0": console.log("退出"); break;
    default: console.log("无效选择");
  }
} while (choice !== "0");
```

### 3.4 循环控制语句

#### break：立即退出整个循环
```javascript
// 查找第一个偶数
let numbers = [1, 3, 5, 8, 9, 10];
let firstEven;

for (let i = 0; i < numbers.length; i++) {
  if (numbers[i] % 2 === 0) {
    firstEven = numbers[i];
    break;  // 找到后立即退出
  }
}
console.log(firstEven);  // 8
```

#### continue：跳过当前迭代，继续下一次
```javascript
// 打印所有奇数
for (let i = 1; i <= 10; i++) {
  if (i % 2 === 0) {
    continue;  // 跳过偶数
  }
  console.log(i);  // 1, 3, 5, 7, 9
}
```

#### break 标签：跳出多层循环
```javascript
outer: for (let i = 0; i < 3; i++) {
  for (let j = 0; j < 3; j++) {
    if (i === 1 && j === 1) {
      break outer;  // 跳出外层循环
    }
    console.log(i, j);
  }
}
// 输出：(0,0), (0,1), (0,2), (1,0)
```

### 3.5 循环对比与选择

| 循环类型 | 使用场景 | 特点 |
|---------|---------|------|
| `for` | 已知循环次数 | 初始化、条件、迭代在一行 |
| `while` | 未知循环次数，可能一次都不执行 | 先检查条件 |
| `do...while` | 至少执行一次 | 后检查条件 |

```javascript
// for：遍历数组
for (let i = 0; i < arr.length; i++) { }

// while：等待某个条件
while (isLoading) { }

// do...while：菜单系统
do { } while (userWantsToContinue);
```

---

## 四、综合示例

### 示例1：九九乘法表
```javascript
for (let i = 1; i <= 9; i++) {
  let row = "";
  for (let j = 1; j <= i; j++) {
    row += `${j}×${i}=${i * j}\t`;
  }
  console.log(row);
}
```

### 示例2：判断质数
```javascript
function isPrime(num) {
  if (num <= 1) return false;
  if (num <= 3) return true;
  if (num % 2 === 0 || num % 3 === 0) return false;
  
  for (let i = 5; i * i <= num; i += 6) {
    if (num % i === 0 || num % (i + 2) === 0) {
      return false;
    }
  }
  return true;
}

console.log(isPrime(17));  // true
console.log(isPrime(20));  // false
```

### 示例3：猜数字游戏
```javascript
const target = Math.floor(Math.random() * 100) + 1;
let attempts = 0;
let guessed = false;

while (!guessed) {
  const input = prompt("猜一个 1-100 之间的数字：");
  const guess = Number(input);
  attempts++;
  
  if (isNaN(guess)) {
    alert("请输入有效的数字！");
    continue;
  }
  
  if (guess < target) {
    alert("太小了！再试一次。");
  } else if (guess > target) {
    alert("太大了！再试一次。");
  } else {
    guessed = true;
    alert(`恭喜你！用了 ${attempts} 次猜对了！`);
  }
}
```

---

## 五、动手练习

### 练习1：计算器
编写一个简单的计算器，支持 +、-、*、/ 运算。

### 练习2：打印图形
使用循环打印以下图形：
```
*
**
***
****
*****
```

### 练习3：数组求和与平均值
给定数组 `[85, 92, 78, 90, 88]`，计算总和和平均值。

### 练习4：斐波那契数列
打印前 20 个斐波那契数列的数字。

---

## 六、常见问题（FAQ）

**Q1: == 和 === 有什么区别？**

A: `==` 是松散相等，会进行类型转换；`===` 是严格相等，要求值和类型都相同。推荐始终使用 `===`。

**Q2: break 和 continue 的区别？**

A: `break` 完全退出循环；`continue` 跳过当前迭代，继续下一次循环。

**Q3: for 和 while 如何选择？**

A: 如果知道循环次数，用 `for`；如果不知道，用 `while`；如果至少执行一次，用 `do...while`。

---

## 七、知识点速查表

### 算术运算符
```javascript
+  -  *  /  %  **  ++  --
```

### 比较运算符
```javascript
==  ===  !=  !==  >  <  >=  <=
// 推荐只用 === 和 !==
```

### 逻辑运算符
```javascript
&&      // 逻辑与
||      // 逻辑或
!       // 逻辑非
??      // 空值合并（ES2020）
```

### 条件语句
```javascript
if (条件) { }
if (条件) { } else { }
if (条件) { } else if (条件) { } else { }
条件 ? 值1 : 值2          // 三元运算符
switch (表达式) { case 值: ... }
```

### 循环语句
```javascript
for (初始化; 条件; 迭代) { }
while (条件) { }
do { } while (条件);

break;      // 退出循环
continue;   // 跳过当前迭代
```

---

## 下一章预告

👉 [03-函数与作用域](../03-函数与作用域/)

你将学习：
- 函数的定义和调用
- 参数和返回值
- 箭头函数
- 作用域和闭包
- 回调函数

---

**完成本章学习后，你应该能够：**
- ✅ 熟练使用各种运算符
- ✅ 理解运算符优先级
- ✅ 使用 if/else 和 switch 进行条件判断
- ✅ 使用 for、while、do...while 进行循环
- ✅ 使用 break 和 continue 控制流程
- ✅ 使用三元运算符和短路求值
