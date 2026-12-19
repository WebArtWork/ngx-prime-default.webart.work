import{Aa as xm,Da as x2,Ea as wm,Ht as AU,Ir as Xn,Kr as Zs,Lt as $o,Pt as $S,Si as g,Tr as VS,Un as Om,Vr as Yt,Wn as P,cr as Sh,ct as F$1,gn as Hu,kr as Vw,li as ca,lt as q,mi as da,nr as Rr,un as Fu,ur as T$1,wi as hM,yi as fa}from"./main-LIKQR2UW.js";var k=`
    .p-divider-horizontal {
        display: flex;
        width: 100%;
        position: relative;
        align-items: center;
        margin: dt('divider.horizontal.margin');
        padding: dt('divider.horizontal.padding');
    }

    .p-divider-horizontal:before {
        position: absolute;
        display: block;
        inset-block-start: 50%;
        inset-inline-start: 0;
        width: 100%;
        content: '';
        border-block-start: 1px solid dt('divider.border.color');
    }

    .p-divider-horizontal .p-divider-content {
        padding: dt('divider.horizontal.content.padding');
    }

    .p-divider-vertical {
        min-height: 100%;
        display: flex;
        position: relative;
        justify-content: center;
        margin: dt('divider.vertical.margin');
        padding: dt('divider.vertical.padding');
    }

    .p-divider-vertical:before {
        position: absolute;
        display: block;
        inset-block-start: 0;
        inset-inline-start: 50%;
        height: 100%;
        content: '';
        border-inline-start: 1px solid dt('divider.border.color');
    }

    .p-divider.p-divider-vertical .p-divider-content {
        padding: dt('divider.vertical.content.padding');
    }

    .p-divider-content {
        z-index: 1;
        background: dt('divider.content.background');
        color: dt('divider.content.color');
    }

    .p-divider-solid.p-divider-horizontal:before {
        border-block-start-style: solid;
    }

    .p-divider-solid.p-divider-vertical:before {
        border-inline-start-style: solid;
    }

    .p-divider-dashed.p-divider-horizontal:before {
        border-block-start-style: dashed;
    }

    .p-divider-dashed.p-divider-vertical:before {
        border-inline-start-style: dashed;
    }

    .p-divider-dotted.p-divider-horizontal:before {
        border-block-start-style: dotted;
    }

    .p-divider-dotted.p-divider-vertical:before {
        border-inline-start-style: dotted;
    }

    .p-divider-left:dir(rtl),
    .p-divider-right:dir(rtl) {
        flex-direction: row-reverse;
    }
`;var F={root:({instance:e})=>({justifyContent:e.layout()===`horizontal`?e.align()===`center`||e.align()==null?`center`:e.align()===`left`?`flex-start`:e.align()===`right`?`flex-end`:null:null,alignItems:e.layout()===`vertical`?e.align()===`center`||e.align()==null?`center`:e.align()===`top`?`flex-start`:e.align()===`bottom`?`flex-end`:null:null})};var T={root:({instance:e})=>[`p-divider p-component`,`p-divider-`+e.layout(),`p-divider-`+e.type(),{"p-divider-left":e.layout()===`horizontal`&&(!e.align()||e.align()===`left`)},{"p-divider-center":e.layout()===`horizontal`&&e.align()===`center`},{"p-divider-right":e.layout()===`horizontal`&&e.align()===`right`},{"p-divider-top":e.layout()===`vertical`&&e.align()===`top`},{"p-divider-center":e.layout()===`vertical`&&(!e.align()||e.align()===`center`)},{"p-divider-bottom":e.layout()===`vertical`&&e.align()===`bottom`}],content:`p-divider-content`};var j=(()=>{class e extends Rr{name=`divider`;style=k;classes=T;inlineStyles=F;static ɵfac=(()=>{let i;return function(n){return(i||(i=Sh(e)))(n||e)}})();static ɵprov=P({token:e,factory:e.ɵfac})}return e})();var A=new T$1(`DIVIDER_INSTANCE`);var w=(()=>{class e extends AU{componentName=`Divider`;$pcDivider=g(A,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=g(q,{self:!0});onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms([`host`,`root`]))}styleClass=Yt();layout=Yt(`horizontal`);type=Yt(`solid`);align=Yt();_componentStyle=g(j);get dataP(){return this.cn({[this.align()]:this.align(),[this.layout()]:this.layout(),[this.type()]:this.type()})}static ɵfac=(()=>{let i;return function(n){return(i||(i=Sh(e)))(n||e)}})();static ɵcmp=(function(){return ca({type:e,selectors:[[`p-divider`]],hostAttrs:[`role`,`separator`],hostVars:6,hostBindings:function(n,t){n&2&&(xm(`aria-orientation`,t.layout())(`data-p`,t.dataP),VS(t.sx(`root`)),$S(t.cn(t.cx(`root`),t.styleClass())))},inputs:{styleClass:[1,`styleClass`],layout:[1,`layout`],type:[1,`type`],align:[1,`align`]},features:[Hu([j,{provide:A,useExisting:e},{provide:hM,useExisting:e}]),Vw([q]),wm],ngContentSelectors:[`*`],decls:2,vars:3,consts:[[3,`pBind`]],template:function(n,t){n&1&&(da(),Zs(0,`div`,0),fa(1),Fu()),n&2&&($S(t.cx(`content`)),Om(`pBind`,t.ptm(`content`)))},dependencies:[x2,F$1,q],encapsulation:2})})()}return e})();var Y=(()=>{class e{static ɵfac=function(r){return new(r||e)};static ɵmod=$o({type:e});static ɵinj=Xn({imports:[w,F$1,F$1]})}return e})();export{w as n,Y as t};