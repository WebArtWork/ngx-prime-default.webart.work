import{Aa as xm,B as Ht,Ea as wm,Ht as AU,Ir as Xn,Jn as Pu,Kr as Zs,Lt as $o,Ni as ju,Si as g,Un as Om,Vr as Yt,Wn as P,Yn as QS,cr as Sh,da as tb,gn as Hu,li as ca,mi as da,nr as Rr,tr as Rm,un as Fu,yi as fa,z as Bn}from"./main-LIKQR2UW.js";var k=`
    
    .p-buttongroup {
        display: inline-flex;
    }

    .p-buttongroup .p-button {
        margin: 0;
    }

    .p-buttongroup .p-button:not(:last-child),
    .p-buttongroup .p-button:not(:last-child):hover {
        border-inline-end: 0 none;
    }

    .p-buttongroup .p-button:not(:first-of-type):not(:last-of-type) {
        border-radius: 0;
    }

    .p-buttongroup .p-button:first-of-type:not(:only-of-type) {
        border-start-end-radius: 0;
        border-end-end-radius: 0;
    }

    .p-buttongroup .p-button:last-of-type:not(:only-of-type) {
        border-start-start-radius: 0;
        border-end-start-radius: 0;
    }

    .p-buttongroup .p-button:focus {
        position: relative;
        z-index: 1;
    }


    /* For ngx-prime */
    .p-buttongroup p-button:focus .p-button {
        position: relative;
        z-index: 1;
    }

    .p-buttongroup p-button:not(:last-child) .p-button,
    .p-buttongroup p-button:not(:last-child) .p-button:hover {
        border-right: 0 none;
    }

    .p-buttongroup p-button:not(:first-of-type):not(:last-of-type) .p-button {
        border-radius: 0;
    }

    .p-buttongroup p-button:first-of-type:not(:only-of-type) .p-button {
        border-start-end-radius: 0;
        border-end-end-radius: 0;
    }

    .p-buttongroup p-button:last-of-type:not(:only-of-type) .p-button {
        border-start-start-radius: 0;
        border-end-start-radius: 0;
    }
`;var _={root:`p-buttongroup p-component`};var I=(()=>{class t extends Rr{name=`buttongroup`;style=k;classes=_;static ɵfac=(()=>{let e;return function(o){return(e||(e=Sh(t)))(o||t)}})();static ɵprov=P({token:t,factory:t.ɵfac})}return t})();var j=(()=>{class t extends AU{componentName=`ButtonGroup`;_componentStyle=g(I);ariaLabel=Yt();ariaLabelledBy=Yt();static ɵfac=(()=>{let e;return function(o){return(e||(e=Sh(t)))(o||t)}})();static ɵcmp=(function(){return ca({type:t,selectors:[[`p-buttonGroup`],[`p-buttongroup`],[`p-button-group`]],inputs:{ariaLabel:[1,`ariaLabel`],ariaLabelledBy:[1,`ariaLabelledBy`]},features:[Hu([I]),wm],ngContentSelectors:[`*`],decls:2,vars:2,consts:[[`role`,`group`,1,`p-buttongroup`,`p-component`]],template:function(o,c){o&1&&(da(),Pu(0,`span`,0),fa(1),ju()),o&2&&xm(`aria-label`,c.ariaLabel())(`aria-labelledby`,c.ariaLabelledBy())},encapsulation:2})})()}return t})();var N=(()=>{class t{static ɵfac=function(n){return new(n||t)};static ɵmod=$o({type:t});static ɵinj=Xn({})}return t})();var Y=(()=>{class t{static{this.ɵfac=function(n){return new(n||t)}}static{this.ɵcmp=ca({type:t,selectors:[[`uk-buttongroup-demo`]],decls:16,vars:3,consts:[[1,`demo-page__title`],[1,`demo-section`],[1,`demo-section__title`],[`label`,`Save`,`icon`,`pi pi-check`],[`label`,`Delete`,`icon`,`pi pi-trash`],[`label`,`Cancel`,`icon`,`pi pi-times`],[`label`,`1`,3,`outlined`],[`label`,`2`,3,`outlined`],[`label`,`3`,3,`outlined`]],template:function(n,o){n&1&&(Zs(0,`h1`,0),QS(1,`ButtonGroup`),Fu(),Zs(2,`section`,1)(3,`h2`,2),QS(4,`Basic`),Fu(),Zs(5,`p-buttonGroup`),Rm(6,`p-button`,3)(7,`p-button`,4)(8,`p-button`,5),Fu()(),Zs(9,`section`,1)(10,`h2`,2),QS(11,`Outlined`),Fu(),Zs(12,`p-buttonGroup`),Rm(13,`p-button`,6)(14,`p-button`,7)(15,`p-button`,8),Fu()()),n&2&&(tb(13),Om(`outlined`,!0),tb(),Om(`outlined`,!0),tb(),Om(`outlined`,!0))},dependencies:[Bn,Ht,N,j],encapsulation:2})}}return t})();export{Y as ButtonGroupDemo};