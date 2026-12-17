/*
    Designer:           SongWubing;
    Create Date:        2026/12/14;
    Project:            MyBlog;
    Function:           Link oneself's Github account and show one's paper;
    Position:           context
*/

//==============================CHANGE Sidemenu=================
export const sidemenus = {
    home: () => `
    <nav>
        <a href="#/home/homep1">Picture</a>
        <a href="#/home/homep2">Award</a>
        <a href="#/home/homep3">Movie</a>
        <a href="#/home/homep4">Music</a>
        <a href="#/home/homep5">Certificate</a>
        <a href="#/home/homep6">CS'CD</a>
        <a href="#/home/homep7">Math'de.ment</a>
    </nav>
    `,
    information: () => `
        <a href="#/information/inforp1">Mine</a>
        <a href="#/information/inforp2">ECO</a>
        <a href="#/information/inforp3">Dishes</a>
        <a href="#/information/inforp4">Time</a>
    `,
    library:() => `
        <a href="#/library/librp1">Math</a>
        <a href="#/library/librp2">CS</a>
        <a href="#/library/librp3">ECO</a>
        <a href="#/library/librp4">My eassy</a>
    `,      
    about:() => `
        <a href="#/about/aboutp1">This Web</a>
        <a href="#/about/aboutp2">CS</a>
        <a href="#/about/aboutp3">Essay</a>
        <a href="#/about/aboutp4">Contact</a>
    `,
};

//==============================Main Contexts============================

//==========================Home context==================================

export const homepage = {
    homep1: () => `
    <div class='Picture'>
        <img src="assets/images/Picture/1.jpg" alt="Fail input img">
        <img src="assets/images/Picture/2.jpg" alt="Fail input img">
        <img src="assets/images/Picture/3.jpg" alt="Fail input img">
        <img src="assets/images/Picture/4.jpg" alt="Fail input img">
        <img src="assets/images/Picture/5.jpg" alt="Fail input img">
        <img src="assets/images/Picture/6.jpg" alt="Fail input img">
        <img src="assets/images/Picture/7.jpg" alt="Fail input img">
        <img src="assets/images/Picture/8.jpg" alt="Fail input img">
        <img src="assets/images/Picture/9.jpg" alt="Fail input img">
        <img src="assets/images/Picture/10.jpg" alt="Fail input img">
        <img src="assets/images/Picture/11.jpg" alt="Fail input img">
        <img src="assets/images/Picture/12.jpg" alt="Fail input img">
        <img src="assets/images/Picture/13.jpg" alt="Fail input img">
        <img src="assets/images/Picture/14.jpg" alt="Fail input img">
        <img src="assets/images/Picture/15.jpg" alt="Fail input img">
        <img src="assets/images/Picture/16.jpg" alt="Fail input img">
        <img src="assets/images/Picture/17.jpg" alt="Fail input img">
        <img src="assets/images/Picture/18.jpg" alt="Fail input img">
        <img src="assets/images/Picture/19.jpg" alt="Fail input img">
        <img src="assets/images/Picture/20.jpg" alt="Fail input img">
        <img src="assets/images/Picture/21.jpg" alt="Fail input img">
    </div>
    `, 
    homep2: () => `
    <div>
        <h1>Striving............</h1>
        <p>ACM</p>
    </div>
    `,
    homep3:()=>`
        <p>Building..........</p>
    `,
    homep4:()=>`
        <p>Building..........</p>
    `,
    homep5:()=>`
        <p>Building..........</p>
    `,
    homep6:()=>`
        <p>Building..........</p>
    `,
    homep7:()=>`
        <p>Building..........</p>
    `,
};
//=========================Information context===============================
export const informationpage = {
    inforp1: () => `
        <p>Building..........</p>
    `,
    inforp2: () => `
        <p>Building..........</p>
    `,
    inforp3:()=>`
        <p>Building..........</p>
    `,
    inforp4:()=>`
        <p>Building..........</p>
    `,
};
//==========================Library context==================================

export const librarypage = {
    librp1: () => `
    <div>
        <h2>数学学习</h2>
        <ul>
            <li>分析学</li>
            <li>代数学</li>
            <li>离散数学</li>
            <li>逻辑学</li>
            <li>概率学</li>
        </ul>
    </div>
    `,
    librp2: () => `
        <p>Building..........</p>
    `,
    librp3:()=>`
        <p>Building..........</p>
    `,
    librp4:()=>`
        <p>Building..........</p>
    `,
};

//==========================About context==================================
export const aboutpage = {
    aboutp1: () => `
        <p>Building..........</p>
    `,
    aboutp2: () => `
        <p>Building..........</p>
    `,
    aboutp3:()=>`
        <p>Building..........</p>
    `,
    aboutp4:()=>`
        <p>Building..........</p>
    `,
};

//==============================CHANGE CONTEXT=================
export const contexts = {
    home: homepage.homep1,
    information:informationpage.inforp1,
    library:librarypage.librp1,
    about: aboutpage.aboutp1,
};

