# 04-数组与对象

## 学习目标

- [x] 掌握数组的创建和基本操作
- [x] 熟练使用数组方法（map、filter、reduce、forEach等）
- [x] 理解对象的创建、访问和修改
- [x] 掌握解构赋值和展开运算符
- [x] 了解 Map 和 Set 的使用场景
- [x] 学会数组和对象在实际开发中的应用

---

## 一、数组（Array）

### 1.1 数组基础

数组是有序的数据集合，可以存储任意类型的数据。

```javascript
// 创建数组
const arr1 = [1, 2, 3, 4, 5];
const arr2 = new Array(5);        // 创建长度为5的空数组
const arr3 = new Array(1, 2, 3);  // [1, 2, 3]

// 混合类型数组
const mixed = [1, "hello", true, { name: "张三" }, [1, 2, 3]];

// 访问元素
console.log(arr1[0]);   // 1
console.log(arr1[2]);   // 3
console.log(arr1[10]);  // undefined（越界）

// 修改元素
arr1[0] = 10;
console.log(arr1);      // [10, 2, 3, 4, 5]

// 数组长度
console.log(arr1.length);  // 5

// 添加/删除元素（了解，后面有更优方法）
arr1[arr1.length] = 6;  // 在末尾添加
console.log(arr1);      // [10, 2, 3, 4, 5, 6]
```

### 1.2 数组方法概览

JavaScript 数组提供了丰富的方法，可分为以下几类：

**添加/删除元素：**
- `push()` - 末尾添加
- `pop()` - 末尾删除
- `unshift()` - 开头添加
- `shift()` - 开头删除
- `splice()` - 任意位置添加/删除

**遍历方法：**
- `forEach()` - 遍历执行
- `map()` - 映射转换
- `filter()` - 过滤筛选
- `reduce()` - 累积计算
- `find()` - 查找元素
- `findIndex()` - 查找索引

**其他常用：**
- `slice()` - 切片
- `concat()` - 合并
- `includes()` - 包含检查
- `indexOf()` - 查找索引
- `sort()` - 排序
- `reverse()` - 反转
- `join()` - 连接成字符串

---

## 二、数组方法详解

### 2.1 添加和删除元素

```javascript
const fruits = ["苹果", "香蕉"];

// push() - 在末尾添加，返回新长度
const newLength = fruits.push("橙子");
console.log(fruits);      // ["苹果", "香蕉", "橙子"]
console.log(newLength);   // 3

// 添加多个
fruits.push("葡萄", "西瓜");
console.log(fruits);      // ["苹果", "香蕉", "橙子", "葡萄", "西瓜"]

// pop() - 删除并返回最后一个元素
const last = fruits.pop();
console.log(last);        // "西瓜"
console.log(fruits);      // ["苹果", "香蕉", "橙子", "葡萄"]

// unshift() - 在开头添加
fruits.unshift("草莓");
console.log(fruits);      // ["草莓", "苹果", "香蕉", "橙子", "葡萄"]

// shift() - 删除并返回第一个元素
const first = fruits.shift();
console.log(first);       // "草莓"
console.log(fruits);      // ["苹果", "香蕉", "橙子", "葡萄"]
```

### 2.2 splice() - 多功能方法

`splice()` 可以在任意位置添加、删除或替换元素。

```javascript
const arr = ["a", "b", "c", "d", "e"];

// 删除元素（从索引1开始，删除2个）
const removed = arr.splice(1, 2);
console.log(arr);       // ["a", "d", "e"]
console.log(removed);   // ["b", "c"]

// 插入元素（从索引1开始，删除0个，插入"x", "y"）
arr.splice(1, 0, "x", "y");
console.log(arr);       // ["a", "x", "y", "d", "e"]

// 替换元素（从索引1开始，删除2个，插入"m", "n"）
arr.splice(1, 2, "m", "n");
console.log(arr);       // ["a", "m", "n", "d", "e"]

// 只删除（从索引2开始删除到末尾）
arr.splice(2);
console.log(arr);       // ["a", "m"]
```

### 2.3 遍历方法

#### forEach()

对数组每个元素执行一次回调函数。

```javascript
const numbers = [1, 2, 3, 4, 5];

// 基本用法
numbers.forEach(function(num, index, array) {
  console.log(`索引 ${index}: ${num}`);
});

// 使用箭头函数
numbers.forEach((num, index) => {
  console.log(`${index}: ${num}`);
});

// 累加示例
let sum = 0;
numbers.forEach(num => sum += num);
console.log(sum);  // 15
```

#### map()

创建一个新数组，包含回调函数返回的每个值。

```javascript
const numbers = [1, 2, 3, 4, 5];

// 每个数乘以2
const doubled = numbers.map(num => num * 2);
console.log(doubled);   // [2, 4, 6, 8, 10]

// 字符串数组转长度数组
const words = ["hello", "world", "javascript"];
const lengths = words.map(word => word.length);
console.log(lengths);   // [5, 5, 10]

// 对象数组提取属性
const users = [
  { name: "张三", age: 25 },
  { name: "李四", age: 30 },
  { name: "王五", age: 28 }
];
const names = users.map(user => user.name);
console.log(names);     // ["张三", "李四", "王五"]

// 原始数组不变
console.log(numbers);   // [1, 2, 3, 4, 5]
```

#### filter()

创建一个新数组，包含所有通过测试的元素。

```javascript
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// 过滤偶数
const evens = numbers.filter(num => num % 2 === 0);
console.log(evens);     // [2, 4, 6, 8, 10]

// 过滤大于5的数
const greaterThan5 = numbers.filter(num => num > 5);
console.log(greaterThan5);  // [6, 7, 8, 9, 10]

// 过滤对象数组
const users = [
  { name: "张三", age: 25, active: true },
  { name: "李四", age: 30, active: false },
  { name: "王五", age: 28, active: true }
];

const activeUsers = users.filter(user => user.active);
console.log(activeUsers);  // [{张三}, {王五}]

const adults = users.filter(user => user.age >= 28);
console.log(adults);       // [{李四}, {王五}]
```

#### reduce()

对数组进行累积计算，返回单个值。

```javascript
const numbers = [1, 2, 3, 4, 5];

// 求和
const sum = numbers.reduce((accumulator, current) => {
  return accumulator + current;
}, 0);  // 0 是初始值

console.log(sum);  // 15

// 简写
const sum2 = numbers.reduce((a, b) => a + b, 0);

// 求积
const product = numbers.reduce((a, b) => a * b, 1);
console.log(product);  // 120

// 找最大值
const max = numbers.reduce((max, num) => num > max ? num : max);
console.log(max);  // 5

// 统计元素出现次数
const fruits = ["苹果", "香蕉", "苹果", "橙子", "香蕉", "苹果"];
const count = fruits.reduce((acc, fruit) => {
  acc[fruit] = (acc[fruit] || 0) + 1;
  return acc;
}, {});
console.log(count);  // { 苹果: 3, 香蕉: 2, 橙子: 1 }

// 数组转对象
const users = [
  { id: 1, name: "张三" },
  { id: 2, name: "李四" },
  { id: 3, name: "王五" }
];
const userMap = users.reduce((acc, user) => {
  acc[user.id] = user;
  return acc;
}, {});
console.log(userMap);
// { 1: {id: 1, name: "张三"}, 2: {...}, 3: {...} }
```

### 2.4 查找方法

```javascript
const users = [
  { id: 1, name: "张三", age: 25 },
  { id: 2, name: "李四", age: 30 },
  { id: 3, name: "王五", age: 28 }
];

// find() - 返回第一个满足条件的元素
const user = users.find(u => u.id === 2);
console.log(user);  // { id: 2, name: "李四", age: 30 }

const notFound = users.find(u => u.id === 99);
console.log(notFound);  // undefined

// findIndex() - 返回第一个满足条件的索引
const index = users.findIndex(u => u.name === "王五");
console.log(index);  // 2

// includes() - 检查数组是否包含某个值
const fruits = ["苹果", "香蕉", "橙子"];
console.log(fruits.includes("香蕉"));  // true
console.log(fruits.includes("西瓜"));  // false

// indexOf() / lastIndexOf()
console.log(fruits.indexOf("香蕉"));   // 1
console.log(fruits.indexOf("西瓜"));   // -1（不存在）

const arr = [1, 2, 3, 2, 1];
console.log(arr.lastIndexOf(2));  // 3

// some() - 是否有元素满足条件
const hasAdult = users.some(u => u.age >= 30);
console.log(hasAdult);  // true

// every() - 是否所有元素都满足条件
const allAdult = users.every(u => u.age >= 18);
console.log(allAdult);  // true
```

### 2.5 其他常用方法

```javascript
// slice() - 切片（不修改原数组）
const arr = [1, 2, 3, 4, 5];

console.log(arr.slice(1, 4));   // [2, 3, 4]（索引1到3）
console.log(arr.slice(2));      // [3, 4, 5]（索引2到末尾）
console.log(arr.slice(-2));     // [4, 5]（最后2个）
console.log(arr.slice());       // [1, 2, 3, 4, 5]（浅拷贝）

// concat() - 合并数组
const arr1 = [1, 2];
const arr2 = [3, 4];
const arr3 = [5, 6];

const combined = arr1.concat(arr2, arr3);
console.log(combined);  // [1, 2, 3, 4, 5, 6]

// ES6 更常用展开运算符...
const combined2 = [...arr1, ...arr2, ...arr3];

// join() - 连接成字符串
const words = ["Hello", "World", "JavaScript"];
console.log(words.join(" "));   // "Hello World JavaScript"
console.log(words.join("-"));   // "Hello-World-JavaScript"
console.log(words.join(","));   // "Hello,World,JavaScript"

// reverse() - 反转（修改原数组）
const nums = [1, 2, 3, 4, 5];
nums.reverse();
console.log(nums);  // [5, 4, 3, 2, 1]

// 不修改原数组的反转
const original = [1, 2, 3, 4, 5];
const reversed = [...original].reverse();
console.log(original);   // [1, 2, 3, 4, 5]（不变）
console.log(reversed);   // [5, 4, 3, 2, 1]

// sort() - 排序（修改原数组）
const nums2 = [3, 1, 4, 1, 5, 9, 2, 6];
nums2.sort((a, b) => a - b);  // 升序
console.log(nums2);  // [1, 1, 2, 3, 4, 5, 6, 9]

nums2.sort((a, b) => b - a);  // 降序
console.log(nums2);  // [9, 6, 5, 4, 3, 2, 1, 1]

// 对象数组排序
const users = [
  { name: "张三", age: 25 },
  { name: "李四", age: 30 },
  { name: "王五", age: 20 }
];

users.sort((a, b) => a.age - b.age);
console.log(users);  // 按年龄升序

users.sort((a, b) => a.name.localeCompare(b.name));
console.log(users);  // 按姓名排序
```

---

## 三、对象（Object）

### 3.1 对象基础

对象是键值对的集合，用于存储相关数据。

```javascript
// 对象字面量
const person = {
  name: "张三",
  age: 25,
  email: "zhangsan@example.com",
  isStudent: false
};

// 使用 new Object()
const person2 = new Object();
person2.name = "李四";
person2.age = 30;

// 访问属性
console.log(person.name);       // "张三"（点符号）
console.log(person["age"]);     // 25（括号符号）

// 动态属性名
const prop = "email";
console.log(person[prop]);      // "zhangsan@example.com"

// 修改属性
person.age = 26;
person["isStudent"] = true;

// 添加新属性
person.phone = "13800138000";
person["address"] = "北京市";

// 删除属性
delete person.email;
delete person["phone"];

// 检查属性是否存在
console.log("name" in person);           // true
console.log(person.hasOwnProperty("age")); // true
console.log(person.email === undefined);  // true（已删除）
```

### 3.2 对象方法

```javascript
const calculator = {
  value: 0,
  
  // 方法简写（ES6）
  add(num) {
    this.value += num;
    return this;  // 支持链式调用
  },
  
  subtract(num) {
    this.value -= num;
    return this;
  },
  
  multiply(num) {
    this.value *= num;
    return this;
  },
  
  getValue() {
    return this.value;
  },
  
  reset() {
    this.value = 0;
    return this;
  }
};

// 使用
calculator.add(5).multiply(2).subtract(3);
console.log(calculator.getValue());  // 7

calculator.reset();
console.log(calculator.getValue());  // 0
```

### 3.3 遍历对象

```javascript
const person = {
  name: "张三",
  age: 25,
  city: "北京"
};

// for...in 循环
for (const key in person) {
  console.log(`${key}: ${person[key]}`);
}

// Object.keys() - 获取所有键
const keys = Object.keys(person);
console.log(keys);  // ["name", "age", "city"]

// Object.values() - 获取所有值
const values = Object.values(person);
console.log(values);  // ["张三", 25, "北京"]

// Object.entries() - 获取键值对数组
const entries = Object.entries(person);
console.log(entries);
// [["name", "张三"], ["age", 25], ["city", "北京"]]

// 使用 Object.entries 遍历
for (const [key, value] of Object.entries(person)) {
  console.log(`${key}: ${value}`);
}
```

### 3.4 对象操作

```javascript
// 对象合并
const obj1 = { a: 1, b: 2 };
const obj2 = { b: 3, c: 4 };

// Object.assign()（ES6）
const merged = Object.assign({}, obj1, obj2);
console.log(merged);  // { a: 1, b: 3, c: 4 }

// 展开运算符（更常用）
const merged2 = { ...obj1, ...obj2 };
console.log(merged2);  // { a: 1, b: 3, c: 4 }

// 浅拷贝
const original = { a: 1, b: { c: 2 } };
const copy = { ...original };

copy.a = 10;
console.log(original.a);  // 1（第一层不共享）

copy.b.c = 20;
console.log(original.b.c);  // 20（深层共享！）

// 深拷贝（简单方法）
const deepCopy = JSON.parse(JSON.stringify(original));
// 注意：这种方法有局限性（不能处理函数、循环引用等）

// 冻结对象（不能修改）
const frozen = Object.freeze({ a: 1, b: 2 });
frozen.a = 10;  // 静默失败（严格模式报错）
console.log(frozen.a);  // 1

// 密封对象（不能增删属性，可以修改现有属性）
const sealed = Object.seal({ a: 1, b: 2 });
sealed.c = 3;   // 无法添加
delete sealed.a; // 无法删除
sealed.a = 10;  // 可以修改
console.log(sealed);  // { a: 10, b: 2 }
```

---

## 四、解构赋值（Destructuring）

### 4.1 数组解构

```javascript
// 基本解构
const numbers = [1, 2, 3];
const [a, b, c] = numbers;
console.log(a, b, c);  // 1 2 3

// 跳过元素
const [first, , third] = numbers;
console.log(first, third);  // 1 3

// 剩余元素
const [head, ...tail] = numbers;
console.log(head);  // 1
console.log(tail);  // [2, 3]

// 默认值
const [x = 10, y = 20, z = 30, w = 40] = [1, 2];
console.log(x, y, z, w);  // 1 2 30 40

// 交换变量
let m = 1, n = 2;
[m, n] = [n, m];
console.log(m, n);  // 2 1

// 函数返回多个值
function getMinMax(arr) {
  return [Math.min(...arr), Math.max(...arr)];
}

const [min, max] = getMinMax([3, 1, 4, 1, 5]);
console.log(min, max);  // 1 5
```

### 4.2 对象解构

```javascript
const person = {
  name: "张三",
  age: 25,
  city: "北京",
  email: "zhangsan@example.com"
};

// 基本解构
const { name, age } = person;
console.log(name, age);  // "张三" 25

// 重命名
const { name: userName, age: userAge } = person;
console.log(userName, userAge);  // "张三" 25

// 默认值
const { name: n, salary = 5000 } = person;
console.log(salary);  // 5000（使用默认值）

// 剩余属性
const { name: personName, ...otherInfo } = person;
console.log(personName);     // "张三"
console.log(otherInfo);      // { age: 25, city: "北京", email: "..." }

// 嵌套解构
const user = {
  id: 1,
  profile: {
    name: "李四",
    address: {
      city: "上海",
      zip: "200000"
    }
  }
};

const { profile: { name, address: { city } } } = user;
console.log(name, city);  // "李四" "上海"

// 函数参数解构
function greet({ name, age, greeting = "Hello" }) {
  return `${greeting}, ${name}! You are ${age} years old.`;
}

console.log(greet(person));
// "Hello, 张三! You are 25 years old."
```

---

## 五、展开运算符（Spread Operator）

### 5.1 数组展开

```javascript
// 复制数组
const arr1 = [1, 2, 3];
const arr2 = [...arr1];

// 合并数组
const arr3 = [0, ...arr1, 4, 5];
console.log(arr3);  // [0, 1, 2, 3, 4, 5]

// 多个数组合并
const a = [1, 2];
const b = [3, 4];
const c = [5, 6];
const combined = [...a, ...b, ...c];
console.log(combined);  // [1, 2, 3, 4, 5, 6]

// 将类数组转为数组
const str = "hello";
const chars = [...str];
console.log(chars);  // ["h", "e", "l", "l", "o"]

// 函数调用时展开
function sum(a, b, c) {
  return a + b + c;
}

const nums = [1, 2, 3];
console.log(sum(...nums));  // 6

// 与 Math 函数配合
const numbers = [3, 1, 4, 1, 5, 9];
console.log(Math.max(...numbers));  // 9
console.log(Math.min(...numbers));  // 1
```

### 5.2 对象展开

```javascript
// 复制对象
const obj1 = { a: 1, b: 2 };
const obj2 = { ...obj1 };

// 合并对象
const defaults = { theme: "light", fontSize: 14 };
const userPrefs = { fontSize: 16 };
const settings = { ...defaults, ...userPrefs };
console.log(settings);  // { theme: "light", fontSize: 16 }

// 添加/覆盖属性
const base = { name: "张三", age: 25 };
const extended = { ...base, age: 26, city: "北京" };
console.log(extended);  // { name: "张三", age: 26, city: "北京" }

// 条件展开
const condition = true;
const result = {
  a: 1,
  ...(condition && { b: 2 }),  // 条件为 true 时展开
  c: 3
};
console.log(result);  // { a: 1, b: 2, c: 3 }
```

---

## 六、Map 和 Set

### 6.1 Map

Map 是键值对的集合，键可以是任意类型（不同于对象的字符串键）。

```javascript
// 创建 Map
const map = new Map();

// 设置值
map.set("name", "张三");
map.set("age", 25);
map.set(1, "数字键");  // 键可以是任意类型
map.set({ key: "obj" }, "对象键");

// 获取值
console.log(map.get("name"));  // "张三"
console.log(map.get(1));       // "数字键"

// 检查键是否存在
console.log(map.has("name"));  // true
console.log(map.has("salary")); // false

// 删除键
map.delete("age");

// 获取大小
console.log(map.size);  // 3

// 清空
// map.clear();

// 遍历 Map
map.forEach((value, key) => {
  console.log(`${key}: ${value}`);
});

for (const [key, value] of map) {
  console.log(`${key}: ${value}`);
}

// 从数组创建 Map
const kvArray = [["a", 1], ["b", 2], ["c", 3]];
const mapFromArray = new Map(kvArray);
console.log(mapFromArray.get("b"));  // 2

// 转换为数组
const arrayFromMap = Array.from(map);
// 或
const arrayFromMap2 = [...map];

// Object 和 Map 的对比
const obj = { "5": "value" };
console.log(obj[5]);  // "value"（自动转为字符串键）

const map2 = new Map();
map2.set(5, "value");
console.log(map2.get("5"));  // undefined（不会自动转换）
console.log(map2.get(5));    // "value"
```

**Map vs Object：**

| 特性 | Object | Map |
|------|--------|-----|
| 键类型 | 只能是字符串或 Symbol | 任意类型 |
| 键的顺序 | 不保证 | 保证插入顺序 |
| 大小 | 手动计算 | 有 size 属性 |
| 迭代 | 需要 Object.keys() | 可直接迭代 |
| 性能 | 少量键值对时快 | 频繁增删时快 |

### 6.2 Set

Set 是值的集合，每个值只能出现一次（唯一性）。

```javascript
// 创建 Set
const set = new Set();

// 添加值
set.add(1);
set.add(2);
set.add(3);
set.add(2);  // 重复值会被忽略

console.log(set);  // Set { 1, 2, 3 }

// 从数组创建（去重）
const numbers = [1, 2, 2, 3, 3, 3, 4];
const uniqueNumbers = new Set(numbers);
console.log([...uniqueNumbers]);  // [1, 2, 3, 4]

// 检查值是否存在
console.log(set.has(2));  // true
console.log(set.has(5));  // false

// 删除值
set.delete(2);

// 获取大小
console.log(set.size);  // 2

// 遍历 Set
set.forEach(value => {
  console.log(value);
});

for (const value of set) {
  console.log(value);
}

// Set 操作
const setA = new Set([1, 2, 3, 4]);
const setB = new Set([3, 4, 5, 6]);

// 并集
const union = new Set([...setA, ...setB]);
console.log([...union]);  // [1, 2, 3, 4, 5, 6]

// 交集
const intersection = new Set(
  [...setA].filter(x => setB.has(x))
);
console.log([...intersection]);  // [3, 4]

// 差集
const difference = new Set(
  [...setA].filter(x => !setB.has(x))
);
console.log([...difference]);  // [1, 2]
```

---

## 七、综合示例

### 示例1：数据处理管道

```javascript
const users = [
  { name: "张三", age: 25, active: true, score: 85 },
  { name: "李四", age: 17, active: false, score: 92 },
  { name: "王五", age: 30, active: true, score: 78 },
  { name: "赵六", age: 22, active: true, score: 95 },
  { name: "钱七", age: 16, active: true, score: 88 }
];

// 需求：找出活跃的成年人，按分数排序，返回姓名列表
const result = users
  .filter(user => user.active && user.age >= 18)  // 活跃的成年人
  .sort((a, b) => b.score - a.score)              // 按分数降序
  .map(user => user.name);                        // 提取姓名

console.log(result);  // ["赵六", "张三", "王五"]

// 计算平均分数
const averageScore = users
  .filter(user => user.active)
  .reduce((sum, user, _, arr) => sum + user.score / arr.length, 0);

console.log(averageScore);  // 平均分
```

### 示例2：数组分组

```javascript
const people = [
  { name: "张三", age: 25, department: "技术部" },
  { name: "李四", age: 30, department: "销售部" },
  { name: "王五", age: 28, department: "技术部" },
  { name: "赵六", age: 35, department: "销售部" }
];

// 按部门分组
const groupedByDept = people.reduce((acc, person) => {
  const dept = person.department;
  if (!acc[dept]) {
    acc[dept] = [];
  }
  acc[dept].push(person);
  return acc;
}, {});

console.log(groupedByDept);
/*
{
  "技术部": [{张三}, {王五}],
  "销售部": [{李四}, {赵六}]
}
*/
```

---

## 八、动手练习

### 练习1：数组去重
实现一个函数，去除数组中的重复项。

```javascript
function unique(arr) {
  // 你的代码
}

console.log(unique([1, 2, 2, 3, 3, 3, 4]));  // [1, 2, 3, 4]
```

### 练习2：扁平化数组
将嵌套数组扁平化为一维数组。

```javascript
function flatten(arr) {
  // 你的代码
}

console.log(flatten([1, [2, 3], [4, [5, 6]]]));  // [1, 2, 3, 4, 5, 6]
```

### 练习3：对象数组转对象
将对象数组转换为以某个属性为键的对象。

```javascript
function arrayToObject(arr, keyField) {
  // 你的代码
}

const users = [{ id: 1, name: "张三" }, { id: 2, name: "李四" }];
console.log(arrayToObject(users, "id"));
// { 1: { id: 1, name: "张三" }, 2: { id: 2, name: "李四" } }
```

### 练习4：实现简单的深拷贝
实现一个深拷贝函数（处理对象和数组）。

```javascript
function deepClone(obj) {
  // 你的代码
}

const original = { a: 1, b: { c: 2, d: [3, 4] } };
const copy = deepClone(original);
copy.b.c = 20;
console.log(original.b.c);  // 应该还是 2
```

---

## 九、常见问题（FAQ）

**Q1: forEach 和 map 有什么区别？**

A: `forEach` 只是遍历执行，不返回值（返回 undefined）；`map` 会返回一个新数组，包含每次回调的返回值。如果只是遍历执行操作，用 forEach；如果需要转换数据，用 map。

**Q2: 什么时候用 Map 而不是 Object？**

A: 当需要：1) 键为任意类型（不只是字符串）；2) 保持插入顺序；3) 频繁增删键值对；4) 需要获取大小。否则 Object 更轻量。

**Q3: 如何实现数组的深拷贝？**

A: 简单方法：`JSON.parse(JSON.stringify(arr))`（有局限）；更好的方法：使用递归或库函数（如 lodash 的 cloneDeep）。

**Q4: 解构赋值会修改原对象吗？**

A: 不会，解构赋值只是从原对象中提取值，原对象保持不变。

**Q5: reduce 的初始值可以省略吗？**

A: 可以，但建议始终提供。如果省略，会从数组第二个元素开始，第一个元素作为初始值。空数组省略初始值会报错。

---

## 十、知识点速查表

### 数组方法
```javascript
// 增删改
arr.push(...items)      // 末尾添加
arr.pop()               // 末尾删除
arr.unshift(...items)   // 开头添加
arr.shift()             // 开头删除
arr.splice(start, deleteCount, ...items)

// 遍历
arr.forEach(fn)
arr.map(fn)
arr.filter(fn)
arr.reduce(fn, initial)
arr.find(fn)
arr.findIndex(fn)

// 其他
arr.slice(start, end)
arr.concat(...arrays)
arr.includes(value)
arr.indexOf(value)
arr.sort(compareFn)
arr.reverse()
arr.join(separator)
```

### 对象操作
```javascript
// 创建
const obj = { key: value };
const obj = new Object();

// 访问
obj.key
obj["key"]

// 遍历
for (key in obj) { }
Object.keys(obj)
Object.values(obj)
Object.entries(obj)

// 操作
Object.assign(target, ...sources)
{ ...obj1, ...obj2 }  // 展开运算符
Object.freeze(obj)
Object.seal(obj)
```

### 解构与展开
```javascript
// 数组解构
const [a, b] = arr;
const [a, ...rest] = arr;

// 对象解构
const { a, b } = obj;
const { a: newName } = obj;
const { a = defaultValue } = obj;

// 展开
const newArr = [...arr1, ...arr2];
const newObj = { ...obj1, ...obj2 };
```

### Map 和 Set
```javascript
// Map
const map = new Map();
map.set(key, value);
map.get(key);
map.has(key);
map.delete(key);
map.size;

// Set
const set = new Set();
set.add(value);
set.has(value);
set.delete(value);
set.size;
```

---

## 下一章预告

👉 [05-DOM操作与事件](../05-DOM操作与事件/)

你将学习：
- 元素选择和操作
- 属性和样式修改
- 事件监听和处理
- 事件委托
- 事件冒泡和捕获

---

**完成本章学习后，你应该能够：**
- ✅ 熟练使用各种数组方法
- ✅ 操作对象的属性和方法
- ✅ 使用解构赋值简化代码
- ✅ 使用展开运算符处理数据
- ✅ 了解 Map 和 Set 的使用场景
- ✅ 运用数组方法处理实际数据