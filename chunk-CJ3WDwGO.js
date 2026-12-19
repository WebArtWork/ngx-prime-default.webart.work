import{$i as pa,Aa as xm,Bt as A2,Ca as wB,Da as x2,Ea as wm,Gr as Zm,Ht as AU,Ir as Xn,K as X,Ki as mo,Kr as Zs,Lt as $o,Mi as jm,Nr as Wf,Pt as $S,Qi as p_,Qr as aS,Si as g,Ta as wS,Un as Om,Vr as Yt,Wn as P,Yn as QS,Yt as Bm,Z as d,aa as ry,ai as bS,cr as Sh,da as tb,en as D,gn as Hu,hn as Hm,ia as rp,in as ES,ja as y_,kr as Vw,li as ca,ln as Fm,lt as q,mi as da,mr as Tm,nn as DS,nr as Rr,oa as sT,or as SS,qi as nd,rn as EB,rt as at,sa as se,tr as Rm,un as Fu,ur as T,wi as hM,wn as KI,yi as fa,yr as Uf,zi as lS,zn as Ns,zr as YT}from"./main-LIKQR2UW.js";var fe=`
    .p-message {
        display: grid;
        grid-template-rows: 1fr;
        border-radius: dt('message.border.radius');
        outline-width: dt('message.border.width');
        outline-style: solid;
    }

    .p-message-content-wrapper {
        min-height: 0;
    }

    .p-message-content {
        display: flex;
        align-items: center;
        padding: dt('message.content.padding');
        gap: dt('message.content.gap');
    }

    .p-message-icon {
        flex-shrink: 0;
    }

    .p-message-close-button {
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        margin-inline-start: auto;
        overflow: hidden;
        position: relative;
        width: dt('message.close.button.width');
        height: dt('message.close.button.height');
        border-radius: dt('message.close.button.border.radius');
        background: transparent;
        transition:
            background dt('message.transition.duration'),
            color dt('message.transition.duration'),
            outline-color dt('message.transition.duration'),
            box-shadow dt('message.transition.duration'),
            opacity 0.3s;
        outline-color: transparent;
        color: inherit;
        padding: 0;
        border: none;
        cursor: pointer;
        user-select: none;
    }

    .p-message-close-icon {
        font-size: dt('message.close.icon.size');
        width: dt('message.close.icon.size');
        height: dt('message.close.icon.size');
    }

    .p-message-close-button:focus-visible {
        outline-width: dt('message.close.button.focus.ring.width');
        outline-style: dt('message.close.button.focus.ring.style');
        outline-offset: dt('message.close.button.focus.ring.offset');
    }

    .p-message-info {
        background: dt('message.info.background');
        outline-color: dt('message.info.border.color');
        color: dt('message.info.color');
        box-shadow: dt('message.info.shadow');
    }

    .p-message-info .p-message-close-button:focus-visible {
        outline-color: dt('message.info.close.button.focus.ring.color');
        box-shadow: dt('message.info.close.button.focus.ring.shadow');
    }

    .p-message-info .p-message-close-button:hover {
        background: dt('message.info.close.button.hover.background');
    }

    .p-message-info.p-message-outlined {
        color: dt('message.info.outlined.color');
        outline-color: dt('message.info.outlined.border.color');
    }

    .p-message-info.p-message-simple {
        color: dt('message.info.simple.color');
    }

    .p-message-success {
        background: dt('message.success.background');
        outline-color: dt('message.success.border.color');
        color: dt('message.success.color');
        box-shadow: dt('message.success.shadow');
    }

    .p-message-success .p-message-close-button:focus-visible {
        outline-color: dt('message.success.close.button.focus.ring.color');
        box-shadow: dt('message.success.close.button.focus.ring.shadow');
    }

    .p-message-success .p-message-close-button:hover {
        background: dt('message.success.close.button.hover.background');
    }

    .p-message-success.p-message-outlined {
        color: dt('message.success.outlined.color');
        outline-color: dt('message.success.outlined.border.color');
    }

    .p-message-success.p-message-simple {
        color: dt('message.success.simple.color');
    }

    .p-message-warn {
        background: dt('message.warn.background');
        outline-color: dt('message.warn.border.color');
        color: dt('message.warn.color');
        box-shadow: dt('message.warn.shadow');
    }

    .p-message-warn .p-message-close-button:focus-visible {
        outline-color: dt('message.warn.close.button.focus.ring.color');
        box-shadow: dt('message.warn.close.button.focus.ring.shadow');
    }

    .p-message-warn .p-message-close-button:hover {
        background: dt('message.warn.close.button.hover.background');
    }

    .p-message-warn.p-message-outlined {
        color: dt('message.warn.outlined.color');
        outline-color: dt('message.warn.outlined.border.color');
    }

    .p-message-warn.p-message-simple {
        color: dt('message.warn.simple.color');
    }

    .p-message-error {
        background: dt('message.error.background');
        outline-color: dt('message.error.border.color');
        color: dt('message.error.color');
        box-shadow: dt('message.error.shadow');
    }

    .p-message-error .p-message-close-button:focus-visible {
        outline-color: dt('message.error.close.button.focus.ring.color');
        box-shadow: dt('message.error.close.button.focus.ring.shadow');
    }

    .p-message-error .p-message-close-button:hover {
        background: dt('message.error.close.button.hover.background');
    }

    .p-message-error.p-message-outlined {
        color: dt('message.error.outlined.color');
        outline-color: dt('message.error.outlined.border.color');
    }

    .p-message-error.p-message-simple {
        color: dt('message.error.simple.color');
    }

    .p-message-secondary {
        background: dt('message.secondary.background');
        outline-color: dt('message.secondary.border.color');
        color: dt('message.secondary.color');
        box-shadow: dt('message.secondary.shadow');
    }

    .p-message-secondary .p-message-close-button:focus-visible {
        outline-color: dt('message.secondary.close.button.focus.ring.color');
        box-shadow: dt('message.secondary.close.button.focus.ring.shadow');
    }

    .p-message-secondary .p-message-close-button:hover {
        background: dt('message.secondary.close.button.hover.background');
    }

    .p-message-secondary.p-message-outlined {
        color: dt('message.secondary.outlined.color');
        outline-color: dt('message.secondary.outlined.border.color');
    }

    .p-message-secondary.p-message-simple {
        color: dt('message.secondary.simple.color');
    }

    .p-message-contrast {
        background: dt('message.contrast.background');
        outline-color: dt('message.contrast.border.color');
        color: dt('message.contrast.color');
        box-shadow: dt('message.contrast.shadow');
    }

    .p-message-contrast .p-message-close-button:focus-visible {
        outline-color: dt('message.contrast.close.button.focus.ring.color');
        box-shadow: dt('message.contrast.close.button.focus.ring.shadow');
    }

    .p-message-contrast .p-message-close-button:hover {
        background: dt('message.contrast.close.button.hover.background');
    }

    .p-message-contrast.p-message-outlined {
        color: dt('message.contrast.outlined.color');
        outline-color: dt('message.contrast.outlined.border.color');
    }

    .p-message-contrast.p-message-simple {
        color: dt('message.contrast.simple.color');
    }

    .p-message-text {
        font-size: dt('message.text.font.size');
        font-weight: dt('message.text.font.weight');
    }

    .p-message-icon {
        font-size: dt('message.icon.size');
        width: dt('message.icon.size');
        height: dt('message.icon.size');
    }

    .p-message-sm .p-message-content {
        padding: dt('message.content.sm.padding');
    }

    .p-message-sm .p-message-text {
        font-size: dt('message.text.sm.font.size');
    }

    .p-message-sm .p-message-icon {
        font-size: dt('message.icon.sm.size');
        width: dt('message.icon.sm.size');
        height: dt('message.icon.sm.size');
    }

    .p-message-sm .p-message-close-icon {
        font-size: dt('message.close.icon.sm.size');
        width: dt('message.close.icon.sm.size');
        height: dt('message.close.icon.sm.size');
    }

    .p-message-lg .p-message-content {
        padding: dt('message.content.lg.padding');
    }

    .p-message-lg .p-message-text {
        font-size: dt('message.text.lg.font.size');
    }

    .p-message-lg .p-message-icon {
        font-size: dt('message.icon.lg.size');
        width: dt('message.icon.lg.size');
        height: dt('message.icon.lg.size');
    }

    .p-message-lg .p-message-close-icon {
        font-size: dt('message.close.icon.lg.size');
        width: dt('message.close.icon.lg.size');
        height: dt('message.close.icon.lg.size');
    }

    .p-message-outlined {
        background: transparent;
        outline-width: dt('message.outlined.border.width');
    }

    .p-message-simple {
        background: transparent;
        outline-color: transparent;
        box-shadow: none;
    }

    .p-message-simple .p-message-content {
        padding: dt('message.simple.content.padding');
    }

    .p-message-outlined .p-message-close-button:hover,
    .p-message-simple .p-message-close-button:hover {
        background: transparent;
    }

    .p-message-enter-active {
        animation: p-animate-message-enter 0.3s ease-out forwards;
        overflow: hidden;
    }

    .p-message-leave-active {
        animation: p-animate-message-leave 0.15s ease-in forwards;
        overflow: hidden;
    }

    @keyframes p-animate-message-enter {
        from {
            opacity: 0;
            grid-template-rows: 0fr;
        }
        to {
            opacity: 1;
            grid-template-rows: 1fr;
        }
    }

    @keyframes p-animate-message-leave {
        from {
            opacity: 1;
            grid-template-rows: 1fr;
        }
        to {
            opacity: 0;
            margin: 0;
            grid-template-rows: 0fr;
        }
    }
`;var Ae={root:({instance:t})=>[`p-message p-component p-message-`+t.severity(),t.variant()&&`p-message-`+t.variant(),{"p-message-sm":t.size()===`small`,"p-message-lg":t.size()===`large`}],contentWrapper:`p-message-content-wrapper`,content:`p-message-content`,icon:`p-message-icon`,text:`p-message-text`,closeButton:`p-message-close-button`,closeIcon:`p-message-close-icon`};var be=(()=>{class t extends Rr{name=`message`;style=fe;classes=Ae;static ɵfac=(()=>{let o;return function(v){return(o||(o=Sh(t)))(v||t)}})();static ɵprov=P({token:t,factory:t.ɵfac})}return t})();var he=new T(`MESSAGE_INSTANCE`);var qe=(()=>{class t extends AU{componentName=`Message`;_componentStyle=g(be);bindDirectiveInstance=g(q,{self:!0});$pcMessage=g(he,{optional:!0,skipSelf:!0})??void 0;onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms([`host`,`root`]))}severity=Yt(`info`);text=Yt();escape=Yt(!0,{transform:YT});style=Yt();styleClass=Yt();closable=Yt(!1,{transform:YT});icon=Yt();closeIcon=Yt();life=Yt();showTransitionOptions=Yt(`300ms ease-out`);hideTransitionOptions=Yt(`200ms cubic-bezier(0.86, 0, 0.07, 1)`);size=Yt();variant=Yt();motionOptions=Yt(void 0);computedMotionOptions=pa(()=>D(D({},this.ptm(`motion`)),this.motionOptions()));onClose=EB();get closeAriaLabel(){return this.config.translation.aria?this.config.translation.aria.close:void 0}visible=se(!0);containerTemplate;iconTemplate;closeIconTemplate;templates=wB(A2);_containerTemplate;_iconTemplate;_closeIconTemplate;closeCallback=o=>{this.close(o)};onInit(){let o=this.life();o&&setTimeout(()=>{this.visible.set(!1)},o)}onAfterContentInit(){this.templates()?.forEach(o=>{switch(o.getType()){case`container`:this._containerTemplate=o.template;break;case`icon`:this._iconTemplate=o.template;break;case`closeicon`:this._closeIconTemplate=o.template}})}close(o){this.visible.set(!1),this.onClose.emit({originalEvent:o})}get dataP(){return this.cn({outlined:this.variant()===`outlined`,simple:this.variant()===`simple`,[this.severity()]:this.severity(),[this.size()]:this.size()})}static ɵfac=(()=>{let o;return function(v){return(o||(o=Sh(t)))(v||t)}})();static ɵcmp=(function(){let o=[`container`],h=[`icon`],v=[`closeicon`],ve=[`*`],_e=n=>({closeCallback:n});function ye(n,s){n&1&&Fm(0)}function xe(n,s){if(n&1&&Tm(0,ye,1,0,`ng-container`,3),n&2){let e=ES();Om(`ngTemplateOutlet`,e.iconTemplate||e._iconTemplate)}}function Ce(n,s){if(n&1&&Rm(0,`i`,0),n&2){let e=ES();$S(e.cn(e.cx(`icon`),e.icon())),Om(`pBind`,e.ptm(`icon`)),xm(`data-p`,e.dataP)}}function Te(n,s){n&1&&Fm(0)}function we(n,s){if(n&1&&Tm(0,Te,1,0,`ng-container`,4),n&2){let e=ES();Om(`ngTemplateOutlet`,e.containerTemplate||e._containerTemplate)(`ngTemplateOutletContext`,sT(2,_e,e.closeCallback))}}function Me(n,s){if(n&1&&Rm(0,`span`,6),n&2){let e=ES(3);Om(`pBind`,e.ptm(`text`))(`ngClass`,e.cx(`text`))(`innerHTML`,e.text(),KI),xm(`data-p`,e.dataP)}}function Ie(n,s){if(n&1&&(Zs(0,`div`),aS(1,Me,1,4,`span`,6),Fu()),n&2){let e=ES(2);tb(),lS(e.escape()?-1:1)}}function ke(n,s){if(n&1&&(Zs(0,`span`,5),QS(1),Fu()),n&2){let e=ES(3);Om(`pBind`,e.ptm(`text`))(`ngClass`,e.cx(`text`)),xm(`data-p`,e.dataP),tb(),ry(e.text())}}function Se(n,s){if(n&1&&aS(0,ke,2,4,`span`,5),n&2){let e=ES(2);lS(e.escape()&&e.text()?0:-1)}}function Be(n,s){if(n&1&&(aS(0,Ie,2,1,`div`)(1,Se,1,1),Zs(2,`span`,5),fa(3),Fu()),n&2){let e=ES();lS(e.escape()?1:0),tb(2),Om(`pBind`,e.ptm(`text`))(`ngClass`,e.cx(`text`)),xm(`data-p`,e.dataP)}}function ze(n,s){if(n&1&&Rm(0,`i`,5),n&2){let e=ES(2);$S(e.cn(e.cx(`closeIcon`),e.closeIcon())),Om(`pBind`,e.ptm(`closeIcon`))(`ngClass`,e.closeIcon()),xm(`data-p`,e.dataP)}}function Ne(n,s){n&1&&Fm(0)}function Oe(n,s){if(n&1&&Tm(0,Ne,1,0,`ng-container`,3),n&2){let e=ES(2);Om(`ngTemplateOutlet`,e.closeIconTemplate||e._closeIconTemplate)}}function De(n,s){if(n&1&&(rp(),Rm(0,`svg`,10)),n&2){let e=ES(2);$S(e.cx(`closeIcon`)),Om(`pBind`,e.ptm(`closeIcon`)),xm(`data-p`,e.dataP)}}function Pe(n,s){if(n&1){let e=DS();Zs(0,`button`,7),jm(`click`,function(g){Uf(e);let Ee=ES();return Wf(Ee.close(g))}),aS(1,ze,1,5,`i`,8),aS(2,Oe,1,1,`ng-container`),aS(3,De,1,4,`svg`,9),Fu()}if(n&2){let e=ES();$S(e.cx(`closeButton`)),Om(`pBind`,e.ptm(`closeButton`)),xm(`aria-label`,e.closeAriaLabel)(`data-p`,e.dataP),tb(),lS(e.closeIcon()?1:-1),tb(),lS(e.closeIconTemplate||e._closeIconTemplate?2:-1),tb(),lS(!e.closeIconTemplate&&!e._closeIconTemplate&&!e.closeIcon?3:-1)}}return ca({type:t,selectors:[[`p-message`]],contentQueries:function(s,e,u){if(s&1&&(Hm(u,e.templates,A2,4),Bm(u,o,4)(u,h,4)(u,v,4)),s&2){SS();let g;bS(g=wS())&&(e.containerTemplate=g.first),bS(g=wS())&&(e.iconTemplate=g.first),bS(g=wS())&&(e.closeIconTemplate=g.first)}},hostAttrs:[`role`,`alert`,`aria-live`,`polite`],hostVars:5,hostBindings:function(s,e){s&1&&(mo(function(){return`p-message-enter-active`}),Ns(function(){return`p-message-leave-active`})),s&2&&(xm(`data-p`,e.dataP),$S(e.cn(e.cx(`root`),e.styleClass())),Zm(`p-message-leave-active`,!e.visible()))},inputs:{severity:[1,`severity`],text:[1,`text`],escape:[1,`escape`],style:[1,`style`],styleClass:[1,`styleClass`],closable:[1,`closable`],icon:[1,`icon`],closeIcon:[1,`closeIcon`],life:[1,`life`],showTransitionOptions:[1,`showTransitionOptions`],hideTransitionOptions:[1,`hideTransitionOptions`],size:[1,`size`],variant:[1,`variant`],motionOptions:[1,`motionOptions`]},outputs:{onClose:`onClose`},features:[Hu([be,{provide:he,useExisting:t},{provide:hM,useExisting:t}]),Vw([q]),wm],ngContentSelectors:ve,decls:7,vars:12,consts:[[3,`pBind`],[3,`pBind`,`class`],[`pRipple`,``,`type`,`button`,3,`pBind`,`class`],[4,`ngTemplateOutlet`],[4,`ngTemplateOutlet`,`ngTemplateOutletContext`],[3,`pBind`,`ngClass`],[3,`pBind`,`ngClass`,`innerHTML`],[`pRipple`,``,`type`,`button`,3,`click`,`pBind`],[3,`pBind`,`class`,`ngClass`],[`data-p-icon`,`times`,3,`pBind`,`class`],[`data-p-icon`,`times`,3,`pBind`]],template:function(s,e){s&1&&(da(),Zs(0,`div`,0)(1,`div`,0),aS(2,xe,1,1,`ng-container`),aS(3,Ce,1,4,`i`,1),aS(4,we,1,4,`ng-container`)(5,Be,4,4),aS(6,Pe,4,8,`button`,2),Fu()()),s&2&&($S(e.cx(`contentWrapper`)),Om(`pBind`,e.ptm(`contentWrapper`)),xm(`data-p`,e.dataP),tb(),$S(e.cx(`content`)),Om(`pBind`,e.ptm(`content`)),xm(`data-p`,e.dataP),tb(),lS(e.iconTemplate||e._iconTemplate?2:-1),tb(),lS(e.icon()?3:-1),tb(),lS(e.containerTemplate||e._containerTemplate?4:5),tb(2),lS(e.closable()?6:-1))},dependencies:[nd,p_,y_,d,X,x2,q,at],encapsulation:2})})()}return t})();var rn=(()=>{class t{static ɵfac=function(h){return new(h||t)};static ɵmod=$o({type:t});static ɵinj=Xn({imports:[qe,x2,x2]})}return t})();export{rn as n,qe as t};