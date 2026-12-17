/*
    Designer:           SongWubing;
    Create Date:        2026/12/14;
    Project:            MyBlog;
    Function:           Link oneself's Github account and show one's paper;
    Position:           time
*/


export function time(){
    // 1. 获取DOM元素
    const clockElement = document.getElementById('clock');

    // 2. 定义更新时间的方法
    function updateClock() {
        const now = new Date();
        const addZero = (num) => num < 10 ? '0' + num : num;
        
        const hours = addZero(now.getHours());
        const minutes = addZero(now.getMinutes());
        const seconds = addZero(now.getSeconds());
        
        // 3. 将时间写入DOM
        clockElement.textContent = `${hours}:${minutes}:${seconds}`;
    }

    // 4. 页面加载时先执行一次，避免第一秒出现空白
    updateClock();

    // 5. 每隔 1000 毫秒（1秒）执行一次更新
    setInterval(updateClock, 1000);
}