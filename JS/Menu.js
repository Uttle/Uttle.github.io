/*
    Designer:           SongWubing;
    Create Date:        2026/12/14;
    Project:            MyBlog;
    Function:           Link oneself's Github account and show one's paper;
    Position:           menu
*/


export function pullsidemenu(){

// 获取DOM元素
  const dropdownBtn = document.getElementById('dropdownBtn');
  const dropdownMenu = document.getElementById('sidemenu');

// 统一处理下拉菜单的函数
function handleDropdownToggle(event) {
    const currentWidth = window.innerWidth; // 当前窗口宽度
    const isMobile = currentWidth <= 1280;  // 移动端判断（≤1280px）
    const isMenuVisible = dropdownMenu.style.display !== 'none'; // 菜单是否可见

    // 1. 按钮点击事件（仅移动端有效）
    if (event.type === 'click' && event.target === dropdownBtn) {
        if (isMobile) {
            // 切换菜单状态：显示→隐藏，隐藏→显示
            dropdownMenu.style.display = isMenuVisible ? 'none' : 'block'; // 移动端用block显示
            event.stopPropagation(); // 阻止冒泡，避免触发文档点击事件
        }
        return; // 按钮点击后结束处理
    }

    // 2. 文档点击事件（仅移动端有效）
    if (event.type === 'click' && isMobile) {
        // 若点击目标不是菜单本身（或菜单的子元素），则隐藏菜单
        if (!dropdownMenu.contains(event.target)) {
            dropdownMenu.style.display = 'none';
        }
        return; // 文档点击后结束处理
    }

    // 3. 窗口 resize 事件（所有屏幕有效）
    if (event.type === 'resize') {
        if (currentWidth > 1280) {
            // PC端（>1280px）：清除JS强制样式，让CSS媒体查询接管
            dropdownMenu.style.display = ''; // 清空内联样式，恢复CSS默认
        } else {
            // 移动端（≤1280px）：强制隐藏菜单，防止误显示
            dropdownMenu.style.display = 'none';
        }
        return; // resize事件后结束处理
    }
}

// 绑定事件监听器
dropdownBtn.addEventListener('click', handleDropdownToggle); // 按钮点击
document.addEventListener('click', handleDropdownToggle);     // 文档点击
window.addEventListener('resize', handleDropdownToggle);     // 窗口resize

}