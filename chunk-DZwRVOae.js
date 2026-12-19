import{B as Ht,Da as x2,Ea as wm,Ht as AU,Ir as Xn,Kr as Zs,Lt as $o,O as hn,Pt as $S,Si as g,Tr as VS,Vr as Yt,Wn as P,Yn as QS,a as O,cr as Sh,ct as F,gn as Hu,i as L$1,kr as Vw,li as ca,lt as q$1,mi as da,nr as Rr,tr as Rm,un as Fu,ur as T,wi as hM,yi as fa,z as Bn}from"./main-LIKQR2UW.js";var J=`
    
    .p-inputgroup,
    .p-inputgroup .p-iconfield,
    .p-inputgroup .p-floatlabel,
    .p-inputgroup .p-iftalabel {
        display: flex;
        align-items: stretch;
        width: 100%;
    }

    .p-inputgroup .p-floatlabel .p-inputwrapper,
    .p-inputgroup .p-iftalabel .p-inputwrapper {
        display: inline-flex;
    }

    .p-inputgroup .p-inputtext,
    .p-inputgroup .p-inputwrapper {
        flex: 1 1 auto;
        width: 1%;
    }

    .p-inputgroupaddon {
        display: flex;
        align-items: center;
        justify-content: center;
        padding: dt('inputgroup.addon.padding');
        background: dt('inputgroup.addon.background');
        color: dt('inputgroup.addon.color');
        border-block-start: 1px solid dt('inputgroup.addon.border.color');
        border-block-end: 1px solid dt('inputgroup.addon.border.color');
        min-width: dt('inputgroup.addon.min.width');
    }

    .p-inputgroupaddon:first-child,
    .p-inputgroupaddon + .p-inputgroupaddon {
        border-inline-start: 1px solid dt('inputgroup.addon.border.color');
    }

    .p-inputgroupaddon:last-child {
        border-inline-end: 1px solid dt('inputgroup.addon.border.color');
    }

    .p-inputgroupaddon:has(.p-button) {
        padding: 0;
        overflow: hidden;
    }

    .p-inputgroupaddon .p-button {
        border-radius: 0;
    }

    .p-inputgroup > .p-component,
    .p-inputgroup > .p-inputwrapper > .p-component,
    .p-inputgroup > .p-iconfield > .p-component,
    .p-inputgroup > .p-floatlabel > .p-component,
    .p-inputgroup > .p-floatlabel > .p-inputwrapper > .p-component,
    .p-inputgroup > .p-iftalabel > .p-component,
    .p-inputgroup > .p-iftalabel > .p-inputwrapper > .p-component {
        border-radius: 0;
        margin: 0;
    }

    .p-inputgroupaddon:first-child,
    .p-inputgroup > .p-component:first-child,
    .p-inputgroup > .p-inputwrapper:first-child > .p-component,
    .p-inputgroup > .p-iconfield:first-child > .p-component,
    .p-inputgroup > .p-floatlabel:first-child > .p-component,
    .p-inputgroup > .p-floatlabel:first-child > .p-inputwrapper > .p-component,
    .p-inputgroup > .p-iftalabel:first-child > .p-component,
    .p-inputgroup > .p-iftalabel:first-child > .p-inputwrapper > .p-component {
        border-start-start-radius: dt('inputgroup.addon.border.radius');
        border-end-start-radius: dt('inputgroup.addon.border.radius');
    }

    .p-inputgroupaddon:last-child,
    .p-inputgroup > .p-component:last-child,
    .p-inputgroup > .p-inputwrapper:last-child > .p-component,
    .p-inputgroup > .p-iconfield:last-child > .p-component,
    .p-inputgroup > .p-floatlabel:last-child > .p-component,
    .p-inputgroup > .p-floatlabel:last-child > .p-inputwrapper > .p-component,
    .p-inputgroup > .p-iftalabel:last-child > .p-component,
    .p-inputgroup > .p-iftalabel:last-child > .p-inputwrapper > .p-component {
        border-start-end-radius: dt('inputgroup.addon.border.radius');
        border-end-end-radius: dt('inputgroup.addon.border.radius');
    }

    .p-inputgroup .p-component:focus,
    .p-inputgroup .p-component.p-focus,
    .p-inputgroup .p-inputwrapper-focus,
    .p-inputgroup .p-component:focus ~ label,
    .p-inputgroup .p-component.p-focus ~ label,
    .p-inputgroup .p-inputwrapper-focus ~ label,
    .p-inputgroup .p-floatlabel .p-inputwrapper ~ label,
    .p-inputgroup .p-iftalabel .p-inputwrapper ~ label {
        z-index: 1;
    }

    .p-inputgroup > .p-button:not(.p-button-icon-only) {
        width: auto;
    }

    .p-inputgroup .p-iconfield + .p-iconfield .p-inputtext {
        border-inline-start: 0;
    }


    /*For ngx-prime*/

    .p-inputgroup > .p-component,
    .p-inputgroup > .p-inputwrapper > .p-component,
    .p-inputgroup:first-child > p-button > .p-button,
    .p-inputgroup > .p-floatlabel > .p-component,
    .p-inputgroup > .p-floatlabel > .p-inputwrapper > .p-component,
    .p-inputgroup > .p-iftalabel > .p-component,
    .p-inputgroup > .p-iftalabel > .p-inputwrapper > .p-component {
        border-radius: 0;
        margin: 0;
    }

    .p-inputgroup p-button:first-child,
    .p-inputgroup p-button:last-child {
        display: inline-flex;
    }

    .p-inputgroup:has(> p-button:first-child) .p-button {
        border-start-start-radius: dt('inputgroup.addon.border.radius');
        border-end-start-radius: dt('inputgroup.addon.border.radius');
    }

    .p-inputgroup:has(> p-button:last-child) .p-button {
        border-start-end-radius: dt('inputgroup.addon.border.radius');
        border-end-end-radius: dt('inputgroup.addon.border.radius');
    }

    .p-inputgroup > p-inputmask > .p-inputtext {
        width: 100%;
    }
`;var L={root:({instance:t})=>[`p-inputgroup`,{"p-inputgroup-fluid":t.fluid}]};var R=(()=>{class t extends Rr{name=`inputgroup`;style=J;classes=L;static ɵfac=(()=>{let n;return function(e){return(n||(n=Sh(t)))(e||t)}})();static ɵprov=P({token:t,factory:t.ɵfac})}return t})();var _=new T(`INPUTGROUP_INSTANCE`);var w=(()=>{class t extends AU{componentName=`InputGroup`;_componentStyle=g(R);$pcInputGroup=g(_,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=g(q$1,{self:!0});onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms([`host`,`root`]))}styleClass=Yt();static ɵfac=(()=>{let n;return function(e){return(n||(n=Sh(t)))(e||t)}})();static ɵcmp=(function(){return ca({type:t,selectors:[[`p-inputgroup`],[`p-inputGroup`],[`p-input-group`]],hostVars:2,hostBindings:function(e,r){e&2&&$S(r.cn(r.cx(`root`),r.styleClass()))},inputs:{styleClass:[1,`styleClass`]},features:[Hu([R,{provide:_,useExisting:t},{provide:hM,useExisting:t}]),Vw([q$1]),wm],ngContentSelectors:[`*`],decls:1,vars:0,template:function(e,r){e&1&&(da(),fa(0))},dependencies:[F],encapsulation:2})})()}return t})();var $=(()=>{class t{static ɵfac=function(p){return new(p||t)};static ɵmod=$o({type:t});static ɵinj=Xn({imports:[w,x2,x2]})}return t})();var W={root:`p-inputgroupaddon`};var H=(()=>{class t extends Rr{name=`inputgroupaddon`;classes=W;static ɵfac=(()=>{let n;return function(e){return(n||(n=Sh(t)))(e||t)}})();static ɵprov=P({token:t,factory:t.ɵfac})}return t})();var V=new T(`INPUTGROUPADDON_INSTANCE`);var E=(()=>{class t extends AU{componentName=`InputGroupAddon`;_componentStyle=g(H);$pcInputGroupAddon=g(V,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=g(q$1,{self:!0});onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms([`host`,`root`]))}style=Yt();styleClass=Yt();static ɵfac=(()=>{let n;return function(e){return(n||(n=Sh(t)))(e||t)}})();static ɵcmp=(function(){return ca({type:t,selectors:[[`p-inputgroup-addon`],[`p-inputGroupAddon`]],hostVars:4,hostBindings:function(e,r){e&2&&(VS(r.style()),$S(r.cn(r.cx(`root`),r.styleClass())))},inputs:{style:[1,`style`],styleClass:[1,`styleClass`]},features:[Hu([H,{provide:V,useExisting:t},{provide:hM,useExisting:t}]),Vw([q$1]),wm],ngContentSelectors:[`*`],decls:1,vars:0,template:function(e,r){e&1&&(da(),fa(0))},dependencies:[F],encapsulation:2})})()}return t})();var q=(()=>{class t{static ɵfac=function(p){return new(p||t)};static ɵmod=$o({type:t});static ɵinj=Xn({imports:[E,x2,x2]})}return t})();var Ct=(()=>{class t{static{this.ɵfac=function(p){return new(p||t)}}static{this.ɵcmp=ca({type:t,selectors:[[`uk-inputgroup-demo`]],decls:31,vars:0,consts:[[1,`demo-page__title`],[1,`demo-section`],[1,`demo-section__title`],[`type`,`text`,`pInputText`,``,`placeholder`,`Username`],[1,`pi`,`pi-user`],[`type`,`text`,`pInputText`,``,`placeholder`,`Price`],[`type`,`text`,`pInputText`,``,`placeholder`,`Keyword`],[`icon`,`pi pi-search`]],template:function(p,e){p&1&&(Zs(0,`h1`,0),QS(1,`InputGroup`),Fu(),Zs(2,`section`,1)(3,`h2`,2),QS(4,`Text Addon`),Fu(),Zs(5,`p-inputGroup`)(6,`p-inputGroupAddon`),QS(7,`@`),Fu(),Rm(8,`input`,3),Fu()(),Zs(9,`section`,1)(10,`h2`,2),QS(11,`Icon Addon`),Fu(),Zs(12,`p-inputGroup`)(13,`p-inputGroupAddon`),Rm(14,`i`,4),Fu(),Rm(15,`input`,3),Fu()(),Zs(16,`section`,1)(17,`h2`,2),QS(18,`Multiple Addons`),Fu(),Zs(19,`p-inputGroup`)(20,`p-inputGroupAddon`),QS(21,`$`),Fu(),Rm(22,`input`,5),Zs(23,`p-inputGroupAddon`),QS(24,`.00`),Fu()()(),Zs(25,`section`,1)(26,`h2`,2),QS(27,`Button Addon`),Fu(),Zs(28,`p-inputGroup`),Rm(29,`input`,6)(30,`p-button`,7),Fu()())},dependencies:[hn,Bn,Ht,$,w,q,E,O,L$1],encapsulation:2})}}return t})();export{Ct as InputGroupDemo};