// ============================================
// 08-面向对象编程 - 交互式演示脚本
// ============================================

// 构造函数和原型演示
function demoConstructor() {
    const resultDiv = document.getElementById('constructor-result');
    
    // ES5 构造函数
    function Person(name, age) {
        this.name = name;
        this.age = age;
    }
    
    Person.prototype.greet = function() {
        return `Hello, I'm ${this.name}`;
    };
    
    const person1 = new Person('张三', 25);
    const person2 = new Person('李四', 30);
    
    resultDiv.innerHTML = `
function Person(name, age) {<br>
&nbsp;&nbsp;this.name = name;<br>
&nbsp;&nbsp;this.age = age;<br>
}<br><br>
Person.prototype.greet = function() {<br>
&nbsp;&nbsp;return \`Hello, I'm \${this.name}\`;<br>
}<br><br>
创建实例:<br>
const p1 = new Person('张三', 25);<br>
const p2 = new Person('李四', 30);<br><br>
p1.greet() = "${person1.greet()}"<br>
p2.greet() = "${person2.greet()}"<br><br>
实例关系:<br>
p1.__proto__ === Person.prototype: ${person1.__proto__ === Person.prototype}<br>
p1.constructor === Person: ${person1.constructor === Person}
    `;
}

function demoPrototype() {
    const resultDiv = document.getElementById('constructor-result');
    
    function Animal(name) {
        this.name = name;
    }
    
    Animal.prototype.eat = function() {
        return `${this.name} is eating`;
    };
    
    const dog = new Animal('旺财');
    
    // 原型链查找演示
    const hasName = dog.hasOwnProperty('name');  // true
    const hasEat = dog.hasOwnProperty('eat');    // false
    
    resultDiv.innerHTML = `
function Animal(name) {<br>
&nbsp;&nbsp;this.name = name;<br>
}<br><br>
Animal.prototype.eat = function() { ... }<br><br>
const dog = new Animal('旺财');<br><br>
<b>原型链查找过程:</b><br><br>
1. dog.name: "${dog.name}"<br>
&nbsp;&nbsp;→ dog自身有name属性: ${hasName}<br><br>
2. dog.eat(): "${dog.eat()}"<br>
&nbsp;&nbsp;→ dog自身有eat方法: ${hasEat}<br>
&nbsp;&nbsp;→ 去dog.__proto__(Animal.prototype)查找: ✅<br><br>
3. dog.toString(): "${dog.toString()}"<br>
&nbsp;&nbsp;→ 去Animal.prototype.__proto__(Object.prototype)查找: ✅<br><br>
<b>原型链:</b> dog → Animal.prototype → Object.prototype → null
    `;
}

function demoInstanceof() {
    const resultDiv = document.getElementById('constructor-result');
    
    function Animal() {}
    function Dog() {}
    Dog.prototype = Object.create(Animal.prototype);
    Dog.prototype.constructor = Dog;
    
    const dog = new Dog();
    
    resultDiv.innerHTML = `
function Animal() {}<br>
function Dog() {}<br>
Dog.prototype = Object.create(Animal.prototype);<br><br>
const dog = new Dog();<br><br>
<b>instanceof 检查:</b><br>
dog instanceof Dog: ${dog instanceof Dog}<br>
dog instanceof Animal: ${dog instanceof Animal}<br>
dog instanceof Object: ${dog instanceof Object}<br><br>
<b>原理:</b><br>
检查 dog.__proto__ 链上是否存在 Dog.prototype<br>
Dog.prototype → Animal.prototype → Object.prototype
    `;
}

// Class 语法演示
class Person {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    
    greet() {
        return `Hello, I'm ${this.name}`;
    }
    
    get info() {
        return `${this.name}, ${this.age} years old`;
    }
    
    set birthYear(year) {
        this.age = new Date().getFullYear() - year;
    }
    
    static isPerson(obj) {
        return obj instanceof Person;
    }
}

function demoClass() {
    const resultDiv = document.getElementById('class-result');
    
    const person = new Person('张三', 25);
    const check = Person.isPerson(person);
    
    resultDiv.innerHTML = `
class Person {<br>
&nbsp;&nbsp;constructor(name, age) {<br>
&nbsp;&nbsp;&nbsp;&nbsp;this.name = name;<br>
&nbsp;&nbsp;&nbsp;&nbsp;this.age = age;<br>
&nbsp;&nbsp;}<br>
&nbsp;&nbsp;greet() { ... }<br>
}<br><br>
创建实例: const p = new Person('张三', 25)<br><br>
p.name = "${person.name}"<br>
p.age = ${person.age}<br>
p.greet() = "${person.greet()}"<br><br>
Person.isPerson(p) = ${check}<br><br>
✅ Class语法更清晰，本质仍是原型继承
    `;
}

function demoGetterSetter() {
    const resultDiv = document.getElementById('class-result');
    
    const person = new Person('李四', 25);
    const before = person.info;
    
    person.birthYear = 1998;
    const after = person.info;
    
    resultDiv.innerHTML = `
class Person {<br>
&nbsp;&nbsp;get info() {<br>
&nbsp;&nbsp;&nbsp;&nbsp;return \`\${this.name}, \${this.age} years old\`;<br>
&nbsp;&nbsp;}<br>
&nbsp;&nbsp;set birthYear(year) {<br>
&nbsp;&nbsp;&nbsp;&nbsp;this.age = new Date().getFullYear() - year;<br>
&nbsp;&nbsp;}<br>
}<br><br>
const p = new Person('李四', 25);<br>
p.info = "${before}"<br><br>
p.birthYear = 1998; // 调用setter<br>
p.info = "${after}"<br><br>
✅ Getter/Setter 像访问属性一样使用方法
    `;
}

function demoStatic() {
    const resultDiv = document.getElementById('class-result');
    
    const p1 = new Person('张三', 25);
    const p2 = { name: 'Fake' };
    
    resultDiv.innerHTML = `
class Person {<br>
&nbsp;&nbsp;static isPerson(obj) {<br>
&nbsp;&nbsp;&nbsp;&nbsp;return obj instanceof Person;<br>
&nbsp;&nbsp;}<br>
}<br><br>
const p1 = new Person('张三', 25);<br>
const p2 = { name: 'Fake' };<br><br>
Person.isPerson(p1) = ${Person.isPerson(p1)}<br>
Person.isPerson(p2) = ${Person.isPerson(p2)}<br><br>
✅ 静态方法属于类本身，不需要实例化
    `;
}

// 继承演示
class Animal {
    constructor(name) {
        this.name = name;
    }
    
    eat() {
        return `${this.name} is eating`;
    }
    
    sleep() {
        return `${this.name} is sleeping`;
    }
}

class Dog extends Animal {
    constructor(name, breed) {
        super(name);
        this.breed = breed;
    }
    
    eat() {
        return `${this.name} the ${this.breed} is eating dog food`;
    }
    
    bark() {
        return `${this.name} says: Woof!`;
    }
}

class GoldenRetriever extends Dog {
    constructor(name) {
        super(name, 'Golden Retriever');
    }
    
    fetch() {
        return `${this.name} is fetching the ball`;
    }
}

function demoInheritance() {
    const resultDiv = document.getElementById('inheritance-result');
    
    const dog = new Dog('旺财', '金毛');
    
    resultDiv.innerHTML = `
class Dog extends Animal {<br>
&nbsp;&nbsp;constructor(name, breed) {<br>
&nbsp;&nbsp;&nbsp;&nbsp;super(name);<br>
&nbsp;&nbsp;&nbsp;&nbsp;this.breed = breed;<br>
&nbsp;&nbsp;}<br>
}<br><br>
const dog = new Dog('旺财', '金毛');<br><br>
dog.eat() = "${dog.eat()}"<br>
dog.sleep() = "${dog.sleep()}" (继承自Animal)<br>
dog.bark() = "${dog.bark()}"<br><br>
dog instanceof Dog: ${dog instanceof Dog}<br>
dog instanceof Animal: ${dog instanceof Animal}<br>
dog instanceof Object: ${dog instanceof Object}
    `;
}

function demoSuper() {
    const resultDiv = document.getElementById('inheritance-result');
    
    const dog = new Dog('旺财', '金毛');
    
    resultDiv.innerHTML = `
class Dog extends Animal {<br>
&nbsp;&nbsp;constructor(name, breed) {<br>
&nbsp;&nbsp;&nbsp;&nbsp;super(name);  // 调用父类构造函数<br>
&nbsp;&nbsp;&nbsp;&nbsp;this.breed = breed;<br>
&nbsp;&nbsp;}<br>
&nbsp;&nbsp;eat() {<br>
&nbsp;&nbsp;&nbsp;&nbsp;return super.eat() + ' dog food';  // 调用父类方法<br>
&nbsp;&nbsp;}<br>
}<br><br>
const dog = new Dog('旺财', '金毛');<br><br>
dog.name = "${dog.name}" (通过super(name)设置)<br>
dog.breed = "${dog.breed}"<br><br>
<b>super 用法:</b><br>
1. super(...) - 在构造函数中调用父类构造函数<br>
2. super.method() - 调用父类实例方法
    `;
}

function demoPolymorphism() {
    const resultDiv = document.getElementById('inheritance-result');
    
    class Shape {
        getArea() {
            return 0;
        }
        describe() {
            return `Area: ${this.getArea()}`;
        }
    }
    
    class Rectangle extends Shape {
        constructor(w, h) {
            super();
            this.w = w;
            this.h = h;
        }
        getArea() {
            return this.w * this.h;
        }
    }
    
    class Circle extends Shape {
        constructor(r) {
            super();
            this.r = r;
        }
        getArea() {
            return (Math.PI * this.r * this.r).toFixed(2);
        }
    }
    
    const shapes = [
        new Rectangle(5, 10),
        new Circle(7)
    ];
    
    let results = shapes.map(s => s.describe()).join('<br>');
    
    resultDiv.innerHTML = `
class Shape {<br>
&nbsp;&nbsp;describe() {<br>
&nbsp;&nbsp;&nbsp;&nbsp;return \`Area: \${this.getArea()}\`;<br>
&nbsp;&nbsp;}<br>
}<br><br>
class Rectangle extends Shape {<br>
&nbsp;&nbsp;getArea() { return this.w * this.h; }<br>
}<br>
class Circle extends Shape {<br>
&nbsp;&nbsp;getArea() { return PI * r * r; }<br>
}<br><br>
<b>多态结果:</b><br>
${results}<br><br>
✅ 同一方法describe()，不同对象产生不同结果
    `;
}

// 封装演示
class BankAccount {
    #balance = 0;
    #transactions = [];
    
    constructor(initialBalance) {
        this.#balance = initialBalance;
    }
    
    deposit(amount) {
        if (amount <= 0) throw new Error('Amount must be positive');
        this.#balance += amount;
        this.#addTransaction('deposit', amount);
        return this.#balance;
    }
    
    withdraw(amount) {
        if (amount <= 0) throw new Error('Amount must be positive');
        if (amount > this.#balance) throw new Error('Insufficient funds');
        this.#balance -= amount;
        this.#addTransaction('withdraw', amount);
        return this.#balance;
    }
    
    getBalance() {
        return this.#balance;
    }
    
    #addTransaction(type, amount) {
        this.#transactions.push({ type, amount, date: new Date() });
    }
}

function demoEncapsulation() {
    const resultDiv = document.getElementById('encapsulation-result');
    
    resultDiv.innerHTML = `
class BankAccount {<br>
&nbsp;&nbsp;#balance = 0;  // 私有字段<br>
&nbsp;&nbsp;#transactions = [];<br>
&nbsp;&nbsp;<br>
&nbsp;&nbsp;deposit(amount) {<br>
&nbsp;&nbsp;&nbsp;&nbsp;// 验证和封装<br>
&nbsp;&nbsp;&nbsp;&nbsp;this.#balance += amount;<br>
&nbsp;&nbsp;}<br>
}<br><br>
const account = new BankAccount(1000);<br><br>
✅ #balance 是真正的私有属性<br>
❌ account.#balance 会报错！<br><br>
只能通过公共方法访问:<br>
account.getBalance()<br>
account.deposit(500)
    `;
}

function demoBankAccount() {
    const resultDiv = document.getElementById('encapsulation-result');
    
    try {
        const account = new BankAccount(1000);
        const afterDeposit = account.deposit(500);
        const afterWithdraw = account.withdraw(200);
        
        resultDiv.innerHTML = `
const account = new BankAccount(1000);<br>
初始余额: 1000<br><br>
account.deposit(500)<br>
✅ 存款后余额: ${afterDeposit}<br><br>
account.withdraw(200)<br>
✅ 取款后余额: ${afterWithdraw}<br><br>
<b>封装优势:</b><br>
1. 数据保护 - #balance无法从外部直接修改<br>
2. 验证逻辑 - deposit/withdraw中可添加验证<br>
3. 接口清晰 - 只暴露必要的方法
        `;
    } catch (error) {
        resultDiv.innerHTML = `❌ 错误: ${error.message}`;
    }
}

// this 指向演示
function demoThisBinding() {
    const resultDiv = document.getElementById('this-result');
    
    function foo() {
        return this;
    }
    
    const obj = {
        name: '张三',
        greet: function() {
            return this.name;
        }
    };
    
    function Person(name) {
        this.name = name;
    }
    const person = new Person('李四');
    
    resultDiv.innerHTML = `
<b>this的四种绑定规则:</b><br><br>
1. <b>默认绑定:</b> function foo() { return this; }<br>
&nbsp;&nbsp;foo() → window/global (严格模式undefined)<br><br>

2. <b>隐式绑定:</b> obj.greet()<br>
&nbsp;&nbsp;this → obj<br>
&nbsp;&nbsp;结果: "${obj.greet()}"<br><br>

3. <b>显式绑定:</b> greet.call(person)<br>
&nbsp;&nbsp;this → person<br><br>

4. <b>new绑定:</b> new Person('李四')<br>
&nbsp;&nbsp;this → 新创建的对象<br>
&nbsp;&nbsp;结果: ${JSON.stringify({name: person.name})}
    `;
}

function demoThisLoss() {
    const resultDiv = document.getElementById('this-result');
    
    const obj = {
        name: '张三',
        greet: function() {
            return `Hello, ${this.name}`;
        }
    };
    
    const greet = obj.greet;
    
    resultDiv.innerHTML = `
const obj = {<br>
&nbsp;&nbsp;name: '张三',<br>
&nbsp;&nbsp;greet: function() {<br>
&nbsp;&nbsp;&nbsp;&nbsp;return \`Hello, \${this.name}\`;<br>
&nbsp;&nbsp;}<br>
};<br><br>
obj.greet() = "${obj.greet()}" ✅<br><br>
<b>this丢失的情况:</b><br>
const greet = obj.greet;<br>
greet() = "${greet()}" ❌ (this指向window)<br><br>
setTimeout(obj.greet, 100) → "Hello, undefined" ❌<br><br>
<b>解决方案:</b><br>
const boundGreet = obj.greet.bind(obj);<br>
boundGreet() = "${obj.greet.bind(obj)()}" ✅
    `;
}

function demoArrowThis() {
    const resultDiv = document.getElementById('this-result');
    
    const obj = {
        name: '张三',
        traditional: function() {
            const that = this;
            setTimeout(function() {
                resultDiv.innerHTML += `<br>传统函数: ${that.name} ✅ (需要保存this)`;
            }, 10);
            return 'Traditional function';
        },
        arrow: function() {
            setTimeout(() => {
                resultDiv.innerHTML += `<br>箭头函数: ${this.name} ✅ (自动绑定)`;
            }, 20);
            return 'Arrow function';
        }
    };
    
    resultDiv.innerHTML = `
<b>箭头函数的this:</b><br><br>
箭头函数没有自己的this，继承外层作用域<br><br>
const obj = {<br>
&nbsp;&nbsp;name: '张三',<br>
&nbsp;&nbsp;traditional: function() {<br>
&nbsp;&nbsp;&nbsp;&nbsp;setTimeout(function() {<br>
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;console.log(this.name); // undefined ❌<br>
&nbsp;&nbsp;&nbsp;&nbsp;}, 100);<br>
&nbsp;&nbsp;},<br>
&nbsp;&nbsp;arrow: function() {<br>
&nbsp;&nbsp;&nbsp;&nbsp;setTimeout(() => {<br>
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;console.log(this.name); // "张三" ✅<br>
&nbsp;&nbsp;&nbsp;&nbsp;}, 100);<br>
&nbsp;&nbsp;}<br>
};<br><br>
执行结果:
    `;
    
    obj.traditional();
    obj.arrow();
}

function demoCallApplyBind() {
    const resultDiv = document.getElementById('this-result');
    
    function greet(greeting, punctuation) {
        return `${greeting}, I'm ${this.name}${punctuation}`;
    }
    
    const person = { name: '张三' };
    
    const callResult = greet.call(person, 'Hello', '!');
    const applyResult = greet.apply(person, ['Hi', '.']);
    const boundGreet = greet.bind(person, 'Hey');
    const bindResult = boundGreet('?');
    
    resultDiv.innerHTML = `
function greet(greeting, punctuation) {<br>
&nbsp;&nbsp;return \`\${greeting}, I'm \${this.name}\${punctuation}\`;<br>
}<br>
const person = { name: '张三' };<br><br>
<b>call:</b> 参数逐个传递<br>
greet.call(person, 'Hello', '!')<br>
→ "${callResult}"<br><br>

<b>apply:</b> 参数作为数组传递<br>
greet.apply(person, ['Hi', '.'])<br>
→ "${applyResult}"<br><br>

<b>bind:</b> 返回新函数，不立即执行<br>
const boundGreet = greet.bind(person, 'Hey');<br>
boundGreet('?')<br>
→ "${bindResult}"
    `;
}

// 页面加载完成提示
window.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 面向对象编程教程已加载完成！');
    console.log('💡 本章节包含:');
    console.log('  - 构造函数和原型链');
    console.log('  - ES6 Class语法');
    console.log('  - 继承和多态');
    console.log('  - 封装技术');
    console.log('  - this指向详解');
});
