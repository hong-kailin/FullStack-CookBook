// ============================================
// 02-运算符与控制流 - 交互式演示脚本
// ============================================

// ============================================
// 一、算术运算符演示
// ============================================

function showOperatorDemo(operator) {
    document.getElementById('operator').value = operator;
    calculate();
}

function calculate() {
    const num1 = parseFloat(document.getElementById('num1').value);
    const num2 = parseFloat(document.getElementById('num2').value);
    const operator = document.getElementById('operator').value;
    const resultDiv = document.getElementById('calc-result');
    
    if (isNaN(num1) || isNaN(num2)) {
        resultDiv.innerHTML = '❌ 请输入有效的数字';
        resultDiv.className = 'result error';
        return;
    }
    
    let result;
    let explanation = '';
    
    switch(operator) {
        case '+':
            result = num1 + num2;
            explanation = `${num1} + ${num2} = ${result}`;
            break;
        case '-':
            result = num1 - num2;
            explanation = `${num1} - ${num2} = ${result}`;
            break;
        case '*':
            result = num1 * num2;
            explanation = `${num1} × ${num2} = ${result}`;
            break;
        case '/':
            if (num2 === 0) {
                resultDiv.innerHTML = '❌ 错误：不能除以0';
                resultDiv.className = 'result error';
                return;
            }
            result = num1 / num2;
            explanation = `${num1} ÷ ${num2} = ${result}`;
            break;
        case '%':
            result = num1 % num2;
            explanation = `${num1} % ${num2} = ${result}（${num1}除以${num2}的余数）`;
            break;
        case '**':
            result = num1 ** num2;
            explanation = `${num1}的${num2}次方 = ${result}`;
            break;
    }
    
    resultDiv.innerHTML = `<strong>${explanation}</strong>`;
    resultDiv.className = 'result success';
}

function showFloatPrecision() {
    const resultDiv = document.getElementById('float-result');
    const sum = 0.1 + 0.2;
    const isEqual = sum === 0.3;
    const fixed = (0.1 + 0.2).toFixed(1);
    
    resultDiv.innerHTML = `
        <strong>0.1 + 0.2 = ${sum}</strong><br><br>
        <span style="color: #c62828;">❌ 0.1 + 0.2 === 0.3 的结果是: ${isEqual}</span><br><br>
        <strong>解决方案：</strong><br>
        1. 使用 toFixed(): ${fixed}<br>
        2. 使用整数运算: (0.1 * 10 + 0.2 * 10) / 10 = ${(0.1 * 10 + 0.2 * 10) / 10}<br>
        3. 使用 Number.EPSILON: Math.abs(0.1 + 0.2 - 0.3) < Number.EPSILON = ${Math.abs(0.1 + 0.2 - 0.3) < Number.EPSILON}
    `;
    resultDiv.className = 'result info';
}

// ============================================
// 二、比较运算符演示
// ============================================

function compare() {
    const val1 = document.getElementById('comp1').value;
    const val2 = document.getElementById('comp2').value;
    const operator = document.getElementById('compOperator').value;
    const resultDiv = document.getElementById('compare-result');
    
    let result;
    let explanation = '';
    
    switch(operator) {
        case '===':
            result = val1 === val2;
            explanation = `"${val1}" === "${val2}"`;
            break;
        case '==':
            result = val1 == val2;
            explanation = `"${val1}" == "${val2}"`;
            break;
        case '!==':
            result = val1 !== val2;
            explanation = `"${val1}" !== "${val2}"`;
            break;
        case '!=':
            result = val1 != val2;
            explanation = `"${val1}" != "${val2}"`;
            break;
    }
    
    const type1 = val1 === '' ? 'empty string' : typeof (val1 === 'true' || val1 === 'false' ? val1 === 'true' : (isNaN(Number(val1)) ? val1 : Number(val1)));
    const type2 = val2 === '' ? 'empty string' : typeof (val2 === 'true' || val2 === 'false' ? val2 === 'true' : (isNaN(Number(val2)) ? val2 : Number(val2)));
    
    resultDiv.innerHTML = `
        <strong>${explanation}</strong><br><br>
        结果: <span style="font-size: 1.2em; color: ${result ? '#2e7d32' : '#c62828'};">${result}</span><br>
        值1类型: ${type1}, 值2类型: ${type2}
    `;
    resultDiv.className = result ? 'result success' : 'result info';
}

function runComparisonExamples() {
    const resultDiv = document.getElementById('comparison-examples');
    
    const examples = [
        { code: '5 == "5"', result: 5 == "5" },
        { code: '5 === "5"', result: 5 === "5" },
        { code: '0 == false', result: 0 == false },
        { code: '0 === false', result: 0 === false },
        { code: 'null == undefined', result: null == undefined },
        { code: 'null === undefined', result: null === undefined },
        { code: '"" == false', result: "" == false },
        { code: '"" === false', result: "" === false }
    ];
    
    let html = '<strong>运行结果：</strong><br>';
    examples.forEach(ex => {
        html += `${ex.code} → <span style="color: ${ex.result ? '#2e7d32' : '#c62828'};">${ex.result}</span><br>`;
    });
    
    html += '<br>💡 <strong>建议：</strong>始终使用 === 和 !== 进行比较，避免意外的类型转换';
    
    resultDiv.innerHTML = html;
    resultDiv.className = 'result info';
}

// ============================================
// 三、逻辑运算符演示
// ============================================

function testAnd() {
    const a = document.getElementById('and1').checked;
    const b = document.getElementById('and2').checked;
    const result = a && b;
    const resultDiv = document.getElementById('and-result');
    
    resultDiv.innerHTML = `
        <strong>${a} && ${b} = ${result}</strong><br><br>
        ${a ? '✅ 条件A为真' : '❌ 条件A为假'}<br>
        ${b ? '✅ 条件B为真' : '❌ 条件B为假'}<br>
        <strong>结果: ${result ? '✅ 两者都为真' : '❌ 至少一个为假'}</strong>
    `;
    resultDiv.className = result ? 'result success' : 'result error';
}

function testOr() {
    const a = document.getElementById('or1').checked;
    const b = document.getElementById('or2').checked;
    const result = a || b;
    const resultDiv = document.getElementById('or-result');
    
    resultDiv.innerHTML = `
        <strong>${a} || ${b} = ${result}</strong><br><br>
        ${a ? '✅ 条件A为真' : '❌ 条件A为假'}<br>
        ${b ? '✅ 条件B为真' : '❌ 条件B为假'}<br>
        <strong>结果: ${result ? '✅ 至少一个为真' : '❌ 两者都为假'}</strong>
    `;
    resultDiv.className = result ? 'result success' : 'result error';
}

function testShortCircuit() {
    const input = document.getElementById('username').value;
    const resultDiv = document.getElementById('short-result');
    
    // 使用 || 短路求值
    const username = input || "匿名用户";
    
    // 使用 ?? 空值合并
    const displayName = input ?? "未设置名称";
    
    resultDiv.innerHTML = `
        <strong>输入值: "${input}"</strong><br><br>
        使用 || (逻辑或): "${username}"<br>
        <small>${input ? '输入不为空，使用输入值' : '输入为空（falsy），使用默认值'}</small><br><br>
        使用 ?? (空值合并): "${displayName}"<br>
        <small>${input !== null && input !== undefined ? '输入不为null/undefined，使用输入值' : '输入为null/undefined，使用默认值'}</small><br><br>
        💡 注意: ?? 只在 null 或 undefined 时使用默认值，而 || 在所有 falsy 值时都会使用默认值
    `;
    resultDiv.className = 'result info';
}

// ============================================
// 四、条件语句演示
// ============================================

function showTab(tabId) {
    // 隐藏所有tab内容
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active');
    });
    
    // 移除所有tab的active类
    document.querySelectorAll('.tab').forEach(tab => {
        tab.classList.remove('active');
    });
    
    // 显示选中的tab内容
    document.getElementById(tabId).classList.add('active');
    
    // 添加active类到当前tab按钮
    event.target.classList.add('active');
}

function gradeScore() {
    const score = parseFloat(document.getElementById('score').value);
    const resultDiv = document.getElementById('grade-result');
    
    if (isNaN(score) || score < 0 || score > 100) {
        resultDiv.innerHTML = '❌ 请输入0-100之间的有效成绩';
        resultDiv.className = 'result error';
        return;
    }
    
    let grade;
    let emoji;
    let color;
    
    if (score >= 90) {
        grade = '优秀';
        emoji = '🏆';
        color = '#2e7d32';
    } else if (score >= 80) {
        grade = '良好';
        emoji = '👍';
        color = '#1565c0';
    } else if (score >= 70) {
        grade = '中等';
        emoji = '👌';
        color = '#f57c00';
    } else if (score >= 60) {
        grade = '及格';
        emoji = '✅';
        color = '#7cb342';
    } else {
        grade = '不及格';
        emoji = '💪';
        color = '#c62828';
    }
    
    resultDiv.innerHTML = `
        <strong style="font-size: 1.5em; color: ${color};">${emoji} ${grade}</strong><br>
        <div class="progress-bar">
            <div class="progress-fill" style="width: ${score}%;">${score}分</div>
        </div>
    `;
    resultDiv.className = 'result info';
}

function checkDay() {
    const day = parseInt(document.getElementById('day-select').value);
    const resultDiv = document.getElementById('day-result');
    
    let dayName;
    let emoji;
    let isWeekend = false;
    
    switch(day) {
        case 0:
            dayName = '星期日';
            emoji = '😴';
            isWeekend = true;
            break;
        case 1:
            dayName = '星期一';
            emoji = '💼';
            break;
        case 2:
            dayName = '星期二';
            emoji = '📊';
            break;
        case 3:
            dayName = '星期三';
            emoji = '🐫';
            break;
        case 4:
            dayName = '星期四';
            emoji = '📈';
            break;
        case 5:
            dayName = '星期五';
            emoji = '🎉';
            break;
        case 6:
            dayName = '星期六';
            emoji = '🎮';
            isWeekend = true;
            break;
    }
    
    const message = isWeekend ? '周末愉快！' : '工作日加油！';
    
    resultDiv.innerHTML = `
        <strong style="font-size: 1.5em;">${emoji} ${dayName}</strong><br>
        <span style="color: ${isWeekend ? '#2e7d32' : '#1565c0'};">${message}</span><br><br>
        <small>💡 switch语句使用 === 进行严格比较</small>
    `;
    resultDiv.className = 'result info';
}

function useToday() {
    const today = new Date().getDay();
    document.getElementById('day-select').value = today;
    checkDay();
}

function checkAge() {
    const age = parseInt(document.getElementById('age').value);
    const resultDiv = document.getElementById('age-result');
    
    if (isNaN(age) || age < 0 || age > 150) {
        resultDiv.innerHTML = '❌ 请输入有效的年龄（0-150）';
        resultDiv.className = 'result error';
        return;
    }
    
    // 使用三元运算符
    const status = age >= 18 ? '成年' : '未成年';
    const canVote = age >= 18 ? '可以投票' : '不能投票';
    const canDrink = age >= 21 ? '可以饮酒（美国）' : '不能饮酒（美国）';
    
    resultDiv.innerHTML = `
        <strong>年龄: ${age}岁</strong><br><br>
        状态: <span style="color: ${age >= 18 ? '#2e7d32' : '#f57c00'};">${status}</span><br>
        投票权: ${canVote}<br>
        饮酒权（美国）: ${canDrink}<br><br>
        <small>💡 代码: const status = age >= 18 ? "成年" : "未成年";</small>
    `;
    resultDiv.className = 'result info';
}

// ============================================
// 五、循环语句演示
// ============================================

function runForLoop() {
    const count = parseInt(document.getElementById('for-count').value);
    const outputDiv = document.getElementById('for-output');
    
    let output = '<strong>for 循环结果：</strong><br>';
    output += '<code>for (let i = 0; i < ' + count + '; i++)</code><br><br>';
    
    for (let i = 0; i < count; i++) {
        output += `第 ${i + 1} 次迭代: i = ${i}<br>`;
    }
    
    output += '<br>✅ 循环结束';
    outputDiv.innerHTML = output;
}

function runWhileLoop() {
    const count = parseInt(document.getElementById('while-count').value);
    const outputDiv = document.getElementById('while-output');
    
    let output = '<strong>while 循环结果：</strong><br>';
    output += '<code>while (i < ' + count + ')</code><br><br>';
    
    let i = 0;
    while (i < count) {
        output += `第 ${i + 1} 次迭代: i = ${i}<br>`;
        i++;
    }
    
    output += '<br>✅ 循环结束（条件不满足时退出）';
    outputDiv.innerHTML = output;
}

function runDoWhileLoop() {
    const count = parseInt(document.getElementById('dowhile-count').value);
    const outputDiv = document.getElementById('dowhile-output');
    
    let output = '<strong>do...while 循环结果：</strong><br>';
    output += '<code>do { ... } while (i < ' + count + ')</code><br><br>';
    
    let i = 0;
    let iterations = 0;
    do {
        iterations++;
        output += `第 ${iterations} 次迭代: i = ${i}<br>`;
        i++;
        if (iterations > 20) {
            output += '<br>⚠️ 达到最大迭代次数，强制退出';
            break;
        }
    } while (i < count);
    
    output += '<br>✅ 循环结束（注意：do...while 至少执行一次）';
    outputDiv.innerHTML = output;
}

function printStars() {
    const rows = parseInt(document.getElementById('star-rows').value);
    const type = document.getElementById('star-type').value;
    const outputDiv = document.getElementById('star-output');
    
    let pattern = '';
    
    switch(type) {
        case 'triangle':
            for (let i = 1; i <= rows; i++) {
                pattern += '*'.repeat(i) + '\n';
            }
            break;
        case 'diamond':
            // 上半部分
            for (let i = 1; i <= rows; i++) {
                pattern += ' '.repeat(rows - i) + '*'.repeat(2 * i - 1) + '\n';
            }
            // 下半部分
            for (let i = rows - 1; i >= 1; i--) {
                pattern += ' '.repeat(rows - i) + '*'.repeat(2 * i - 1) + '\n';
            }
            break;
        case 'square':
            for (let i = 1; i <= rows; i++) {
                pattern += '* '.repeat(rows) + '\n';
            }
            break;
    }
    
    outputDiv.textContent = pattern;
}

// ============================================
// 六、九九乘法表
// ============================================

function generateMultiplicationTable() {
    const tableDiv = document.getElementById('multiplication-table');
    
    // 清空现有内容
    tableDiv.innerHTML = '';
    
    // 添加表头
    for (let i = 0; i <= 9; i++) {
        const cell = document.createElement('div');
        cell.className = 'cell header';
        cell.textContent = i === 0 ? '×' : i;
        tableDiv.appendChild(cell);
    }
    
    // 生成乘法表
    for (let i = 1; i <= 9; i++) {
        // 行头
        const rowHeader = document.createElement('div');
        rowHeader.className = 'cell header';
        rowHeader.textContent = i;
        tableDiv.appendChild(rowHeader);
        
        // 乘法结果
        for (let j = 1; j <= 9; j++) {
            const cell = document.createElement('div');
            cell.className = 'cell';
            cell.textContent = i * j;
            cell.style.backgroundColor = i === j ? '#667eea' : '#f8f9fa';
            cell.style.color = i === j ? 'white' : '#333';
            tableDiv.appendChild(cell);
        }
    }
}

// ============================================
// 七、猜数字游戏
// ============================================

let targetNumber;
let guessAttempts;
let guessHistory;

function initGame() {
    targetNumber = Math.floor(Math.random() * 100) + 1;
    guessAttempts = 0;
    guessHistory = [];
    document.getElementById('attempts').textContent = '0';
    document.getElementById('game-hint').style.display = 'none';
    document.getElementById('guess-history').innerHTML = '';
    document.getElementById('guess-input').value = '';
    document.getElementById('guess-input').disabled = false;
    console.log('游戏初始化，目标数字：', targetNumber); // 调试用
}

function makeGuess() {
    const input = document.getElementById('guess-input');
    const guess = parseInt(input.value);
    const hintDiv = document.getElementById('game-hint');
    const attemptsSpan = document.getElementById('attempts');
    const historyDiv = document.getElementById('guess-history');
    
    if (isNaN(guess) || guess < 1 || guess > 100) {
        hintDiv.innerHTML = '⚠️ 请输入1-100之间的数字';
        hintDiv.className = 'hint';
        hintDiv.style.display = 'block';
        return;
    }
    
    guessAttempts++;
    attemptsSpan.textContent = guessAttempts;
    guessHistory.push(guess);
    
    if (guess < targetNumber) {
        hintDiv.innerHTML = `📈 ${guess} 太小了！再大一点`;
        hintDiv.className = 'hint too-low';
    } else if (guess > targetNumber) {
        hintDiv.innerHTML = `📉 ${guess} 太大了！再小一点`;
        hintDiv.className = 'hint too-high';
    } else {
        hintDiv.innerHTML = `🎉 恭喜你！用了 ${guessAttempts} 次猜对了！<br>目标数字就是 ${targetNumber}`;
        hintDiv.className = 'hint correct';
        input.disabled = true;
    }
    
    hintDiv.style.display = 'block';
    
    // 更新历史记录
    historyDiv.innerHTML = '<strong>猜测历史：</strong> ' + guessHistory.join(' → ');
    
    input.value = '';
    input.focus();
}

function resetGame() {
    initGame();
    document.getElementById('game-hint').innerHTML = '🎮 游戏重新开始！';
    document.getElementById('game-hint').className = 'hint';
    document.getElementById('game-hint').style.display = 'block';
}

// ============================================
// 八、运算符优先级测试
// ============================================

function testPrecedence() {
    const resultDiv = document.getElementById('precedence-result');
    
    const expressions = [
        { code: '1 + 2 * 3', result: 1 + 2 * 3, explanation: '先乘后加: 1 + (2*3) = 7' },
        { code: '(1 + 2) * 3', result: (1 + 2) * 3, explanation: '括号改变优先级: 3 * 3 = 9' },
        { code: '5 > 3 && 3 > 1', result: 5 > 3 && 3 > 1, explanation: '先比较后逻辑与: true && true = true' },
        { code: '5 > 3 || 3 > 5 && 2 > 1', result: 5 > 3 || 3 > 5 && 2 > 1, explanation: '&& 优先级高于 ||: true || (false && true) = true' },
        { code: '10 - 5 + 3', result: 10 - 5 + 3, explanation: '从左到右: (10-5) + 3 = 8' },
        { code: '2 ** 3 ** 2', result: 2 ** 3 ** 2, explanation: '从右到左: 2 ** (3**2) = 2 ** 9 = 512' }
    ];
    
    let html = '<strong>优先级测试结果：</strong><br><br>';
    expressions.forEach((exp, index) => {
        html += `<strong>${index + 1}. ${exp.code}</strong><br>`;
        html += `结果: <span style="color: #2e7d32; font-size: 1.2em;">${exp.result}</span><br>`;
        html += `<small>${exp.explanation}</small><br><br>`;
    });
    
    html += '💡 <strong>建议：</strong>使用括号明确优先级，使代码更易读';
    
    resultDiv.innerHTML = html;
    resultDiv.className = 'result info';
}

// ============================================
// 页面加载时初始化
// ============================================

window.onload = function() {
    initGame();
    
    // 添加回车键支持
    document.getElementById('guess-input').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            makeGuess();
        }
    });
    
    // 自动运行一些演示
    calculate();
    generateMultiplicationTable();
};