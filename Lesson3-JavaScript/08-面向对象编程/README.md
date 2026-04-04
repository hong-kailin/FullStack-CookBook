# 08-面向对象编程

## 学习目标

- [x] 理解面向对象编程的核心概念
- [x] 掌握构造函数和原型链
- [x] 熟练使用 ES6 Class 语法
- [x] 理解继承和多态
- [x] 掌握封装技术
- [x] 深入理解 this 指向

---

## 一、面向对象编程基础

### 1.1 什么是面向对象编程？

面向对象编程（Object-Oriented Programming，OOP）是一种编程范式，核心思想是将数据（属性）和操作数据的方法组织在一起。

**核心概念：**
- **类（Class）**：对象的蓝图/模板
- **对象（Object）**：类的实例
- **封装（Encapsulation）**：隐藏内部细节，暴露接口
- **继承（Inheritance）**：子类继承父类的特性
- **多态（Polymorphism）**：同一接口，不同实现

```javascript
// 生活中的例子：汽车
class Car {
    constructor(brand, color) {
        this.brand = brand;  // 属性：品牌
        this.color = color;  // 属性：颜色
        this.speed = 0;      // 属性：速度
    }
    
    // 方法：加速
    accelerate() {
        this.speed += 10;
    }
    
    // 方法：获取信息
    getInfo() {
        return `${this.color}的${this.brand}，速度${this.speed}km/h`;
    }
}

const myCar = new Car('宝马', '白色');
myCar.accelerate();
console.log(myCar.getInfo());  // "白色的宝马，速度10km/h"
```

### 1.2 构造函数

构造函数是创建对象的函数模板：

```javascript
// ES5 构造函数
function Person(name, age) {
    // this 指向新创建的实例
    this.name = name;
    this.age = age;
}

// 原型方法（共享）
Person.prototype.greet = function() {
    return `Hello, I'm ${this.name}`;
};

// 创建实例
const person1 = new Person('张三', 25);
const person2 = new Person('李四', 30);

console.log(person1.greet());  // "Hello, I'm 张三"
console.log(person2.greet());  // "Hello, I'm 李四"

// 检查原型关系
console.log(person1.__proto__ === Person.prototype);  // true
console.log(person1.constructor === Person);          // true
```

**new 关键字做了什么？**

1. 创建一个新的空对象
2. 将新对象的原型（__proto__）链接到构造函数的 prototype
3. 将构造函数中的 this 绑定到这个新对象
4. 执行构造函数代码
5. 返回这个新对象（除非构造函数返回了其他对象）

```javascript
// 模拟 new 的实现
function myNew(constructor, ...args) {
    // 1. 创建新对象，继承构造函数的原型
    const obj = Object.create(constructor.prototype);
    
    // 2. 执行构造函数，绑定 this
    const result = constructor.apply(obj, args);
    
    // 3. 返回对象（如果构造函数返回对象则返回该对象）
    return result instanceof Object ? result : obj;
}

const person = myNew(Person, '王五', 28);
```

---

## 二、原型链

### 2.1 什么是原型？

每个 JavaScript 对象都有一个内部属性 `[[Prototype]]`（可通过 `__proto__` 访问），指向它的原型对象。

```javascript
const obj = {};
console.log(obj.__proto__ === Object.prototype);  // true

// 原型链：obj → Object.prototype → null
```

### 2.2 原型链查找

当访问对象的属性或方法时，JavaScript 会沿着原型链向上查找：

```javascript
function Animal(name) {
    this.name = name;
}

Animal.prototype.eat = function() {
    return `${this.name} is eating`;
};

const dog = new Animal('旺财');

// 查找过程：
// 1. dog 自身有 name 属性吗？有！
console.log(dog.name);  // "旺财"

// 2. dog 自身有 eat 方法吗？没有！
// 3. 去 dog.__proto__ (Animal.prototype) 找？有！
console.log(dog.eat());  // "旺财 is eating"

// 4. dog 自身有 toString 方法吗？没有！
// 5. 去 dog.__proto__ (Animal.prototype) 找？没有！
// 6. 去 Animal.prototype.__proto__ (Object.prototype) 找？有！
console.log(dog.toString());  // "[object Object]"
```

### 2.3 原型链图示

```
狗实例 (dog)
    │
    │ __proto__
    ▼
Animal.prototype
    │ eat()
    │ __proto__
    ▼
Object.prototype
    │ toString()
    │ hasOwnProperty()
    │ __proto__
    ▼
   null
```

### 2.4 instanceof 原理

```javascript
console.log(dog instanceof Animal);  // true
console.log(dog instanceof Object);  // true

// instanceof 检查原型链
function myInstanceof(obj, constructor) {
    let proto = Object.getPrototypeOf(obj);
    
    while (proto !== null) {
        if (proto === constructor.prototype) {
            return true;
        }
        proto = Object.getPrototypeOf(proto);
    }
    
    return false;
}
```

### 2.5 原型继承

```javascript
// 父类
function Animal(name) {
    this.name = name;
    this.type = 'animal';
}

Animal.prototype.eat = function() {
    console.log(`${this.name} is eating`);
};

// 子类
function Dog(name, breed) {
    // 继承父类属性
    Animal.call(this, name);
    this.breed = breed;
}

// 继承父类原型
Dog.prototype = Object.create(Animal.prototype);

// 修复构造函数
Dog.prototype.constructor = Dog;

// 添加子类方法
Dog.prototype.bark = function() {
    console.log(`${this.name} says: Woof!`);
};

const dog = new Dog('旺财', '金毛');
dog.eat();   // "旺财 is eating" (继承自 Animal)
dog.bark();  // "旺财 says: Woof!" (Dog 自己的方法)

console.log(dog instanceof Dog);     // true
console.log(dog instanceof Animal);  // true
```

---

## 三、ES6 Class 语法

### 3.1 Class 基础

ES6 引入了更清晰的 Class 语法，本质仍是原型继承的语法糖：

```javascript
class Person {
    // 构造函数
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    
    // 实例方法
    greet() {
        return `Hello, I'm ${this.name}`;
    }
    
    // getter
    get info() {
        return `${this.name}, ${this.age} years old`;
    }
    
    // setter
    set birthYear(year) {
        this.age = new Date().getFullYear() - year;
    }
    
    // 静态方法
    static isHuman(obj) {
        return obj instanceof Person;
    }
}

const person = new Person('张三', 25);
console.log(person.greet());  // "Hello, I'm 张三"
console.log(person.info);     // "张三, 25 years old"

person.birthYear = 1998;
console.log(person.age);      // 26 (假设当前是2024年)

console.log(Person.isHuman(person));  // true
```

### 3.2 类的继承

```javascript
class Animal {
    constructor(name) {
        this.name = name;
    }
    
    eat() {
        console.log(`${this.name} is eating`);
    }
    
    sleep() {
        console.log(`${this.name} is sleeping`);
    }
}

class Dog extends Animal {
    constructor(name, breed) {
        super(name);  // 调用父类构造函数
        this.breed = breed;
    }
    
    // 重写父类方法
    eat() {
        console.log(`${this.name} the ${this.breed} is eating dog food`);
    }
    
    // 子类特有方法
    bark() {
        console.log(`${this.name} says: Woof!`);
    }
    
    // 调用父类方法
    sleep() {
        console.log(`${this.name} curls up and...`);
        super.sleep();  // 调用父类的 sleep
    }
}

const dog = new Dog('旺财', '金毛');
dog.eat();    // "旺财 the 金毛 is eating dog food"
dog.bark();   // "旺财 says: Woof!"
dog.sleep();  // "旺财 curls up and..." + "旺财 is sleeping"
```

### 3.3 super 关键字

```javascript
class Parent {
    constructor(value) {
        this.value = value;
    }
    
    method() {
        return 'Parent method';
    }
    
    static staticMethod() {
        return 'Parent static';
    }
}

class Child extends Parent {
    constructor(value, extra) {
        super(value);  // 调用父类构造函数
        this.extra = extra;
    }
    
    method() {
        // 调用父类实例方法
        const parentResult = super.method();
        return `${parentResult} + Child method`;
    }
    
    static staticMethod() {
        // 调用父类静态方法
        const parentResult = super.staticMethod();
        return `${parentResult} + Child static`;
    }
}
```

---

## 四、封装

### 4.1 什么是封装？

封装是将数据（属性）和操作数据的方法捆绑在一起，并隐藏内部实现细节。

### 4.2 私有属性（约定）

```javascript
class BankAccount {
    constructor(balance) {
        // 以下划线开头表示私有（约定）
        this._balance = balance;
    }
    
    // 提供公共方法访问私有属性
    getBalance() {
        return this._balance;
    }
    
    deposit(amount) {
        if (amount > 0) {
            this._balance += amount;
            return true;
        }
        return false;
    }
    
    withdraw(amount) {
        if (amount > 0 && amount <= this._balance) {
            this._balance -= amount;
            return true;
        }
        return false;
    }
}

const account = new BankAccount(1000);
// 外部仍可直接访问 _balance（只是约定）
// 但不应该这样做
```

### 4.3 真正的私有字段（ES2022）

```javascript
class BankAccount {
    // 真正的私有字段
    #balance = 0;
    #transactions = [];
    
    constructor(initialBalance) {
        this.#balance = initialBalance;
    }
    
    deposit(amount) {
        if (amount <= 0) {
            throw new Error('Amount must be positive');
        }
        
        this.#balance += amount;
        this.#addTransaction('deposit', amount);
        return this.#balance;
    }
    
    withdraw(amount) {
        if (amount <= 0) {
            throw new Error('Amount must be positive');
        }
        
        if (amount > this.#balance) {
            throw new Error('Insufficient funds');
        }
        
        this.#balance -= amount;
        this.#addTransaction('withdraw', amount);
        return this.#balance;
    }
    
    getBalance() {
        return this.#balance;
    }
    
    // 私有方法
    #addTransaction(type, amount) {
        this.#transactions.push({ type, amount, date: new Date() });
    }
}

const account = new BankAccount(1000);
account.deposit(500);
console.log(account.getBalance());  // 1500

// account.#balance;  // SyntaxError: Private field must be declared
```

### 4.4 Getter 和 Setter

```javascript
class Temperature {
    constructor(celsius) {
        this._celsius = celsius;
    }
    
    // getter
    get celsius() {
        return this._celsius;
    }
    
    // setter
    set celsius(value) {
        if (value < -273.15) {
            throw new Error('Temperature below absolute zero');
        }
        this._celsius = value;
    }
    
    // 华氏度 getter（计算属性）
    get fahrenheit() {
        return this._celsius * 9 / 5 + 32;
    }
    
    // 华氏度 setter
    set fahrenheit(value) {
        this._celsius = (value - 32) * 5 / 9;
    }
}

const temp = new Temperature(25);
console.log(temp.celsius);     // 25
temp.celsius = 30;
console.log(temp.fahrenheit);  // 86

temp.fahrenheit = 100;
console.log(temp.celsius);     // 37.777...
```

---

## 五、this 指向详解

### 5.1 this 的四种绑定规则

```javascript
// 1. 默认绑定（严格模式为 undefined，非严格为全局对象）
function foo() {
    console.log(this);
}
foo();  // window（浏览器）或 global（Node.js）

// 2. 隐式绑定（方法调用）
const obj = {
    name: '张三',
    greet() {
        console.log(this.name);  // "张三"
    }
};
obj.greet();

// 3. 显式绑定（call, apply, bind）
function greet() {
    console.log(`Hello, ${this.name}`);
}

const person = { name: '李四' };
greet.call(person);   // "Hello, 李四"
greet.apply(person);  // "Hello, 李四"

const boundGreet = greet.bind(person);
boundGreet();  // "Hello, 李四"

// 4. new 绑定
function Person(name) {
    this.name = name;  // this 指向新创建的对象
}
const p = new Person('王五');
```

### 5.2 call、apply、bind 的区别

```javascript
function introduce(greeting, punctuation) {
    console.log(`${greeting}, I'm ${this.name}${punctuation}`);
}

const person = { name: '张三' };

// call - 参数逐个传递
introduce.call(person, 'Hello', '!');

// apply - 参数作为数组传递
introduce.apply(person, ['Hi', '.']);

// bind - 返回新函数，不会立即执行
const introducePerson = introduce.bind(person, 'Hey');
introducePerson('?');
```

### 5.3 箭头函数的 this

```javascript
const obj = {
    name: '张三',
    
    // 传统函数：this 取决于调用方式
    traditional: function() {
        console.log('Traditional:', this.name);  // "张三"
        
        setTimeout(function() {
            console.log('Traditional in setTimeout:', this.name);  // undefined!
        }, 100);
    },
    
    // 箭头函数：this 继承自外层作用域
    arrow: function() {
        console.log('Arrow:', this.name);  // "张三"
        
        setTimeout(() => {
            console.log('Arrow in setTimeout:', this.name);  // "张三" ✅
        }, 100);
    }
};

obj.traditional();
obj.arrow();
```

### 5.4 this 绑定丢失

```javascript
const obj = {
    name: '张三',
    greet() {
        console.log(`Hello, ${this.name}`);
    }
};

obj.greet();  // "Hello, 张三" ✅

// 1. 赋值给变量
const greet = obj.greet;
greet();  // "Hello, undefined" ❌ this 丢失

// 2. 作为回调函数
setTimeout(obj.greet, 100);  // "Hello, undefined" ❌

// 3. 事件监听
document.getElementById('btn').addEventListener('click', obj.greet);  // this 指向按钮元素

// 解决方案
const boundGreet = obj.greet.bind(obj);
setTimeout(boundGreet, 100);  // "Hello, 张三" ✅

// 或使用箭头函数
const obj2 = {
    name: '李四',
    greet: () => {
        console.log(`Hello, ${this.name}`);  // 注意：箭头函数的 this 不会指向 obj2！
    }
};
```

---

## 六、多态

### 6.1 多态的概念

多态是指同一操作作用于不同的对象，可以有不同的解释，产生不同的执行结果。

```javascript
class Shape {
    getArea() {
        throw new Error('Subclass must implement getArea method');
    }
    
    describe() {
        return `This shape has an area of ${this.getArea()}`;
    }
}

class Rectangle extends Shape {
    constructor(width, height) {
        super();
        this.width = width;
        this.height = height;
    }
    
    getArea() {
        return this.width * this.height;
    }
}

class Circle extends Shape {
    constructor(radius) {
        super();
        this.radius = radius;
    }
    
    getArea() {
        return Math.PI * this.radius ** 2;
    }
}

class Triangle extends Shape {
    constructor(base, height) {
        super();
        this.base = base;
        this.height = height;
    }
    
    getArea() {
        return 0.5 * this.base * this.height;
    }
}

// 多态使用
const shapes = [
    new Rectangle(5, 10),
    new Circle(7),
    new Triangle(4, 6)
];

shapes.forEach(shape => {
    console.log(shape.describe());
    // 同一方法调用，不同对象产生不同结果
});
```

---

## 七、实战练习

### 练习1：实现一个完整的类层次结构

```javascript
// 基类：用户
class User {
    #password;
    
    constructor(username, password) {
        this.username = username;
        this.#password = password;
        this.createdAt = new Date();
    }
    
    validatePassword(password) {
        return this.#password === password;
    }
    
    getInfo() {
        return {
            username: this.username,
            createdAt: this.createdAt
        };
    }
}

// 子类：管理员
class Admin extends User {
    constructor(username, password, level) {
        super(username, password);
        this.level = level;
        this.permissions = ['read', 'write', 'delete'];
    }
    
    deleteUser(user) {
        if (this.level >= 2) {
            console.log(`${this.username} deleted ${user.username}`);
            return true;
        }
        console.log('Permission denied');
        return false;
    }
}

// 子类：普通用户
class RegularUser extends User {
    constructor(username, password) {
        super(username, password);
        this.permissions = ['read'];
    }
}
```

---

## 八、常见问题 FAQ

**Q: Class 和构造函数有什么区别？**

A: ES6 Class 本质上是构造函数的语法糖，底层仍然是原型继承。Class 语法更清晰，支持 extends、super、static 等关键字。

**Q: __proto__ 和 prototype 的区别？**

A: `prototype` 是函数的属性，指向原型对象。`__proto__` 是对象的属性，指向该对象的原型。实例的 `__proto__` 等于构造函数的 `prototype`。

**Q: 如何实现真正的私有属性？**

A: ES2022 引入了 `#` 语法声明私有字段，外部无法访问。在此之前可以使用闭包或 WeakMap 模拟私有属性。

**Q: this 在箭头函数中如何工作？**

A: 箭头函数没有自己的 this，它会继承外层作用域的 this。这使得箭头函数非常适合作为回调函数。

**Q: instanceof 是如何判断的？**

A: instanceof 检查右侧构造函数的 prototype 是否出现在左侧对象的原型链上。

**Q: 如何避免 this 绑定丢失？**

A: 可以使用 bind 方法绑定 this，使用箭头函数定义方法，或者在调用时使用 call/apply。

---

**继续学习：[09-错误处理与调试](../09-错误处理与调试/)**
