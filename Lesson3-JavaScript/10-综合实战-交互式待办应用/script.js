// ============================================
// 待办事项应用 - 综合实战
// ============================================

/**
 * Todo类 - 单个待办事项的模型
 */
class Todo {
    constructor(text, priority = 'medium') {
        this.id = Date.now().toString(36) + Math.random().toString(36).substr(2);
        this.text = text;
        this.completed = false;
        this.priority = priority;
        this.createdAt = new Date();
        this.updatedAt = new Date();
    }
}

/**
 * TodoApp类 - 应用主类
 */
class TodoApp {
    constructor() {
        this.todos = [];
        this.filter = 'all'; // all, active, completed
        this.editingId = null;
        
        // DOM元素
        this.todoInput = document.getElementById('todo-input');
        this.addBtn = document.getElementById('add-btn');
        this.todoList = document.getElementById('todo-list');
        this.emptyState = document.getElementById('empty-state');
        this.filterBtns = document.querySelectorAll('.filter-btn');
        this.clearCompletedBtn = document.getElementById('clear-completed');
        this.exportBtn = document.getElementById('export-btn');
        
        // 统计元素
        this.totalCount = document.getElementById('total-count');
        this.activeCount = document.getElementById('active-count');
        this.completedCount = document.getElementById('completed-count');
        
        // 编辑模态框
        this.editModal = document.getElementById('edit-modal');
        this.editInput = document.getElementById('edit-input');
        this.saveEditBtn = document.getElementById('save-edit');
        this.cancelEditBtn = document.getElementById('cancel-edit');
        
        this.init();
    }
    
    /**
     * 初始化应用
     */
    init() {
        this.loadFromStorage();
        this.bindEvents();
        this.render();
        this.updateStats();
        
        // 聚焦输入框
        this.todoInput.focus();
        
        console.log('📝 待办应用已初始化');
        console.log(`当前待办数: ${this.todos.length}`);
    }
    
    /**
     * 绑定事件
     */
    bindEvents() {
        // 添加待办
        this.addBtn.addEventListener('click', () => this.handleAdd());
        this.todoInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.handleAdd();
        });
        
        // 筛选按钮
        this.filterBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.setFilter(e.target.dataset.filter);
            });
        });
        
        // 待办列表事件委托
        this.todoList.addEventListener('click', (e) => {
            const todoItem = e.target.closest('.todo-item');
            if (!todoItem) return;
            
            const id = todoItem.dataset.id;
            
            if (e.target.classList.contains('todo-checkbox') || 
                e.target.closest('.todo-checkbox')) {
                this.toggleTodo(id);
            } else if (e.target.classList.contains('delete-btn')) {
                this.deleteTodo(id);
            } else if (e.target.classList.contains('edit-btn')) {
                this.openEditModal(id);
            }
        });
        
        // 清除已完成
        this.clearCompletedBtn.addEventListener('click', () => {
            this.clearCompleted();
        });
        
        // 导出数据
        this.exportBtn.addEventListener('click', () => {
            this.exportData();
        });
        
        // 编辑模态框
        this.saveEditBtn.addEventListener('click', () => this.saveEdit());
        this.cancelEditBtn.addEventListener('click', () => this.closeEditModal());
        this.editInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.saveEdit();
        });
        
        // 点击模态框外部关闭
        this.editModal.addEventListener('click', (e) => {
            if (e.target === this.editModal) this.closeEditModal();
        });
        
        // 键盘快捷键
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.editModal.classList.contains('show')) {
                this.closeEditModal();
            }
        });
    }
    
    /**
     * 处理添加待办
     */
    handleAdd() {
        const text = this.todoInput.value.trim();
        
        if (!text) {
            this.showNotification('请输入待办内容', 'warning');
            return;
        }
        
        this.addTodo(text);
        this.todoInput.value = '';
        this.todoInput.focus();
        this.showNotification('待办已添加', 'success');
    }
    
    /**
     * 添加待办
     */
    addTodo(text) {
        const todo = new Todo(text);
        this.todos.unshift(todo);
        this.saveToStorage();
        this.render();
        this.updateStats();
    }
    
    /**
     * 切换完成状态
     */
    toggleTodo(id) {
        const todo = this.todos.find(t => t.id === id);
        if (todo) {
            todo.completed = !todo.completed;
            todo.updatedAt = new Date();
            this.saveToStorage();
            this.render();
            this.updateStats();
            
            const message = todo.completed ? '待办已完成' : '待办标记为未完成';
            this.showNotification(message, 'success');
        }
    }
    
    /**
     * 删除待办
     */
    deleteTodo(id) {
        const todoElement = document.querySelector(`[data-id="${id}"]`);
        if (todoElement) {
            todoElement.classList.add('deleting');
            
            setTimeout(() => {
                this.todos = this.todos.filter(t => t.id !== id);
                this.saveToStorage();
                this.render();
                this.updateStats();
                this.showNotification('待办已删除', 'info');
            }, 300);
        }
    }
    
    /**
     * 打开编辑模态框
     */
    openEditModal(id) {
        const todo = this.todos.find(t => t.id === id);
        if (!todo) return;
        
        this.editingId = id;
        this.editInput.value = todo.text;
        this.editModal.classList.add('show');
        this.editInput.focus();
        this.editInput.select();
    }
    
    /**
     * 保存编辑
     */
    saveEdit() {
        const newText = this.editInput.value.trim();
        
        if (!newText) {
            this.showNotification('待办内容不能为空', 'warning');
            return;
        }
        
        const todo = this.todos.find(t => t.id === this.editingId);
        if (todo) {
            todo.text = newText;
            todo.updatedAt = new Date();
            this.saveToStorage();
            this.render();
            this.closeEditModal();
            this.showNotification('待办已更新', 'success');
        }
    }
    
    /**
     * 关闭编辑模态框
     */
    closeEditModal() {
        this.editModal.classList.remove('show');
        this.editingId = null;
    }
    
    /**
     * 设置筛选器
     */
    setFilter(filter) {
        this.filter = filter;
        
        // 更新按钮状态
        this.filterBtns.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.filter === filter);
        });
        
        this.render();
    }
    
    /**
     * 获取筛选后的待办列表
     */
    getFilteredTodos() {
        switch (this.filter) {
            case 'active':
                return this.todos.filter(t => !t.completed);
            case 'completed':
                return this.todos.filter(t => t.completed);
            default:
                return this.todos;
        }
    }
    
    /**
     * 清除已完成
     */
    clearCompleted() {
        const completedCount = this.todos.filter(t => t.completed).length;
        
        if (completedCount === 0) {
            this.showNotification('没有已完成的待办', 'info');
            return;
        }
        
        this.todos = this.todos.filter(t => !t.completed);
        this.saveToStorage();
        this.render();
        this.updateStats();
        this.showNotification(`已清除 ${completedCount} 个已完成待办`, 'success');
    }
    
    /**
     * 导出数据
     */
    exportData() {
        if (this.todos.length === 0) {
            this.showNotification('没有待办可以导出', 'warning');
            return;
        }
        
        const data = {
            todos: this.todos,
            exportDate: new Date().toISOString(),
            total: this.todos.length,
            completed: this.todos.filter(t => t.completed).length
        };
        
        const dataStr = JSON.stringify(data, null, 2);
        const blob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        
        const a = document.createElement('a');
        a.href = url;
        a.download = `todos_${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        
        this.showNotification('数据已导出', 'success');
    }
    
    /**
     * 渲染待办列表
     */
    render() {
        const filteredTodos = this.getFilteredTodos();
        
        // 显示/隐藏空状态
        this.emptyState.style.display = filteredTodos.length === 0 ? 'block' : 'none';
        
        // 清空列表
        this.todoList.innerHTML = '';
        
        // 渲染待办
        filteredTodos.forEach(todo => {
            const todoElement = this.createTodoElement(todo);
            this.todoList.appendChild(todoElement);
        });
    }
    
    /**
     * 创建待办DOM元素
     */
    createTodoElement(todo) {
        const li = document.createElement('li');
        li.className = `todo-item ${todo.completed ? 'completed' : ''}`;
        li.dataset.id = todo.id;
        
        const date = new Date(todo.createdAt);
        const timeStr = `${date.getMonth() + 1}/${date.getDate()} ${date.getHours()}:${String(date.getMinutes()).padStart(2, '0')}`;
        
        li.innerHTML = `
            <div class="todo-checkbox ${todo.completed ? 'checked' : ''}"></div>
            <span class="todo-text">${this.escapeHtml(todo.text)}</span>
            <span class="todo-time">${timeStr}</span>
            <div class="todo-actions">
                <button class="action-btn edit-btn" title="编辑">✏️</button>
                <button class="action-btn delete-btn" title="删除">🗑️</button>
            </div>
        `;
        
        return li;
    }
    
    /**
     * 更新统计数据
     */
    updateStats() {
        const total = this.todos.length;
        const completed = this.todos.filter(t => t.completed).length;
        const active = total - completed;
        
        this.totalCount.textContent = total;
        this.activeCount.textContent = active;
        this.completedCount.textContent = completed;
        
        // 显示/隐藏清除按钮
        this.clearCompletedBtn.style.display = completed > 0 ? 'block' : 'none';
    }
    
    /**
     * 保存到本地存储
     */
    saveToStorage() {
        try {
            localStorage.setItem('todo-app-data', JSON.stringify(this.todos));
        } catch (e) {
            console.error('保存到本地存储失败:', e);
            this.showNotification('保存失败，存储空间可能已满', 'error');
        }
    }
    
    /**
     * 从本地存储加载
     */
    loadFromStorage() {
        try {
            const stored = localStorage.getItem('todo-app-data');
            if (stored) {
                this.todos = JSON.parse(stored);
            }
        } catch (e) {
            console.error('从本地存储加载失败:', e);
            this.todos = [];
        }
    }
    
    /**
     * 显示通知
     */
    showNotification(message, type = 'info') {
        // 创建通知元素
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        
        // 样式
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 15px 25px;
            border-radius: 8px;
            color: white;
            font-weight: 500;
            z-index: 10000;
            animation: slideInRight 0.3s ease-out;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        `;
        
        // 根据类型设置颜色
        const colors = {
            success: '#48bb78',
            error: '#f56565',
            warning: '#ed8936',
            info: '#4299e1'
        };
        notification.style.background = colors[type] || colors.info;
        
        // 添加动画样式
        if (!document.getElementById('notification-styles')) {
            const style = document.createElement('style');
            style.id = 'notification-styles';
            style.textContent = `
                @keyframes slideInRight {
                    from { transform: translateX(100%); opacity: 0; }
                    to { transform: translateX(0); opacity: 1; }
                }
                @keyframes slideOutRight {
                    from { transform: translateX(0); opacity: 1; }
                    to { transform: translateX(100%); opacity: 0; }
                }
            `;
            document.head.appendChild(style);
        }
        
        document.body.appendChild(notification);
        
        // 3秒后移除
        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.3s ease-out';
            setTimeout(() => {
                if (notification.parentNode) {
                    document.body.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }
    
    /**
     * HTML转义（防止XSS）
     */
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

// 初始化应用
document.addEventListener('DOMContentLoaded', () => {
    window.todoApp = new TodoApp();
    
    console.log('%c🎉 欢迎访问待办应用！', 'font-size: 20px; font-weight: bold; color: #667eea;');
    console.log('%c快捷键:', 'font-weight: bold;');
    console.log('  Enter - 添加待办');
    console.log('  Escape - 关闭编辑框');
    console.log('%c功能:', 'font-weight: bold;');
    console.log('  ✅ 添加、完成、删除待办');
    console.log('  ✏️ 编辑待办内容');
    console.log('  🔍 按状态筛选');
    console.log('  💾 自动保存到本地');
    console.log('  📥 导出数据为JSON');
});
