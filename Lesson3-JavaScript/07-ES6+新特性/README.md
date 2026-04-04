# 07-ES6+新特性

## 学习目标

- [x] 掌握 let/const 与 var 的区别
- [x] 熟练使用箭头函数
- [x] 理解模板字符串的强大功能
- [x] 掌握解构赋值
- [x] 学会使用默认参数
- [x] 理解展开运算符的应用场景
- [x] 掌握 class 语法
- [x] 了解 ES6 模块化
- [x] 学会使用 Map 和 Set

---

## 一、let 和 const

### 1.1 var 的问题

`var` 存在变量提升、函数作用域、可以重复声明等问题：

```javascript
// 变量提升
console.log(a);  // undefined（不会报错）
var a = 10;

// 函数作用域（不是块级作用域）
for (var i = 0; i < 3; i++) {
    console.log(i);  // 0, 1, 2
}
console.log(i);  // 3（循环外仍可访问）

// 重复声明
var x = 1;
var x = 2;  // 不会报错
```

### 1.2 let - 块级作用域变量

```javascript
// 块级作用域
for (let j = 0; j < 3; j++) {
    console.log(j);  // 0, 1, 2
}
// console.log(j);  // ReferenceError: j is not defined

// 不会变量提升
// console.log(b);  // ReferenceError
let b = 10;

// 不能重复声明
let c = 1;
// let c = 2;  // SyntaxError: Identifier 'c' has already been declared
```

### 1.3 const - 常量声明

```javascript
// 必须初始化
// const PI;  // SyntaxError

const PI = 3.14159;
// PI = 3.14;  // TypeError: Assignment to constant variable

// 对于对象/数组，可以修改内容，不能重新赋值
const person = { name: '张三', age: 25 };
person.age = 26;        // ✅ 可以
person.city = '北京';    // ✅ 可以
// person = {};          // ❌ TypeError

const arr = [1, 2, 3];
arr.push(4);            // ✅ 可以
// arr = [4, 5, 6];      // ❌ TypeError
```

### 1.4 变量声明最佳实践

```javascript
// 1. 默认使用 const
const MAX_SIZE = 100;
const API_URL = 'https://api.example.com';

// 2. 需要重新赋值时用 let
let count = 0;
count++;

// 3. 避免使用 var
// var 的变量提升和函数作用域容易导致意外错误
```

---

## 二、箭头函数

### 2.1 基础语法

```javascript
// 传统函数
function add(a, b) {
    return a + b;
}

// 箭头函数
const add = (a, b) => a + b;

// 不同形式
const square = x => x * x;           // 单个参数可省略括号
const getRandom = () => Math.random(); // 无参数需要空括号
const sayHello = () => {              // 多行需要大括号和 return
    console.log('Hello');
    return 'World';
};
```

### 2.2 this 绑定

箭头函数没有自己的 this，它继承外层作用域的 this：

```javascript
// 传统函数的问题
const obj = {
    name: '张三',
    sayHello: function() {
        console.log('Hello, ' + this.name);
        
        setTimeout(function() {
            console.log('Hi, ' + this.name);  // undefined！
        }, 100);
    }
};

// 箭头函数解决
const obj2 = {
    name: '李四',
    sayHello: function() {
        console.log('Hello, ' + this.name);
        
        setTimeout(() => {
            console.log('Hi, ' + this.name);  // "李四" ✅
        }, 100);
    }
};
```

### 2.3 箭头函数不适合的场景

```javascript
// 1. 作为对象方法（需要动态this）
const person = {
    name: '王五',
    // ❌ 不要这样用
    sayName: () => {
        console.log(this.name);  // undefined，this指向window/global
    }
};

// 2. 作为构造函数
const Person = (name) => {
    this.name = name;  // ❌ TypeError: Person is not a constructor
};

// 3. 需要 arguments 对象时
const sum = () => {
    console.log(arguments);  // ❌ 没有arguments对象
};
// 使用 ...args 代替
const sum2 = (...args) => args.reduce((a, b) => a + b, 0);
```

---

## 三、模板字符串

### 3.1 基础用法

```javascript
const name = '张三';
const age = 25;

// 传统字符串拼接
const str1 = '我叫' + name + '，今年' + age + '岁';

// 模板字符串
const str2 = `我叫${name}，今年${age}岁`;
```

### 3.2 多行字符串

```javascript
// 传统方式（需要\n和+）
const html1 = '<div>\n' +
    '  <h1>标题</h1>\n' +
    '  <p>内容</p>\n' +
    '</div>';

// 模板字符串
const html2 = `
    <div>
        <h1>标题</h1>
        <p>内容</p>
    </div>
`;
```

### 3.3 标签模板

```javascript
function highlight(strings, ...values) {
    return strings.reduce((result, string, i) => {
        const value = values[i] ? `<mark>${values[i]}</mark>` : '';
        return result + string + value;
    }, '');
}

const name = '张三';
const age = 25;
const result = highlight`我叫${name}，今年${age}岁`;
// 结果: "我叫<mark>张三</mark>，今年<mark>25</mark>岁"
```

---

## 四、解构赋值

### 4.1 数组解构

```javascript
const arr = [1, 2, 3, 4, 5];

// 基础解构
const [a, b, c] = arr;
console.log(a, b, c);  // 1, 2, 3

// 跳过元素
const [first, , third] = arr;
console.log(first, third);  // 1, 3

// 剩余元素
const [head, ...tail] = arr;
console.log(head, tail);  // 1, [2, 3, 4, 5]

// 默认值
const [x = 0, y = 0, z = 0, w = 0] = [1, 2];
console.log(x, y, z, w);  // 1, 2, 0, 0

// 交换变量
let m = 1, n = 2;
[m, n] = [n, m];
console.log(m, n);  // 2, 1
```

### 4.2 对象解构

```javascript
const person = {
    name: '张三',
    age: 25,
    city: '北京',
    job: '工程师'
};

// 基础解构
const { name, age } = person;
console.log(name, age);  // "张三", 25

// 重命名
const { name: fullName, age: years } = person;
console.log(fullName, years);  // "张三", 25

// 默认值
const { salary = 10000 } = person;
console.log(salary);  // 10000

// 剩余属性
const { name: n, ...rest } = person;
console.log(n, rest);  // "张三", { age: 25, city: "北京", job: "工程师" }
```

### 4.3 嵌套解构

```javascript
const user = {
    name: '张三',
    address: {
        city: '北京',
        street: '长安街',
        coordinates: {
            lat: 39.9,
            lng: 116.4
        }
    }
};

// 嵌套解构
const { 
    name, 
    address: { 
        city, 
        coordinates: { lat, lng } 
    } 
} = user;

console.log(name, city, lat, lng);  // "张三", "北京", 39.9, 116.4
```

### 4.4 函数参数解构

```javascript
// 传统方式
function greet(user) {
    const name = user.name;
    const age = user.age;
    return `Hello ${name}, you are ${age}`;
}

// 解构参数
function greet({ name, age }) {
    return `Hello ${name}, you are ${age}`;
}

// 带默认值
function createUser({ name = 'Anonymous', age = 0, role = 'user' } = {}) {
    return { name, age, role };
}

createUser();  // { name: "Anonymous", age: 0, role: "user" }
createUser({ name: '张三', age: 25 });  // { name: "张三", age: 25, role: "user" }
```

---

## 五、默认参数

### 5.1 基本用法

```javascript
// 传统方式
function greet(name) {
    name = name || 'Guest';
    return `Hello, ${name}`;
}

// ES6默认参数
function greet(name = 'Guest') {
    return `Hello, ${name}`;
}

greet();           // "Hello, Guest"
greet('张三');     // "Hello, 张三"
greet('');         // "Hello, "（空字符串是有效值）
greet(null);       // "Hello, null"（null是有效值）
greet(undefined);  // "Hello, Guest"（undefined触发默认值）
```

### 5.2 默认参数可以是表达式

```javascript
function getDefaultName() {
    console.log('计算默认值...');
    return 'Guest';
}

function greet(name = getDefaultName()) {
    return `Hello, ${name}`;
}

greet('张三');  // 不会调用 getDefaultName
greet();        // 调用 getDefaultName

// 甚至可以引用前面的参数
function createRect(width, height = width) {
    return { width, height };
}

createRect(10);     // { width: 10, height: 10 }
createRect(10, 20); // { width: 10, height: 20 }
```

---

## 六、展开运算符（Spread Operator）

### 6.1 展开数组

```javascript
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];

// 合并数组
const combined = [...arr1, ...arr2];  // [1, 2, 3, 4, 5, 6]

// 复制数组
const copy = [...arr1];  // [1, 2, 3]（浅拷贝）

// 在数组中插入
const withInsert = [0, ...arr1, 4];  // [0, 1, 2, 3, 4]

// 函数调用
function sum(a, b, c) {
    return a + b + c;
}

const nums = [1, 2, 3];
sum(...nums);  // 6（等同于 sum(1, 2, 3)）
```

### 6.2 展开对象

```javascript
const obj1 = { a: 1, b: 2 };
const obj2 = { c: 3, d: 4 };

// 合并对象
const merged = { ...obj1, ...obj2 };  // { a: 1, b: 2, c: 3, d: 4 }

// 复制对象
const copy = { ...obj1 };  // { a: 1, b: 2 }（浅拷贝）

// 覆盖属性
const withOverride = { ...obj1, b: 10 };  // { a: 1, b: 10 }

// 添加新属性
const withNew = { ...obj1, e: 5 };  // { a: 1, b: 2, e: 5 }
```

### 6.3 剩余参数（Rest Parameters）

```javascript
// 收集剩余参数
function sum(...numbers) {
    return numbers.reduce((total, n) => total + n, 0);
}

sum(1, 2, 3, 4, 5);  // 15

// 与解构结合
const [first, second, ...rest] = [1, 2, 3, 4, 5];
console.log(first, second, rest);  // 1, 2, [3, 4, 5]

// 函数参数
function processUser(name, age, ...hobbies) {
    return {
        name,
        age,
        hobbies
    };
}

processUser('张三', 25, '读书', '游泳', '编程');
// { name: "张三", age: 25, hobbies: ["读书", "游泳", "编程"] }
```

---

## 七、Class 类

### 7.1 基础语法

```javascript
// ES6 Class
class Person {
    // 构造函数
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    
    // 方法
    greet() {
        return `Hello, I'm ${this.name}`;
    }
    
    // getter
    get info() {
        return `${this.name}, ${this.age}岁`;
    }
    
    // setter
    set birthYear(year) {
        this.age = new Date().getFullYear() - year;
    }
}

const person = new Person('张三', 25);
person.greet();  // "Hello, I'm 张三"
person.info;     // "张三, 25岁"
```

### 7.2 继承

```javascript
class Employee extends Person {
    constructor(name, age, salary) {
        super(name, age);  // 调用父类构造函数
        this.salary = salary;
    }
    
    // 重写方法
    greet() {
        return `${super.greet()} and I work here`;
    }
    
    // 新方法
    getAnnualSalary() {
        return this.salary * 12;
    }
}

const emp = new Employee('李四', 30, 10000);
emp.greet();           // "Hello, I'm 李四 and I work here"
emp.getAnnualSalary(); // 120000
```

### 7.3 静态方法

```javascript
class MathUtils {
    static PI = 3.14159;
    
    static add(a, b) {
        return a + b;
    }
    
    static randomInt(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }
}

MathUtils.PI;        // 3.14159
MathUtils.add(2, 3); // 5
```

### 7.4 私有字段

```javascript
class BankAccount {
    // 私有字段（ES2022）
    #balance = 0;
    
    deposit(amount) {
        if (amount > 0) {
            this.#balance += amount;
            return this.#balance;
        }
        throw new Error('Invalid amount');
    }
    
    withdraw(amount) {
        if (amount > 0 && amount <= this.#balance) {
            this.#balance -= amount;
            return this.#balance;
        }
        throw new Error('Insufficient funds');
    }
    
    getBalance() {
        return this.#balance;
    }
}

const account = new BankAccount();
account.deposit(100);
// account.#balance;  // SyntaxError: Private field must be declared
```

---

## 八、模块化（Module）

### 8.1 导出（Export）

```javascript
// math.js
// 命名导出
export const PI = 3.14159;

export function add(a, b) {
    return a + b;
}

export class Calculator {
    multiply(a, b) {
        return a * b;
    }
}

// 默认导出
export default function greet(name) {
    return `Hello, ${name}`;
}

// 导出列表
const foo = 'foo';
const bar = 'bar';
export { foo, bar };
```

### 8.2 导入（Import）

```javascript
// main.js
// 导入默认导出
import greet from './math.js';

// 导入命名导出
import { PI, add, Calculator } from './math.js';

// 导入并重命名
import { add as sum } from './math.js';

// 导入所有
import * as math from './math.js';
math.PI;      // 3.14159
math.add(2,3); // 5

// 同时导入默认和命名
import greet, { PI, add } from './math.js';

// 动态导入（按需加载）
async function loadModule() {
    const math = await import('./math.js');
    console.log(math.PI);
}
```

---

## 九、Map 和 Set

### 9.1 Map

Map 是键值对的集合，键可以是任何类型：

```javascript
// 创建 Map
const map = new Map();

// 添加元素
map.set('name', '张三');
map.set(123, '数字键');
map.set({ key: 'obj' }, '对象键');

// 获取元素
map.get('name');  // "张三"
map.get(123);     // "数字键"

// 检查存在
map.has('name');  // true

// 删除元素
map.delete('name');

// 获取大小
map.size;  // 2

// 遍历
map.forEach((value, key) => {
    console.log(key, value);
});

for (const [key, value] of map) {
    console.log(key, value);
}

// Map vs Object
const obj = {};
const map = new Map();

// Map 的优势：
// 1. 键可以是任意类型
map.set({}, 'value');
map.set(function() {}, 'value');

// 2. 有序（按插入顺序）
// 3. 内置 size 属性
// 4. 迭代更方便
```

### 9.2 Set

Set 是值的集合，值是唯一的：

```javascript
// 创建 Set
const set = new Set([1, 2, 2, 3, 3, 3]);
console.log(set);  // Set { 1, 2, 3 }

// 添加元素
set.add(4);
set.add(4);  // 重复值被忽略

// 检查存在
set.has(2);  // true

// 删除元素
set.delete(2);

// 获取大小
set.size;  // 3

// 遍历
set.forEach(value => {
    console.log(value);
});

// 应用场景：去重
const arr = [1, 2, 2, 3, 3, 3];
const unique = [...new Set(arr)];  // [1, 2, 3]

// 交集、并集、差集
const setA = new Set([1, 2, 3]);
const setB = new Set([2, 3, 4]);

// 交集
const intersection = new Set([...setA].filter(x => setB.has(x)));
// 并集
const union = new Set([...setA, ...setB]);
// 差集
const difference = new Set([...setA].filter(x => !setB.has(x)));
```

---

## 十、其他 ES6+ 特性

### 10.1 可选链操作符（?.）

```javascript
const user = {
    profile: {
        name: '张三'
    }
};

// 传统方式
const name = user && user.profile && user.profile.name;

// 可选链
const name = user?.profile?.name;  // "张三"
const age = user?.profile?.age;    // undefined（不会报错）

// 函数调用
const result = obj?.method?.();  // 如果 method 存在则调用

// 数组访问
const item = arr?.[0];  // 安全访问数组元素
```

### 10.2 空值合并运算符（??）

```javascript
// 传统方式（有问题）
const value = user.input || 'default';  // 0, '', false 都会使用默认值

// 空值合并（只针对 null 和 undefined）
const value = user.input ?? 'default';  // 只有 null/undefined 使用默认值

// 组合使用
const name = user?.name ?? 'Anonymous';
```

### 10.3 逻辑赋值运算符

```javascript
let a = null;
let b = 0;

// 逻辑或赋值
a ||= 'default';  // a = a || 'default'
console.log(a);   // "default"

b ||= 10;
console.log(b);   // 0（0 不是 falsy 值）

// 逻辑与赋值
c &&= 'new value';  // 只在 c 为 truthy 时赋值

// 逻辑空赋值
d ??= 'default';  // 只在 d 为 null/undefined 时赋值
```

---

## 十一、常见问题 FAQ

**Q: let、const、var 的区别？**

A: 
- `var`: 函数作用域，变量提升，可重复声明
- `let`: 块级作用域，无变量提升，不可重复声明
- `const`: 块级作用域，声明时必须初始化，不可重新赋值

**Q: 箭头函数和普通函数的区别？**

A: 箭头函数没有自己的 this、arguments、super 或 new.target，不能用作构造函数。

**Q: 解构赋值中如何设置默认值？**

A: `const { a = 1, b = 2 } = obj;` 或 `const [x = 0, y = 0] = arr;`

**Q: 展开运算符和剩余参数的区别？**

A: 展开运算符用于展开（...arr），剩余参数用于收集（...args）。功能相同但使用场景不同。

**Q: Map 和 Object 的区别？**

A: Map 的键可以是任意类型，有序，有 size 属性，迭代更方便。Object 的键只能是字符串或 Symbol。

**Q: Set 如何转数组？**

A: `const arr = [...set];` 或 `const arr = Array.from(set);`

---

**继续学习：[08-面向对象编程](../08-面向对象编程/)**
