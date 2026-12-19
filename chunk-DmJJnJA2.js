import{Aa as xm,Br as Ym,Da as x2,Ea as wm,Ht as AU,Ir as Xn,Kr as Zs,Lt as $o,Oi as iT,Pt as $S,Si as g,Tr as VS,Un as Om,Vr as Yt,Wn as P,Yn as QS,cr as Sh,da as tb,gn as Hu,ia as rp,kr as Vw,li as ca,lt as q$1,nr as Rr,tr as Rm,un as Fu,ur as T$1,wi as hM}from"./main-LIKQR2UW.js";var R=`
    .p-progressspinner {
        position: relative;
        margin: 0 auto;
        width: 100px;
        height: 100px;
        display: inline-block;
    }

    .p-progressspinner::before {
        content: '';
        display: block;
        padding-top: 100%;
    }

    .p-progressspinner-spin {
        height: 100%;
        transform-origin: center center;
        width: 100%;
        position: absolute;
        top: 0;
        bottom: 0;
        left: 0;
        right: 0;
        margin: auto;
        animation: p-progressspinner-rotate 2s linear infinite;
    }

    .p-progressspinner-circle {
        stroke-dasharray: 89, 200;
        stroke-dashoffset: 0;
        stroke: dt('progressspinner.colorOne');
        animation:
            p-progressspinner-dash 1.5s ease-in-out infinite,
            p-progressspinner-color 6s ease-in-out infinite;
        stroke-linecap: round;
    }

    @keyframes p-progressspinner-rotate {
        100% {
            transform: rotate(360deg);
        }
    }
    @keyframes p-progressspinner-dash {
        0% {
            stroke-dasharray: 1, 200;
            stroke-dashoffset: 0;
        }
        50% {
            stroke-dasharray: 89, 200;
            stroke-dashoffset: -35px;
        }
        100% {
            stroke-dasharray: 89, 200;
            stroke-dashoffset: -124px;
        }
    }
    @keyframes p-progressspinner-color {
        100%,
        0% {
            stroke: dt('progressspinner.color.one');
        }
        40% {
            stroke: dt('progressspinner.color.two');
        }
        66% {
            stroke: dt('progressspinner.color.three');
        }
        80%,
        90% {
            stroke: dt('progressspinner.color.four');
        }
    }
`;var j={root:()=>[`p-progressspinner`],spin:`p-progressspinner-spin`,circle:`p-progressspinner-circle`};var L=(()=>{class e extends Rr{name=`progressspinner`;style=R;classes=j;static ɵfac=(()=>{let t;return function(n){return(t||(t=Sh(e)))(n||e)}})();static ɵprov=P({token:e,factory:e.ɵfac})}return e})();var T=new T$1(`PROGRESSSPINNER_INSTANCE`);var S=(()=>{class e extends AU{componentName=`ProgressSpinner`;$pcProgressSpinner=g(T,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=g(q$1,{self:!0});styleClass=Yt();strokeWidth=Yt(`2`);fill=Yt(`none`);animationDuration=Yt(`2s`);ariaLabel=Yt();onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms([`host`,`root`]))}_componentStyle=g(L);static ɵfac=(()=>{let t;return function(n){return(t||(t=Sh(e)))(n||e)}})();static ɵcmp=ca({type:e,selectors:[[`p-progressSpinner`],[`p-progress-spinner`],[`p-progressspinner`]],hostVars:5,hostBindings:function(r,n){r&2&&(xm(`aria-label`,n.ariaLabel()||`Loading`)(`role`,`progressbar`)(`aria-busy`,!0),$S(n.cn(n.cx(`root`),n.styleClass())))},inputs:{styleClass:[1,`styleClass`],strokeWidth:[1,`strokeWidth`],fill:[1,`fill`],animationDuration:[1,`animationDuration`],ariaLabel:[1,`ariaLabel`]},features:[Hu([L,{provide:T,useExisting:e},{provide:hM,useExisting:e}]),Vw([q$1]),wm],decls:2,vars:10,consts:[[`viewBox`,`25 25 50 50`,3,`pBind`],[`cx`,`50`,`cy`,`50`,`r`,`20`,`stroke-miterlimit`,`10`,3,`pBind`]],template:function(r,n){r&1&&(rp(),Zs(0,`svg`,0),Rm(1,`circle`,1),Fu()),r&2&&($S(n.cx(`spin`)),Ym(`animation-duration`,n.animationDuration()),Om(`pBind`,n.ptm(`spin`)),tb(),$S(n.cx(`circle`)),Om(`pBind`,n.ptm(`circle`)),xm(`fill`,n.fill())(`stroke-width`,n.strokeWidth()))},dependencies:[x2,q$1],encapsulation:2})}return e})();var A=(()=>{class e{static ɵfac=function(r){return new(r||e)};static ɵmod=$o({type:e});static ɵinj=Xn({imports:[S,x2,x2]})}return e})();var q=()=>({width:`3rem`,height:`3rem`});var re=(()=>{class e{static{this.ɵfac=function(r){return new(r||e)}}static{this.ɵcmp=ca({type:e,selectors:[[`uk-progressspinner-demo`]],decls:10,vars:3,consts:[[1,`demo-page__title`],[1,`demo-section`],[1,`demo-section__title`],[`strokeWidth`,`4`,`animationDuration`,`.8s`]],template:function(r,n){r&1&&(Zs(0,`h1`,0),QS(1,`ProgressSpinner`),Fu(),Zs(2,`section`,1)(3,`h2`,2),QS(4,`Basic`),Fu(),Rm(5,`p-progressSpinner`),Fu(),Zs(6,`section`,1)(7,`h2`,2),QS(8,`Custom Stroke & Duration`),Fu(),Rm(9,`p-progressSpinner`,3),Fu()),r&2&&(tb(9),VS(iT(2,q)))},dependencies:[A,S],encapsulation:2})}}return e})();export{re as ProgressSpinnerDemo};