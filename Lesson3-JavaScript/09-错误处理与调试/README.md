# 09-错误处理与调试

## 学习目标

- [x] 掌握 try/catch/finally 异常处理
- [x] 学会使用 throw 抛出自定义错误
- [x] 了解 JavaScript 错误类型
- [x] 熟练使用 console 调试技巧
- [x] 掌握 debugger 语句的使用
- [x] 学会性能优化方法
- [x] 了解 JavaScript 最佳实践

---

## 一、错误处理基础

### 1.1 为什么需要错误处理？

JavaScript 是单线程语言，一个未捕获的错误可能导致整个程序崩溃：

```javascript
// 没有错误处理
function divide(a, b) {
    return a / b;
}

console.log(divide(10, 0));  // Infinity（不是错误，但可能不是期望的结果）
console.log(divide(10, 'abc'));  // NaN
console.log('这行不会执行！');  // 如果有错误，程序会停止
```

### 1.2 try...catch 基础

```javascript
try {
    // 可能出错的代码
    const result = riskyOperation();
    console.log(result);
} catch (error) {
    // 错误处理
    console.error('发生错误:', error.message);
} finally {
    // 无论是否出错都会执行（可选）
    console.log('清理资源...');
}
```

**执行流程：**
1. 执行 try 块中的代码
2. 如果没有错误，跳过 catch 块
3. 如果发生错误，跳转到 catch 块，error 对象包含错误信息
4. finally 块总是执行（用于清理资源）

### 1.3 错误对象

当错误发生时，JavaScript 会创建一个 Error 对象：

```javascript
try {
    throw new Error('出错了！');
} catch (error) {
    console.log(error.name);     // "Error"
    console.log(error.message);  // "出错了！"
    console.log(error.stack);    // 错误堆栈跟踪
}
```

---

## 二、throw 语句

### 2.1 抛出自定义错误

```javascript
function divide(a, b) {
    if (b === 0) {
        throw new Error('除数不能为0');
    }
    if (typeof a !== 'number' || typeof b !== 'number') {
        throw new TypeError('参数必须是数字');
    }
    return a / b;
}

try {
    console.log(divide(10, 0));
} catch (error) {
    console.error(error.message);  // "除数不能为0"
}
```

### 2.2 自定义错误类

```javascript
// 基础错误类
class AppError extends Error {
    constructor(message, statusCode) {
        super(message);
        this.statusCode = statusCode;
        this.status = `${statusCode}`.startsWith('4') ? 'fail' : 'error';
        this.isOperational = true;
        
        Error.captureStackTrace(this, this.constructor);
    }
}

// 具体错误类型
class ValidationError extends AppError {
    constructor(message) {
        super(message, 400);
        this.name = 'ValidationError';
    }
}

class NotFoundError extends AppError {
    constructor(message) {
        super(message, 404);
        this.name = 'NotFoundError';
    }
}

// 使用
function findUser(id) {
    const user = database.getUser(id);
    if (!user) {
        throw new NotFoundError(`User with id ${id} not found`);
    }
    return user;
}
```

---

## 三、JavaScript 错误类型

### 3.1 内置错误类型

| 错误类型 | 说明 | 示例 |
|---------|------|------|
| Error | 通用错误 | `throw new Error('message')` |
| SyntaxError | 语法错误 | `JSON.parse('invalid')` |
| ReferenceError | 引用错误 | 访问未定义的变量 |
| TypeError | 类型错误 | 对非函数进行调用 |
| RangeError | 范围错误 | 数组长度非法 |
| URIError | URI错误 | `decodeURI('%')` |
| EvalError | eval错误 | 很少使用 |

```javascript
// SyntaxError
// const obj = { name: 'test', };  // 多余逗号在某些模式下报错

// ReferenceError
// console.log(undefinedVariable);

// TypeError
// null.method();
// (1).toUpperCase();

// RangeError
// const arr = new Array(-1);
// (123).toFixed(101);

// URIError
// decodeURI('%');

// 检查错误类型
try {
    riskyOperation();
} catch (error) {
    if (error instanceof TypeError) {
        console.log('类型错误');
    } else if (error instanceof ReferenceError) {
        console.log('引用错误');
    } else {
        console.log('其他错误:', error.name);
    }
}
```

---

## 四、console 调试技巧

### 4.1 常用的 console 方法

```javascript
// 基础输出
console.log('普通信息');
console.info('信息提示');
console.warn('警告信息');
console.error('错误信息');

// 样式化输出
console.log('%c样式化文本', 'color: #00ff00; font-size: 20px;');
console.log('%c错误', 'color: red; font-weight: bold;', '发生了一个错误');

// 格式化输出
console.log('字符串: %s, 数字: %d, 对象: %o', 'hello', 42, { key: 'value' });

// 分组
console.group('用户数据');
console.log('姓名: 张三');
console.log('年龄: 25');
console.groupEnd();

// 折叠分组
console.groupCollapsed('折叠的数据');
console.log('内容1');
console.log('内容2');
console.groupEnd();
```

### 4.2 高级调试技巧

```javascript
const user = { name: '张三', age: 25, address: { city: '北京' } };

// 对象检查
console.log('对象:', user);
console.dir(user);  // 更详细的对象信息

// 表格显示
console.table(user);
console.table([user, { name: '李四', age: 30 }]);

// 计时器
console.time('操作');
for (let i = 0; i < 1000000; i++) {}
console.timeEnd('操作');  // 操作: 2.345ms

// 计数器
for (let i = 0; i < 3; i++) {
    console.count('循环');
}
console.countReset('循环');

// 堆栈跟踪
function a() { b(); }
function b() { c(); }
function c() { console.trace('追踪调用栈'); }
a();

// 断言（条件为false时输出）
console.assert(user.age > 18, '用户必须成年');

// 清空控制台
console.clear();
```

---

## 五、debugger 语句

### 5.1 使用 debugger

```javascript
function complexOperation(data) {
    let result = 0;
    
    for (let i = 0; i < data.length; i++) {
        debugger;  // 执行到这里会暂停，可以在开发者工具中检查变量
        result += processItem(data[i]);
    }
    
    return result;
}

// 条件断点
function search(items, target) {
    for (let i = 0; i < items.length; i++) {
        if (items[i].id === target) {
            debugger;  // 找到目标时暂停
            return items[i];
        }
    }
    return null;
}
```

### 5.2 Chrome DevTools 技巧

```javascript
// 1. 条件断点
// 在 Sources 面板，右键行号 → "Add conditional breakpoint"
// 输入条件: i === 5

// 2. 监听表达式
// 在 Watch 面板添加表达式，如: user.name.toUpperCase()

// 3. 调用栈
// 在 Call Stack 面板查看函数调用顺序

// 4. 作用域
// Scope 面板查看当前作用域的所有变量

// 5. DOM断点
// Elements 面板，右键元素 → "Break on" → 选择断点类型
```

---

## 六、性能优化

### 6.1 避免内存泄漏

```javascript
// ❌ 内存泄漏1：意外的全局变量
function leak() {
    leakedVariable = 'I am global';  // 忘记声明
}

// ✅ 解决方案
function noLeak() {
    const localVariable = 'I am local';
}

// ❌ 内存泄漏2：闭包导致的引用
function createLeakyClosure() {
    const hugeArray = new Array(1000000).fill('data');
    return function() {
        console.log(hugeArray.length);  // 保持对hugeArray的引用
    };
}

// ✅ 解决方案
function createSafeClosure() {
    const hugeArray = new Array(1000000).fill('data');
    const length = hugeArray.length;  // 只保存需要的数据
    return function() {
        console.log(length);
    };
}

// ❌ 内存泄漏3：DOM引用
const elements = {
    button: document.getElementById('button')
};
// 即使从DOM中移除了button，elements.button仍然引用着它

// ✅ 解决方案
function removeButton() {
    const button = document.getElementById('button');
    button.remove();
    elements.button = null;  // 解除引用
}

// ❌ 内存泄漏4：定时器
let timer = setInterval(() => {
    console.log('tick');
}, 1000);
// 忘记清除定时器

// ✅ 解决方案
function startTimer() {
    const timer = setInterval(() => {
        console.log('tick');
    }, 1000);
    
    // 组件卸载时清除
    return () => clearInterval(timer);
}
```

### 6.2 性能优化技巧

```javascript
// 1. 循环优化
// ❌ 每次循环都计算数组长度
for (let i = 0; i < array.length; i++) {}

// ✅ 缓存长度
for (let i = 0, len = array.length; i < len; i++) {}

// ✅ 或者使用 forEach/map（现代引擎优化更好）
array.forEach(item => console.log(item));

// 2. DOM操作优化
// ❌ 多次操作DOM
for (let i = 0; i < 100; i++) {
    document.body.appendChild(document.createElement('div'));
}

// ✅ 使用文档片段
const fragment = document.createDocumentFragment();
for (let i = 0; i < 100; i++) {
    fragment.appendChild(document.createElement('div'));
}
document.body.appendChild(fragment);

// 3. 防抖和节流
// 防抖：延迟执行，只执行最后一次
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// 节流：定期执行
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// 使用
const handleResize = debounce(() => {
    console.log('Resized!');
}, 250);

window.addEventListener('resize', handleResize);

// 4. 使用 requestAnimationFrame 优化动画
function smoothAnimation() {
    let start = null;
    
    function step(timestamp) {
        if (!start) start = timestamp;
        const progress = timestamp - start;
        
        // 动画逻辑
        element.style.transform = `translateX(${progress / 10}px)`;
        
        if (progress < 1000) {
            requestAnimationFrame(step);
        }
    }
    
    requestAnimationFrame(step);
}
```

### 6.3 性能分析

```javascript
// 使用 performance API
const start = performance.now();

// 执行一些操作
heavyComputation();

const end = performance.now();
console.log(`操作耗时: ${end - start} 毫秒`);

// Performance Observer
const observer = new PerformanceObserver((list) => {
    for (const entry of list.getEntries()) {
        console.log(`${entry.name}: ${entry.duration}ms`);
    }
});
observer.observe({ entryTypes: ['measure', 'navigation'] });

// 标记和测量
performance.mark('start');
doSomething();
performance.mark('end');
performance.measure('operation', 'start', 'end');
```

---

## 七、最佳实践

### 7.1 错误处理最佳实践

```javascript
// 1. 不要吞没错误
// ❌
try {
    riskyOperation();
} catch (e) {
    // 什么都不做
}

// ✅
try {
    riskyOperation();
} catch (e) {
    console.error('操作失败:', e);
    // 或者重新抛出
    throw e;
}

// 2. 只捕获你能处理的错误
// ❌
try {
    JSON.parse(data);
    processData(data);
    saveToDatabase(data);
} catch (e) {
    // 不知道哪个出错了
}

// ✅
let parsedData;
try {
    parsedData = JSON.parse(data);
} catch (e) {
    console.error('JSON解析失败');
    return;
}

processData(parsedData);
saveToDatabase(parsedData);

// 3. 使用特定的错误类型
try {
    validateUser(user);
} catch (e) {
    if (e instanceof ValidationError) {
        showValidationMessage(e.message);
    } else {
        showGenericError('系统错误');
        logError(e);
    }
}

// 4. 异步错误处理
// ❌
async function fetchData() {
    try {
        const response = await fetch('/api/data');
        return await response.json();
    } catch (e) {
        console.error(e);
    }
}

// ✅
async function fetchData() {
    try {
        const response = await fetch('/api/data');
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }
        return await response.json();
    } catch (e) {
        console.error('获取数据失败:', e);
        throw e;  // 重新抛出，让调用者处理
    }
}
```

### 7.2 代码质量

```javascript
// 1. 使用严格模式
'use strict';

// 2. 避免使用 eval
eval('console.log("危险！")');  // ❌

// 3. 使用 === 而不是 ==
0 == '0';   // true ❌
0 === '0';  // false ✅

// 4. 变量声明
// ❌
if (condition) {
    var x = 1;
}
console.log(x);  // 1

// ✅
if (condition) {
    let x = 1;
}
// console.log(x);  // ReferenceError

// 5. 函数默认参数
function greet(name = 'Guest') {
    return `Hello, ${name}`;
}

// 6. 尽早返回（减少嵌套）
// ❌
function process(data) {
    if (data) {
        if (data.valid) {
            return processValid(data);
        } else {
            return null;
        }
    } else {
        return null;
    }
}

// ✅
function process(data) {
    if (!data || !data.valid) {
        return null;
    }
    return processValid(data);
}
```

---

## 八、常见问题 FAQ

**Q: try/catch 能捕获异步错误吗？**

A: 不能直接捕获。异步错误需要在异步函数内部使用 try/catch，或者使用 Promise 的 .catch()。

**Q: throw 可以抛出非 Error 对象吗？**

A: 可以，但不推荐。抛出字符串或数字会丢失堆栈跟踪信息。

**Q: finally 块一定会执行吗？**

A: 几乎总是。除非在 try 或 catch 中调用了 `process.exit()` 或者浏览器标签被关闭。

**Q: 如何全局捕获未处理的错误？**

A: 
```javascript
// 捕获同步错误
window.onerror = function(message, source, lineno, colno, error) {
    console.error('全局错误:', error);
};

// 捕获 Promise 错误
window.addEventListener('unhandledrejection', event => {
    console.error('未处理的Promise错误:', event.reason);
});
```

**Q: console.log 和 console.dir 的区别？**

A: console.log 在控制台显示对象的 toString() 结果，console.dir 显示对象的属性和方法列表。

**Q: 如何检查内存泄漏？**

A: 使用 Chrome DevTools 的 Memory 面板：
1. 打开 Memory 面板
2. 点击 "Take heap snapshot"
3. 执行可能导致泄漏的操作
4. 再次拍照并比较

---

**继续学习：[10-综合实战-交互式待办应用](../10-综合实战-交互式待办应用/)**
