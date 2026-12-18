/*
    Designer:           SongWubing;
    Create Date:        2026/12/14;
    Project:            MyBlog;
    Function:           Link oneself's Github account and show one's paper;
    Position:           customtitle
*/


export function customforcontent() {
    class contenth6 extends HTMLElement {
        constructor() {
        super();
        this.style.display="block";
        this.style.fontSize="1.33em";
        this.style.margin="0";
        this.style.marginBottom="0.133em";
    }
}
    class contenth5 extends HTMLElement {
        constructor() {
        super();
        this.style.display="block";
        this.style.fontSize="1.76em";
        this.style.margin="0";
        this.style.marginBottom="0.176em";
    }
}

    class contenth4 extends HTMLElement {
        constructor() {
        super();
        this.style.display="block";
        this.style.fontSize="2.35em";
        this.style.margin="0";
        this.style.marginBottom="0.235em";
    }
}
    class contenth3 extends HTMLElement {
        constructor() {
        super();
        this.style.display="block";
        this.style.fontSize="3.129em";
        this.style.margin="0";
        this.style.marginBottom="0.0.3129em";
    }
}
    class contenth2 extends HTMLElement {
        constructor() {
        super();
        this.style.display="block";
        this.style.fontSize="4.16em";
        this.style.margin="0";
        this.style.marginBottom="0.416em";
    }
}
    class contenth1 extends HTMLElement {
        constructor() {
        super();
        this.style.display="block";
        this.style.fontSize="5.53em";
        this.style.margin="0";
        this.style.marginBottom="0.553em";
    }
}
customElements.define('content-h6', contenth6);
customElements.define('content-h5', contenth5);
customElements.define('content-h4', contenth4);
customElements.define('content-h3', contenth3);
customElements.define('content-h2', contenth2);
customElements.define('content-h1', contenth1);
}
