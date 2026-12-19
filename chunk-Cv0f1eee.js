import{Aa as xm,Da as x2,Ea as wm,Ht as AU,Ir as Xn,Kr as Zs,Lt as $o,Pt as $S,Si as g,Tr as VS,Vr as Yt,Wn as P,Yn as QS,cr as Sh,en as D,gn as Hu,hr as U,kr as Vw,li as ca,lt as q,nr as Rr,tr as Rm,un as Fu,ur as T$1,wi as hM}from"./main-LIKQR2UW.js";var x=`
    .p-skeleton {
        display: block;
        overflow: hidden;
        background: dt('skeleton.background');
        border-radius: dt('skeleton.border.radius');
    }

    .p-skeleton::after {
        content: '';
        animation: p-skeleton-animation 1.2s infinite;
        height: 100%;
        left: 0;
        position: absolute;
        right: 0;
        top: 0;
        transform: translateX(-100%);
        z-index: 1;
        background: linear-gradient(90deg, rgba(255, 255, 255, 0), dt('skeleton.animation.background'), rgba(255, 255, 255, 0));
    }

    [dir='rtl'] .p-skeleton::after {
        animation-name: p-skeleton-animation-rtl;
    }

    .p-skeleton-circle {
        border-radius: 50%;
    }

    .p-skeleton-animation-none::after {
        animation: none;
    }

    @keyframes p-skeleton-animation {
        from {
            transform: translateX(-100%);
        }
        to {
            transform: translateX(100%);
        }
    }

    @keyframes p-skeleton-animation-rtl {
        from {
            transform: translateX(100%);
        }
        to {
            transform: translateX(-100%);
        }
    }
`;var A={root:{position:`relative`}};var _={root:({instance:e})=>[`p-skeleton p-component`,{"p-skeleton-circle":e.shape()===`circle`,"p-skeleton-animation-none":e.animation()===`none`}]};var T=(()=>{class e extends Rr{name=`skeleton`;style=x;classes=_;inlineStyles=A;static ɵfac=(()=>{let i;return function(t){return(i||(i=Sh(e)))(t||e)}})();static ɵprov=P({token:e,factory:e.ɵfac})}return e})();var R=new T$1(`SKELETON_INSTANCE`);var f=(()=>{class e extends AU{componentName=`Skeleton`;$pcSkeleton=g(R,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=g(q,{self:!0});onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms([`host`,`root`]))}styleClass=Yt();shape=Yt(`rectangle`);animation=Yt(`wave`);borderRadius=Yt();size=Yt();width=Yt(`100%`);height=Yt(`1rem`);ariaLabel=Yt();_componentStyle=g(T);get containerStyle(){let i=this._componentStyle?.inlineStyles.root,n;return this.$unstyled()||(this.size()?n=U(D({},i),{width:this.size(),height:this.size(),borderRadius:this.borderRadius()}):n=U(D({},i),{width:this.width(),height:this.height(),borderRadius:this.borderRadius()})),n}get dataP(){return this.cn({[this.shape()]:this.shape()})}static ɵfac=(()=>{let i;return function(t){return(i||(i=Sh(e)))(t||e)}})();static ɵcmp=ca({type:e,selectors:[[`p-skeleton`]],hostVars:9,hostBindings:function(n,t){n&2&&(xm(`aria-hidden`,!t.ariaLabel())(`role`,t.ariaLabel()?`progressbar`:null)(`aria-busy`,t.ariaLabel()?!0:null)(`aria-label`,t.ariaLabel())(`data-p`,t.dataP),VS(t.containerStyle),$S(t.cn(t.cx(`root`),t.styleClass())))},inputs:{styleClass:[1,`styleClass`],shape:[1,`shape`],animation:[1,`animation`],borderRadius:[1,`borderRadius`],size:[1,`size`],width:[1,`width`],height:[1,`height`],ariaLabel:[1,`ariaLabel`]},features:[Hu([T,{provide:R,useExisting:e},{provide:hM,useExisting:e}]),Vw([q]),wm],decls:0,vars:0,template:function(n,t){},dependencies:[x2],encapsulation:2})}return e})();var F=(()=>{class e{static ɵfac=function(n){return new(n||e)};static ɵmod=$o({type:e});static ɵinj=Xn({imports:[f,x2,x2]})}return e})();var ee=(()=>{class e{static{this.ɵfac=function(n){return new(n||e)}}static{this.ɵcmp=ca({type:e,selectors:[[`uk-skeleton-demo`]],decls:16,vars:0,consts:[[1,`demo-page__title`],[1,`demo-section`],[1,`demo-section__title`],[1,`demo-section__row`,2,`align-items`,`center`],[`width`,`10rem`,`height`,`1.5rem`],[`shape`,`circle`,`width`,`3rem`,`height`,`3rem`],[`width`,`6rem`,`height`,`6rem`],[2,`display`,`flex`,`flex-direction`,`column`,`gap`,`0.5rem`,`max-width`,`20rem`],[`width`,`100%`,`height`,`10rem`],[`width`,`80%`],[`width`,`60%`]],template:function(n,t){n&1&&(Zs(0,`h1`,0),QS(1,`Skeleton`),Fu(),Zs(2,`section`,1)(3,`h2`,2),QS(4,`Shapes`),Fu(),Zs(5,`div`,3),Rm(6,`p-skeleton`,4)(7,`p-skeleton`,5)(8,`p-skeleton`,6),Fu()(),Zs(9,`section`,1)(10,`h2`,2),QS(11,`Card Placeholder`),Fu(),Zs(12,`div`,7),Rm(13,`p-skeleton`,8)(14,`p-skeleton`,9)(15,`p-skeleton`,10),Fu()())},dependencies:[F,f],encapsulation:2})}}return e})();export{ee as SkeletonDemo};