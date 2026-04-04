// ============================================
// 07-ES6+新特性 - 交互式演示脚本
// ============================================

// let/const vs var 演示
function demoVar() {
    const resultDiv = document.getElementById('letconst-result');
    
    // var的问题演示
    var results = [];
    
    // 变量提升
    results.push('变量提升测试:');
    results.push(`  声明前访问: ${typeof hoistedVar}`);  // undefined
    var hoistedVar = 'I am hoisted';
    
    // 函数作用域问题
    results.push('\n函数作用域问题:');
    for (var i = 0; i < 3; i++) {
        setTimeout(() => {
            results.push(`  i的值: ${i}`);  // 都是3
        }, 10);
    }
    
    // 立即显示
    setTimeout(() => {
        results.push('\n⚠️ 问题: var没有块级作用域');
        results.push('   循环中的i都变成了3');
        resultDiv.innerHTML = results.join('<br>');
    }, 50);
}

function demoLet() {
    const resultDiv = document.getElementById('letconst-result');
    const results = [];
    
    results.push('let 正确演示:');
    
    // 块级作用域
    for (let i = 0; i < 3; i++) {
        setTimeout(() => {
            results.push(`  i的值: ${i}`);  // 0, 1, 2
        }, 10);
    }
    
    // 暂时性死区
    results.push('\n暂时性死区:');
    // console.log(tdz);  // ReferenceError
    results.push('  在声明前访问会报错');
    let tdz = 'defined';
    results.push(`  声明后: ${tdz}`);
    
    setTimeout(() => {
        results.push('\n✅ let有块级作用域，循环正确');
        resultDiv.innerHTML = results.join('<br>');
    }, 50);
}

function demoConst() {
    const resultDiv = document.getElementById('letconst-result');
    const results = [];
    
    // const基础
    const PI = 3.14159;
    results.push(`const PI = ${PI}`);
    
    // 不能重新赋值
    // PI = 3.14;  // TypeError
    results.push('\nPI = 3.14; // ❌ TypeError: Assignment to constant variable');
    
    // 对象可以修改内容
    const person = { name: '张三', age: 25 };
    results.push(`\nconst person = ${JSON.stringify(person)}`);
    
    person.age = 26;
    person.city = '北京';
    results.push(`修改后: ${JSON.stringify(person)}`);
    results.push('✅ const对象可以修改属性，但不能重新赋值');
    
    // person = {};  // TypeError
    results.push('\nperson = {}; // ❌ TypeError');
    
    resultDiv.innerHTML = results.join('<br>');
}

// 箭头函数演示
function demoArrowFunction() {
    const resultDiv = document.getElementById('arrow-result');
    const results = [];
    
    // 不同形式的箭头函数
    const square = x => x * x;
    const add = (a, b) => a + b;
    const greet = () => 'Hello!';
    const calculate = (a, b) => {
        const sum = a + b;
        const product = a * b;
        return { sum, product };
    };
    
    results.push('箭头函数示例:');
    results.push(`square(5) = ${square(5)}`);
    results.push(`add(3, 7) = ${add(3, 7)}`);
    results.push(`greet() = "${greet()}"`);
    results.push(`calculate(4, 5) = ${JSON.stringify(calculate(4, 5))}`);
    
    // 数组方法中的应用
    const numbers = [1, 2, 3, 4, 5];
    const doubled = numbers.map(n => n * 2);
    const evens = numbers.filter(n => n % 2 === 0);
    const sum = numbers.reduce((a, b) => a + b, 0);
    
    results.push('\n数组方法应用:');
    results.push(`[1,2,3,4,5].map(n => n*2) = [${doubled}]`);
    results.push(`[1,2,3,4,5].filter(n => n%2===0) = [${evens}]`);
    results.push(`[1,2,3,4,5].reduce((a,b)=>a+b,0) = ${sum}`);
    
    resultDiv.innerHTML = results.join('<br>');
}

function demoThisBinding() {
    const resultDiv = document.getElementById('arrow-result');
    const results = [];
    
    // 传统函数的问题
    const obj1 = {
        name: '传统函数',
        greet: function() {
            results.push(`${this.name}中的this:`);
            setTimeout(function() {
                results.push(`  setTimeout中: ${this.name || 'undefined'} (this丢失!)`);
            }, 10);
        }
    };
    
    // 箭头函数解决方案
    const obj2 = {
        name: '箭头函数',
        greet: function() {
            setTimeout(() => {
                results.push(`  setTimeout中: ${this.name} (this正确!)`);
                resultDiv.innerHTML = results.join('<br>');
            }, 20);
        }
    };
    
    results.push('this绑定对比:\n');
    obj1.greet();
    obj2.greet();
}

// 模板字符串演示
function demoTemplateString() {
    const resultDiv = document.getElementById('template-result');
    const name = document.getElementById('template-name').value || '张三';
    const age = document.getElementById('template-age').value || 25;
    
    // 传统方式
    const traditional = '我叫' + name + '，今年' + age + '岁';
    
    // 模板字符串
    const template = `我叫${name}，今年${age}岁`;
    
    // 表达式
    const nextYear = `明年我就${parseInt(age) + 1}岁了`;
    
    resultDiv.innerHTML = `
传统方式: "${traditional}"<br><br>
模板字符串: "${template}"<br><br>
表达式计算: "${nextYear}"
    `;
}

function demoMultiLine() {
    const resultDiv = document.getElementById('template-result');
    
    // 多行字符串
    const html = `
<div class="user-card">
    <h2>用户信息</h2>
    <p>姓名: 张三</p>
    <p>年龄: 25</p>
</div>
    `;
    
    const poem = `
静夜思
李白

床前明月光，
疑是地上霜。
举头望明月，
低头思故乡。
    `;
    
    resultDiv.innerHTML = `
多行HTML:<br>
<pre style="background: #f0f0f0; padding: 10px; border-radius: 4px;">${html}</pre><br>
多行文本:<br>
<pre style="background: #f0f0f0; padding: 10px; border-radius: 4px;">${poem}</pre>
    `;
}

// 解构赋值演示
function demoArrayDestructuring() {
    const resultDiv = document.getElementById('destructuring-result');
    
    const arr = [1, 2, 3, 4, 5];
    
    // 基础解构
    const [a, b, c] = arr;
    
    // 跳过元素
    const [first, , third] = arr;
    
    // 剩余元素
    const [head, ...tail] = arr;
    
    // 默认值
    const [x = 0, y = 0, z = 0, w = 0, v = 0] = [1, 2];
    
    // 交换变量
    let m = 1, n = 2;
    [m, n] = [n, m];
    
    resultDiv.innerHTML = `
原数组: [${arr}]<br><br>
基础解构: const [a, b, c] = arr<br>
结果: a=${a}, b=${b}, c=${c}<br><br>
跳过元素: const [first, , third] = arr<br>
结果: first=${first}, third=${third}<br><br>
剩余元素: const [head, ...tail] = arr<br>
结果: head=${head}, tail=[${tail}]<br><br>
默认值: const [x=0, y=0, z=0, w=0, v=0] = [1, 2]<br>
结果: x=${x}, y=${y}, z=${z}, w=${w}, v=${v}<br><br>
交换变量: [m, n] = [n, m]<br>
结果: m=${m}, n=${n}
    `;
}

function demoObjectDestructuring() {
    const resultDiv = document.getElementById('destructuring-result');
    
    const person = {
        name: '张三',
        age: 25,
        city: '北京',
        job: '工程师'
    };
    
    // 基础解构
    const { name, age } = person;
    
    // 重命名
    const { name: fullName, age: years } = person;
    
    // 默认值
    const { salary = 10000 } = person;
    
    // 剩余属性
    const { name: n, ...rest } = person;
    
    resultDiv.innerHTML = `
原对象: ${JSON.stringify(person)}<br><br>
基础解构: const { name, age } = person<br>
结果: name="${name}", age=${age}<br><br>
重命名: const { name: fullName, age: years } = person<br>
结果: fullName="${fullName}", years=${years}<br><br>
默认值: const { salary = 10000 } = person<br>
结果: salary=${salary} (原对象没有salary属性)<br><br>
剩余属性: const { name: n, ...rest } = person<br>
结果: n="${n}", rest=${JSON.stringify(rest)}
    `;
}

function demoNestedDestructuring() {
    const resultDiv = document.getElementById('destructuring-result');
    
    const user = {
        name: '张三',
        address: {
            city: '北京',
            street: '长安街',
            coordinates: {
                lat: 39.9,
                lng: 116.4
            }
        }
    };
    
    // 嵌套解构
    const { 
        name, 
        address: { 
            city, 
            coordinates: { lat, lng } 
        } 
    } = user;
    
    resultDiv.innerHTML = `
嵌套对象: ${JSON.stringify(user, null, 2).replace(/\n/g, '<br>').replace(/ /g, '&nbsp;')}<br><br>
嵌套解构代码:<br>
<pre style="background: #f0f0f0; padding: 10px; border-radius: 4px;">
const { 
  name, 
  address: { 
    city, 
    coordinates: { lat, lng } 
  } 
} = user;
</pre><br>
结果:<br>
name = "${name}"<br>
city = "${city}"<br>
lat = ${lat}<br>
lng = ${lng}
    `;
}

function demoParameterDestructuring() {
    const resultDiv = document.getElementById('destructuring-result');
    
    // 传统方式
    function traditionalGreet(user) {
        return `Hello, ${user.name}! You are ${user.age} years old.`;
    }
    
    // 解构参数
    function greet({ name, age }) {
        return `Hello, ${name}! You are ${age} years old.`;
    }
    
    // 带默认值的解构参数
    function createUser({ name = 'Anonymous', age = 0, role = 'user' } = {}) {
        return { name, age, role };
    }
    
    const user = { name: '张三', age: 25 };
    
    resultDiv.innerHTML = `
原对象: ${JSON.stringify(user)}<br><br>
传统方式: function(user) { return user.name }<br>
结果: "${traditionalGreet(user)}"<br><br>
解构参数: function({ name, age })<br>
结果: "${greet(user)}"<br><br>
带默认值的解构参数:<br>
createUser() = ${JSON.stringify(createUser())}<br>
createUser({name: '李四', age: 30}) = ${JSON.stringify(createUser({name: '李四', age: 30}))}
    `;
}

// 展开运算符演示
function demoSpreadArray() {
    const resultDiv = document.getElementById('spread-result');
    
    const arr1 = [1, 2, 3];
    const arr2 = [4, 5, 6];
    
    // 合并数组
    const combined = [...arr1, ...arr2];
    
    // 复制数组
    const copy = [...arr1];
    copy.push(4);
    
    // 在数组中插入
    const withInsert = [0, ...arr1, 4, 5];
    
    // 函数调用
    function sum(a, b, c) {
        return a + b + c;
    }
    const sumResult = sum(...arr1);
    
    resultDiv.innerHTML = `
arr1 = [${arr1}]<br>
arr2 = [${arr2}]<br><br>
合并: [...arr1, ...arr2] = [${combined}]<br><br>
复制: [...arr1] = [${[...arr1]}] (新数组)<br>
修改复制后: [${copy}] (原数组不变: [${arr1}])<br><br>
插入: [0, ...arr1, 4, 5] = [${withInsert}]<br><br>
函数展开: sum(...[1,2,3]) = ${sumResult}
    `;
}

function demoSpreadObject() {
    const resultDiv = document.getElementById('spread-result');
    
    const obj1 = { a: 1, b: 2 };
    const obj2 = { c: 3, d: 4 };
    
    // 合并对象
    const merged = { ...obj1, ...obj2 };
    
    // 复制对象
    const copy = { ...obj1 };
    
    // 覆盖属性
    const withOverride = { ...obj1, b: 10 };
    
    // 添加新属性
    const withNew = { ...obj1, e: 5 };
    
    resultDiv.innerHTML = `
obj1 = ${JSON.stringify(obj1)}<br>
obj2 = ${JSON.stringify(obj2)}<br><br>
合并: {...obj1, ...obj2} = ${JSON.stringify(merged)}<br><br>
复制: {...obj1} = ${JSON.stringify(copy)} (浅拷贝)<br><br>
覆盖: {...obj1, b: 10} = ${JSON.stringify(withOverride)}<br><br>
添加: {...obj1, e: 5} = ${JSON.stringify(withNew)}
    `;
}

function demoRestParameters() {
    const resultDiv = document.getElementById('spread-result');
    
    // 收集剩余参数
    function sum(...numbers) {
        return numbers.reduce((total, n) => total + n, 0);
    }
    
    // 与解构结合
    const [first, second, ...rest] = [1, 2, 3, 4, 5];
    
    // 函数参数
    function processUser(name, age, ...hobbies) {
        return { name, age, hobbies };
    }
    
    resultDiv.innerHTML = `
剩余参数函数: function sum(...numbers)<br>
sum(1, 2, 3, 4, 5) = ${sum(1, 2, 3, 4, 5)}<br>
sum(10, 20) = ${sum(10, 20)}<br><br>
与解构结合: const [first, second, ...rest] = [1, 2, 3, 4, 5]<br>
结果: first=${first}, second=${second}, rest=[${rest}]<br><br>
函数参数收集: function(name, age, ...hobbies)<br>
processUser('张三', 25, '读书', '游泳', '编程') =<br>
${JSON.stringify(processUser('张三', 25, '读书', '游泳', '编程'), null, 2).replace(/\n/g, '<br>').replace(/ /g, '&nbsp;')}
    `;
}

// Class类演示
class Person {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    
    greet() {
        return `Hello, I'm ${this.name}, ${this.age} years old.`;
    }
    
    get info() {
        return `${this.name}, ${this.age}岁`;
    }
}

class Employee extends Person {
    constructor(name, age, salary) {
        super(name, age);
        this.salary = salary;
    }
    
    greet() {
        return `${super.greet()} I work here.`;
    }
    
    getAnnualSalary() {
        return this.salary * 12;
    }
    
    static companyName = 'ABC Corp';
    static createDefault() {
        return new Employee('新员工', 25, 5000);
    }
}

function demoClass() {
    const resultDiv = document.getElementById('class-result');
    
    const person = new Person('张三', 25);
    
    resultDiv.innerHTML = `
class Person {<br>
&nbsp;&nbsp;constructor(name, age) {<br>
&nbsp;&nbsp;&nbsp;&nbsp;this.name = name;<br>
&nbsp;&nbsp;&nbsp;&nbsp;this.age = age;<br>
&nbsp;&nbsp;}<br>
}<br><br>
创建实例: const person = new Person('张三', 25)<br><br>
person.name = "${person.name}"<br>
person.age = ${person.age}<br>
person.greet() = "${person.greet()}"<br>
person.info = "${person.info}" (getter)<br><br>
✅ Class语法更清晰，更像传统面向对象语言
    `;
}

function demoInheritance() {
    const resultDiv = document.getElementById('class-result');
    
    const employee = new Employee('李四', 30, 10000);
    
    resultDiv.innerHTML = `
class Employee extends Person {<br>
&nbsp;&nbsp;constructor(name, age, salary) {<br>
&nbsp;&nbsp;&nbsp;&nbsp;super(name, age);<br>
&nbsp;&nbsp;&nbsp;&nbsp;this.salary = salary;<br>
&nbsp;&nbsp;}<br>
}<br><br>
创建员工: const emp = new Employee('李四', 30, 10000)<br><br>
emp.greet() = "${employee.greet()}"<br>
emp.getAnnualSalary() = ${employee.getAnnualSalary()}<br>
emp instanceof Person = ${employee instanceof Person}<br>
emp instanceof Employee = ${employee instanceof Employee}<br><br>
✅ 使用 extends 和 super() 实现继承
    `;
}

function demoStatic() {
    const resultDiv = document.getElementById('class-result');
    
    const defaultEmp = Employee.createDefault();
    
    resultDiv.innerHTML = `
class Employee {<br>
&nbsp;&nbsp;static companyName = 'ABC Corp';<br>
&nbsp;&nbsp;<br>
&nbsp;&nbsp;static createDefault() {<br>
&nbsp;&nbsp;&nbsp;&nbsp;return new Employee('新员工', 25, 5000);<br>
&nbsp;&nbsp;}<br>
}<br><br>
静态属性: Employee.companyName = "${Employee.companyName}"<br><br>
静态方法: Employee.createDefault()<br>
结果: ${JSON.stringify({name: defaultEmp.name, age: defaultEmp.age, salary: defaultEmp.salary})}<br><br>
✅ 静态成员属于类本身，不需要创建实例
    `;
}

// Map和Set演示
function demoMap() {
    const resultDiv = document.getElementById('mapset-result');
    
    const map = new Map();
    
    // 添加元素
    map.set('name', '张三');
    map.set(123, '数字键');
    map.set({ key: 'obj' }, '对象键');
    
    // 获取
    const name = map.get('name');
    
    // 检查
    const hasName = map.has('name');
    
    // 大小
    const size = map.size;
    
    // 遍历
    let entries = [];
    map.forEach((value, key) => {
        entries.push(`${JSON.stringify(key)}: ${value}`);
    });
    
    resultDiv.innerHTML = `
const map = new Map();<br><br>
map.set('name', '张三');<br>
map.set(123, '数字键');<br>
map.set({key: 'obj'}, '对象键');<br><br>
map.get('name') = "${name}"<br>
map.has('name') = ${hasName}<br>
map.size = ${size}<br><br>
遍历结果:<br>
${entries.join('<br>')}<br><br>
✅ Map的键可以是任意类型！
    `;
}

function demoSet() {
    const resultDiv = document.getElementById('mapset-result');
    
    // 创建Set（自动去重）
    const set = new Set([1, 2, 2, 3, 3, 3]);
    
    // 添加元素
    set.add(4);
    set.add(4);  // 重复被忽略
    
    // 检查
    const hasTwo = set.has(2);
    
    // 删除
    set.delete(2);
    
    // 大小
    const size = set.size;
    
    resultDiv.innerHTML = `
const set = new Set([1, 2, 2, 3, 3, 3]);<br>
结果: Set { ${Array.from(set).join(', ')} } (自动去重)<br><br>
set.add(4)<br>
set.add(4) // 重复被忽略<br>
结果: Set { ${Array.from(set).join(', ')} }<br><br>
set.has(2) = ${hasTwo} (删除前)<br>
set.delete(2)<br>
set.has(2) = ${set.has(2)} (删除后)<br>
set.size = ${size}<br><br>
✅ Set只存储唯一值！
    `;
}

function demoArrayUnique() {
    const resultDiv = document.getElementById('mapset-result');
    
    const arr = [1, 2, 2, 3, 3, 3, 'a', 'a', true, true];
    
    // 使用Set去重
    const unique = [...new Set(arr)];
    
    // 传统方式去重
    const uniqueTraditional = arr.filter((item, index) => arr.indexOf(item) === index);
    
    resultDiv.innerHTML = `
原数组: [${arr.map(x => typeof x === 'string' ? '"' + x + '"' : x).join(', ')}]<br><br>
使用Set去重: [...new Set(arr)]<br>
结果: [${unique.map(x => typeof x === 'string' ? '"' + x + '"' : x).join(', ')}]<br><br>
传统方式: arr.filter((item, index) => arr.indexOf(item) === index)<br>
结果: [${uniqueTraditional.map(x => typeof x === 'string' ? '"' + x + '"' : x).join(', ')}]<br><br>
✅ Set去重更简洁高效！
    `;
}

// 页面加载完成提示
window.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 ES6+新特性教程已加载完成！');
    console.log('💡 本章节包含:');
    console.log('  - let/const 变量声明');
    console.log('  - 箭头函数');
    console.log('  - 模板字符串');
    console.log('  - 解构赋值');
    console.log('  - 展开运算符');
    console.log('  - Class类');
    console.log('  - Map和Set');
});
