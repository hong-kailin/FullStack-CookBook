// ============================================
// 03-函数与作用域 - 交互式演示脚本
// ============================================

// ============================================
// 一、函数定义方式测试
// ============================================

function testFunctionDeclaration() {
    const resultDiv = document.getElementById('function-result');
    
    // 函数声明 - 可以在声明前调用（提升）
    try {
        const result = hoistedFunction("张三");
        resultDiv.innerHTML = `
            <strong>函数声明（Function Declaration）</strong><br><br>
            ✅ 函数提升成功！<br>
            在声明前调用: hoistedFunction("张三")<br>
            返回: "${result}"<br><br>
            <small>函数声明会被提升到作用域顶部</small>
        `;
        resultDiv.className = 'result success';
    } catch (e) {
        resultDiv.innerHTML = `❌ 错误: ${e.message}`;
        resultDiv.className = 'result error';
    }
}

// 函数声明（定义在调用之后）
function hoistedFunction(name) {
    return `Hello, ${name}! (来自函数声明)`;
}

function testFunctionExpression() {
    const resultDiv = document.getElementById('function-result');
    
    // 函数表达式 - 不能在定义前调用
    try {
        // 这行会报错
        const result = notHoisted("李四");
        resultDiv.innerHTML = `意外成功: ${result}`;
    } catch (e) {
        // 先定义
        const notHoisted = function(name) {
            return `Hello, ${name}! (来自函数表达式)`;
        };
        
        // 然后调用
        const result = notHoisted("李四");
        
        resultDiv.innerHTML = `
            <strong>函数表达式（Function Expression）</strong><br><br>
            ❌ 无法在定义前调用（没有函数提升）<br>
            ✅ 定义后调用: notHoisted("李四")<br>
            返回: "${result}"<br><br>
            <small>函数表达式必须先定义后使用</small>
        `;
        resultDiv.className = 'result success';
    }
}

function testArrowFunction() {
    const resultDiv = document.getElementById('function-result');
    
    // 箭头函数
    const arrowGreet = (name) => {
        return `Hello, ${name}! (来自箭头函数)`;
    };
    
    // 简写形式
    const arrowSquare = x => x * x;
    
    // 多个参数
    const arrowAdd = (a, b) => a + b;
    
    resultDiv.innerHTML = `
        <strong>箭头函数（Arrow Function）</strong><br><br>
        基础用法: ${arrowGreet("王五")}<br>
        单参数简写: arrowSquare(5) = ${arrowSquare(5)}<br>
        多参数: arrowAdd(3, 4) = ${arrowAdd(3, 4)}<br><br>
        <strong>注意事项：</strong><br>
        • 没有自己的 this<br>
        • 没有 arguments 对象<br>
        • 不能用作构造函数
    `;
    resultDiv.className = 'result success';
}

// ============================================
// 二、参数与返回值
// ============================================

function testDefaultParams() {
    const name = document.getElementById('default-name').value || "访客";
    const greeting = document.getElementById('default-greeting').value || "Hello";
    const resultDiv = document.getElementById('default-result');
    
    // 使用默认参数的函数
    function greet(name = "访客", greeting = "Hello") {
        return `${greeting}, ${name}!`;
    }
    
    const result = greet(
        document.getElementById('default-name').value || undefined,
        document.getElementById('default-greeting').value || undefined
    );
    
    resultDiv.innerHTML = `
        <strong>函数调用:</strong> greet("${name}", "${greeting}")<br>
        <strong>返回值:</strong> "${result}"<br><br>
        <small>代码: function greet(name = "访客", greeting = "Hello")</small>
    `;
}

function testRestParams() {
    const input = document.getElementById('rest-input').value;
    const resultDiv = document.getElementById('rest-result');
    
    // 解析输入
    const numbers = input.split(',').map(n => parseFloat(n.trim())).filter(n => !isNaN(n));
    
    // 使用剩余参数的函数
    function sum(...nums) {
        return nums.reduce((total, num) => total + num, 0);
    }
    
    const result = sum(...numbers);
    
    resultDiv.innerHTML = `
        <strong>输入:</strong> [${numbers.join(', ')}]<br>
        <strong>剩余参数:</strong> ...numbers<br>
        <strong>总和:</strong> ${result}<br><br>
        <small>代码: function sum(...numbers) { return numbers.reduce((a,b)=>a+b, 0); }</small>
    `;
}

// ============================================
// 三、作用域测试
// ============================================

function testScope() {
    const resultDiv = document.getElementById('scope-result');
    
    // 全局变量
    const globalVar = "全局变量";
    let result = [];
    
    result.push(`🌍 全局作用域: ${globalVar}`);
    
    function outerFunction() {
        // 函数作用域
        const outerVar = "外部函数变量";
        result.push(`📦 外部函数: 可以访问 ${globalVar}`);
        result.push(`📦 外部函数: 定义了 ${outerVar}`);
        
        if (true) {
            // 块级作用域
            const blockVar = "块级变量";
            let alsoBlock = "let变量";
            var notBlock = "var变量（不是块级）";
            
            result.push(`📋 块级作用域: 定义了 ${blockVar}`);
            result.push(`📋 块级作用域: 可以访问 ${outerVar} 和 ${globalVar}`);
        }
        
        // 块级变量不可访问
        // result.push(blockVar); // 会报错
        result.push(`📦 外部函数: 仍然可以访问 ${notBlock}（var不受块级限制）`);
        
        function innerFunction() {
            const innerVar = "内部函数变量";
            result.push(`🔒 内部函数: 可以访问所有外层变量`);
            result.push(`🔒 内部函数: ${globalVar}, ${outerVar}, ${innerVar}`);
        }
        
        innerFunction();
    }
    
    outerFunction();
    
    resultDiv.innerHTML = result.join('<br>');
}

// ============================================
// 四、闭包演示
// ============================================

// 创建计数器工厂
function createCounter() {
    let count = 0;
    
    return {
        increment: function() {
            count++;
            return count;
        },
        decrement: function() {
            count--;
            return count;
        },
        getCount: function() {
            return count;
        }
    };
}

// 创建两个独立的计数器
const counterA = createCounter();
const counterB = createCounter();

function updateCounterA() {
    document.getElementById('counter-a').textContent = counterA.getCount();
}

function updateCounterB() {
    document.getElementById('counter-b').textContent = counterB.getCount();
}

function incrementA() {
    counterA.increment();
    updateCounterA();
}

function decrementA() {
    counterA.decrement();
    updateCounterA();
}

function incrementB() {
    counterB.increment();
    updateCounterB();
}

function decrementB() {
    counterB.decrement();
    updateCounterB();
}

// 银行账户示例（私有变量）
function testBankAccount() {
    const resultDiv = document.getElementById('bank-result');
    
    function createBankAccount(initialBalance) {
        let balance = initialBalance;  // 私有变量
        
        return {
            deposit: function(amount) {
                if (amount > 0) {
                    balance += amount;
                    return `存入 $${amount}，余额: $${balance}`;
                }
                return "存款金额必须大于0";
            },
            withdraw: function(amount) {
                if (amount <= 0) return "取款金额必须大于0";
                if (amount > balance) return "余额不足";
                balance -= amount;
                return `取出 $${amount}，余额: $${balance}`;
            },
            getBalance: function() {
                return balance;
            }
        };
    }
    
    const account = createBankAccount(1000);
    
    let output = [];
    output.push(`初始余额: $${account.getBalance()}`);
    output.push(account.deposit(500));
    output.push(account.withdraw(200));
    output.push(account.withdraw(2000));  // 余额不足
    output.push(`最终余额: $${account.getBalance()}`);
    output.push("<br>💡 注意：无法直接访问 balance 变量，只能通过方法操作");
    
    resultDiv.innerHTML = output.join('<br>');
}

// ============================================
// 五、IIFE 演示
// ============================================

function testIIFE() {
    const resultDiv = document.getElementById('iife-result');
    
    let output = [];
    
    // 基本 IIFE
    (function() {
        output.push("✅ 基本 IIFE 执行了！");
    })();
    
    // 带参数的 IIFE
    (function(name) {
        output.push(`✅ 带参数的 IIFE: 你好, ${name}！`);
    })("张三");
    
    // 返回值的 IIFE
    const result = (function(a, b) {
        return a + b;
    })(5, 3);
    output.push(`✅ 返回值的 IIFE: 5 + 3 = ${result}`);
    
    // 创建私有作用域
    const module = (function() {
        const privateVar = "私有变量";
        
        return {
            publicMethod: function() {
                return `访问: ${privateVar}`;
            }
        };
    })();
    
    output.push(`✅ 模块化 IIFE: ${module.publicMethod()}`);
    output.push("❌ 无法访问: module.privateVar（undefined）");
    
    resultDiv.innerHTML = output.join('<br>');
}

// ============================================
// 六、函数工厂
// ============================================

function createMultiplier() {
    const factor = parseFloat(document.getElementById('multiplier-input').value) || 1;
    const number = parseFloat(document.getElementById('number-input').value) || 0;
    const resultDiv = document.getElementById('multiplier-result');
    
    // 函数工厂
    function makeMultiplier(multiplier) {
        return function(number) {
            return number * multiplier;
        };
    }
    
    // 创建特定的乘法器
    const double = makeMultiplier(2);
    const triple = makeMultiplier(3);
    const custom = makeMultiplier(factor);
    
    const result = custom(number);
    
    resultDiv.innerHTML = `
        <strong>函数工厂演示</strong><br><br>
        创建了倍数 ${factor} 的乘法器<br>
        ${factor} × ${number} = ${result}<br><br>
        <strong>其他示例：</strong><br>
        double(${number}) = ${double(number)}<br>
        triple(${number}) = ${triple(number)}<br><br>
        <small>每个乘法器都通过闭包记住了自己的倍数</small>
    `;
}

// ============================================
// 页面加载时初始化
// ============================================

window.onload = function() {
    updateCounterA();
    updateCounterB();
};