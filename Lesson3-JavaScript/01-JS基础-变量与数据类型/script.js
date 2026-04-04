/**
 * 01-JS基础：变量与数据类型
 * 交互演示脚本
 */

// ============================================
// 一、变量声明演示
// ============================================

function demoVar() {
  const output = document.getElementById('output1');
  let result = '=== var 演示 ===\n\n';
  
  // var 可以在同一作用域重复声明
  var name = "Alice";
  result += `1. 第一次声明: var name = "${name}"\n`;
  
  var name = "Bob";  // 可以重复声明，后面的覆盖前面的
  result += `2. 第二次声明: var name = "${name}"\n`;
  result += `   （注意：var 可以重复声明！）\n\n`;
  
  // var 可以重新赋值
  name = "Charlie";
  result += `3. 重新赋值: name = "${name}"\n`;
  result += `   （var 可以重新赋值）\n\n`;
  
  // 变量提升演示
  result += '4. 变量提升（hoisting）:\n';
  result += '   console.log(hoistedVar); // undefined\n';
  result += '   var hoistedVar = "我被提升了";\n';
  result += '   （声明被提升到顶部，但赋值没有）\n';
  
  output.innerHTML = formatOutput(result);
  console.log('=== var 演示 ===');
  console.log(result);
}

function demoLet() {
  const output = document.getElementById('output1');
  let result = '=== let 演示 ===\n\n';
  
  let age = 25;
  result += `1. 声明: let age = ${age}\n`;
  
  // let 可以重新赋值
  age = 30;
  result += `2. 重新赋值: age = ${age}\n`;
  result += `   （let 可以重新赋值）\n\n`;
  
  // let 不能重复声明
  result += '3. 重复声明测试:\n';
  result += '   // let age = 35;\n';
  result += '   （会报错：SyntaxError: Identifier "age" has already been declared）\n\n';
  
  // 块级作用域演示
  result += '4. 块级作用域:\n';
  {
    let blockVar = "我在块级作用域内";
    result += `   { let blockVar = "${blockVar}"; }\n`;
  }
  result += '   // console.log(blockVar);\n';
  result += '   （会报错：ReferenceError: blockVar is not defined）\n';
  result += '   （块级作用域外无法访问）';
  
  output.innerHTML = formatOutput(result);
  console.log('=== let 演示 ===');
  console.log(result);
}

function demoConst() {
  const output = document.getElementById('output1');
  let result = '=== const 演示 ===\n\n';
  
  const PI = 3.14159;
  result += `1. 声明常量: const PI = ${PI}\n\n`;
  
  // const 不能重新赋值
  result += '2. 重新赋值测试:\n';
  result += '   // PI = 3.14;\n';
  result += '   （会报错：TypeError: Assignment to constant variable）\n\n';
  
  // const 声明时必须赋值
  result += '3. 声明时必须赋值:\n';
  result += '   // const EMPTY;\n';
  result += '   （会报错：SyntaxError: Missing initializer）\n\n';
  
  // const 对象可以修改属性
  result += '4. const 对象的可变性:\n';
  const user = { name: "张三", age: 25 };
  result += `   const user = { name: "${user.name}", age: ${user.age} };\n`;
  user.age = 26;
  result += `   user.age = ${user.age};\n`;
  result += `   （对象属性可以修改！）\n`;
  result += `   当前: { name: "${user.name}", age: ${user.age} }\n\n`;
  result += '   // user = {};\n';
  result += '   （但不能重新赋值整个对象）';
  
  output.innerHTML = formatOutput(result);
  console.log('=== const 演示 ===');
  console.log(result);
}

// ============================================
// 二、数据类型演示
// ============================================

function showType(type) {
  const output = document.getElementById('output2');
  let result = '';
  
  switch(type) {
    case 'string':
      result = `=== String（字符串）===\n\n`;
      result += `定义：用于表示文本数据\n\n`;
      result += `示例：\n`;
      result += `  let single = '单引号';\n`;
      result += `  let double = "双引号";\n`;
      result += `  let template = \`模板字符串\`;\n\n`;
      result += `检测类型：\n`;
      result += `  typeof "Hello"  →  "string"\n\n`;
      result += `常用方法：\n`;
      result += `  .length - 字符串长度\n`;
      result += `  .toUpperCase() - 转大写\n`;
      result += `  .indexOf() - 查找位置\n`;
      result += `  .slice() - 截取子串`;
      break;
      
    case 'number':
      result = `=== Number（数字）===\n\n`;
      result += `定义：用于表示整数和浮点数\n\n`;
      result += `示例：\n`;
      result += `  let integer = 42;\n`;
      result += `  let float = 3.14159;\n`;
      result += `  let scientific = 2.5e6;  // 2500000\n\n`;
      result += `特殊值：\n`;
      result += `  Infinity - 正无穷\n`;
      result += `  -Infinity - 负无穷\n`;
      result += `  NaN - 非数字（Not a Number）\n\n`;
      result += `注意：0.1 + 0.2 !== 0.3（浮点数精度问题）`;
      break;
      
    case 'boolean':
      result = `=== Boolean（布尔值）===\n\n`;
      result += `定义：只有两个值：true 或 false\n\n`;
      result += `示例：\n`;
      result += `  let isActive = true;\n`;
      result += `  let isComplete = false;\n\n`;
      result += `应用场景：\n`;
      result += `  if (isActive) { /* 执行 */ }\n\n`;
      result += `falsy 值（会被转为 false）：\n`;
      result += `  false, 0, "", null, undefined, NaN`;
      break;
      
    case 'undefined':
      result = `=== Undefined（未定义）===\n\n`;
      result += `定义：表示变量已声明但未赋值\n\n`;
      result += `示例：\n`;
      result += `  let user;\n`;
      result += `  console.log(user);  // undefined\n\n`;
      result += `typeof 检测：\n`;
      result += `  typeof undefined  →  "undefined"\n\n`;
      result += `注意：\n`;
      result += `  函数无返回值时，默认返回 undefined`;
      break;
      
    case 'null':
      result = `=== Null（空值）===\n\n`;
      result += `定义：表示"有意"的空值或无值\n\n`;
      result += `示例：\n`;
      result += `  let user = null;\n`;
      result += `  console.log(user);  // null\n\n`;
      result += `typeof 检测：\n`;
      result += `  typeof null  →  "object"（历史bug！）\n\n`;
      result += `正确检测方式：\n`;
      result += `  value === null  →  true/false\n\n`;
      result += `vs undefined：\n`;
      result += `  undefined - 未赋值\n`;
      result += `  null - 已赋值但值为空`;
      break;
      
    case 'object':
      result = `=== Object（对象）===\n\n`;
      result += `定义：键值对的集合，引用类型\n\n`;
      result += `示例：\n`;
      result += `  let user = {\n`;
      result += `    name: "张三",\n`;
      result += `    age: 25,\n`;
      result += `    isStudent: false\n`;
      result += `  };\n\n`;
      result += `访问属性：\n`;
      result += `  user.name      → "张三"\n`;
      result += `  user["age"]    → 25\n\n`;
      result += `typeof 检测：\n`;
      result += `  typeof {}      → "object"\n`;
      result += `  typeof []      → "object"\n`;
      result += `  Array.isArray([]) → true`;
      break;
  }
  
  output.innerHTML = formatOutput(result);
  console.log(result);
}

// ============================================
// 三、typeof 演示
// ============================================

function checkType() {
  const input = document.getElementById('typeofInput').value;
  const output = document.getElementById('output3');
  
  let result = `=== typeof 检测结果 ===\n\n`;
  result += `输入值: ${input}\n`;
  result += `输入类型: ${typeof input}\n\n`;
  
  // 尝试解析为不同的类型
  let parsedValue;
  
  // 尝试数字
  if (input === '') {
    parsedValue = '';
    result += `解析为空字符串\n`;
  } else if (input === 'null') {
    parsedValue = null;
    result += `解析为 null\n`;
    result += `  typeof null = "${typeof parsedValue}"（历史bug！）\n\n`;
  } else if (input === 'undefined') {
    parsedValue = undefined;
    result += `解析为 undefined\n`;
  } else if (input === 'true' || input === 'false') {
    parsedValue = input === 'true';
    result += `解析为布尔值: ${parsedValue}\n`;
  } else if (!isNaN(input) && input !== '') {
    parsedValue = Number(input);
    result += `解析为数字: ${parsedValue}\n`;
  } else {
    parsedValue = input;
    result += `保持为字符串\n`;
  }
  
  result += `\n检测结果：\n`;
  result += `  值: ${parsedValue}\n`;
  result += `  typeof: "${typeof parsedValue}"\n`;
  
  // 特殊提示
  if (parsedValue === null) {
    result += `\n⚠️ 提示：typeof null 返回 "object" 是历史遗留bug！`;
    result += `\n   正确检测null的方式：value === null`;
  }
  
  output.innerHTML = formatOutput(result);
  console.log(result);
}

// ============================================
// 四、类型转换演示
// ============================================

function convertType(type) {
  const output = document.getElementById('output4');
  let result = '';
  
  switch(type) {
    case 'string':
      result = `=== 转字符串 ===\n\n`;
      result += `String(123)           → "${String(123)}"\n`;
      result += `String(true)          → "${String(true)}"\n`;
      result += `String(null)          → "${String(null)}"\n`;
      result += `String(undefined)     → "${String(undefined)}"\n`;
      result += `(456).toString()      → "${(456).toString()}"\n`;
      result += `(3.14159).toFixed(2)  → "${(3.14159).toFixed(2)}"\n`;
      break;
      
    case 'number':
      result = `=== 转数字 ===\n\n`;
      result += `Number("123")         → ${Number("123")}\n`;
      result += `Number("3.14")        → ${Number("3.14")}\n`;
      result += `Number("")            → ${Number("")}（空字符串转为0）\n`;
      result += `Number("abc")         → ${Number("abc")}（NaN）\n`;
      result += `Number(true)          → ${Number(true)}\n`;
      result += `Number(false)         → ${Number(false)}\n`;
      result += `parseInt("45.9")      → ${parseInt("45.9")}\n`;
      result += `parseFloat("3.14")    → ${parseFloat("3.14")}\n`;
      result += `+"100"                → ${+"100"}（一元加号）`;
      break;
      
    case 'boolean':
      result = `=== 转布尔值 ===\n\n`;
      result += `Truthy 值（转为 true）：\n`;
      result += `  Boolean(1)          → ${Boolean(1)}\n`;
      result += `  Boolean("hello")    → ${Boolean("hello")}\n`;
      result += `  Boolean([])         → ${Boolean([])}（空数组）\n`;
      result += `  Boolean({})         → ${Boolean({})}（空对象）\n`;
      result += `  Boolean(-1)         → ${Boolean(-1)}（负数）\n\n`;
      result += `Falsy 值（转为 false）：\n`;
      result += `  Boolean(0)          → ${Boolean(0)}\n`;
      result += `  Boolean("")         → ${Boolean("")}（空字符串）\n`;
      result += `  Boolean(null)       → ${Boolean(null)}\n`;
      result += `  Boolean(undefined)  → ${Boolean(undefined)}\n`;
      result += `  Boolean(NaN)        → ${Boolean(NaN)}\n\n`;
      result += `双重否定简写：!!"text" → ${!!"text"}`;
      break;
  }
  
  output.innerHTML = formatOutput(result);
  console.log(result);
}

function implicitConversion() {
  const output = document.getElementById('output4');
  let result = `=== 隐式转换演示 ===\n\n`;
  
  result += `字符串 + 其他 = 字符串（拼接）：\n`;
  result += `  "10" + 5       → "${"10" + 5}"\n`;
  result += `  "Hello" + 123  → "${"Hello" + 123}"\n\n`;
  
  result += `其他运算符会转为数字：\n`;
  result += `  "10" - 5       → ${"10" - 5}\n`;
  result += `  "10" * 2       → ${"10" * 2}\n`;
  result += `  "10" / 2       → ${"10" / 2}\n`;
  result += `  "10" % 3       → ${"10" % 3}\n\n`;
  
  result += `比较运算符：\n`;
  result += `  "5" == 5       → ${"5" == 5}（松散相等，类型转换）\n`;
  result += `  "5" === 5      → ${"5" === 5}（严格相等，不转换）\n\n`;
  
  result += `逻辑运算符：\n`;
  result += `  0 || "default" → "${0 || "default"}"（返回第一个truthy）\n`;
  result += `  "text" && 42   → ${"text" && 42}（返回最后一个truthy）\n`;
  result += `  !"text"        → ${!"text"}（取反）`;
  
  output.innerHTML = formatOutput(result);
  console.log(result);
}

// ============================================
// 五、基本交互方法演示
// ============================================

function demoConsole() {
  console.clear();
  console.log('%c=== console 方法演示 ===', 'font-size: 16px; font-weight: bold; color: #667eea;');
  
  console.log('普通日志:', 'Hello World');
  console.log('数字:', 42);
  console.log('布尔值:', true);
  console.log('对象:', { name: '张三', age: 25 });
  console.log('数组:', ['苹果', '香蕉', '橙子']);
  
  console.warn('警告信息');
  console.error('错误信息');
  console.info('信息提示');
  
  console.table([
    { 姓名: '张三', 年龄: 25, 城市: '北京' },
    { 姓名: '李四', 年龄: 30, 城市: '上海' },
    { 姓名: '王五', 年龄: 28, 城市: '广州' }
  ]);
  
  console.time('计时器');
  let sum = 0;
  for(let i = 0; i < 1000000; i++) {
    sum += i;
  }
  console.timeEnd('计时器');
  
  console.log('%c请在浏览器开发者工具中查看控制台输出！', 'font-size: 14px; color: #28a745;');
  console.log('按 F12 或右键 → 检查 → Console 标签');
  
  const output = document.getElementById('output5');
  output.innerHTML = formatOutput('=== console 演示 ===\n\n已在浏览器控制台输出多种类型的日志！\n\n请按 F12 打开开发者工具查看。\n\n包含：\n  - console.log() 普通日志\n  - console.warn() 警告\n  - console.error() 错误\n  - console.table() 表格\n  - console.time() 计时器');
}

function demoAlert() {
  alert('欢迎使用 JavaScript！\n\n这是 alert() 方法弹出的警告框。\n\n点击确定继续。');
  
  const output = document.getElementById('output5');
  output.innerHTML = formatOutput('=== alert 演示 ===\n\n弹出了一个警告对话框！\n\n特点：\n  - 会阻塞代码执行\n  - 用户必须点击"确定"才能继续\n  - 现代开发中较少使用');
}

function demoConfirm() {
  const result = confirm('确定要继续吗？\n\n点击"确定"返回 true\n点击"取消"返回 false');
  
  const output = document.getElementById('output5');
  let text = '=== confirm 演示 ===\n\n';
  text += `用户选择：${result ? '确定' : '取消'}\n`;
  text += `返回值：${result}\n\n`;
  text += '常用场景：\n';
  text += '  - 删除确认\n';
  text += '  - 退出确认\n';
  text += '  - 保存确认';
  
  output.innerHTML = formatOutput(text);
  console.log('confirm 结果:', result);
}

function demoPrompt() {
  const name = prompt('请输入您的姓名：', '匿名用户');
  
  const output = document.getElementById('output5');
  let text = '=== prompt 演示 ===\n\n';
  
  if (name !== null) {
    text += `用户输入："${name}"\n`;
    text += `输入类型：${typeof name}\n\n`;
    text += '注意：\n';
    text += '  - 返回值始终是字符串\n';
    text += '  - 需要手动转为数字：Number(age)\n';
    text += '  - 点击取消返回 null';
    
    // 转换示例
    const age = prompt('请输入您的年龄：');
    if (age !== null) {
      const ageNum = Number(age);
      text += `\n\n年龄转换示例：\n`;
      text += `  输入："${age}"（字符串）\n`;
      text += `  转换后：${ageNum}（${typeof ageNum}）\n`;
      if (!isNaN(ageNum)) {
        text += `  明年您将 ${ageNum + 1} 岁`;
      }
    }
  } else {
    text += '用户点击了取消';
  }
  
  output.innerHTML = formatOutput(text);
  console.log('prompt 结果:', name);
}

// ============================================
// 六、综合练习：用户信息收集器
// ============================================

function collectUserInfo() {
  const name = document.getElementById('userName').value;
  const age = document.getElementById('userAge').value;
  const city = document.getElementById('userCity').value;
  
  const output = document.getElementById('output6');
  
  // 验证输入
  if (!name || !age || !city) {
    output.innerHTML = formatOutput('❌ 错误：请填写所有字段！');
    return;
  }
  
  // 转换年龄为数字
  const ageNum = Number(age);
  
  if (isNaN(ageNum) || ageNum <= 0) {
    output.innerHTML = formatOutput('❌ 错误：年龄必须是有效的数字！');
    return;
  }
  
  let result = '=== 用户信息分析报告 ===\n\n';
  
  // 原始数据
  result += '📝 原始数据：\n';
  result += `  姓名："${name}"\n`;
  result += `  年龄："${age}"\n`;
  result += `  城市："${city}"\n\n`;
  
  // 数据类型分析
  result += '🔍 数据类型分析：\n';
  result += `  姓名类型：${typeof name}\n`;
  result += `  年龄类型（输入）：${typeof age} → ${typeof ageNum}（转换后）\n`;
  result += `  城市类型：${typeof city}\n\n`;
  
  // 转换后的值
  result += '✅ 转换后的值：\n';
  result += `  姓名："${name}"\n`;
  result += `  年龄：${ageNum}（数值）\n`;
  result += `  明年年龄：${ageNum + 1}\n`;
  result += `  城市："${city}"\n\n`;
  
  // 数据验证
  result += '🛡️ 数据验证：\n';
  result += `  姓名有效：${name.length > 0 ? '✅' : '❌'}\n`;
  result += `  年龄有效：${ageNum > 0 && ageNum < 150 ? '✅' : '❌'}\n`;
  result += `  城市有效：${city.length > 0 ? '✅' : '❌'}\n\n`;
  
  // 格式化输出
  result += '🎉 格式化输出：\n';
  result += `  欢迎 ${name}！\n`;
  result += `  您今年 ${ageNum} 岁，来自${city}。\n`;
  result += `  ${ageNum >= 18 ? '您已成年 ✅' : '您未成年 ⚠️'}`;
  
  output.innerHTML = formatOutput(result);
  
  // 同时输出到控制台
  console.log('=== 用户信息收集结果 ===');
  console.log({
    姓名: name,
    年龄: ageNum,
    城市: city,
    原始年龄类型: typeof age,
    转换后年龄类型: typeof ageNum
  });
}

function clearForm() {
  document.getElementById('userName').value = '';
  document.getElementById('userAge').value = '';
  document.getElementById('userCity').value = '';
  document.getElementById('output6').innerHTML = '<div style="color: #999;">提交后将显示数据分析结果...</div>';
}

// ============================================
// 工具函数
// ============================================

function formatOutput(text) {
  // 将换行符转为 <br>，并处理空格
  return text
    .split('\n')
    .map(line => {
      // 保留开头的空格（缩进）
      const leadingSpaces = line.match(/^(\s*)/)[0];
      const content = line.trim();
      const spaces = '&nbsp;'.repeat(leadingSpaces.length * 2);
      return `<div class="log-item">${spaces}${escapeHtml(content)}</div>`;
    })
    .join('');
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

function clearOutput(elementId) {
  const element = document.getElementById(elementId);
  element.innerHTML = '<div style="color: #999;">已清空...</div>';
}

// ============================================
// 页面加载时的初始化
// ============================================

document.addEventListener('DOMContentLoaded', function() {
  console.log('%c01-JS基础：变量与数据类型', 'font-size: 20px; font-weight: bold; color: #667eea;');
  console.log('%c请查看页面上的交互演示', 'font-size: 14px; color: #666;');
  
  // 在控制台显示一些示例
  console.log('\n快速示例：');
  console.log('变量声明：');
  console.log('  let name = "张三";');
  console.log('  const AGE = 25;');
  console.log('\n数据类型：');
  console.log('  typeof "Hello" →', typeof "Hello");
  console.log('  typeof 42 →', typeof 42);
  console.log('  typeof true →', typeof true);
  console.log('  typeof {} →', typeof {});
});
