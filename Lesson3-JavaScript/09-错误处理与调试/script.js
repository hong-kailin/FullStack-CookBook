// ============================================
// 09-错误处理与调试 - 交互式演示脚本
// ============================================

// try/catch演示
function demoTryCatch() {
    const resultDiv = document.getElementById('trycatch-result');
    
    function divide(a, b) {
        if (b === 0) {
            throw new Error('除数不能为0！');
        }
        return a / b;
    }
    
    try {
        const result = divide(10, 0);
        resultDiv.innerHTML = `结果: ${result}`;
        resultDiv.className = 'result success';
    } catch (error) {
        resultDiv.innerHTML = `
❌ 捕获到错误！<br><br>
错误名称: ${error.name}<br>
错误信息: ${error.message}<br>
堆栈跟踪:<br>
<pre style="font-size: 12px; overflow-x: auto;">${error.stack}</pre>
        `;
        resultDiv.className = 'result error';
    }
}

function demoFinally() {
    const resultDiv = document.getElementById('trycatch-result');
    let output = [];
    
    try {
        output.push('1. 开始执行 try 块');
        throw new Error('测试错误');
    } catch (error) {
        output.push('2. 执行 catch 块');
        output.push(`   错误: ${error.message}`);
    } finally {
        output.push('3. 执行 finally 块（无论是否出错都会执行）');
    }
    
    output.push('4. 继续执行后续代码');
    
    resultDiv.innerHTML = output.join('<br>');
    resultDiv.className = 'result';
}

function demoCustomError() {
    const resultDiv = document.getElementById('trycatch-result');
    
    // 自定义错误类
    class ValidationError extends Error {
        constructor(message, field) {
            super(message);
            this.name = 'ValidationError';
            this.field = field;
        }
    }
    
    function validateUser(user) {
        if (!user.name) {
            throw new ValidationError('姓名不能为空', 'name');
        }
        if (user.age < 0 || user.age > 150) {
            throw new ValidationError('年龄必须在0-150之间', 'age');
        }
        return true;
    }
    
    try {
        validateUser({ name: '', age: 200 });
    } catch (error) {
        resultDiv.innerHTML = `
自定义错误演示:<br><br>
错误类型: ${error.name}<br>
错误信息: ${error.message}<br>
相关字段: ${error.field}<br><br>
✅ 使用自定义错误可以携带更多上下文信息
        `;
        resultDiv.className = 'result error';
    }
}

// 错误类型演示
function demoSyntaxError() {
    const resultDiv = document.getElementById('error-types-result');
    
    try {
        // 模拟语法错误
        JSON.parse('invalid json');
    } catch (error) {
        resultDiv.innerHTML = `
<b>SyntaxError</b><br>
当解析代码或JSON时发生语法错误<br><br>
示例: JSON.parse('invalid json')<br>
错误名称: ${error.name}<br>
错误信息: ${error.message}
        `;
        resultDiv.className = 'result error';
    }
}

function demoReferenceError() {
    const resultDiv = document.getElementById('error-types-result');
    
    try {
        // 访问未定义的变量
        console.log(undefinedVariable);
    } catch (error) {
        resultDiv.innerHTML = `
<b>ReferenceError</b><br>
当引用不存在的变量时发生<br><br>
示例: console.log(undefinedVariable)<br>
错误名称: ${error.name}<br>
错误信息: ${error.message}
        `;
        resultDiv.className = 'result error';
    }
}

function demoTypeError() {
    const resultDiv = document.getElementById('error-types-result');
    
    try {
        // 类型错误
        const num = 123;
        num.toUpperCase();
    } catch (error) {
        resultDiv.innerHTML = `
<b>TypeError</b><br>
当值的类型不符合预期时发生<br><br>
示例: (123).toUpperCase()<br>
错误名称: ${error.name}<br>
错误信息: ${error.message}
        `;
        resultDiv.className = 'result error';
    }
}

function demoRangeError() {
    const resultDiv = document.getElementById('error-types-result');
    
    try {
        // 范围错误
        const arr = new Array(-1);
    } catch (error) {
        resultDiv.innerHTML = `
<b>RangeError</b><br>
当数值超出允许范围时发生<br><br>
示例: new Array(-1)<br>
错误名称: ${error.name}<br>
错误信息: ${error.message}
        `;
        resultDiv.className = 'result error';
    }
}

// Console调试演示
function demoConsoleMethods() {
    const resultDiv = document.getElementById('console-result');
    
    console.log('%c普通日志', 'color: blue;');
    console.warn('%c警告信息', 'color: orange;');
    console.error('%c错误信息', 'color: red;');
    console.info('%c信息提示', 'color: green;');
    
    // 样式化输出
    console.log('%c🎨 样式化输出', 'color: #00ff00; font-size: 20px; font-weight: bold;');
    console.log('%c错误', 'color: red; font-weight: bold;', '发生了一个错误');
    
    // 分组
    console.group('用户数据分组');
    console.log('姓名: 张三');
    console.log('年龄: 25');
    console.groupEnd();
    
    resultDiv.innerHTML = `
<b>Console方法演示</b><br><br>
已在浏览器控制台输出以下内容:<br><br>
1. console.log() - 普通日志<br>
2. console.warn() - 警告信息<br>
3. console.error() - 错误信息<br>
4. console.info() - 信息提示<br><br>
样式化输出:<br>
console.log('%c样式化文本', 'color: blue; font-size: 20px;');<br><br>
分组显示:<br>
console.group('组名');<br>
console.log('内容');<br>
console.groupEnd();
    `;
}

function demoConsoleTable() {
    const resultDiv = document.getElementById('console-result');
    
    const users = [
        { name: '张三', age: 25, city: '北京' },
        { name: '李四', age: 30, city: '上海' },
        { name: '王五', age: 28, city: '广州' }
    ];
    
    console.log('普通输出:');
    console.log(users);
    
    console.log('\n表格输出:');
    console.table(users);
    
    resultDiv.innerHTML = `
<b>Console.table演示</b><br><br>
const users = [<br>
&nbsp;&nbsp;{ name: '张三', age: 25, city: '北京' },<br>
&nbsp;&nbsp;{ name: '李四', age: 30, city: '上海' },<br>
&nbsp;&nbsp;{ name: '王五', age: 28, city: '广州' }<br>
];<br><br>
console.table(users);<br><br>
✅ 已在控制台以表格形式显示数据<br>
✅ 更适合查看数组和对象
    `;
}

function demoConsoleTime() {
    const resultDiv = document.getElementById('console-result');
    
    console.time('总耗时');
    
    console.time('操作1');
    for (let i = 0; i < 1000000; i++) {}
    console.timeEnd('操作1');
    
    console.time('操作2');
    let sum = 0;
    for (let i = 0; i < 1000000; i++) {
        sum += i;
    }
    console.timeEnd('操作2');
    
    console.timeEnd('总耗时');
    
    resultDiv.innerHTML = `
<b>Console.time性能计时</b><br><br>
console.time('操作1');<br>
for (let i = 0; i < 1000000; i++) {}<br>
console.timeEnd('操作1');<br><br>
console.time('操作2');<br>
let sum = 0;<br>
for (let i = 0; i < 1000000; i++) {<br>
&nbsp;&nbsp;sum += i;<br>
}<br>
console.timeEnd('操作2');<br><br>
✅ 已在控制台显示各段代码执行时间<br>
✅ 适合性能分析和优化
    `;
}

function demoConsoleTrace() {
    const resultDiv = document.getElementById('console-result');
    
    function a() { b(); }
    function b() { c(); }
    function c() { 
        console.trace('追踪调用栈');
    }
    
    a();
    
    resultDiv.innerHTML = `
<b>Console.trace调用栈追踪</b><br><br>
function a() { b(); }<br>
function b() { c(); }<br>
function c() { <br>
&nbsp;&nbsp;console.trace('追踪调用栈');<br>
}<br><br>
a();<br><br>
✅ 已在控制台显示完整的调用栈<br>
✅ 帮助理解函数调用顺序
    `;
}

// 性能优化演示
function demoDebounce() {
    const resultDiv = document.getElementById('performance-result');
    
    let clickCount = 0;
    let debouncedCount = 0;
    
    // 防抖函数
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
    
    // 模拟快速点击
    function simulateClicks() {
        resultDiv.innerHTML = '<span class="spinner"></span>模拟快速点击中...';
        resultDiv.className = 'result loading';
        
        const processClick = () => {
            clickCount++;
            console.log(`点击 ${clickCount}`);
        };
        
        const debouncedProcess = debounce(() => {
            debouncedCount++;
            resultDiv.innerHTML = `
<b>防抖(Debounce)演示</b><br><br>
快速点击 5 次<br>
实际执行次数: ${debouncedCount} 次<br><br>
✅ 防抖确保在指定时间内只执行最后一次<br>
✅ 常用于搜索框输入、窗口调整等场景
            `;
            resultDiv.className = 'result success';
        }, 500);
        
        // 快速点击5次
        for (let i = 0; i < 5; i++) {
            setTimeout(() => {
                processClick();
                debouncedProcess();
            }, i * 100);
        }
    }
    
    simulateClicks();
}

function demoThrottle() {
    const resultDiv = document.getElementById('performance-result');
    
    let scrollCount = 0;
    let throttledCount = 0;
    
    // 节流函数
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
    
    // 模拟高频事件
    function simulateScroll() {
        resultDiv.innerHTML = '<span class="spinner"></span>模拟高频事件中...';
        resultDiv.className = 'result loading';
        
        const handleScroll = () => {
            scrollCount++;
        };
        
        const throttledScroll = throttle(() => {
            throttledCount++;
        }, 300);
        
        // 模拟高频触发（100ms内触发10次）
        let counter = 0;
        const interval = setInterval(() => {
            handleScroll();
            throttledScroll();
            counter++;
            
            if (counter >= 10) {
                clearInterval(interval);
                setTimeout(() => {
                    resultDiv.innerHTML = `
<b>节流(Throttle)演示</b><br><br>
高频事件触发 10 次<br>
实际执行次数: ${throttledCount} 次<br><br>
✅ 节流确保在指定时间内最多执行一次<br>
✅ 常用于滚动事件、鼠标移动等场景
                    `;
                    resultDiv.className = 'result success';
                }, 500);
            }
        }, 100);
    }
    
    simulateScroll();
}

function demoLoopOptimization() {
    const resultDiv = document.getElementById('performance-result');
    
    const array = new Array(1000000).fill(0).map((_, i) => i);
    
    // 测试1: 未优化的循环
    console.time('未优化循环');
    for (let i = 0; i < array.length; i++) {
        const x = array[i];
    }
    console.timeEnd('未优化循环');
    
    // 测试2: 缓存长度
    console.time('缓存长度');
    for (let i = 0, len = array.length; i < len; i++) {
        const x = array[i];
    }
    console.timeEnd('缓存长度');
    
    // 测试3: forEach
    console.time('forEach');
    array.forEach(x => x);
    console.timeEnd('forEach');
    
    // 测试4: for...of
    console.time('for...of');
    for (const x of array) {
        x;
    }
    console.timeEnd('for...of');
    
    resultDiv.innerHTML = `
<b>循环优化对比</b><br><br>
const array = new Array(1000000).fill(0).map((_, i) => i);<br><br>
不同循环方式的性能:<br>
1. 未优化循环: 每次迭代计算 array.length<br>
2. 缓存长度: for (let i = 0, len = array.length; i < len; i++)<br>
3. forEach: array.forEach(...)<br>
4. for...of: for (const x of array)<br><br>
✅ 查看控制台了解性能差异<br>
✅ 现代JS引擎优化很好，forEach/for...of通常足够快
    `;
}

// 最佳实践演示
function demoErrorHandling() {
    const resultDiv = document.getElementById('best-practice-result');
    
    // 示例：好的错误处理
    function fetchUserData(userId) {
        try {
            if (!userId) {
                throw new Error('用户ID不能为空');
            }
            
            // 模拟API调用
            if (userId === 'invalid') {
                throw new Error('用户不存在');
            }
            
            return { id: userId, name: '张三', age: 25 };
        } catch (error) {
            console.error('获取用户数据失败:', error.message);
            // 可以返回默认值或重新抛出
            return null;
        }
    }
    
    const validUser = fetchUserData('123');
    const invalidUser = fetchUserData('invalid');
    const emptyUser = fetchUserData('');
    
    resultDiv.innerHTML = `
<b>错误处理最佳实践</b><br><br>
<pre style="background: #f0f0f0; padding: 10px; border-radius: 4px;">
function fetchUserData(userId) {
  try {
    if (!userId) {
      throw new Error('用户ID不能为空');
    }
    // 业务逻辑...
    return userData;
  } catch (error) {
    console.error('获取失败:', error);
    return null; // 或抛出
  }
}
</pre><br>
测试结果:<br>
✅ fetchUserData('123') = ${JSON.stringify(validUser)}<br>
❌ fetchUserData('invalid') = ${JSON.stringify(invalidUser)}<br>
❌ fetchUserData('') = ${JSON.stringify(emptyUser)}<br><br>
✅ 只捕获能处理的错误<br>
✅ 提供有意义的错误信息<br>
✅ 考虑返回默认值
    `;
    resultDiv.className = 'result success';
}

function demoAsyncError() {
    const resultDiv = document.getElementById('best-practice-result');
    
    // 异步错误处理
    async function fetchData() {
        try {
            // 模拟API调用
            await new Promise((resolve, reject) => {
                setTimeout(() => reject(new Error('网络请求失败')), 100);
            });
        } catch (error) {
            return { error: error.message };
        }
    }
    
    // Promise错误处理
    function fetchWithPromise() {
        return new Promise((resolve, reject) => {
            setTimeout(() => reject(new Error('Promise错误')), 100);
        }).catch(error => {
            return { error: error.message };
        });
    }
    
    Promise.all([fetchData(), fetchWithPromise()]).then(results => {
        resultDiv.innerHTML = `
<b>异步错误处理</b><br><br>
<pre style="background: #f0f0f0; padding: 10px; border-radius: 4px;">
// async/await
async function fetchData() {
  try {
    const data = await fetch('/api');
    return data;
  } catch (error) {
    return { error: error.message };
  }
}

// Promise
then(() => {...})
.catch(error => {
  return { error: error.message };
});
</pre><br>
错误处理结果:<br>
${results.map((r, i) => `请求 ${i + 1}: ${JSON.stringify(r)}`).join('<br>')}<br><br>
✅ async/await使用try/catch<br>
✅ Promise使用.catch()<br>
✅ 始终处理异步错误
        `;
        resultDiv.className = 'result success';
    });
}

// 页面加载完成提示
window.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 错误处理与调试教程已加载完成！');
    console.log('💡 本章节包含:');
    console.log('  - try/catch/finally 异常处理');
    console.log('  - 自定义错误类型');
    console.log('  - Console调试技巧');
    console.log('  - 性能优化方法');
    console.log('  - 最佳实践示例');
    
    console.log('%c🐛 调试技巧提示:', 'color: #ff6b6b; font-size: 16px; font-weight: bold;');
    console.log('%c1. 使用 F12 打开开发者工具', 'color: #4ecdc4;');
    console.log('%c2. Console面板查看日志', 'color: #4ecdc4;');
    console.log('%c3. Sources面板设置断点', 'color: #4ecdc4;');
    console.log('%c4. Network面板查看请求', 'color: #4ecdc4;');
});
