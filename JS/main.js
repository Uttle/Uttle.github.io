/*
    Designer:           SongWubing;
    Create Date:        2026/12/14;
    Project:            MyBlog;
    Function:           Link oneself's Github account and show one's paper;
    Position:           Main
*/
console.log("main");
import {router} from './router.js';
import {pullsidemenu} from './menu.js';
import {time} from './time.js';
import {customforcontent} from './customtitle.js';
//Change Context
router();
pullsidemenu();
time();
customforcontent();


