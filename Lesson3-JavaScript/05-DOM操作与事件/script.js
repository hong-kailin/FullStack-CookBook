// ============================================
// 05-DOM操作与事件 - 交互式演示脚本
// ============================================

// 元素选择演示
function selectById() {
    const element = document.getElementById('demo-target');
    showSelectResult(`✅ 通过 getElementById 选择:<br>元素内容: "${element.textContent}"<br>元素ID: ${element.id}`);
}

function selectByQuery() {
    const element = document.querySelector('#demo-target');
    showSelectResult(`✅ 通过 querySelector 选择:<br>元素标签: ${element.tagName}<br>类名: ${element.className}`);
}

function changeContent() {
    const element = document.getElementById('demo-target');
    const messages = ['内容已修改！', 'Hello World!', 'JavaScript 很棒！', 'DOM 操作很简单'];
    const randomMsg = messages[Math.floor(Math.random() * messages.length)];
    element.innerHTML = `<strong>${randomMsg}</strong>`;
    showSelectResult(`✅ 内容已修改为: "${randomMsg}"`);
}

function changeStyle() {
    const element = document.getElementById('demo-target');
    const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#ffeaa7'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    element.style.backgroundColor = randomColor;
    element.style.color = 'white';
    element.style.transform = 'scale(1.05)';
    setTimeout(() => {
        element.style.transform = 'scale(1)';
    }, 200);
    showSelectResult(`✅ 样式已修改:<br>背景色: ${randomColor}<br>文字颜色: white`);
}

function showSelectResult(message) {
    document.getElementById('select-result').innerHTML = message;
}

// 事件监听演示
const clickBtn = document.getElementById('click-btn');
const hoverBtn = document.getElementById('hover-btn');
const inputDemo = document.getElementById('input-demo');
const eventLog = document.getElementById('event-log');

function logEvent(message) {
    const time = new Date().toLocaleTimeString();
    eventLog.innerHTML += `[${time}] ${message}\n`;
    eventLog.scrollTop = eventLog.scrollHeight;
}

function clearEventLog() {
    eventLog.innerHTML = '';
}

// 点击事件
clickBtn.addEventListener('click', function(e) {
    logEvent(`🖱️ 点击事件 - 目标: ${e.target.textContent}`);
});

// 鼠标事件
hoverBtn.addEventListener('mouseenter', function() {
    logEvent('👆 鼠标进入');
    this.style.background = 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)';
});

hoverBtn.addEventListener('mouseleave', function() {
    logEvent('👇 鼠标离开');
    this.style.background = '';
});

// 输入事件
inputDemo.addEventListener('input', function(e) {
    logEvent(`⌨️ 输入: "${e.target.value}"`);
});

inputDemo.addEventListener('focus', function() {
    logEvent('🎯 获得焦点');
});

inputDemo.addEventListener('blur', function() {
    logEvent('😴 失去焦点');
});

inputDemo.addEventListener('keydown', function(e) {
    logEvent(`🔑 按下键盘: ${e.key}`);
});

// 事件委托 - 待办列表
const todoList = document.getElementById('todo-list');

// 使用事件委托处理点击
todoList.addEventListener('click', function(e) {
    if (e.target.tagName === 'LI' || e.target.classList.contains('todo-item')) {
        const item = e.target.tagName === 'LI' ? e.target : e.target.closest('li');
        item.classList.toggle('completed');
        logEvent(`✅ 切换任务状态: "${item.firstChild.textContent.trim()}"`);
    }
});

function addTask() {
    const input = document.getElementById('new-task');
    const taskText = input.value.trim();
    
    if (taskText === '') {
        alert('请输入任务内容！');
        return;
    }
    
    const li = document.createElement('li');
    li.className = 'todo-item';
    li.innerHTML = `${taskText} <button onclick="deleteTask(this)">删除</button>`;
    todoList.appendChild(li);
    
    input.value = '';
    logEvent(`➕ 添加新任务: "${taskText}"`);
}

function deleteTask(btn) {
    const li = btn.parentElement;
    const taskText = li.firstChild.textContent.trim();
    li.remove();
    logEvent(`🗑️ 删除任务: "${taskText}"`);
}

// 动态创建元素
let elementCount = 0;

function createElement() {
    elementCount++;
    const container = document.getElementById('dynamic-container');
    
    const div = document.createElement('div');
    div.className = 'target-element';
    div.style.margin = '5px';
    div.style.display = 'inline-block';
    div.style.width = '100px';
    div.style.height = '100px';
    div.style.background = `hsl(${Math.random() * 360}, 70%, 60%)`;
    div.textContent = `#${elementCount}`;
    div.style.color = 'white';
    div.style.fontWeight = 'bold';
    div.style.display = 'inline-flex';
    div.style.alignItems = 'center';
    div.style.justifyContent = 'center';
    
    // 添加点击删除功能
    div.addEventListener('click', function() {
        this.style.transform = 'scale(0)';
        setTimeout(() => this.remove(), 200);
        logEvent(`🗑️ 删除动态元素 #${this.textContent}`);
    });
    
    container.appendChild(div);
    
    // 添加动画效果
    div.style.transform = 'scale(0)';
    setTimeout(() => {
        div.style.transform = 'scale(1)';
    }, 10);
    
    logEvent(`✨ 创建新元素 #${elementCount}`);
}

function removeLast() {
    const container = document.getElementById('dynamic-container');
    const lastChild = container.lastElementChild;
    if (lastChild) {
        lastChild.style.transform = 'scale(0)';
        setTimeout(() => {
            lastChild.remove();
            logEvent('🗑️ 删除最后一个元素');
        }, 200);
    }
}

function clearAll() {
    const container = document.getElementById('dynamic-container');
    container.innerHTML = '';
    elementCount = 0;
    logEvent('🧹 清空所有元素');
}

// 拖拽演示
const dragBox = document.getElementById('drag-box');
const dragInfo = document.getElementById('drag-info');

let isDragging = false;
let startX, startY, initialLeft, initialTop;

dragBox.addEventListener('mousedown', function(e) {
    isDragging = true;
    startX = e.clientX;
    startY = e.clientY;
    initialLeft = dragBox.offsetLeft;
    initialTop = dragBox.offsetTop;
    dragBox.style.cursor = 'grabbing';
    logEvent('🖐️ 开始拖拽');
});

document.addEventListener('mousemove', function(e) {
    if (!isDragging) return;
    
    const deltaX = e.clientX - startX;
    const deltaY = e.clientY - startY;
    
    dragBox.style.left = (initialLeft + deltaX) + 'px';
    dragBox.style.top = (initialTop + deltaY) + 'px';
    
    dragInfo.textContent = `位置: (${dragBox.offsetLeft}, ${dragBox.offsetTop})`;
});

document.addEventListener('mouseup', function() {
    if (isDragging) {
        isDragging = false;
        dragBox.style.cursor = 'grab';
        logEvent('✋ 结束拖拽');
    }
});

// 页面加载完成提示
window.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 DOM操作与事件教程已加载完成！');
    console.log('💡 提示: 打开浏览器控制台(F12)查看更多信息');
});

// 键盘快捷键
document.addEventListener('keydown', function(e) {
    // Ctrl/Cmd + Shift + C: 清空日志
    if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'C') {
        e.preventDefault();
        clearEventLog();
        console.log('日志已清空');
    }
});
