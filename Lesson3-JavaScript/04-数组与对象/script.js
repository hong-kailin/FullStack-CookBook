// ============================================
// 04-数组与对象 - 交互式演示脚本
// ============================================

let demoArray = [1, 2, 3, 4, 5];
let demoObject = { name: "张三", age: 25, city: "北京" };

// ============================================
// 数组方法演示
// ============================================

function updateArrayDisplay() {
    document.getElementById('current-array').textContent = JSON.stringify(demoArray);
}

function showResult(message) {
    document.getElementById('array-result').innerHTML = message;
}

function pushDemo() {
    const newLength = demoArray.push(Math.floor(Math.random() * 100) + 1);
    updateArrayDisplay();
    showResult(`✅ push() 在末尾添加元素<br>新数组长度: ${newLength}<br>数组: [${demoArray.join(', ')}]`);
}

function popDemo() {
    if (demoArray.length === 0) {
        showResult('❌ 数组为空，无法 pop');
        return;
    }
    const removed = demoArray.pop();
    updateArrayDisplay();
    showResult(`✅ pop() 移除末尾元素<br>被移除的元素: ${removed}<br>数组: [${demoArray.join(', ')}]`);
}

function shiftDemo() {
    if (demoArray.length === 0) {
        showResult('❌ 数组为空，无法 shift');
        return;
    }
    const removed = demoArray.shift();
    updateArrayDisplay();
    showResult(`✅ shift() 移除开头元素<br>被移除的元素: ${removed}<br>数组: [${demoArray.join(', ')}]`);
}

function unshiftDemo() {
    const newLength = demoArray.unshift(Math.floor(Math.random() * 100) + 1);
    updateArrayDisplay();
    showResult(`✅ unshift() 在开头添加元素<br>新数组长度: ${newLength}<br>数组: [${demoArray.join(', ')}]`);
}

function sliceDemo() {
    const sliced = demoArray.slice(1, 4);
    showResult(`✅ slice(1, 4) 截取索引 1 到 4（不包括 4）<br>原数组: [${demoArray.join(', ')}]<br>新数组: [${sliced.join(', ')}]<br>💡 slice 不改变原数组`);
}

function spliceDemo() {
    const removed = demoArray.splice(2, 1, '新元素');
    updateArrayDisplay();
    showResult(`✅ splice(2, 1, '新元素') 从索引 2 删除 1 个元素并插入新元素<br>被删除的: [${removed.join(', ')}]<br>新数组: [${demoArray.join(', ')}]<br>💡 splice 会改变原数组`);
}

function mapDemo() {
    const doubled = demoArray.map(x => x * 2);
    showResult(`✅ map(x => x * 2) 每个元素乘以 2<br>原数组: [${demoArray.join(', ')}]<br>新数组: [${doubled.join(', ')}]<br>💡 map 返回新数组，不改变原数组`);
}

function filterDemo() {
    const evens = demoArray.filter(x => x % 2 === 0);
    showResult(`✅ filter(x => x % 2 === 0) 保留偶数<br>原数组: [${demoArray.join(', ')}]<br>新数组: [${evens.join(', ')}]<br>💡 filter 返回新数组，不改变原数组`);
}

function reduceDemo() {
    const sum = demoArray.reduce((acc, curr) => acc + curr, 0);
    showResult(`✅ reduce((acc, curr) => acc + curr, 0) 累加<br>数组: [${demoArray.join(', ')}]<br>总和: ${sum}<br>💡 reduce 将数组归约为单个值`);
}

function findDemo() {
    const found = demoArray.find(x => x > 3);
    showResult(`✅ find(x => x > 3) 查找第一个大于 3 的元素<br>数组: [${demoArray.join(', ')}]<br>找到: ${found}<br>💡 find 返回第一个符合条件的元素，找不到返回 undefined`);
}

function sortDemo() {
    const sorted = [...demoArray].sort((a, b) => b - a);
    showResult(`✅ sort((a, b) => b - a) 降序排序<br>原数组: [${demoArray.join(', ')}]<br>排序后: [${sorted.join(', ')}]<br>💡 sort 会改变原数组，使用 [...arr] 创建副本`);
}

function resetArray() {
    demoArray = [1, 2, 3, 4, 5];
    updateArrayDisplay();
    showResult('✅ 数组已重置为 [1, 2, 3, 4, 5]');
}

// ============================================
// 对象操作演示
// ============================================

function updateObjectDisplay() {
    document.getElementById('current-object').textContent = JSON.stringify(demoObject, null, 2);
}

function showObjectResult(message) {
    document.getElementById('object-result').innerHTML = message;
}

function addProperty() {
    const key = document.getElementById('obj-key').value;
    const value = document.getElementById('obj-value').value;
    
    if (!key) {
        showObjectResult('❌ 请输入属性名');
        return;
    }
    
    demoObject[key] = value;
    updateObjectDisplay();
    showObjectResult(`✅ 添加属性: ${key} = "${value}"`);
    
    document.getElementById('obj-key').value = '';
    document.getElementById('obj-value').value = '';
}

function deleteProperty() {
    const key = document.getElementById('obj-key').value;
    
    if (!key || !(key in demoObject)) {
        showObjectResult('❌ 属性不存在');
        return;
    }
    
    delete demoObject[key];
    updateObjectDisplay();
    showObjectResult(`✅ 删除属性: ${key}`);
    
    document.getElementById('obj-key').value = '';
}

function showKeys() {
    const keys = Object.keys(demoObject);
    showObjectResult(`✅ Object.keys()<br>结果: ["${keys.join('", "')}"]`);
}

function showValues() {
    const values = Object.values(demoObject);
    showObjectResult(`✅ Object.values()<br>结果: ["${values.join('", "')}"]`);
}

function showEntries() {
    const entries = Object.entries(demoObject);
    let result = '✅ Object.entries()<br>结果:<br>';
    entries.forEach(([key, value]) => {
        result += `  ["${key}", "${value}"]<br>`;
    });
    showObjectResult(result);
}

function resetObject() {
    demoObject = { name: "张三", age: 25, city: "北京" };
    updateObjectDisplay();
    showObjectResult('✅ 对象已重置');
}

// ============================================
// 解构赋值演示
// ============================================

function arrayDestructuring() {
    const arr = [1, 2, 3, 4, 5];
    const [first, second, ...rest] = arr;
    
    document.getElementById('destructuring-result').innerHTML = `
        <strong>数组解构：</strong><br>
        const arr = [${arr.join(', ')}];<br>
        const [first, second, ...rest] = arr;<br><br>
        first: ${first}<br>
        second: ${second}<br>
        rest: [${rest.join(', ')}]
    `;
}

function objectDestructuring() {
    const person = { name: "张三", age: 25, city: "北京" };
    const { name, age, city } = person;
    
    document.getElementById('destructuring-result').innerHTML = `
        <strong>对象解构：</strong><br>
        const person = ${JSON.stringify(person)};<br>
        const { name, age, city } = person;<br><br>
        name: ${name}<br>
        age: ${age}<br>
        city: ${city}
    `;
}

function nestedDestructuring() {
    const user = {
        name: "张三",
        address: {
            city: "北京",
            zip: "100000"
        }
    };
    const { name, address: { city, zip } } = user;
    
    document.getElementById('destructuring-result').innerHTML = `
        <strong>嵌套解构：</strong><br>
        const user = ${JSON.stringify(user, null, 2)};<br>
        const { name, address: { city, zip } } = user;<br><br>
        name: ${name}<br>
        city: ${city}<br>
        zip: ${zip}
    `;
}

// ============================================
// 展开运算符演示
// ============================================

function spreadArray() {
    const arr1 = [1, 2, 3];
    const arr2 = [...arr1, 4, 5];
    
    document.getElementById('spread-result').innerHTML = `
        <strong>展开数组：</strong><br>
        const arr1 = [${arr1.join(', ')}];<br>
        const arr2 = [...arr1, 4, 5];<br><br>
        arr2: [${arr2.join(', ')}]
    `;
}

function spreadObject() {
    const obj1 = { a: 1, b: 2 };
    const obj2 = { ...obj1, c: 3 };
    
    document.getElementById('spread-result').innerHTML = `
        <strong>展开对象：</strong><br>
        const obj1 = ${JSON.stringify(obj1)};<br>
        const obj2 = { ...obj1, c: 3 };<br><br>
        obj2: ${JSON.stringify(obj2)}
    `;
}

function mergeArrays() {
    const arr1 = [1, 2];
    const arr2 = [3, 4];
    const merged = [...arr1, ...arr2];
    
    document.getElementById('spread-result').innerHTML = `
        <strong>合并数组：</strong><br>
        const arr1 = [${arr1.join(', ')}];<br>
        const arr2 = [${arr2.join(', ')}];<br>
        const merged = [...arr1, ...arr2];<br><br>
        merged: [${merged.join(', ')}]
    `;
}

function mergeObjects() {
    const obj1 = { a: 1, b: 2 };
    const obj2 = { b: 3, c: 4 };
    const merged = { ...obj1, ...obj2 };
    
    document.getElementById('spread-result').innerHTML = `
        <strong>合并对象：</strong><br>
        const obj1 = ${JSON.stringify(obj1)};<br>
        const obj2 = ${JSON.stringify(obj2)};<br>
        const merged = { ...obj1, ...obj2 };<br><br>
        merged: ${JSON.stringify(merged)}<br><br>
        💡 注意：obj2 的 b 覆盖了 obj1 的 b
    `;
}

// 初始化
updateArrayDisplay();
updateObjectDisplay();
