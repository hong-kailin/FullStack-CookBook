# 03-函数与作用域

## 学习目标

- [x] 理解函数的定义和调用方式
- [x] 掌握函数声明、函数表达式和箭头函数的区别
- [x] 学会使用参数和返回值
- [x] 理解作用域链和词法作用域
- [x] 掌握闭包的概念和应用
- [x] 了解IIFE（立即执行函数表达式）

---

## 一、函数基础

### 1.1 函数声明（Function Declaration）

使用 `function` 关键字声明函数，可以在声明之前调用（函数提升）。

```javascript
// 函数声明
function greet(name) {
  return "Hello, " + name + "!";
}

// 调用函数
console.log(greet("张三"));  // "Hello, 张三!"

// 函数提升：可以在声明前调用
console.log(sayHi());  // "Hi!"

function sayHi() {
  return "Hi!";
}
```

**特点：**
- 具有函数提升（hoisting）特性
- 必须有函数名
- 可以在声明前调用

### 1.2 函数表达式（Function Expression）

将函数赋值给变量，没有函数提升，必须先定义后使用。

```javascript
// 函数表达式
const greet = function(name) {
  return "Hello, " + name + "!";
};

console.log(greet("李四"));  // "Hello, 李四!"

// 不能在定义前调用
// console.log(sayBye());  // 报错！

const sayBye = function() {
  return "Bye!";
};
```

**特点：**
- 没有函数提升
- 可以是匿名函数
- 必须先定义后使用

### 1.3 箭头函数（Arrow Function）

ES6 引入的简洁语法，特别适合简短的函数。

```javascript
// 基本语法
const add = (a, b) => {
  return a + b;
};

// 简写形式（单表达式）
const multiply = (a, b) => a * b;

// 单个参数可以省略括号
const square = x => x * x;

// 无参数需要空括号
const getRandom = () => Math.random();

// 返回对象需要加括号
const createUser = (name, age) => ({ name: name, age: age });

console.log(add(2, 3));           // 5
console.log(multiply(4, 5));      // 20
console.log(square(6));           // 36
console.log(getRandom());         // 0-1之间的随机数
console.log(createUser("王五", 25)); // { name: "王五", age: 25 }
```

**箭头函数与普通函数的区别：**

| 特性 | 普通函数 | 箭头函数 |
|------|---------|---------|
| `this` 绑定 | 动态绑定 | 词法绑定（继承外层） |
| `arguments` 对象 | 有 | 没有 |
| 作为构造函数 | 可以 | 不可以 |
| 语法 | 较冗长 | 简洁 |

```javascript
// this 的区别
const obj = {
  name: "对象",
  regularFunc: function() {
    console.log(this.name);  // "对象"
  },
  arrowFunc: () => {
    console.log(this.name);  // undefined（继承全局或外层）
  }
};

obj.regularFunc();
obj.arrowFunc();
```

---

## 二、参数与返回值

### 2.1 参数基础

```javascript
// 基本参数
function greet(name, greeting) {
  return `${greeting}, ${name}!`;
}

console.log(greet("张三", "你好"));  // "你好, 张三!"

// 参数数量不匹配
console.log(greet("李四"));          // "undefined, 李四!"
console.log(greet("王五", "你好", "额外的参数"));  // 额外的参数被忽略
```

### 2.2 默认参数（ES6）

```javascript
// 使用默认参数
function greet(name = "访客", greeting = "Hello") {
  return `${greeting}, ${name}!`;
}

console.log(greet());                    // "Hello, 访客!"
console.log(greet("张三"));              // "Hello, 张三!"
console.log(greet("李四", "你好"));      // "你好, 李四!"
console.log(greet(undefined, "Hi"));     // "Hi, 访客!"

// 默认参数可以是表达式
function getTimestamp(date = new Date()) {
  return date.getTime();
}

// 前面的参数可以作为后面参数的默认值
function greetWithTime(name, greeting = `Hello, ${name}`) {
  return greeting;
}
```

### 2.3 剩余参数（Rest Parameters）

```javascript
// 使用剩余参数收集所有参数
function sum(...numbers) {
  return numbers.reduce((total, num) => total + num, 0);
}

console.log(sum(1, 2, 3));      // 6
console.log(sum(1, 2, 3, 4, 5)); // 15
console.log(sum());              // 0

// 剩余参数与其他参数结合
function greet(greeting, ...names) {
  return `${greeting}, ${names.join("、")}!`;
}

console.log(greet("你好", "张三", "李四", "王五"));
// "你好, 张三、李四、王五!"
```

### 2.4 arguments 对象

传统方式获取所有参数（箭头函数没有 arguments）。

```javascript
function sum() {
  let total = 0;
  for (let i = 0; i < arguments.length; i++) {
    total += arguments[i];
  }
  return total;
}

console.log(sum(1, 2, 3, 4));  // 10

// 将 arguments 转为数组
function toArray() {
  return Array.from(arguments);
  // 或使用: return [...arguments];
}
```

### 2.5 返回值

```javascript
// 单个返回值
function add(a, b) {
  return a + b;
}

// 无返回值（默认返回 undefined）
function logMessage(message) {
  console.log(message);
  // 没有 return，默认返回 undefined
}

// 提前返回
function checkAge(age) {
  if (age < 0) {
    return "年龄无效";
  }
  if (age < 18) {
    return "未成年";
  }
  return "成年";
}

// 返回多个值（使用对象或数组）
function getMinMax(arr) {
  return {
    min: Math.min(...arr),
    max: Math.max(...arr)
  };
}

const result = getMinMax([3, 1, 4, 1, 5, 9]);
console.log(result.min);  // 1
console.log(result.max);  // 9
```

---

## 三、作用域

### 3.1 作用域类型

```javascript
// 全局作用域
const globalVar = "我是全局变量";

function testScope() {
  // 函数作用域
  const functionVar = "我是函数变量";
  
  if (true) {
    // 块级作用域（ES6 let/const）
    const blockVar = "我是块级变量";
    let alsoBlock = "我也是块级的";
    var notBlock = "我不是块级的";
    
    console.log(globalVar);      // ✅ 可以访问
    console.log(functionVar);    // ✅ 可以访问
    console.log(blockVar);       // ✅ 可以访问
  }
  
  console.log(notBlock);         // ✅ "我不是块级的"（var 不受块级限制）
  // console.log(blockVar);      // ❌ 报错！块级变量不可访问
}

testScope();
console.log(globalVar);          // ✅ 可以访问
// console.log(functionVar);     // ❌ 报错！函数变量不可访问
```

### 3.2 词法作用域

JavaScript 使用词法作用域（静态作用域），函数的作用域在定义时确定。

```javascript
const name = "全局";

function outer() {
  const name = "外部";
  
  function inner() {
    const name = "内部";
    console.log(name);  // "内部"（从内部开始查找）
  }
  
  inner();
}

outer();  // "内部"

// 更复杂的例子
const value = "全局值";

function funcA() {
  console.log(value);  // "全局值"（定义时确定的词法作用域）
}

function funcB() {
  const value = "局部值";
  funcA();  // 调用 funcA，但 funcA 定义在全局作用域
}

funcB();  // "全局值"，不是"局部值"
```

### 3.3 作用域链

当访问变量时，JavaScript 会沿着作用域链从内到外查找。

```javascript
const a = "全局a";
const b = "全局b";
const c = "全局c";

function level1() {
  const a = "level1的a";
  const b = "level1的b";
  
  function level2() {
    const a = "level2的a";
    
    function level3() {
      console.log(a);  // "level2的a" → 自身没有，往上找
      console.log(b);  // "level1的b" → level2没有，继续往上
      console.log(c);  // "全局c" → 一直找到全局
    }
    
    level3();
  }
  
  level2();
}

level1();
```

---

## 四、闭包（Closure）

### 4.1 什么是闭包

闭包是指函数能够记住并访问其词法作用域，即使这个函数在其词法作用域之外执行。

```javascript
function makeCounter() {
  let count = 0;  // 局部变量
  
  return function() {
    count++;      // 访问外部函数的变量
    return count;
  };
}

const counter1 = makeCounter();
const counter2 = makeCounter();

console.log(counter1());  // 1
console.log(counter1());  // 2
console.log(counter1());  // 3

console.log(counter2());  // 1（独立的闭包）
console.log(counter2());  // 2
```

**闭包的三个特性：**
1. 函数嵌套函数
2. 内部函数引用外部函数的变量
3. 外部函数将内部函数返回或传递给外部

### 4.2 闭包的实际应用

**私有变量：**

```javascript
function createPerson(name) {
  // 私有变量
  let age = 0;
  
  return {
    getName: function() {
      return name;
    },
    getAge: function() {
      return age;
    },
    birthday: function() {
      age++;
      return `${name}现在${age}岁了！`;
    }
  };
}

const person = createPerson("张三");
console.log(person.getName());     // "张三"
console.log(person.getAge());      // 0
console.log(person.birthday());    // "张三现在1岁了！"
console.log(person.birthday());    // "张三现在2岁了！"
// 无法直接访问 age 变量
```

**函数工厂：**

```javascript
function makeMultiplier(factor) {
  return function(number) {
    return number * factor;
  };
}

const double = makeMultiplier(2);
const triple = makeMultiplier(3);
const quadruple = makeMultiplier(4);

console.log(double(5));      // 10
console.log(triple(5));      // 15
console.log(quadruple(5));   // 20
```

**事件处理和回调：**

```javascript
function setupButton(buttonId, message) {
  const button = document.getElementById(buttonId);
  
  button.addEventListener('click', function() {
    alert(message);  // 闭包记住 message 的值
  });
}

setupButton('btn1', '你好！');
setupButton('btn2', '再见！');
```

### 4.3 闭包与循环（常见问题）

```javascript
// ❌ 错误：所有按钮都显示相同数字
for (var i = 1; i <= 3; i++) {
  setTimeout(function() {
    console.log(i);  // 都输出 4
  }, 100);
}

// ✅ 正确：使用闭包
for (var i = 1; i <= 3; i++) {
  (function(num) {
    setTimeout(function() {
      console.log(num);  // 1, 2, 3
    }, 100);
  })(i);
}

// ✅ 更好的方法：使用 let
for (let i = 1; i <= 3; i++) {
  setTimeout(function() {
    console.log(i);  // 1, 2, 3
  }, 100);
}
```

---

## 五、IIFE（立即执行函数表达式）

### 5.1 基本语法

```javascript
// IIFE 基本形式
(function() {
  console.log("立即执行！");
})();

// 带参数的 IIFE
(function(name) {
  console.log("你好, " + name);
})("张三");

// 箭头函数形式
(() => {
  console.log("箭头函数 IIFE");
})();

// 返回值的 IIFE
const result = (function(a, b) {
  return a + b;
})(3, 4);

console.log(result);  // 7
```

### 5.2 IIFE 的应用场景

**创建私有作用域：**

```javascript
// 避免污染全局命名空间
(function() {
  const privateVar = "私有变量";
  
  function privateFunc() {
    console.log(privateVar);
  }
  
  // 将需要暴露的内容挂载到全局对象
  window.myModule = {
    publicMethod: function() {
      privateFunc();
    }
  };
})();

// 外部可以访问
myModule.publicMethod();  // "私有变量"
// 但无法直接访问 privateVar 和 privateFunc
```

**模块化模式：**

```javascript
const calculator = (function() {
  // 私有变量
  let result = 0;
  
  // 私有方法
  function validate(num) {
    return typeof num === 'number' && !isNaN(num);
  }
  
  // 公共接口
  return {
    add: function(num) {
      if (validate(num)) result += num;
      return this;  // 支持链式调用
    },
    subtract: function(num) {
      if (validate(num)) result -= num;
      return this;
    },
    multiply: function(num) {
      if (validate(num)) result *= num;
      return this;
    },
    divide: function(num) {
      if (validate(num) && num !== 0) result /= num;
      return this;
    },
    getResult: function() {
      return result;
    },
    reset: function() {
      result = 0;
      return this;
    }
  };
})();

// 使用
console.log(calculator.add(5).multiply(2).getResult());  // 10
calculator.reset();
console.log(calculator.subtract(3).getResult());  // -3
```

---

## 六、高级函数技巧

### 6.1 递归函数

```javascript
// 阶乘
function factorial(n) {
  if (n <= 1) return 1;
  return n * factorial(n - 1);
}

console.log(factorial(5));  // 120

// 斐波那契数列
function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

console.log(fibonacci(10));  // 55

// 递归遍历对象
function deepClone(obj) {
  if (obj === null || typeof obj !== 'object') {
    return obj;
  }
  
  if (Array.isArray(obj)) {
    return obj.map(item => deepClone(item));
  }
  
  const cloned = {};
  for (const key in obj) {
    if (obj.hasOwnProperty(key)) {
      cloned[key] = deepClone(obj[key]);
    }
  }
  return cloned;
}
```

### 6.2 高阶函数

接受函数作为参数或返回函数的函数。

```javascript
// 接受函数作为参数
function applyOperation(a, b, operation) {
  return operation(a, b);
}

const sum = applyOperation(3, 4, (a, b) => a + b);
const product = applyOperation(3, 4, (a, b) => a * b);

console.log(sum);      // 7
console.log(product);  // 12

// 返回函数
function createValidator(min, max) {
  return function(value) {
    return value >= min && value <= max;
  };
}

const isValidAge = createValidator(0, 150);
const isValidScore = createValidator(0, 100);

console.log(isValidAge(25));    // true
console.log(isValidScore(105)); // false
```

### 6.3 函数柯里化（Currying）

```javascript
// 普通函数
function add(a, b, c) {
  return a + b + c;
}

// 柯里化函数
function curryAdd(a) {
  return function(b) {
    return function(c) {
      return a + b + c;
    };
  };
}

// 使用
console.log(add(1, 2, 3));           // 6
console.log(curryAdd(1)(2)(3));      // 6

// 通用柯里化函数
function curry(func) {
  return function curried(...args) {
    if (args.length >= func.length) {
      return func.apply(this, args);
    } else {
      return function(...args2) {
        return curried.apply(this, args.concat(args2));
      };
    }
  };
}

const curriedAdd = curry(add);
console.log(curriedAdd(1)(2)(3));    // 6
console.log(curriedAdd(1, 2)(3));    // 6
console.log(curriedAdd(1)(2, 3));    // 6
```

---

## 七、综合示例

### 示例1：记忆化函数

```javascript
function memoize(fn) {
  const cache = {};
  
  return function(...args) {
    const key = JSON.stringify(args);
    
    if (key in cache) {
      console.log('从缓存读取:', key);
      return cache[key];
    }
    
    const result = fn.apply(this, args);
    cache[key] = result;
    console.log('计算并缓存:', key);
    return result;
  };
}

// 使用记忆化优化斐波那契
const memoizedFibonacci = memoize(function(n) {
  if (n <= 1) return n;
  return memoizedFibonacci(n - 1) + memoizedFibonacci(n - 2);
});

console.log(memoizedFibonacci(40));  // 第一次较慢
console.log(memoizedFibonacci(40));  // 瞬间完成（从缓存读取）
```

### 示例2：函数组合

```javascript
// 函数组合
function compose(...functions) {
  return function(initialValue) {
    return functions.reduceRight(
      (value, fn) => fn(value),
      initialValue
    );
  };
}

// 管道（从左到右组合）
function pipe(...functions) {
  return function(initialValue) {
    return functions.reduce(
      (value, fn) => fn(value),
      initialValue
    );
  };
}

// 使用
const add5 = x => x + 5;
const multiply2 = x => x * 2;
const toString = x => String(x);

const transform = pipe(add5, multiply2, toString);
console.log(transform(10));  // "30"

const transform2 = compose(toString, multiply2, add5);
console.log(transform2(10)); // "30"
```

---

## 八、动手练习

### 练习1：实现一个计数器工厂
创建一个函数，可以生成多个独立的计数器。

```javascript
// 期望用法：
const counterA = makeCounter();
const counterB = makeCounter();
counterA();  // 1
counterA();  // 2
counterB();  // 1（独立）
```

### 练习2：实现一个简单的防抖函数
限制函数的执行频率。

```javascript
function debounce(func, wait) {
  // 你的代码
}

const handleResize = debounce(() => {
  console.log('窗口大小改变');
}, 300);
```

### 练习3：实现一个累加器
使用闭包实现一个可以连续调用的累加器。

```javascript
const accumulator = createAccumulator(0);
console.log(accumulator.add(5).add(3).subtract(2).value());  // 6
```

### 练习4：实现 once 函数
确保函数只执行一次。

```javascript
function once(fn) {
  // 你的代码
}

const initialize = once(() => {
  console.log('初始化完成');
});

initialize();  // "初始化完成"
initialize();  // 无输出
initialize();  // 无输出
```

---

## 九、常见问题（FAQ）

**Q1: 函数声明和函数表达式有什么区别？**

A: 主要区别在于函数提升。函数声明会被提升到作用域顶部，可以在声明前调用；函数表达式不会提升，必须先定义后使用。

**Q2: 箭头函数在什么情况下不能使用？**

A: 1) 作为构造函数（不能使用 new）；2) 需要使用 arguments 对象时；3) 需要动态绑定 this 时（如事件处理程序中使用对象方法）。

**Q3: 什么是闭包，有什么实际用途？**

A: 闭包是函数与其词法环境的组合。实际用途包括：数据私有化、函数工厂、保持状态、模块化模式等。

**Q4: 如何避免闭包造成的内存泄漏？**

A: 1) 及时解除对闭包的引用；2) 避免在闭包中引用大型对象；3) 使用完后将变量设为 null。

**Q5: IIFE 有什么用？**

A: IIFE 主要用于：1) 创建私有作用域；2) 避免污染全局命名空间；3) 模块化开发；4) 立即执行初始化代码。

---

## 十、知识点速查表

### 函数定义
```javascript
// 函数声明（有提升）
function name(params) { }

// 函数表达式
const name = function(params) { };

// 箭头函数
const name = (params) => expression;
const name = (params) => { statements; };
```

### 参数
```javascript
// 默认参数
function greet(name = "访客") { }

// 剩余参数
function sum(...numbers) { }

// arguments 对象（箭头函数没有）
function fn() { console.log(arguments); }
```

### 作用域
```javascript
// 全局作用域
const global = "global";

// 函数作用域
function fn() {
  const local = "local";
}

// 块级作用域
if (true) {
  let block = "block";
  const alsoBlock = "also block";
}
```

### IIFE
```javascript
// 立即执行
(function() { })();
(function() { }());
(() => { })();
```

---

## 下一章预告

👉 [04-数组与对象](../04-数组与对象/)

你将学习：
- 数组的创建和操作
- 数组方法（map、filter、reduce 等）
- 对象字面量和属性操作
- 解构赋值和展开运算符
- Map 和 Set

---

**完成本章学习后，你应该能够：**
- ✅ 使用三种方式定义函数
- ✅ 理解箭头函数的特性和限制
- ✅ 使用默认参数和剩余参数
- ✅ 理解词法作用域和作用域链
- ✅ 创建和使用闭包
- ✅ 应用 IIFE 创建模块化代码