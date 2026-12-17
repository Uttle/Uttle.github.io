/*
    Designer:           SongWubing;
    Create Date:        2026/12/14;
    Project:            MyBlog;
    Function:           Link oneself's Github account and show one's paper;
    Position:           router
*/
import {contexts} from './Context.js';
import {sidemenus } from './Context.js';
import { homepage } from './Context.js';
import { librarypage } from './Context.js';
import { informationpage } from './Context.js';
import { aboutpage } from './Context.js';


//==========Router for Changing HomePage==========================
export function router() {
    // 1. 获取并解析 hash
    const hash = window.location.hash.slice(2) || 'home';
    const mainModule = hash.split('/')[0];    // 一级目录，如 'home'
    const secondModule = hash.split('/')[1];  // 二级目录，如 'homep1' (如果没有则为 undefined)

    // 2. 找到渲染出口
    const context = document.getElementById('contextwindow');
    const sidemenu = document.getElementById('sidemenuwindow');

    // ==========================================
    // 3. 【独立渲染侧边栏】- 只要一级目录存在，侧边栏就必须在
    // ==========================================
    if (sidemenus[mainModule] && typeof sidemenus[mainModule] === 'function') {
        sidemenu.innerHTML = sidemenus[mainModule]();
    } else {
        // 只有当一级目录（如 'home'）在 sidemenus 里都找不到时，才清空侧边栏
        sidemenu.innerHTML = ''; 
    }

    // ==========================================
    // 4. 【独立渲染主内容区】- 优先二级，其次一级
    // ==========================================
    let contextHtml = ''; // 暂存最终要渲染的 HTML

    if (secondModule) {
        // 场景 A：有二级目录（如 #/home/homep1）
        // 根据一级目录，去对应的子页面对象里找
        if (mainModule === 'home' && homepage[secondModule]) {
            contextHtml = homepage[secondModule]();
        } else if (mainModule === 'library' && librarypage[secondModule]) {
            contextHtml = librarypage[secondModule]();
        } else if (mainModule === 'information' && informationpage[secondModule]) {
            contextHtml = informationpage[secondModule]();
        } else if (mainModule === 'about' && aboutpage[secondModule]) {
            contextHtml = aboutpage[secondModule]();
        }
    } else {
        // 场景 B：没有二级目录（如 #/home）
        // 去 contexts 里找一级目录的默认页面
        if (contexts[mainModule] && typeof contexts[mainModule] === 'function') {
            contextHtml = contexts[mainModule]();
        }
    }

    // 5. 统一执行 DOM 更新
    if (contextHtml) {
        context.innerHTML = contextHtml;
    } else {
        context.innerHTML = '<h1>404 - 页面未找到</h1>';
    }

    // 6. 更新导航栏的高亮状态
    document.querySelectorAll('nav a').forEach(link => {
        // 注意：这里的高亮判断，建议只用 mainModule，这样在 home/homep1 时，HOME 依然保持高亮
        link.classList.toggle('active', link.dataset.route === mainModule);
    });
}

// 监听浏览器的前进/后退或 hash 变化
window.addEventListener('hashchange', router);

// 页面首次加载时执行一次路由
window.addEventListener('DOMContentLoaded', router);

//==========Router for Changing HomePage==========================

