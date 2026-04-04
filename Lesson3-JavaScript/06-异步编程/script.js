// ============================================
// 06-异步编程 - 交互式演示脚本
// ============================================

// 同步vs异步演示
function runSync() {
    const resultDiv = document.getElementById('sync-result');
    resultDiv.innerHTML = '';
    
    resultDiv.innerHTML += '开始同步执行...\n';
    
    // 模拟耗时操作（会阻塞）
    const start = Date.now();
    while (Date.now() - start < 1500) {}
    
    resultDiv.innerHTML += '耗时操作完成（阻塞了1.5秒）\n';
    resultDiv.innerHTML += '同步执行结束\n';
    resultDiv.innerHTML += '\n⚠️ 注意：界面在这段时间内是卡死的！';
    
    resultDiv.className = 'result';
}

function runAsync() {
    const resultDiv = document.getElementById('sync-result');
    resultDiv.innerHTML = '';
    
    resultDiv.innerHTML += '开始异步执行...\n';
    
    setTimeout(() => {
        resultDiv.innerHTML += '异步操作完成（1.5秒后）\n';
        resultDiv.innerHTML += '\n✅ 界面没有卡顿，用户体验更好！';
    }, 1500);
    
    resultDiv.innerHTML += '继续执行其他代码（不等待）\n';
    resultDiv.innerHTML += '异步执行结束\n';
    
    resultDiv.className = 'result loading';
}

// Promise演示
function createSuccessPromise() {
    updatePromiseStatus('pending', 'Promise创建中...');
    
    const promise = new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve('✅ 操作成功完成！');
        }, 1000);
    });
    
    promise
        .then(result => {
            updatePromiseStatus('fulfilled', result);
            showPromiseResult(result, 'success');
        })
        .catch(error => {
            updatePromiseStatus('rejected', error);
            showPromiseResult(error, 'error');
        });
}

function createErrorPromise() {
    updatePromiseStatus('pending', 'Promise创建中...');
    
    const promise = new Promise((resolve, reject) => {
        setTimeout(() => {
            reject('❌ 操作失败！');
        }, 1000);
    });
    
    promise
        .then(result => {
            updatePromiseStatus('fulfilled', result);
            showPromiseResult(result, 'success');
        })
        .catch(error => {
            updatePromiseStatus('rejected', error);
            showPromiseResult(error, 'error');
        });
}

function chainPromises() {
    const resultDiv = document.getElementById('promise-result');
    resultDiv.innerHTML = '<span class="spinner"></span>执行Promise链...';
    resultDiv.className = 'result loading';
    
    let num = 5;
    
    Promise.resolve(num)
        .then(n => {
            resultDiv.innerHTML += `第1步: ${n} × 2 = ${n * 2}\n`;
            return n * 2;
        })
        .then(n => {
            resultDiv.innerHTML += `第2步: ${n} + 10 = ${n + 10}\n`;
            return n + 10;
        })
        .then(n => {
            resultDiv.innerHTML += `第3步: ${n} ÷ 2 = ${n / 2}\n`;
            return n / 2;
        })
        .then(final => {
            resultDiv.innerHTML += `最终结果: ${final}`;
            resultDiv.className = 'result success';
        });
}

function updatePromiseStatus(status, message) {
    const statusSpan = document.getElementById('promise-status');
    const statusColors = {
        pending: '#ffc107',
        fulfilled: '#4caf50',
        rejected: '#f44336'
    };
    
    statusSpan.innerHTML = `<span class="status-indicator status-${status}"></span>${message}`;
    statusSpan.style.color = statusColors[status];
}

function showPromiseResult(message, type) {
    const resultDiv = document.getElementById('promise-result');
    resultDiv.textContent = message;
    resultDiv.className = `result ${type}`;
}

// Promise.all演示
function runPromiseAll() {
    const resultDiv = document.getElementById('promise-all-result');
    resultDiv.innerHTML = '<span class="spinner"></span>同时执行3个异步操作...';
    resultDiv.className = 'result loading';
    
    const p1 = createDelayedPromise('任务1', 1000);
    const p2 = createDelayedPromise('任务2', 1500);
    const p3 = createDelayedPromise('任务3', 800);
    
    const startTime = Date.now();
    
    Promise.all([p1, p2, p3])
        .then(results => {
            const duration = Date.now() - startTime;
            resultDiv.innerHTML = `✅ 所有任务完成！\n\n`;
            resultDiv.innerHTML += `结果: ${JSON.stringify(results, null, 2)}\n`;
            resultDiv.innerHTML += `\n总耗时: ${duration}ms（并行执行）`;
            resultDiv.className = 'result success';
        })
        .catch(error => {
            resultDiv.innerHTML = `❌ 某个任务失败: ${error}`;
            resultDiv.className = 'result error';
        });
}

function runPromiseRace() {
    const resultDiv = document.getElementById('promise-all-result');
    resultDiv.innerHTML = '<span class="spinner"></span>竞速执行...';
    resultDiv.className = 'result loading';
    
    const p1 = createDelayedPromise('慢任务', 2000);
    const p2 = createDelayedPromise('快任务', 500);
    const p3 = createDelayedPromise('中等任务', 1000);
    
    Promise.race([p1, p2, p3])
        .then(result => {
            resultDiv.innerHTML = `🏁 最快完成的: ${result}\n\n`;
            resultDiv.innerHTML += '其他任务仍在后台运行...';
            resultDiv.className = 'result success';
        });
}

function createDelayedPromise(name, delay) {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve(`${name} (耗时${delay}ms)`);
        }, delay);
    });
}

// async/await演示
async function runAsyncAwait() {
    const resultDiv = document.getElementById('async-result');
    resultDiv.innerHTML = '<span class="spinner"></span>执行中...';
    resultDiv.className = 'result loading';
    
    try {
        resultDiv.innerHTML = '开始执行...\n';
        
        const step1 = await delayedOperation('步骤1', 500);
        resultDiv.innerHTML += `✅ ${step1}\n`;
        
        const step2 = await delayedOperation('步骤2', 500);
        resultDiv.innerHTML += `✅ ${step2}\n`;
        
        const step3 = await delayedOperation('步骤3', 500);
        resultDiv.innerHTML += `✅ ${step3}\n`;
        
        resultDiv.innerHTML += '\n🎉 所有步骤完成！';
        resultDiv.className = 'result success';
    } catch (error) {
        resultDiv.innerHTML = `❌ 错误: ${error}`;
        resultDiv.className = 'result error';
    }
}

function delayedOperation(name, ms) {
    return new Promise(resolve => {
        setTimeout(() => resolve(`${name}完成`), ms);
    });
}

async function runSequential() {
    const resultDiv = document.getElementById('async-result');
    resultDiv.innerHTML = '<span class="spinner"></span>串行执行中...';
    resultDiv.className = 'result loading';
    
    const start = Date.now();
    
    const r1 = await fetchWithDelay('请求1', 800);
    const r2 = await fetchWithDelay('请求2', 600);
    const r3 = await fetchWithDelay('请求3', 700);
    
    const duration = Date.now() - start;
    
    resultDiv.innerHTML = `串行执行完成\n\n`;
    resultDiv.innerHTML += `${r1}\n${r2}\n${r3}\n\n`;
    resultDiv.innerHTML += `总耗时: ${duration}ms (800+600+700=2100ms)`;
    resultDiv.className = 'result success';
}

async function runParallel() {
    const resultDiv = document.getElementById('async-result');
    resultDiv.innerHTML = '<span class="spinner"></span>并行执行中...';
    resultDiv.className = 'result loading';
    
    const start = Date.now();
    
    const [r1, r2, r3] = await Promise.all([
        fetchWithDelay('请求1', 800),
        fetchWithDelay('请求2', 600),
        fetchWithDelay('请求3', 700)
    ]);
    
    const duration = Date.now() - start;
    
    resultDiv.innerHTML = `并行执行完成\n\n`;
    resultDiv.innerHTML += `${r1}\n${r2}\n${r3}\n\n`;
    resultDiv.innerHTML += `总耗时: ${duration}ms (取最大值800ms)`;
    resultDiv.innerHTML += `\n\n⚡ 并行比串行快 ${2100 - duration}ms！`;
    resultDiv.className = 'result success';
}

function fetchWithDelay(name, ms) {
    return new Promise(resolve => {
        setTimeout(() => resolve(`${name} (耗时${ms}ms)`), ms);
    });
}

// Fetch API演示
async function fetchUsers() {
    const resultDiv = document.getElementById('fetch-result');
    resultDiv.innerHTML = '<span class="spinner"></span>正在获取用户数据...';
    resultDiv.className = 'result loading';
    
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users?_limit=3');
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const users = await response.json();
        
        resultDiv.innerHTML = '<h3>用户列表</h3>';
        users.forEach(user => {
            resultDiv.innerHTML += `
                <div class="user-card">
                    <div class="user-avatar">${user.name.charAt(0)}</div>
                    <div>
                        <strong>${user.name}</strong><br>
                        <small>${user.email}</small><br>
                        <small>${user.company.name}</small>
                    </div>
                </div>
            `;
        });
        
        resultDiv.className = 'result success';
    } catch (error) {
        resultDiv.innerHTML = `❌ 获取失败: ${error.message}`;
        resultDiv.className = 'result error';
    }
}

async function fetchPosts() {
    const resultDiv = document.getElementById('fetch-result');
    resultDiv.innerHTML = '<span class="spinner"></span>正在获取文章数据...';
    resultDiv.className = 'result loading';
    
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=5');
        const posts = await response.json();
        
        resultDiv.innerHTML = '<h3>文章列表</h3>';
        posts.forEach(post => {
            resultDiv.innerHTML += `
                <div style="background: white; padding: 10px; margin: 10px 0; border-radius: 4px; border-left: 4px solid #667eea;">
                    <strong>${post.title}</strong><br>
                    <small style="color: #666;">${post.body.substring(0, 50)}...</small>
                </div>
            `;
        });
        
        resultDiv.className = 'result success';
    } catch (error) {
        resultDiv.innerHTML = `❌ 获取失败: ${error.message}`;
        resultDiv.className = 'result error';
    }
}

async function createPost() {
    const resultDiv = document.getElementById('fetch-result');
    resultDiv.innerHTML = '<span class="spinner"></span>正在创建文章...';
    resultDiv.className = 'result loading';
    
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                title: '新的文章标题',
                body: '这是文章内容...',
                userId: 1
            })
        });
        
        const newPost = await response.json();
        
        resultDiv.innerHTML = `
            <h3>✅ 文章创建成功！</h3>
            <div class="code-block">
                ${JSON.stringify(newPost, null, 2)}
            </div>
        `;
        resultDiv.className = 'result success';
    } catch (error) {
        resultDiv.innerHTML = `❌ 创建失败: ${error.message}`;
        resultDiv.className = 'result error';
    }
}

// 事件循环演示
function runEventLoop() {
    const resultDiv = document.getElementById('eventloop-result');
    resultDiv.innerHTML = '';
    
    // 添加输出函数
    function log(msg) {
        resultDiv.innerHTML += msg + '\n';
    }
    
    log('开始执行...\n');
    
    console.log('1');
    log('1️⃣ 同步代码: 1');
    
    setTimeout(() => {
        console.log('2');
        log('4️⃣ 宏任务(setTimeout): 2');
    }, 0);
    
    Promise.resolve().then(() => {
        console.log('3');
        log('3️⃣ 微任务(Promise): 3');
    });
    
    console.log('4');
    log('2️⃣ 同步代码: 4');
    
    log('\n执行顺序: 1 → 4 → 3 → 2');
    log('解释:');
    log('- 先执行所有同步代码 (1, 4)');
    log('- 然后执行所有微任务 (3)');
    log('- 最后执行宏任务 (2)');
}

function clearResult(id) {
    document.getElementById(id).innerHTML = '';
    document.getElementById(id).className = 'result';
}

// 页面加载完成提示
window.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 异步编程教程已加载完成！');
    console.log('💡 本章节包含:');
    console.log('  - 同步 vs 异步对比');
    console.log('  - Promise 基础与链式调用');
    console.log('  - Promise.all / Promise.race');
    console.log('  - async/await 语法');
    console.log('  - Fetch API 网络请求');
    console.log('  - 事件循环可视化');
});
