import{Aa as xm,Bt as A2,Da as x2,Ea as wm,Ht as AU,Ir as Xn,Kr as Zs,Lt as $o,Mi as jm,Pt as $S,Qt as CT,Si as g,Ta as wS,Un as Om,Vr as Yt,Wn as P,Yn as QS,Yt as Bm,ai as bS,cr as Sh,ct as F,da as tb,gi as fH,gn as Hu,hn as Hm,ii as bB,in as ES,ja as y_,kr as Vw,li as ca,lt as q,mr as Tm,nr as Rr,or as SS,qi as nd,tr as Rm,un as Fu,ur as T,wi as hM}from"./main-LIKQR2UW.js";var K=`
    .p-imagecompare {
        position: relative;
        overflow: hidden;
        width: 100%;
        aspect-ratio: 16 / 9;
    }

    .p-imagecompare img {
        width: 100%;
        height: 100%;
        position: absolute;
    }

    .p-imagecompare img + img {
        clip-path: polygon(0 0, dt('imagecompare.scope.x', '50%') 0, dt('imagecompare.scope.x', '50%') 100%, 0 100%);
    }

    .p-imagecompare:dir(rtl) img + img {
        clip-path: polygon(calc(100% - dt('imagecompare.scope.x', '50%')) 0, 100% 0, 100% 100%, calc(100% - dt('imagecompare.scope.x', '50%')) 100%);
    }

    .p-imagecompare-slider {
        position: relative;
        -webkit-appearance: none;
        width: calc(100% + dt('imagecompare.handle.size'));
        height: 100%;
        margin-inline-start: calc(-1 * calc(dt('imagecompare.handle.size') / 2));
        background-color: transparent;
        outline: none;
        transition: all dt('imagecompare.handle.transition.duration');
    }

    .p-imagecompare-slider::-webkit-slider-thumb {
        -webkit-appearance: none;
        height: dt('imagecompare.handle.size');
        width: dt('imagecompare.handle.size');
        background: dt('imagecompare.handle.background');
        border: dt('imagecompare.handle.border.width') solid dt('imagecompare.handle.border.color');
        border-radius: dt('imagecompare.handle.border.radius');
        background-size: contain;
        cursor: ew-resize;
        transition: all dt('imagecompare.handle.transition.duration');
    }

    .p-imagecompare-slider::-moz-range-thumb {
        height: dt('imagecompare.handle.size');
        width: dt('imagecompare.handle.size');
        background: dt('imagecompare.handle.background');
        border: dt('imagecompare.handle.border.width') dt('imagecompare.handle.border.style') dt('imagecompare.handle.border.color');
        border-radius: dt('imagecompare.handle.border.radius');
        background-size: contain;
        cursor: ew-resize;
    }

    .p-imagecompare-slider:focus-visible::-webkit-slider-thumb {
        box-shadow: dt('imagecompare.handle.focus.ring.shadow');
        outline: dt('imagecompare.handle.focus.ring.width') dt('imagecompare.handle.focus.ring.style') dt('imagecompare.handle.focus.ring.color');
        outline-offset: dt('imagecompare.handle.focus.ring.offset');
    }

    .p-imagecompare-slider:focus-visible::-moz-range-thumb {
        box-shadow: dt('imagecompare.handle.focus.ring.shadow');
        outline: dt('imagecompare.handle.focus.ring.width') dt('imagecompare.handle.focus.ring.style') dt('imagecompare.handle.focus.ring.color');
        outline-offset: dt('imagecompare.handle.focus.ring.offset');
    }

    .p-imagecompare-slider:hover {
        width: calc(100% + dt('imagecompare.handle.hover.size'));
        margin-inline-start: calc(-1 * calc(dt('imagecompare.handle.hover.size') / 2));
    }

    .p-imagecompare-slider:hover::-webkit-slider-thumb {
        background: dt('imagecompare.handle.hover.background');
        border-color: dt('imagecompare.handle.hover.border.color');
        height: dt('imagecompare.handle.hover.size');
        width: dt('imagecompare.handle.hover.size');
    }

    .p-imagecompare-slider:hover::-moz-range-thumb {
        background: dt('imagecompare.handle.hover.background');
        border-color: dt('imagecompare.handle.hover.border.color');
        height: dt('imagecompare.handle.hover.size');
        width: dt('imagecompare.handle.hover.size');
    }
`;var re={root:`p-imagecompare`,slider:`p-imagecompare-slider`};var W=(()=>{class e extends Rr{name=`imagecompare`;style=K;classes=re;static ɵfac=(()=>{let t;return function(r){return(t||(t=Sh(e)))(r||e)}})();static ɵprov=P({token:e,factory:e.ɵfac})}return e})();var X=new T(`IMAGECOMPARE_INSTANCE`);var x=(()=>{class e extends AU{componentName=`ImageCompare`;$pcImageCompare=g(X,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=g(q,{self:!0});tabindex=Yt();ariaLabelledby=Yt();ariaLabel=Yt();leftTemplate=bB(`left`,{descendants:!1});rightTemplate=bB(`right`,{descendants:!1});_leftTemplate;_rightTemplate;templates;_componentStyle=g(W);mutationObserver;isRTL=!1;onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms([`host`,`root`]))}onInit(){this.updateDirection(),this.observeDirectionChanges()}onAfterContentInit(){this.templates?.forEach(t=>{switch(t.getType()){case`left`:this._leftTemplate=t.template;break;case`right`:this._rightTemplate=t.template}})}onSlide(t){let i=t.target.value,r=t.target.previousElementSibling;this.isRTL?r.style.clipPath=`polygon(${100-i}% 0, 100% 0, 100% 100%, ${100-i}% 100%)`:r.style.clipPath=`polygon(0 0, ${i}% 0, ${i}% 100%, 0 100%)`}updateDirection(){this.isRTL=!!this.el.nativeElement.closest(`[dir="rtl"]`)}observeDirectionChanges(){if(fH(this.platformId)){let t=document?.documentElement,i={attributes:!0,attributeFilter:[`dir`]};this.mutationObserver=new MutationObserver(()=>{this.updateDirection()}),this.mutationObserver.observe(t,i)}}onDestroy(){this.mutationObserver&&this.mutationObserver.disconnect()}static ɵfac=(()=>{let t;return function(r){return(t||(t=Sh(e)))(r||e)}})();static ɵcmp=(function(){let t=[`left`],i=[`right`];function r(o,n){}function te(o,n){o&1&&Tm(0,r,0,0,`ng-template`)}function ae(o,n){}function ie(o,n){o&1&&Tm(0,ae,0,0,`ng-template`)}return ca({type:e,selectors:[[`p-imageCompare`],[`p-imagecompare`],[`p-image-compare`]],contentQueries:function(n,a,c){if(n&1&&(Hm(c,a.leftTemplate,t,4)(c,a.rightTemplate,i,4),Bm(c,A2,4)),n&2){SS(2);let g;bS(g=wS())&&(a.templates=g)}},hostVars:2,hostBindings:function(n,a){n&2&&$S(a.cx(`root`))},inputs:{tabindex:[1,`tabindex`],ariaLabelledby:[1,`ariaLabelledby`],ariaLabel:[1,`ariaLabel`]},features:[Hu([W,{provide:X,useExisting:e},{provide:hM,useExisting:e}]),Vw([q]),wm],decls:3,vars:8,consts:[[4,`ngTemplateOutlet`],[`type`,`range`,`min`,`0`,`max`,`100`,`value`,`50`,3,`input`,`pBind`]],template:function(n,a){n&1&&(Tm(0,te,1,0,null,0)(1,ie,1,0,null,0),Zs(2,`input`,1),jm(`input`,function(g){return a.onSlide(g)}),Fu()),n&2&&(Om(`ngTemplateOutlet`,a.leftTemplate()||a._leftTemplate),tb(),Om(`ngTemplateOutlet`,a.rightTemplate()||a._rightTemplate),tb(),$S(a.cx(`slider`)),Om(`pBind`,a.ptm(`slider`)),xm(`tabindex`,a.tabindex())(`aria-labelledby`,a.ariaLabelledby())(`aria-label`,a.ariaLabelledby()?null:a.ariaLabel()||`Image comparison slider`))},dependencies:[nd,y_,x2,F,q],encapsulation:2})})()}return e})();var Y=(()=>{class e{static ɵfac=function(i){return new(i||e)};static ɵmod=$o({type:e});static ɵinj=Xn({imports:[x,x2,x2]})}return e})();function le(e,ee){if(e&1&&Rm(0,`img`,6),e&2){let t=ES();Om(`src`,t.before)}}function me(e,ee){if(e&1&&Rm(0,`img`,7),e&2){let t=ES();Om(`src`,t.after)}}function Z(e){return`data:image/svg+xml;utf8,`+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="250"><rect width="100%" height="100%" fill="${e}"/></svg>`)}var Ee=(()=>{class e{constructor(){this.before=Z(`#94a3b8`),this.after=Z(`#4ade80`)}static{this.ɵfac=function(i){return new(i||e)}}static{this.ɵcmp=ca({type:e,selectors:[[`uk-imagecompare-demo`]],decls:10,vars:0,consts:[[`left`,``],[`right`,``],[1,`demo-page__title`],[1,`demo-section`],[1,`demo-section__title`],[2,`max-width`,`25rem`,`display`,`block`],[`alt`,`Before`,2,`width`,`100%`,3,`src`],[`alt`,`After`,2,`width`,`100%`,3,`src`]],template:function(i,r){i&1&&(Zs(0,`h1`,2),QS(1,`ImageCompare`),Fu(),Zs(2,`section`,3)(3,`h2`,4),QS(4,`Basic`),Fu(),Zs(5,`p-imageCompare`,5),Tm(6,le,1,1,`ng-template`,null,0,CT)(8,me,1,1,`ng-template`,null,1,CT),Fu()())},dependencies:[Y,x],encapsulation:2})}}return e})();export{Ee as ImageCompareDemo};