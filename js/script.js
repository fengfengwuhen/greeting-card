// 个人问候卡片生成器 - JavaScript逻辑

// 获取DOM元素
const nameInput = document.getElementById('nameInput');
const generateBtn = document.getElementById('generateBtn');
const errorMessage = document.getElementById('errorMessage');
const greetingCard = document.getElementById('greetingCard');
const greetingText = document.getElementById('greetingText');

// 问候语模板数组
const greetingTemplates = [
    // 正式问候
    'Hello, {name}! 欢迎来到我们的网站！',
    '尊敬的{name}，感谢您的访问！',
    '欢迎{name}，很荣幸为您服务！',
    
    // 友好问候
    '嗨，{name}！很高兴见到你！',
    '你好啊，{name}！今天过得怎么样？',
    '{name}，欢迎加入我们的大家庭！',
    
    // 温馨问候
    '亲爱的{name}，祝你今天愉快！',
    '嘿{name}，希望你有个美好的一天！',
    '亲爱的{name}，很高兴认识你！',
    
    // 活力问候
    '哇！{name}来啦！让我们一起嗨起来！',
    '太棒了，{name}！准备好开始精彩旅程了吗？',
    '{name}驾到，让快乐开始吧！',
    
    // 创意问候
    '{name}，你就是今天的幸运星！',
    '独一无二的{name}，世界因你而精彩！',
    '闪亮登场，是{name}来了！',
    
    // 季节性问候
    '春暖花开，{name}你好！',
    '夏日炎炎，{name}欢迎你！',
    '秋高气爽，很高兴见到你，{name}！',
    '冬日暖阳，{name}，欢迎光临！',
    
    // 中式问候
    '{name}，一见如故，相见恨晚！',
    '有朋自远方来，不亦乐乎！欢迎{name}！',
    '久仰大名，{name}，终于见面了！',
    
    // 国际化问候
    'Welcome, {name}! 欢迎光临！',
    'Bonjour {name}! 你好！',
    'Hola {name}! 很高兴认识你！'
];

// 输入验证函数
function validateInput(name) {
    // 清除之前的错误信息
    errorMessage.textContent = '';
    
    // 检查是否为空
    if (!name.trim()) {
        showError('请输入您的姓名');
        return false;
    }
    
    // 检查长度
    if (name.trim().length < 2) {
        showError('姓名长度不能少于2个字符');
        return false;
    }
    
    if (name.trim().length > 20) {
        showError('姓名长度不能超过20个字符');
        return false;
    }
    
    // 检查特殊字符（允许中文、英文、数字和常见符号）
    const validNamePattern = /^[\u4e00-\u9fa5a-zA-Z0-9\s\-_.]+$/;
    if (!validNamePattern.test(name.trim())) {
        showError('姓名中包含无效字符，请只使用中文、英文、数字');
        return false;
    }
    
    return true;
}

// 显示错误信息
function showError(message) {
    errorMessage.textContent = message;
    errorMessage.style.color = '#e74c3c';
}

// 显示成功信息
function showSuccess(message) {
    errorMessage.textContent = message;
    errorMessage.style.color = '#27ae60';
}

// 生成随机问候语
function generateGreeting(name) {
    const randomIndex = Math.floor(Math.random() * greetingTemplates.length);
    const template = greetingTemplates[randomIndex];
    return template.replace('{name}', name.trim());
}

// 显示问候卡片
function showGreetingCard(greeting) {
    // 设置问候文字
    greetingText.textContent = greeting;
    
    // 显示卡片
    greetingCard.classList.remove('hidden');
    
    // 添加动画效果
    setTimeout(() => {
        greetingCard.classList.add('show', 'animate');
    }, 100);
    
    // 滚动到卡片位置
    setTimeout(() => {
        greetingCard.scrollIntoView({ 
            behavior: 'smooth', 
            block: 'center' 
        });
    }, 300);
}

// 隐藏问候卡片
function hideGreetingCard() {
    greetingCard.classList.remove('show', 'animate');
    setTimeout(() => {
        greetingCard.classList.add('hidden');
    }, 300);
}

// 生成卡片的主函数
function generateCard() {
    const name = nameInput.value;
    
    // 验证输入
    if (!validateInput(name)) {
        hideGreetingCard();
        return;
    }
    
    // 显示加载状态
    generateBtn.disabled = true;
    generateBtn.textContent = '生成中...';
    
    // 模拟生成过程（添加一点延迟让用户感受到处理过程）
    setTimeout(() => {
        // 生成问候语
        const greeting = generateGreeting(name);
        
        // 显示卡片
        showGreetingCard(greeting);
        
        // 显示成功信息
        showSuccess('问候卡片生成成功！');
        
        // 恢复按钮状态
        generateBtn.disabled = false;
        generateBtn.textContent = '生成我的问候卡片';
        
        console.log(`为用户 "${name.trim()}" 生成了问候卡片: "${greeting}"`);
    }, 500);
}

// 重置表单
function resetForm() {
    nameInput.value = '';
    errorMessage.textContent = '';
    hideGreetingCard();
    nameInput.focus();
}

// 事件监听器

// 按钮点击事件
generateBtn.addEventListener('click', generateCard);

// 输入框回车事件
nameInput.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        generateCard();
    }
});

// 输入框输入事件（实时验证）
nameInput.addEventListener('input', function() {
    // 清除错误信息
    if (errorMessage.textContent && errorMessage.style.color === 'rgb(231, 76, 60)') {
        errorMessage.textContent = '';
    }
    
    // 如果输入为空，隐藏卡片
    if (!this.value.trim()) {
        hideGreetingCard();
    }
});

// 输入框聚焦事件
nameInput.addEventListener('focus', function() {
    this.parentElement.style.transform = 'scale(1.02)';
});

// 输入框失焦事件
nameInput.addEventListener('blur', function() {
    this.parentElement.style.transform = 'scale(1)';
});

// 页面加载完成后的初始化
document.addEventListener('DOMContentLoaded', function() {
    console.log('个人问候卡片生成器已加载完成');
    
    // 聚焦到输入框
    nameInput.focus();
    
    // 添加一些调试信息
    console.log('可用的问候语模板:', greetingTemplates.length, '个');
    console.log('支持的功能: 输入验证、随机问候语、动画效果、键盘快捷键');
});

// 添加一些实用的工具函数

// 清理输入文本
function sanitizeInput(text) {
    return text.trim().replace(/\s+/g, ' ');
}

// 检查是否为移动设备
function isMobileDevice() {
    return window.innerWidth <= 768;
}

// 调试函数：显示当前状态
function debugStatus() {
    console.log('=== 调试信息 ===');
    console.log('当前输入:', nameInput.value);
    console.log('卡片是否显示:', !greetingCard.classList.contains('hidden'));
    console.log('错误信息:', errorMessage.textContent);
    console.log('按钮状态:', generateBtn.disabled ? '禁用' : '启用');
    console.log('===============');
}

// 在控制台中提供调试接口
window.debugGreetingCard = debugStatus;
window.resetGreetingCard = resetForm;

// 性能监控
const startTime = performance.now();
window.addEventListener('load', function() {
    const loadTime = performance.now() - startTime;
    console.log(`页面加载完成，耗时: ${loadTime.toFixed(2)}ms`);
});