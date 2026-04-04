# 06-异步编程

## 学习目标

- [x] 理解同步与异步的区别
- [x] 掌握回调函数的工作原理
- [x] 熟练使用 Promise 进行异步编程
- [x] 掌握 async/await 语法
- [x] 学会使用 Fetch API 进行网络请求
- [x] 理解 JavaScript 事件循环机制

---

## 一、同步 vs 异步

### 1.1 同步代码

同步代码按照顺序执行，每一行代码必须等待前一行执行完成才能继续。

```javascript
console.log('第1步');
console.log('第2步');
console.log('第3步');
// 输出:
// 第1步
// 第2步
// 第3步
```

**同步的问题：** 当遇到耗时操作（如网络请求、文件读取）时，整个程序会阻塞等待。

```javascript
console.log('开始');
// 模拟耗时操作（阻塞3秒）
const start = Date.now();
while (Date.now() - start < 3000) {}
console.log('耗时操作完成');
console.log('结束');
// 用户界面会卡死3秒！
```

### 1.2 异步代码

异步代码不会阻塞主线程，耗时操作在后台执行，完成后通过回调通知。

```javascript
console.log('开始');

setTimeout(() => {
    console.log('异步操作完成');
}, 1000);

console.log('结束');
// 输出:
// 开始
// 结束
// 异步操作完成（1秒后）
```

**异步的优势：** 界面不会卡死，用户体验更好。

---

## 二、回调函数

### 2.1 什么是回调函数？

回调函数是作为参数传递给另一个函数的函数，在特定事件发生时被调用。

```javascript
// 基础回调示例
function greet(name, callback) {
    console.log('Hello ' + name);
    callback();
}

function sayGoodbye() {
    console.log('Goodbye!');
}

greet('张三', sayGoodbye);
// 输出:
// Hello 张三
// Goodbye!
```

### 2.2 异步回调

```javascript
// 模拟异步操作
function fetchData(callback) {
    setTimeout(() => {
        const data = { id: 1, name: '张三' };
        callback(data);
    }, 1000);
}

fetchData((data) => {
    console.log('获取到数据:', data);
});
console.log('继续执行其他代码...');
```

### 2.3 回调地狱（Callback Hell）

当多个异步操作需要顺序执行时，代码会变得难以维护：

```javascript
// 回调地狱示例
getUserData(userId, (user) => {
    getOrders(user.id, (orders) => {
        getOrderDetails(orders[0].id, (details) => {
            getProductInfo(details.productId, (product) => {
                console.log(product);
                // 更深层次的嵌套...
            });
        });
    });
});
```

**解决方案：Promise 和 async/await**

---

## 三、Promise

### 3.1 Promise 基础

Promise 是异步编程的一种解决方案，表示一个尚未完成但预期将来会完成的操作。

```javascript
// 创建 Promise
const promise = new Promise((resolve, reject) => {
    // 异步操作
    setTimeout(() => {
        const success = true;
        if (success) {
            resolve('操作成功！');  // 成功时调用
        } else {
            reject('操作失败！');   // 失败时调用
        }
    }, 1000);
});

// 使用 Promise
promise
    .then((result) => {
        console.log(result);  // "操作成功！"
    })
    .catch((error) => {
        console.error(error);
    });
```

### 3.2 Promise 三种状态

- **Pending（进行中）**：初始状态
- **Fulfilled（已成功）**：操作成功完成
- **Rejected（已失败）**：操作失败

```javascript
const promise = new Promise((resolve, reject) => {
    console.log(promise);  // Pending
    resolve('完成');
});

promise.then(result => {
    console.log(result);  // "完成" - Fulfilled
});
```

### 3.3 then() 和 catch()

```javascript
// 链式调用
fetchData()
    .then(data => {
        console.log('第一步:', data);
        return processData(data);
    })
    .then(processed => {
        console.log('第二步:', processed);
        return saveData(processed);
    })
    .then(saved => {
        console.log('第三步:', saved);
    })
    .catch(error => {
        console.error('任何一步出错:', error);
    })
    .finally(() => {
        console.log('无论成功失败都会执行');
    });
```

### 3.4 Promise 链式调用

```javascript
function multiplyBy2(num) {
    return new Promise(resolve => {
        setTimeout(() => resolve(num * 2), 100);
    });
}

multiplyBy2(5)
    .then(result => {
        console.log(result);  // 10
        return multiplyBy2(result);
    })
    .then(result => {
        console.log(result);  // 20
        return multiplyBy2(result);
    })
    .then(result => {
        console.log(result);  // 40
    });
```

### 3.5 Promise.all()

等待所有 Promise 完成：

```javascript
const p1 = fetch('/api/users');
const p2 = fetch('/api/posts');
const p3 = fetch('/api/comments');

Promise.all([p1, p2, p3])
    .then(responses => {
        // 所有请求都成功
        console.log('所有数据加载完成');
        return Promise.all(responses.map(r => r.json()));
    })
    .then(data => {
        const [users, posts, comments] = data;
        console.log(users, posts, comments);
    })
    .catch(error => {
        // 任何一个失败都会到这里
        console.error('某个请求失败:', error);
    });
```

### 3.6 Promise.race()

返回最快完成的 Promise：

```javascript
// 超时控制示例
const fetchPromise = fetch('/api/data');
const timeoutPromise = new Promise((_, reject) => {
    setTimeout(() => reject(new Error('请求超时')), 5000);
});

Promise.race([fetchPromise, timeoutPromise])
    .then(response => console.log('请求成功'))
    .catch(error => console.error(error.message));
```

### 3.7 Promise.allSettled()

等待所有 Promise 完成（无论成功失败）：

```javascript
const promises = [
    Promise.resolve('成功1'),
    Promise.reject('失败'),
    Promise.resolve('成功2')
];

Promise.allSettled(promises)
    .then(results => {
        results.forEach((result, index) => {
            if (result.status === 'fulfilled') {
                console.log(`Promise ${index}: ${result.value}`);
            } else {
                console.log(`Promise ${index}: ${result.reason}`);
            }
        });
    });
```

---

## 四、async/await

### 4.1 基本语法

async/await 是 Promise 的语法糖，让异步代码看起来像同步代码。

```javascript
// 声明 async 函数
async function fetchUserData() {
    try {
        const response = await fetch('/api/user');
        const data = await response.json();
        console.log(data);
        return data;
    } catch (error) {
        console.error('获取失败:', error);
        throw error;
    }
}

// 使用
fetchUserData();
```

### 4.2 async 函数返回值

```javascript
async function example() {
    return 'Hello';  // 自动包装为 Promise.resolve('Hello')
}

// 等价于
function example() {
    return Promise.resolve('Hello');
}

example().then(result => console.log(result));  // "Hello"
```

### 4.3 顺序执行 vs 并行执行

```javascript
// 顺序执行（慢）
async function sequential() {
    const user = await fetchUser();      // 1秒
    const posts = await fetchPosts();    // 1秒
    const comments = await fetchComments(); // 1秒
    return { user, posts, comments };    // 总共3秒
}

// 并行执行（快）
async function parallel() {
    const [user, posts, comments] = await Promise.all([
        fetchUser(),
        fetchPosts(),
        fetchComments()
    ]);
    return { user, posts, comments };    // 总共1秒
}
```

### 4.4 错误处理

```javascript
async function fetchData() {
    try {
        const response = await fetch('/api/data');
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('获取数据失败:', error);
        // 可以返回默认值或重新抛出
        return null;
    }
}
```

---

## 五、Fetch API

### 5.1 基础请求

```javascript
// GET 请求
fetch('https://api.example.com/users')
    .then(response => {
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        return response.json();
    })
    .then(data => console.log(data))
    .catch(error => console.error('Error:', error));
```

### 5.2 使用 async/await

```javascript
async function getUsers() {
    try {
        const response = await fetch('https://api.example.com/users');
        const users = await response.json();
        return users;
    } catch (error) {
        console.error('获取用户失败:', error);
    }
}
```

### 5.3 POST 请求

```javascript
async function createUser(userData) {
    try {
        const response = await fetch('https://api.example.com/users', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer token123'
            },
            body: JSON.stringify(userData)
        });
        
        const newUser = await response.json();
        console.log('用户创建成功:', newUser);
        return newUser;
    } catch (error) {
        console.error('创建失败:', error);
    }
}

// 使用
createUser({
    name: '张三',
    email: 'zhangsan@example.com'
});
```

### 5.4 请求配置选项

```javascript
fetch(url, {
    method: 'POST',           // GET, POST, PUT, DELETE, etc.
    headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer token'
    },
    body: JSON.stringify(data),  // 请求体
    mode: 'cors',             // cors, no-cors, same-origin
    cache: 'no-cache',        // default, no-cache, reload, force-cache
    credentials: 'same-origin' // omit, same-origin, include
});
```

---

## 六、事件循环（Event Loop）

### 6.1 单线程与异步

JavaScript 是单线程语言，但通过事件循环实现异步操作。

```javascript
console.log('1');

setTimeout(() => {
    console.log('2');
}, 0);

Promise.resolve().then(() => {
    console.log('3');
});

console.log('4');

// 输出顺序: 1 → 4 → 3 → 2
```

### 6.2 执行机制

```
调用栈 (Call Stack)  ←  同步代码
    ↓
Web APIs  ←  setTimeout, DOM, AJAX
    ↓
任务队列 (Task Queue)  ←  宏任务 (Macrotasks)
    ↓
微任务队列 (Microtask Queue)  ←  Promise, MutationObserver
    ↓
事件循环  ←  持续检查并执行
```

### 6.3 宏任务 vs 微任务

```javascript
console.log('1');  // 同步

setTimeout(() => {
    console.log('2');  // 宏任务
}, 0);

Promise.resolve().then(() => {
    console.log('3');  // 微任务
});

Promise.resolve().then(() => {
    console.log('4');  // 微任务
});

setTimeout(() => {
    console.log('5');  // 宏任务
}, 0);

console.log('6');  // 同步

// 输出: 1 → 6 → 3 → 4 → 2 → 5
// 解释:
// 1. 执行所有同步代码 (1, 6)
// 2. 执行所有微任务 (3, 4)
// 3. 执行一个宏任务 (2)
// 4. 再次检查微任务（没有）
// 5. 执行下一个宏任务 (5)
```

### 6.4 async/await 与事件循环

```javascript
async function async1() {
    console.log('async1 start');  // 2
    await async2();               // 等待，但先执行完同步部分
    console.log('async1 end');    // 6 (微任务)
}

async function async2() {
    console.log('async2');        // 3
}

console.log('script start');      // 1

setTimeout(() => {
    console.log('setTimeout');    // 8 (宏任务)
}, 0);

async1();

new Promise((resolve) => {
    console.log('promise1');      // 4
    resolve();
}).then(() => {
    console.log('promise2');      // 7 (微任务)
});

console.log('script end');        // 5

// 输出: 
// script start
// async1 start
// async2
// promise1
// script end
// async1 end
// promise2
// setTimeout
```

---

## 七、实战练习

### 练习1：Promise 练习

```javascript
// 实现一个延迟函数
function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// 使用
async function demo() {
    console.log('开始');
    await delay(1000);
    console.log('1秒后');
    await delay(1000);
    console.log('2秒后');
}
```

### 练习2：串行请求

```javascript
async function fetchSequentially(urls) {
    const results = [];
    for (const url of urls) {
        const response = await fetch(url);
        const data = await response.json();
        results.push(data);
    }
    return results;
}
```

### 练习3：并行请求

```javascript
async function fetchInParallel(urls) {
    const promises = urls.map(url => fetch(url).then(r => r.json()));
    return Promise.all(promises);
}
```

---

## 八、常见问题 FAQ

**Q: Promise 和 async/await 有什么区别？**

A: async/await 是 Promise 的语法糖，本质上是相同的。async/await 让代码更易读，特别是处理多个异步操作时。

**Q: 什么是回调地狱？**

A: 当多个异步操作嵌套时，代码会形成金字塔形状，难以阅读和维护。Promise 链式调用和 async/await 可以解决这个问题。

**Q: Promise.all 和 Promise.race 的区别？**

A: Promise.all 等待所有 Promise 完成，Promise.race 返回最快完成的那个。Promise.all 在任何一个失败时整体失败，而 Promise.allSettled 会等待所有完成无论成败。

**Q: 为什么 setTimeout(fn, 0) 不会立即执行？**

A: 即使延迟为0，setTimeout 的回调也会进入宏任务队列，等待当前执行栈清空后才执行。

**Q: 微任务和宏任务的执行顺序？**

A: 每次事件循环中，先执行一个宏任务，然后执行所有微任务，再进入下一次循环。

**Q: Fetch API 和 XMLHttpRequest 的区别？**

A: Fetch API 更现代、基于 Promise、API 更简洁。但 Fetch 默认不会将 4xx/5xx 视为错误，需要手动检查 response.ok。

**Q: 如何处理请求超时？**

A: 可以使用 Promise.race 配合 setTimeout 实现超时控制，或使用 AbortController。

---

## 九、最佳实践

1. **始终处理错误**：使用 try/catch 或 .catch() 处理异步错误
2. **避免回调地狱**：使用 Promise 或 async/await
3. **合理使用并行**：不相关的异步操作使用 Promise.all 并行执行
4. **注意内存泄漏**：取消不需要的定时器和事件监听
5. **使用 AbortController**：可以取消正在进行的 fetch 请求

```javascript
// 取消请求示例
const controller = new AbortController();

fetch('/api/data', { signal: controller.signal })
    .then(response => response.json())
    .catch(err => {
        if (err.name === 'AbortError') {
            console.log('请求被取消');
        }
    });

// 5秒后取消请求
setTimeout(() => controller.abort(), 5000);
```

---

**继续学习：[07-ES6+新特性](../07-ES6+新特性/)**
