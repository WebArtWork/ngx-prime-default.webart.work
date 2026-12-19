import{$ as L$1,$i as pa,Aa as xm,B as Ht,Bt as A2,Ca as wB,Da as x2,Ea as wm,Ht as AU,Ir as Xn,Kr as Zs,Lt as $o,Mi as jm,Nr as Wf,Pt as $S,Q as A,Qi as p_,Qr as aS,Qt as CT,Si as g,Sr as Uy,Ta as wS,Tr as VS,Un as Om,Ur as ZT,Vr as Yt,Wn as P,Yn as QS,Yt as Bm,Z as d,Zn as Qy,Zt as CB,_n as Hy,aa as ry,ai as bS,br as Um,cr as Sh,da as tb,dt as T$1,en as D,fr as TH,gn as Hu,gt as m,hn as Hm,ia as rp,ii as bB,in as ES,it,ja as y_,kr as Vw,la as sy,li as ca,ln as Fm,lt as q,mi as da,mr as Tm,ni as ay,nn as DS,nr as Rr,or as SS,qi as nd,rn as EB,rt as at$1,sa as se,tr as Rm,ua as tT,un as Fu,ur as T,ut as L,vn as IB,wi as hM,xr as Ut,yi as fa,yr as Uf,z as Bn,zi as lS,zr as YT}from"./main-LIKQR2UW.js";var at=`

    .p-drawer {
        display: flex;
        flex-direction: column;
        transform: translate3d(0px, 0px, 0px);
        position: relative;
        transition: transform 0.3s;
        background: dt('drawer.background');
        color: dt('drawer.color');
        border-style: solid;
        border-color: dt('drawer.border.color');
        box-shadow: dt('drawer.shadow');
    }

    .p-drawer-content {
        overflow-y: auto;
        flex-grow: 1;
        padding: dt('drawer.content.padding');
    }

    .p-drawer-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-shrink: 0;
        padding: dt('drawer.header.padding');
    }

    .p-drawer-footer {
        padding: dt('drawer.footer.padding');
    }

    .p-drawer-title {
        font-weight: dt('drawer.title.font.weight');
        font-size: dt('drawer.title.font.size');
    }

    .p-drawer-full .p-drawer {
        transition: none;
        transform: none;
        width: 100vw !important;
        height: 100vh !important;
        max-height: 100%;
        top: 0px !important;
        left: 0px !important;
        border-width: 1px;
    }

    .p-drawer-left .p-drawer-enter-active {
        animation: p-animate-drawer-enter-left 0.5s cubic-bezier(0.32, 0.72, 0, 1);
    }
    .p-drawer-left .p-drawer-leave-active {
        animation: p-animate-drawer-leave-left 0.5s cubic-bezier(0.32, 0.72, 0, 1);
    }

    .p-drawer-right .p-drawer-enter-active {
        animation: p-animate-drawer-enter-right 0.5s cubic-bezier(0.32, 0.72, 0, 1);
    }
    .p-drawer-right .p-drawer-leave-active {
        animation: p-animate-drawer-leave-right 0.5s cubic-bezier(0.32, 0.72, 0, 1);
    }

    .p-drawer-top .p-drawer-enter-active {
        animation: p-animate-drawer-enter-top 0.5s cubic-bezier(0.32, 0.72, 0, 1);
    }
    .p-drawer-top .p-drawer-leave-active {
        animation: p-animate-drawer-leave-top 0.5s cubic-bezier(0.32, 0.72, 0, 1);
    }

    .p-drawer-bottom .p-drawer-enter-active {
        animation: p-animate-drawer-enter-bottom 0.5s cubic-bezier(0.32, 0.72, 0, 1);
    }
    .p-drawer-bottom .p-drawer-leave-active {
        animation: p-animate-drawer-leave-bottom 0.5s cubic-bezier(0.32, 0.72, 0, 1);
    }

    .p-drawer-full .p-drawer-enter-active {
        animation: p-animate-drawer-enter-full 0.5s cubic-bezier(0.32, 0.72, 0, 1);
    }
    .p-drawer-full .p-drawer-leave-active {
        animation: p-animate-drawer-leave-full 0.5s cubic-bezier(0.32, 0.72, 0, 1);
    }
    
    .p-drawer-left .p-drawer {
        width: 20rem;
        height: 100%;
        border-inline-end-width: 1px;
    }

    .p-drawer-right .p-drawer {
        width: 20rem;
        height: 100%;
        border-inline-start-width: 1px;
    }

    .p-drawer-top .p-drawer {
        height: 10rem;
        width: 100%;
        border-block-end-width: 1px;
    }

    .p-drawer-bottom .p-drawer {
        height: 10rem;
        width: 100%;
        border-block-start-width: 1px;
    }

    .p-drawer-left .p-drawer-content,
    .p-drawer-right .p-drawer-content,
    .p-drawer-top .p-drawer-content,
    .p-drawer-bottom .p-drawer-content {
        width: 100%;
        height: 100%;
    }

    .p-drawer-open {
        display: flex;
    }

    .p-drawer-mask:dir(rtl) {
        flex-direction: row-reverse;
    }

    @keyframes p-animate-drawer-enter-left {
        from {
            transform: translate3d(-100%, 0px, 0px);
        }
    }

    @keyframes p-animate-drawer-leave-left {
        to {
            transform: translate3d(-100%, 0px, 0px);
        }
    }

    @keyframes p-animate-drawer-enter-right {
        from {
            transform: translate3d(100%, 0px, 0px);
        }
    }

    @keyframes p-animate-drawer-leave-right {
        to {
            transform: translate3d(100%, 0px, 0px);
        }
    }

    @keyframes p-animate-drawer-enter-top {
        from {
            transform: translate3d(0px, -100%, 0px);
        }
    }

    @keyframes p-animate-drawer-leave-top {
        to {
            transform: translate3d(0px, -100%, 0px);
        }
    }

    @keyframes p-animate-drawer-enter-bottom {
        from {
            transform: translate3d(0px, 100%, 0px);
        }
    }

    @keyframes p-animate-drawer-leave-bottom {
        to {
            transform: translate3d(0px, 100%, 0px);
        }
    }

    @keyframes p-animate-drawer-enter-full {
        from {
            opacity: 0;
            transform: scale(0.93);
        }
    }

    @keyframes p-animate-drawer-leave-full {
        to {
            opacity: 0;
            transform: scale(0.93);
        }
    }


/** For ngx-prime **/
.p-drawer {
    position: fixed;
}

.p-drawer-left {
    top: 0;
    left: 0;
    width: 20rem;
    height: 100%;
    border-inline-end-width: 1px;
}

.p-drawer-right {
    top: 0;
    right: 0;
    width: 20rem;
    height: 100%;
    border-inline-start-width: 1px;
}

.p-drawer-top {
    top: 0;
    left: 0;
    width: 100%;
    height: 10rem;
    border-block-end-width: 1px;
}

.p-drawer-bottom {
    bottom: 0;
    left: 0;
    width: 100%;
    height: 10rem;
    border-block-start-width: 1px;
}

.p-drawer-full {
    width: 100%;
    height: 100%;
    top: 0;
    left: 0;
    -webkit-transition: none;
    transition: none;
}

/* Animations */
.p-drawer-enter-left {
    animation: p-animate-drawer-enter-left 0.5s cubic-bezier(0.32, 0.72, 0, 1);
}

.p-drawer-leave-left {
    animation: p-animate-drawer-leave-left 0.5s cubic-bezier(0.32, 0.72, 0, 1);
}

.p-drawer-enter-right {
    animation: p-animate-drawer-enter-right 0.5s cubic-bezier(0.32, 0.72, 0, 1);
}

.p-drawer-leave-right {
    animation: p-animate-drawer-leave-right 0.5s cubic-bezier(0.32, 0.72, 0, 1);
}

.p-drawer-enter-top {
    animation: p-animate-drawer-enter-top 0.5s cubic-bezier(0.32, 0.72, 0, 1);
}

.p-drawer-leave-top {
    animation: p-animate-drawer-leave-top 0.5s cubic-bezier(0.32, 0.72, 0, 1);
}

.p-drawer-enter-bottom {
    animation: p-animate-drawer-enter-bottom 0.5s cubic-bezier(0.32, 0.72, 0, 1);
}

.p-drawer-leave-bottom {
    animation: p-animate-drawer-leave-bottom 0.5s cubic-bezier(0.32, 0.72, 0, 1);
}

.p-drawer-enter-full {
    animation: p-animate-drawer-enter-full 0.5s cubic-bezier(0.32, 0.72, 0, 1);
}

.p-drawer-leave-full {
    animation: p-animate-drawer-leave-full 0.5s cubic-bezier(0.32, 0.72, 0, 1);
}
`;var ot={mask:({instance:i})=>[`p-drawer-mask`,{"p-overlay-mask p-overlay-mask-enter-active":i.modal()},{"p-drawer-full":i.fullScreen()}],root:({instance:i})=>[`p-drawer p-component`,{"p-drawer-full":i.fullScreen(),"p-drawer-open":i.visible()},`p-drawer-${i.position()}`],header:`p-drawer-header`,title:`p-drawer-title`,pcCloseButton:`p-drawer-close-button`,content:`p-drawer-content`,footer:`p-drawer-footer`};var ze=(()=>{class i extends Rr{name=`drawer`;style=at;classes=ot;static ɵfac=(()=>{let n;return function(a){return(n||(n=Sh(i)))(a||i)}})();static ɵprov=P({token:i,factory:i.ɵfac})}return i})();var qe=new T(`DRAWER_INSTANCE`);var X=(()=>{class i extends AU{componentName=`Drawer`;$pcDrawer=g(qe,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=g(q,{self:!0});onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptm(`host`))}appendTo=Yt(void 0);motionOptions=Yt(void 0);computedMotionOptions=pa(()=>D(D({},this.ptm(`motion`)),this.motionOptions()));blockScroll=Yt(!1,{transform:YT});style=Yt();styleClass=Yt();ariaCloseLabel=Yt();ariaLabel=Yt();ariaLabelledBy=Yt();autoZIndex=Yt(!0,{transform:YT});baseZIndex=Yt(0,{transform:ZT});modal=Yt(!0,{transform:YT});closeButtonProps=Yt({severity:`secondary`,text:!0,rounded:!0});dismissible=Yt(!0,{transform:YT});showCloseIcon=Yt(!0,{transform:YT});closeOnEscape=Yt(!0,{transform:YT});transitionOptions=Yt(`150ms cubic-bezier(0, 0, 0.2, 1)`);visible=IB(!1);position=Yt(`left`);fullScreen=Yt(!1);$enterAnimation=pa(()=>this.fullScreen()?`p-drawer-enter-full`:`p-drawer-enter-${this.position()}`);$leaveAnimation=pa(()=>this.fullScreen()?`p-drawer-leave-full`:`p-drawer-leave-${this.position()}`);header=Yt();maskStyle=Yt();closable=Yt(!0,{transform:YT});onShow=EB();onHide=EB();containerViewChild=CB(`container`);closeButtonViewChild=CB(`closeButton`);initialized;_position=`left`;_fullScreen=!1;modalVisible=!1;container;mask;maskClickListener;documentEscapeListener;animationEndListener;previouslyFocusedElement=null;_componentStyle=g(ze);constructor(){super(),Ut(()=>{this.visible()&&!this.modalVisible&&(this.modalVisible=!0)})}onAfterViewInit(){this.initialized=!0}headerTemplate=bB(`header`,{descendants:!1});footerTemplate;contentTemplate=bB(`content`,{descendants:!1});closeIconTemplate=bB(`closeicon`,{descendants:!1});headlessTemplate;$appendTo=pa(()=>this.appendTo()||this.config.overlayAppendTo());_headerTemplate;_footerTemplate;_contentTemplate;_closeIconTemplate;_headlessTemplate;templates=wB(A2);onAfterContentInit(){this.templates()?.forEach(n=>{switch(n.getType()){case`content`:this._contentTemplate=n.template;break;case`header`:this._headerTemplate=n.template;break;case`footer`:this._footerTemplate=n.template;break;case`closeicon`:this._closeIconTemplate=n.template;break;case`headless`:this._headlessTemplate=n.template;break;default:this._contentTemplate=n.template}})}onKeyDown(n){n.code===`Escape`&&this.hide(!1)}show(){this.container?.setAttribute(this.$attrSelector,``),this.autoZIndex()&&m.set(`modal`,this.container,this.baseZIndex()||this.config.zIndex.modal),this.modal()&&this.enableModality(),this.onShow.emit({}),this.visible.set(!0)}hide(n=!0){n&&this.onHide.emit({}),this.modal()&&this.disableModality()}close(n){this.hide(),this.visible.set(!1),this.cd.markForCheck(),n.preventDefault()}enableModality(){let n=this.document.querySelectorAll(`[data-p-open="true"]`),s=n.length,a=s==1?String(parseInt(this.container.style.zIndex)-1):String(parseInt(n[s-1].style.zIndex)-1);if(!this.mask){if(this.mask=this.renderer.createElement(`div`),this.mask){let f=`z-index: ${a};${this.getMaskStyle()}`;Qy(this.mask,`style`,f),Qy(this.mask,`data-p`,this.dataP),Hy(this.mask,this.cx(`mask`))}this.dismissible()&&(this.maskClickListener=this.renderer.listen(this.mask,`click`,f=>{this.dismissible()&&this.close(f)})),this.renderer.appendChild(this.document.body,this.mask),this.blockScroll()&&T$1()}}getMaskStyle(){let n=this.maskStyle();return n?Object.entries(n).map(([s,a])=>`${s}: ${a}`).join(`; `):``}disableModality(){this.mask&&(!this.$unstyled()&&Uy(this.mask,`p-overlay-mask-enter-active`),!this.$unstyled()&&Hy(this.mask,`p-overlay-mask-leave-active`),this.animationEndListener=this.renderer.listen(this.mask,`animationend`,this.destroyModal.bind(this)))}destroyModal(){this.unbindMaskClickListener(),this.mask&&this.renderer.removeChild(this.document.body,this.mask),this.blockScroll()&&L(),this.unbindAnimationEndListener(),this.mask=null}onBeforeEnter(n){this.previouslyFocusedElement=this.document.activeElement,this.container=n.element,this.appendContainer(),this.show(),this.closeOnEscape()&&this.bindDocumentEscapeListener()}onAfterLeave(){this.hide(!1),m.clear(this.container),this.unbindGlobalListeners(),this.modalVisible=!1,this.container=null,this.previouslyFocusedElement&&typeof this.previouslyFocusedElement.focus==`function`&&this.previouslyFocusedElement.focus(),this.previouslyFocusedElement=null}appendContainer(){this.$appendTo()&&this.$appendTo()!==`self`&&(this.$appendTo()===`body`?TH(this.document.body,this.container):TH(this.$appendTo(),this.container))}bindDocumentEscapeListener(){let n=this.el?this.el.nativeElement.ownerDocument:this.document;this.documentEscapeListener=this.renderer.listen(n,`keydown`,s=>{s.which==27&&parseInt(this.container?.style.zIndex)===m.get(this.container)&&this.close(s)})}unbindDocumentEscapeListener(){this.documentEscapeListener&&(this.documentEscapeListener(),this.documentEscapeListener=null)}unbindMaskClickListener(){this.maskClickListener&&(this.maskClickListener(),this.maskClickListener=null)}unbindGlobalListeners(){this.unbindMaskClickListener(),this.unbindDocumentEscapeListener()}unbindAnimationEndListener(){this.animationEndListener&&this.mask&&(this.animationEndListener(),this.animationEndListener=null)}onDestroy(){this.initialized=!1,this.visible()&&this.modal()&&this.destroyModal(),this.$appendTo()&&this.container&&this.renderer.appendChild(this.el.nativeElement,this.container),this.container&&this.autoZIndex()&&m.clear(this.container),this.container=null,this.unbindGlobalListeners(),this.unbindAnimationEndListener()}get dataP(){return this.cn({"full-screen":this.position()===`full`,[this.position()]:this.position(),open:this.visible(),modal:this.modal()})}static ɵfac=function(s){return new(s||i)};static ɵcmp=(function(){let n=[`header`],s=[`content`],a=[`closeicon`],f=[`footer`],p=[`headless`],Fe=[`container`],$e=[`closeButton`],Ze=[`*`];function We(t,o){t&1&&Fm(0)}function Re(t,o){if(t&1&&Tm(0,We,1,0,`ng-container`,4),t&2){let e=ES(2);Om(`ngTemplateOutlet`,e.headlessTemplate||e._headlessTemplate)}}function je(t,o){t&1&&Fm(0)}function Qe(t,o){if(t&1&&(Zs(0,`div`,8),QS(1),Fu()),t&2){let e=ES(3);$S(e.cx(`title`)),Om(`pBind`,e.ptm(`title`)),tb(),ry(e.header())}}function He(t,o){t&1&&(rp(),Rm(0,`svg`,10)),t&2&&xm(`data-pc-section`,`closeicon`)}function Ge(t,o){}function Ke(t,o){t&1&&Tm(0,Ge,0,0,`ng-template`)}function Ue(t,o){if(t&1&&(aS(0,He,1,1,`svg`,10),Tm(1,Ke,1,0,null,4)),t&2){let e=ES(4);lS(!e.closeIconTemplate()&&!e._closeIconTemplate?0:-1),tb(),Om(`ngTemplateOutlet`,e.closeIconTemplate()||e._closeIconTemplate)}}function Je(t,o){if(t&1){let e=DS();Zs(0,`p-button`,9),jm(`onClick`,function(m){Uf(e);let g=ES(3);return Wf(g.close(m))})(`keydown.enter`,function(m){Uf(e);let g=ES(3);return Wf(g.close(m))}),Tm(1,Ue,2,2,`ng-template`,null,1,CT),Fu()}if(t&2){let e=ES(3);Om(`pt`,e.ptm(`pcCloseButton`))(`ngClass`,e.cx(`pcCloseButton`))(`buttonProps`,e.closeButtonProps())(`ariaLabel`,e.ariaCloseLabel())(`unstyled`,e.unstyled()),xm(`data-pc-group-section`,`iconcontainer`)}}function Xe(t,o){t&1&&Fm(0)}function Ye(t,o){t&1&&Fm(0)}function et(t,o){if(t&1&&(Zs(0,`div`,5),Tm(1,Ye,1,0,`ng-container`,4),Fu()),t&2){let e=ES(3);Om(`pBind`,e.ptm(`footer`))(`ngClass`,e.cx(`footer`)),xm(`data-pc-section`,`footer`),tb(),Om(`ngTemplateOutlet`,e.footerTemplate||e._footerTemplate)}}function tt(t,o){if(t&1&&(Zs(0,`div`,5),Tm(1,je,1,0,`ng-container`,4),aS(2,Qe,2,4,`div`,6),aS(3,Je,3,6,`p-button`,7),Fu(),Zs(4,`div`,5),fa(5),Tm(6,Xe,1,0,`ng-container`,4),Fu(),aS(7,et,2,4,`div`,5)),t&2){let e=ES(2);Om(`pBind`,e.ptm(`header`))(`ngClass`,e.cx(`header`)),xm(`data-pc-section`,`header`),tb(),Om(`ngTemplateOutlet`,e.headerTemplate()||e._headerTemplate),tb(),lS(e.header()?2:-1),tb(),lS(e.showCloseIcon()&&e.closable()?3:-1),tb(),Om(`pBind`,e.ptm(`content`))(`ngClass`,e.cx(`content`)),xm(`data-pc-section`,`content`),tb(2),Om(`ngTemplateOutlet`,e.contentTemplate()||e._contentTemplate),tb(),lS(e.footerTemplate||e._footerTemplate?7:-1)}}function nt(t,o){if(t&1){let e=DS();Zs(0,`div`,3,0),jm(`pMotionOnBeforeEnter`,function(m){Uf(e);let g=ES();return Wf(g.onBeforeEnter(m))})(`pMotionOnAfterLeave`,function(m){Uf(e);let g=ES();return Wf(g.onAfterLeave(m))})(`keydown`,function(m){Uf(e);let g=ES();return Wf(g.onKeyDown(m))}),aS(2,Re,1,1,`ng-container`)(3,tt,8,11),Fu()}if(t&2){let e=ES();VS(e.style()),$S(e.cn(e.cx(`root`),e.styleClass())),Om(`pBind`,e.ptm(`root`))(`pMotion`,e.visible())(`pMotionAppear`,!0)(`pMotionEnterActiveClass`,e.$enterAnimation())(`pMotionLeaveActiveClass`,e.$leaveAnimation())(`pMotionOptions`,e.computedMotionOptions()),xm(`role`,e.modal()?`dialog`:`complementary`)(`aria-modal`,e.modal()?!0:null)(`aria-label`,e.ariaLabel())(`aria-labelledby`,e.ariaLabelledBy())(`data-p`,e.dataP)(`data-p-open`,e.visible()),tb(2),lS(e.headlessTemplate||e._headlessTemplate?2:3)}}return ca({type:i,selectors:[[`p-drawer`]],contentQueries:function(o,e,b){if(o&1&&(Hm(b,e.headerTemplate,n,4)(b,e.contentTemplate,s,4)(b,e.closeIconTemplate,a,4)(b,e.templates,A2,4),Bm(b,f,4)(b,p,4)),o&2){SS(4);let m;bS(m=wS())&&(e.footerTemplate=m.first),bS(m=wS())&&(e.headlessTemplate=m.first)}},viewQuery:function(o,e){o&1&&Um(e.containerViewChild,Fe,5)(e.closeButtonViewChild,$e,5),o&2&&SS(2)},inputs:{appendTo:[1,`appendTo`],motionOptions:[1,`motionOptions`],blockScroll:[1,`blockScroll`],style:[1,`style`],styleClass:[1,`styleClass`],ariaCloseLabel:[1,`ariaCloseLabel`],ariaLabel:[1,`ariaLabel`],ariaLabelledBy:[1,`ariaLabelledBy`],autoZIndex:[1,`autoZIndex`],baseZIndex:[1,`baseZIndex`],modal:[1,`modal`],closeButtonProps:[1,`closeButtonProps`],dismissible:[1,`dismissible`],showCloseIcon:[1,`showCloseIcon`],closeOnEscape:[1,`closeOnEscape`],transitionOptions:[1,`transitionOptions`],visible:[1,`visible`],position:[1,`position`],fullScreen:[1,`fullScreen`],header:[1,`header`],maskStyle:[1,`maskStyle`],closable:[1,`closable`]},outputs:{visible:`visibleChange`,onShow:`onShow`,onHide:`onHide`},features:[Hu([ze,{provide:qe,useExisting:i},{provide:hM,useExisting:i}]),Vw([q]),wm],ngContentSelectors:Ze,decls:1,vars:1,consts:[[`container`,``],[`icon`,``],[`pFocusTrap`,``,3,`pBind`,`pMotion`,`pMotionAppear`,`pMotionEnterActiveClass`,`pMotionLeaveActiveClass`,`pMotionOptions`,`class`,`style`],[`pFocusTrap`,``,3,`pMotionOnBeforeEnter`,`pMotionOnAfterLeave`,`keydown`,`pBind`,`pMotion`,`pMotionAppear`,`pMotionEnterActiveClass`,`pMotionLeaveActiveClass`,`pMotionOptions`],[4,`ngTemplateOutlet`],[3,`pBind`,`ngClass`],[3,`pBind`,`class`],[3,`pt`,`ngClass`,`buttonProps`,`ariaLabel`,`unstyled`],[3,`pBind`],[3,`onClick`,`keydown.enter`,`pt`,`ngClass`,`buttonProps`,`ariaLabel`,`unstyled`],[`data-p-icon`,`times`]],template:function(o,e){o&1&&(da(),aS(0,nt,4,17,`div`,2)),o&2&&lS(e.modalVisible?0:-1)},dependencies:[nd,p_,y_,Ht,d,x2,q,L$1,A,at$1,it],encapsulation:2})})()}return i})();var Pe=(()=>{class i{static ɵfac=function(s){return new(s||i)};static ɵmod=$o({type:i});static ɵinj=Xn({imports:[X,x2,x2]})}return i})();var Qt=(()=>{class i{constructor(){this.leftVisible=se(!1),this.rightVisible=se(!1),this.topVisible=se(!1),this.fullVisible=se(!1)}static{this.ɵfac=function(s){return new(s||i)}}static{this.ɵcmp=ca({type:i,selectors:[[`uk-drawer-demo`]],decls:22,vars:5,consts:[[1,`demo-page__title`],[1,`demo-section`],[1,`demo-section__title`],[1,`demo-section__row`],[`label`,`Left`,3,`onClick`],[`label`,`Right`,3,`onClick`],[`label`,`Top`,3,`onClick`],[`label`,`Full Screen`,3,`onClick`],[`header`,`Left Drawer`,3,`visibleChange`,`visible`],[2,`margin`,`0`],[`position`,`right`,`header`,`Right Drawer`,3,`visibleChange`,`visible`],[`position`,`top`,`header`,`Top Drawer`,3,`visibleChange`,`visible`],[`header`,`Full Screen Drawer`,3,`visibleChange`,`visible`,`fullScreen`]],template:function(s,a){s&1&&(Zs(0,`h1`,0),QS(1,`Drawer`),Fu(),Zs(2,`section`,1)(3,`h2`,2),QS(4,`Positions`),Fu(),Zs(5,`div`,3)(6,`p-button`,4),jm(`onClick`,function(){return a.leftVisible.set(!0)}),Fu(),Zs(7,`p-button`,5),jm(`onClick`,function(){return a.rightVisible.set(!0)}),Fu(),Zs(8,`p-button`,6),jm(`onClick`,function(){return a.topVisible.set(!0)}),Fu(),Zs(9,`p-button`,7),jm(`onClick`,function(){return a.fullVisible.set(!0)}),Fu()(),Zs(10,`p-drawer`,8),ay(`visibleChange`,function(p){return tT(a.leftVisible,p)||(a.leftVisible=p),p}),Zs(11,`p`,9),QS(12,`Drawer content slides in from the left.`),Fu()(),Zs(13,`p-drawer`,10),ay(`visibleChange`,function(p){return tT(a.rightVisible,p)||(a.rightVisible=p),p}),Zs(14,`p`,9),QS(15,`Drawer content slides in from the right.`),Fu()(),Zs(16,`p-drawer`,11),ay(`visibleChange`,function(p){return tT(a.topVisible,p)||(a.topVisible=p),p}),Zs(17,`p`,9),QS(18,`Drawer content slides in from the top.`),Fu()(),Zs(19,`p-drawer`,12),ay(`visibleChange`,function(p){return tT(a.fullVisible,p)||(a.fullVisible=p),p}),Zs(20,`p`,9),QS(21,`Full screen drawer content.`),Fu()()()),s&2&&(tb(10),sy(`visible`,a.leftVisible),tb(3),sy(`visible`,a.rightVisible),tb(3),sy(`visible`,a.topVisible),tb(3),sy(`visible`,a.fullVisible),Om(`fullScreen`,!0))},dependencies:[Bn,Ht,Pe,X],encapsulation:2})}}return i})();export{Qt as DrawerDemo};