: [
  "E:\\projects\\FullStack-Cookbook\\Lesson4-React\\React系统学习指南.md"
 }
] = await {
  "filePath": "E:\projects\FullStack-Cookbook\Lesson4-React\React系统学习指南.md",
  "content": "# React 系统学习指南

> 面向已完成 HTML、CSS、JavaScript 基础学习者的 React 完整入门指南

---

## 目录

1. [React 简介](#1-react-简介)
2. [核心概念](#2-核心概念)
3. [环境搭建](#3-环境搭建)
4. [JSX 语法](#4-jsx-语法)
5. [组件系统](#5-组件系统)
6. [Props 和 State](#6-props-和-state)
7. [事件处理](#7-事件处理)
8. [条件渲染](#8-条件渲染)
9. [列表渲染](#9-列表渲染)
10. [React Hooks](#10-react-hooks)
11. [表单处理](#11-表单处理)
12. [样式处理](#12-样式处理)
13. [组件通信](#13-组件通信)
14. [路由](#14-路由)
15. [状态管理](#15-状态管理)
16. [学习路径建议](#16-学习路径建议)

---

## 1. React 简介

### 1.1 什么是 React？

React 是 Facebook（Meta）开发的开源 JavaScript 库，用于构建用户界面。它采用**组件化**和**声明式**编程范式。

### 1.2 React 的核心特点

| 特点 | 说明 |
|------|------|
| **组件化** | 将 UI 拆分为独立、可复用的组件 |
| **声明式** | 描述 UI 应该长什么样，而非如何操作 DOM |
| **虚拟 DOM** | 在内存中维护虚拟 DOM，高效对比更新 |
| **单向数据流** | 数据自上而下流动，易于追踪和调试 |
| **JSX** | JavaScript 的语法扩展，允许在 JS 中编写 HTML 结构 |

### 1.3 React 与前端的区别

- **传统前端**：直接操作 DOM，命令式编程
- **React**：操作数据，框架自动更新 DOM，声明式编程

---

## 2. 核心概念

### 2.1 声明式 vs 命令式

```javascript
// 命令式（原生 JavaScript）
const button = document.getElementById('btn');
button.addEventListener('click', () => {
  button.style.backgroundColor = 'red';
  button.textContent = '已点击';
});

// 声明式（React）
function Button() {
  const [clicked, setClicked] = useState(false);
  
  return (
    <button 
      style={{ backgroundColor: clicked ? 'red' : 'blue' }}
      onClick={() => setClicked(true)}
    >
      {clicked ? '已点击' : '点击我'}
    </button>
  );
}
```

### 2.2 组件化思维

- **组件**：独立的、可复用的 UI 单元
- **组合**：将小组件组合成大组件
- **复用**：相同的组件可在多处使用

### 2.3 虚拟 DOM

React 在内存中维护一个虚拟 DOM 树，当数据变化时：
1. 创建新的虚拟 DOM 树
2. 与旧的虚拟 DOM 树对比（Diff 算法）
3. 只更新实际发生变化的部分

---

## 3. 环境搭建

### 3.1 使用 Vite（推荐）

```bash
# 创建项目
npm create vite@latest my-react-app -- --template react

# 进入目录
cd my-react-app

# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

### 3.2 使用 Create React App

```bash
npx create-react-app my-react-app
cd my-react-app
npm start
```

### 3.3 项目结构

```
my-react-app/
├── public/              # 静态资源
│   └── index.html       # HTML 模板
├── src/                 # 源代码
│   ├── App.jsx          # 根组件
│   ├── main.jsx         # 应用入口
│   ├── components/      # 组件目录
│   ├── assets/          # 图片等资源
│   └── styles/          # 样式文件
├── package.json         # 项目配置
└── vite.config.js       # Vite 配置
```

---

## 4. JSX 语法

### 4.1 什么是 JSX？

JSX 是 JavaScript 的语法扩展，看起来类似 HTML，但本质上是 JavaScript。

### 4.2 基本规则

```jsx
// 1. 必须有一个根元素
function App() {
  return (
    <div>           {/* 根元素 */}
      <h1>标题</h1>
      <p>内容</p>
    </div>
  );
}

// 或使用 Fragment（不会渲染多余标签）
function App() {
  return (
    <>
      <h1>标题</h1>
      <p>内容</p>
    </>
  );
}

// 2. 标签必须闭合
<img src="photo.jpg" />      {/* 自闭合 */}
<input type="text" />        {/* 自闭合 */}

// 3. 使用 className 代替 class
<div className="container"></div>

// 4. 使用 camelCase 属性名
<button onClick={handleClick}></button>
<input readOnly={true} />
```

### 4.3 在 JSX 中使用 JavaScript

```jsx
function Greeting() {
  const name = 'React';
  const isLoggedIn = true;
  
  return (
    <div>
      {/* 使用花括号插入表达式 */}
      <h1>Hello, {name}!</h1>
      
      {/* 可以使用任何 JavaScript 表达式 */}
      <p>2 + 2 = {2 + 2}</p>
      
      {/* 条件渲染 */}
      <p>{isLoggedIn ? '欢迎回来' : '请登录'}</p>
    </div>
  );
}
```

---

## 5. 组件系统

### 5.1 函数组件（现代推荐）

```jsx
// 最简单的函数组件
function Welcome() {
  return <h1>Hello, World!</h1>;
}

// 带参数的组件（Props）
function Welcome(props) {
  return <h1>Hello, {props.name}!</h1>;
}

// 使用箭头函数
const Welcome = (props) => {
  return <h1>Hello, {props.name}!</h1>;
};

// 解构 Props
const Welcome = ({ name, age }) => {
  return <h1>Hello, {name}! You are {age} years old.</h1>;
};
```

### 5.2 类组件（了解即可）

```jsx
import React, { Component } from 'react';

class Welcome extends Component {
  render() {
    return <h1>Hello, {this.props.name}!</h1>;
  }
}
```

### 5.3 组件组合

```jsx
function App() {
  return (
    <div>
      <Header />
      <MainContent />
      <Footer />
    </div>
  );
}

function Header() {
  return <header>网站头部</header>;
}

function MainContent() {
  return <main>主要内容</main>;
}

function Footer() {
  return <footer>网站底部</footer>;
}
```

---

## 6. Props 和 State

### 6.1 Props（属性）

Props 是父组件传递给子组件的数据，**只读**。

```jsx
// 父组件
function App() {
  return (
    <div>
      <UserCard name="张三" age={25} isAdmin={true} />
      <UserCard name="李四" age={30} isAdmin={false} />
    </div>
  );
}

// 子组件
function UserCard({ name, age, isAdmin }) {
  return (
    <div className="user-card">
      <h2>{name}</h2>
      <p>年龄: {age}</p>
      {isAdmin && <span className="badge">管理员</span>}
    </div>
  );
}
```

### 6.2 State（状态）

State 是组件内部管理的数据，**可变**，变化会触发重新渲染。

```jsx
import { useState } from 'react';

function Counter() {
  // useState 返回一个数组：[当前值, 更新函数]
  const [count, setCount] = useState(0);
  
  return (
    <div>
      <p>点击了 {count} 次</p>
      <button onClick={() => setCount(count + 1)}>
        点击我
      </button>
    </div>
  );
}
```

### 6.3 Props vs State

| 特性 | Props | State |
|------|-------|-------|
| 来源 | 父组件传递 | 组件内部定义 |
| 可读性 | 只读 | 可读写 |
| 修改 | 不可直接修改 | 通过 setState 修改 |
| 用途 | 组件间通信 | 管理组件内部数据 |

---

## 7. 事件处理

### 7.1 基本事件绑定

```jsx
function Button() {
  function handleClick() {
    alert('按钮被点击了！');
  }
  
  return <button onClick={handleClick}>点击我</button>;
}
```

### 7.2 传递参数

```jsx
function ProductList() {
  const products = ['苹果', '香蕉', '橙子'];
  
  function handleBuy(product) {
    alert(`你购买了: ${product}`);
  }
  
  return (
    <ul>
      {products.map(product => (
        <li key={product}>
          {product}
          <button onClick={() => handleBuy(product)}>
            购买
          </button>
        </li>
      ))}
    </ul>
  );
}
```

### 7.3 事件对象

```jsx
function Form() {
  function handleSubmit(event) {
    event.preventDefault();  // 阻止默认行为
    console.log('表单提交');
  }
  
  return (
    <form onSubmit={handleSubmit}>
      <button type="submit">提交</button>
    </form>
  );
}
```

### 7.4 常用事件

```jsx
function EventsDemo() {
  return (
    <div>
      {/* 点击事件 */}
      <button onClick={() => console.log('click')}>
        点击
      </button>
      
      {/* 输入事件 */}
      <input onChange={(e) => console.log(e.target.value)} />
      
      {/* 鼠标事件 */}
      <div 
        onMouseEnter={() => console.log('鼠标进入')}
        onMouseLeave={() => console.log('鼠标离开')}
      >
        悬停区域
      </div>
      
      {/* 键盘事件 */}
      <input onKeyDown={(e) => console.log('按键:', e.key)} />
      
      {/* 表单提交 */}
      <form onSubmit={(e) => e.preventDefault()}>
        <button type="submit">提交</button>
      </form>
    </div>
  );
}
```

---

## 8. 条件渲染

### 8.1 if 语句

```jsx
function Greeting({ isLoggedIn }) {
  if (isLoggedIn) {
    return <h1>欢迎回来！</h1>;
  }
  return <h1>请登录</h1>;
}
```

### 8.2 三元运算符

```jsx
function Greeting({ isLoggedIn }) {
  return (
    <h1>
      {isLoggedIn ? '欢迎回来！' : '请登录'}
    </h1>
  );
}
```

### 8.3 逻辑与运算符 &&

```jsx
function Mailbox({ unreadMessages }) {
  return (
    <div>
      <h1>邮箱</h1>
      {/* 只有当条件为 true 时才渲染 */}
      {unreadMessages.length > 0 && (
        <p>你有 {unreadMessages.length} 条未读消息</p>
      )}
    </div>
  );
}
```

### 8.4 三元运算符渲染不同组件

```jsx
function LoginControl({ isLoggedIn }) {
  return (
    <div>
      {isLoggedIn ? <LogoutButton /> : <LoginButton />}
    </div>
  );
}
```

---

## 9. 列表渲染

### 9.1 使用 map()

```jsx
function NumberList() {
  const numbers = [1, 2, 3, 4, 5];
  
  return (
    <ul>
      {numbers.map(number => (
        <li key={number.toString()}>
          {number}
        </li>
      ))}
    </ul>
  );
}
```

### 9.2 提取列表组件

```jsx
function ListItem({ value }) {
  return <li>{value}</li>;
}

function NumberList({ numbers }) {
  return (
    <ul>
      {numbers.map(number => (
        <ListItem key={number.toString()} value={number} />
      ))}
    </ul>
  );
}
```

### 9.3 注意事项

```jsx
function UserList({ users }) {
  return (
    <ul>
      {users.map(user => (
        // key 必须是唯一且稳定的标识符
        <li key={user.id}>
          {user.name}
        </li>
      ))}
    </ul>
  );
}

// 不推荐：使用数组索引作为 key（除非列表不会变化）
// {items.map((item, index) => <li key={index}>{item}</li>)}
```

---

## 10. React Hooks

Hooks 是 React 16.8 引入的新特性，允许在函数组件中使用状态和其他 React 特性。

### 10.1 useState - 状态管理

```jsx
import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);
  const [user, setUser] = useState({ name: '', age: 0 });
  
  // 更新对象状态
  function updateName(newName) {
    setUser({ ...user, name: newName });
  }
  
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>+1</button>
      <button onClick={() => setCount(prev => prev + 1)}>+1 (函数式)</button>
    </div>
  );
}
```

### 10.2 useEffect - 副作用处理

```jsx
import { useState, useEffect } from 'react';

function Example() {
  const [count, setCount] = useState(0);
  
  // 每次渲染后执行
  useEffect(() => {
    document.title = `点击了 ${count} 次`;
  });
  
  // 只在组件挂载时执行（相当于 componentDidMount）
  useEffect(() => {
    console.log('组件挂载');
    return () => {
      console.log('组件卸载');
    };
  }, []);
  
  // 只在 count 变化时执行
  useEffect(() => {
    console.log('count 变化了:', count);
  }, [count]);
  
  return <button onClick={() => setCount(count + 1)}>点击</button>;
}
```

### 10.3 useContext - 上下文

```jsx
import { createContext, useContext } from 'react';

const ThemeContext = createContext('light');

function App() {
  return (
    <ThemeContext.Provider value="dark">
      <Toolbar />
    </ThemeContext.Provider>
  );
}

function Toolbar() {
  return <ThemedButton />;
}

function ThemedButton() {
  const theme = useContext(ThemeContext);
  return <button className={theme}>主题按钮</button>;
}
```

### 10.4 useRef - 引用 DOM

```jsx
import { useRef } from 'react';

function TextInput() {
  const inputRef = useRef(null);
  
  function handleClick() {
    inputRef.current.focus();
  }
  
  return (
    <div>
      <input ref={inputRef} type="text" />
      <button onClick={handleClick}>聚焦输入框</button>
    </div>
  );
}
```

### 10.5 useMemo 和 useCallback - 性能优化

```jsx
import { useMemo, useCallback } from 'react';

function ExpensiveComponent({ data, onUpdate }) {
  // 缓存计算结果
  const processedData = useMemo(() => {
    return data.filter(item => item.active).sort((a, b) => b.score - a.score);
  }, [data]);
  
  // 缓存回调函数
  const handleClick = useCallback(() => {
    onUpdate(processedData);
  }, [onUpdate, processedData]);
  
  return <div onClick={handleClick}>{processedData.length} 项</div>;
}
```

### 10.6 自定义 Hook

```jsx
// useLocalStorage.js
import { useState, useEffect } from 'react';

function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      return initialValue;
    }
  });
  
  const setValue = (value) => {
    try {
      setStoredValue(value);
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error(error);
    }
  };
  
  return [storedValue, setValue];
}

// 使用
function App() {
  const [name, setName] = useLocalStorage('name', '');
  
  return (
    <input 
      value={name} 
      onChange={(e) => setName(e.target.value)} 
    />
  );
}
```

---

## 11. 表单处理

### 11.1 受控组件

```jsx
import { useState } from 'react';

function Form() {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    age: '',
    gender: 'male',
    hobbies: []
  });
  
  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    
    if (type === 'checkbox') {
      setFormData(prev => ({
        ...prev,
        hobbies: checked 
          ? [...prev.hobbies, value]
          : prev.hobbies.filter(h => h !== value)
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  }
  
  function handleSubmit(e) {
    e.preventDefault();
    console.log('提交的数据:', formData);
  }
  
  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label>用户名:</label>
        <input
          type="text"
          name="username"
          value={formData.username}
          onChange={handleChange}
        />
      </div>
      
      <div>
        <label>邮箱:</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
        />
      </div>
      
      <div>
        <label>年龄:</label>
        <input
          type="number"
          name="age"
          value={formData.age}
          onChange={handleChange}
        />
      </div>
      
      <div>
        <label>性别:</label>
        <select name="gender" value={formData.gender} onChange={handleChange}>
          <option value="male">男</option>
          <option value="female">女</option>
        </select>
      </div>
      
      <button type="submit">提交</button>
    </form>
  );
}
```

### 11.2 使用 react-hook-form（进阶）

```jsx
import { useForm } from 'react-hook-form';

function Form() {
  const { register, handleSubmit, formState: { errors } } = useForm();
  
  const onSubmit = (data) => {
    console.log(data);
  };
  
  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input 
        {...register('username', { required: '用户名必填' })} 
      />
      {errors.username && <span>{errors.username.message}</span>}
      
      <input 
        type="email"
        {...register('email', { 
          required: '邮箱必填',
          pattern: {
            value: /^\S+@\S+$/i,
            message: '邮箱格式不正确'
          }
        })} 
      />
      {errors.email && <span>{errors.email.message}</span>}
      
      <button type="submit">提交</button>
    </form>
  );
}
```

---

## 12. 样式处理

### 12.1 内联样式

```jsx
function Box() {
  const styles = {
    backgroundColor: 'blue',
    padding: '20px',
    borderRadius: '8px'
  };
  
  return (
    <div style={styles}>
      内容
    </div>
  );
}
```

### 12.2 CSS 文件

```jsx
// Box.jsx
import './Box.css';

function Box() {
  return <div className="box">内容</div>;
}

// Box.css
.box {
  background-color: blue;
  padding: 20px;
  border-radius: 8px;
}
```

### 12.3 CSS Modules

```jsx
// Box.jsx
import styles from './Box.module.css';

function Box() {
  return <div className={styles.box}>内容</div>;
}

// Box.module.css
.box {
  background-color: blue;
}

.container {
  margin: 20px;
}
```

### 12.4 Styled Components（CSS-in-JS）

```jsx
import styled from 'styled-components';

const Button = styled.button`
  background: ${props => props.primary ? 'blue' : 'white'};
  color: ${props => props.primary ? 'white' : 'blue'};
  padding: 10px 20px;
  border-radius: 4px;
  
  &:hover {
    opacity: 0.8;
  }
`;

function App() {
  return (
    <div>
      <Button>普通按钮</Button>
      <Button primary>主按钮</Button>
    </div>
  );
}
```

### 12.5 Tailwind CSS（推荐）

```jsx
function Card() {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 max-w-sm">
      <h2 className="text-xl font-bold mb-2">卡片标题</h2>
      <p className="text-gray-600">卡片内容描述</p>
      <button className="mt-4 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
        点击
      </button>
    </div>
  );
}
```

---

## 13. 组件通信

### 13.1 父子组件通信

```jsx
// 父组件
function Parent() {
  const [message, setMessage] = useState('');
  
  function handleMessage(msg) {
    setMessage(msg);
  }
  
  return (
    <div>
      <p>来自子组件的消息: {message}</p>
      <Child onSendMessage={handleMessage} />
    </div>
  );
}

// 子组件
function Child({ onSendMessage }) {
  return (
    <button onClick={() => onSendMessage('Hello Parent!')}>
      发送消息
    </button>
  );
}
```

### 13.2 兄弟组件通信（状态提升）

```jsx
function Parent() {
  const [sharedData, setSharedData] = useState('');
  
  return (
    <div>
      <SiblingA data={sharedData} setData={setSharedData} />
      <SiblingB data={sharedData} />
    </div>
  );
}

function SiblingA({ data, setData }) {
  return (
    <input 
      value={data} 
      onChange={(e) => setData(e.target.value)} 
    />
  );
}

function SiblingB({ data }) {
  return <p>共享数据: {data}</p>;
}
```

### 13.3 跨层级通信（Context）

```jsx
import { createContext, useContext, useState } from 'react';

const UserContext = createContext(null);

function App() {
  const [user, setUser] = useState({ name: '张三', role: 'admin' });
  
  return (
    <UserContext.Provider value={{ user, setUser }}>
      <Layout />
    </UserContext.Provider>
  );
}

function Layout() {
  return (
    <div>
      <Header />
      <Main />
    </div>
  );
}

function Header() {
  const { user } = useContext(UserContext);
  return <header>欢迎, {user.name}</header>;
}

function Main() {
  const { user, setUser } = useContext(UserContext);
  
  return (
    <main>
      <p>角色: {user.role}</p>
      <button onClick={() => setUser({ ...user, name: '李四' })}>
        修改名字
      </button>
    </main>
  );
}
```

---

## 14. 路由

### 14.1 React Router 基础

```bash
npm install react-router-dom
```

```jsx
import { BrowserRouter, Routes, Route, Link, useParams } from 'react-router-dom';

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">首页</Link>
        <Link to="/about">关于</Link>
        <Link to="/users">用户</Link>
      </nav>
      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/users" element={<Users />} />
        <Route path="/users/:id" element={<UserDetail />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

function UserDetail() {
  const { id } = useParams();
  return <h1>用户 ID: {id}</h1>;
}
```

### 14.2 嵌套路由

```jsx
import { Outlet } from 'react-router-dom';

function Dashboard() {
  return (
    <div>
      <h1>仪表盘</h1>
      <nav>
        <Link to="profile">个人资料</Link>
        <Link to="settings">设置</Link>
      </nav>
      <Outlet />  {/* 子路由渲染位置 */}
    </div>
  );
}

// 路由配置
<Routes>
  <Route path="/dashboard" element={<Dashboard />}>
    <Route path="profile" element={<Profile />} />
    <Route path="settings" element={<Settings />} />
  </Route>
</Routes>
```

### 14.3 编程式导航

```jsx
import { useNavigate } from 'react-router-dom';

function Login() {
  const navigate = useNavigate();
  
  function handleLogin() {
    // 登录逻辑
    navigate('/dashboard');  // 跳转到仪表盘
    // navigate(-1);         // 返回上一页
    // navigate('/dashboard', { replace: true });  // 替换当前历史记录
  }
  
  return <button onClick={handleLogin}>登录</button>;
}
```

---

## 15. 状态管理

### 15.1 useReducer（复杂状态）

```jsx
import { useReducer } from 'react';

const initialState = { count: 0 };

function reducer(state, action) {
  switch (action.type) {
    case 'increment':
      return { count: state.count + 1 };
    case 'decrement':
      return { count: state.count - 1 };
    case 'reset':
      return initialState;
    default:
      throw new Error();
  }
}

function Counter() {
  const [state, dispatch] = useReducer(reducer, initialState);
  
  return (
    <div>
      Count: {state.count}
      <button onClick={() => dispatch({ type: 'increment' })}>+</button>
      <button onClick={() => dispatch({ type: 'decrement' })}>-</button>
      <button onClick={() => dispatch({ type: 'reset' })}>重置</button>
    </div>
  );
}
```

### 15.2 Zustand（轻量级状态管理）

```bash
npm install zustand
```

```jsx
import { create } from 'zustand';

const useStore = create((set) => ({
  count: 0,
  user: null,
  increment: () => set((state) => ({ count: state.count + 1 })),
  setUser: (user) => set({ user }),
}));

function Counter() {
  const { count, increment } = useStore();
  return <button onClick={increment}>{count}</button>;
}

function UserProfile() {
  const { user, setUser } = useStore();
  return <div>{user?.name}</div>;
}
```

### 15.3 Redux Toolkit（大型应用）

```bash
npm install @reduxjs/toolkit react-redux
```

```jsx
// store.js
import { configureStore, createSlice } from '@reduxjs/toolkit';

const counterSlice = createSlice({
  name: 'counter',
  initialState: { value: 0 },
  reducers: {
    increment: (state) => { state.value += 1 },
    decrement: (state) => { state.value -= 1 },
  },
});

export const { increment, decrement } = counterSlice.actions;

export const store = configureStore({
  reducer: {
    counter: counterSlice.reducer,
  },
});

// App.jsx
import { Provider } from 'react-redux';
import { store } from './store';

function App() {
  return (
    <Provider store={store}>
      <Counter />
    </Provider>
  );
}

// Counter.jsx
import { useSelector, useDispatch } from 'react-redux';
import { increment, decrement } from './store';

function Counter() {
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();
  
  return (
    <div>
      <button onClick={() => dispatch(decrement())}>-</button>
      <span>{count}</span>
      <button onClick={() => dispatch(increment())}>+</button>
    </div>
  );
}
```

---

## 16. 学习路径建议

### 第一阶段：基础入门（1-2 周）

1. **环境搭建**：使用 Vite 创建第一个 React 项目
2. **JSX 语法**：理解 JSX 的基本规则和 JavaScript 表达式
3. **组件基础**：学会创建和使用函数组件
4. **Props**：掌握父子组件间的数据传递
5. **State**：理解 useState 和组件状态管理
6. **事件处理**：学会处理用户交互

**实践项目**：待办事项列表（Todo List）

### 第二阶段：核心概念（2-3 周）

1. **条件渲染**：掌握多种条件渲染方式
2. **列表渲染**：学会使用 map 渲染列表
3. **useEffect**：理解副作用和生命周期
4. **表单处理**：掌握受控组件
5. **useRef**：学会操作 DOM 和保存引用
6. **useContext**：理解跨组件通信

**实践项目**：用户管理系统（增删改查）

### 第三阶段：进阶应用（2-3 周）

1. **React Router**：实现单页应用路由
2. **自定义 Hooks**：提取和复用逻辑
3. **样式方案**：选择 CSS Modules 或 Tailwind CSS
4. **useReducer**：处理复杂状态逻辑
5. **性能优化**：useMemo、useCallback、React.memo
6. **状态管理**：学习 Zustand 或 Redux Toolkit

**实践项目**：电商网站前端（商品列表、购物车、订单）

### 第四阶段：工程化（持续学习）

1. **TypeScript**：为项目添加类型安全
2. **测试**：学习 Jest 和 React Testing Library
3. **性能优化**：代码分割、懒加载、虚拟列表
4. **服务端渲染**：Next.js 框架
5. **部署**：Vercel、Netlify 等平台

**实践项目**：完整的全栈应用

---

## 附录

### 常用工具推荐

| 类别 | 工具 | 用途 |
|------|------|------|
| 脚手架 | Vite | 快速创建项目 |
| 路由 | React Router | 页面导航 |
| 样式 | Tailwind CSS | 原子化 CSS |
| 表单 | react-hook-form | 表单管理 |
| 状态 | Zustand | 轻量级状态管理 |
| HTTP | Axios / Fetch | 网络请求 |
| 图标 | Lucide React | 图标库 |
| UI 组件 | shadcn/ui | 现代组件库 |

### 学习资源

- **官方文档**：[react.dev](https://react.dev)（React 新文档）
- **练习平台**：
  - [React 官方教程](https://react.dev/learn)
  - [Frontend Masters](https://frontendmasters.com)
  - [Egghead.io](https://egghead.io)
- **社区**：
  - GitHub React 仓库
  - Stack Overflow
  - Reddit r/reactjs

---

**祝学习愉快！记住：最好的学习方式就是动手实践。**

文档创建日期：2026年4月6日
版本：React 18+
