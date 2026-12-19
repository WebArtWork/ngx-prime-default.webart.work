import{$i as pa,Aa as xm,B as Ht,Bn as O2,Bt as A2,Ca as wB,Da as x2,Ea as wm,Gi as ma,Ht as AU,Ir as Xn,Jr as _2,Jt as B_,Kr as Zs,Lt as $o,Mi as jm,Nr as Wf,Oa as xH,Pa as zH,Pr as Wo,Pt as $S,Q as A,Qr as aS,Qt as CT,Rr as YH,Si as g,Ta as wS,Ui as lt,Un as Om,Ur as ZT,Vn as OH,Vr as Yt,Wi as m_,Wn as P,Yn as QS,Yt as Bm,Zt as CB,_n as Hy,aa as ry,ai as bS,br as Um,cr as Sh,da as tb,en as D,fr as TH,gn as Hu,gt as m,hi as eC,hn as Hm,ii as bB,in as ES,it as it$1,ja as y_,ki as ie,kr as Vw,li as ca,ln as Fm,lt as q,mr as Tm,nn as DS,nr as Rr,oa as sT,on as Et,or as SS,pn as He,pt as x,qi as nd,ri as b2,rt as at,sa as se,tr as Rm,un as Fu,ur as T,wa as wH,wi as hM,xr as Ut,yr as Uf,z as Bn,zi as lS,zr as YT}from"./main-LIKQR2UW.js";var Vt=`
    .p-confirmpopup {
        position: absolute;
        margin-top: dt('confirmpopup.gutter');
        top: 0;
        left: 0;
        background: dt('confirmpopup.background');
        color: dt('confirmpopup.color');
        border: 1px solid dt('confirmpopup.border.color');
        border-radius: dt('confirmpopup.border.radius');
        box-shadow: dt('confirmpopup.shadow');
        will-change: transform;
    }

    .p-confirmpopup-content {
        display: flex;
        align-items: center;
        padding: dt('confirmpopup.content.padding');
        gap: dt('confirmpopup.content.gap');
    }

    .p-confirmpopup-icon {
        font-size: dt('confirmpopup.icon.size');
        width: dt('confirmpopup.icon.size');
        height: dt('confirmpopup.icon.size');
        color: dt('confirmpopup.icon.color');
    }

    .p-confirmpopup-footer {
        display: flex;
        justify-content: flex-end;
        gap: dt('confirmpopup.footer.gap');
        padding: dt('confirmpopup.footer.padding');
    }

    .p-confirmpopup-footer button {
        width: auto;
    }

    .p-confirmpopup-footer button:last-child {
        margin: 0;
    }

    .p-confirmpopup-flipped {
        margin-block-start: calc(dt('confirmpopup.gutter') * -1);
        margin-block-end: dt('confirmpopup.gutter');
    }

    .p-confirmpopup:after,
    .p-confirmpopup:before {
        bottom: 100%;
        left: calc(dt('confirmpopup.arrow.offset') + dt('confirmpopup.arrow.left'));
        content: ' ';
        height: 0;
        width: 0;
        position: absolute;
        pointer-events: none;
    }

    .p-confirmpopup:after {
        border-width: calc(dt('confirmpopup.gutter') - 2px);
        margin-left: calc(-1 * (dt('confirmpopup.gutter') - 2px));
        border-style: solid;
        border-color: transparent;
        border-bottom-color: dt('confirmpopup.background');
    }

    .p-confirmpopup:before {
        border-width: dt('confirmpopup.gutter');
        margin-left: calc(-1 * dt('confirmpopup.gutter'));
        border-style: solid;
        border-color: transparent;
        border-bottom-color: dt('confirmpopup.border.color');
    }

    .p-confirmpopup-flipped:after,
    .p-confirmpopup-flipped:before {
        bottom: auto;
        top: 100%;
    }

    .p-confirmpopup-flipped:after {
        border-bottom-color: transparent;
        border-top-color: dt('confirmpopup.background');
    }

    .p-confirmpopup-flipped:before {
        border-bottom-color: transparent;
        border-top-color: dt('confirmpopup.border.color');
    }
`;var ue={root:()=>[`p-confirmpopup p-component`],content:`p-confirmpopup-content`,icon:({instance:a})=>[`p-confirmpopup-icon`,a.confirmation?.icon],message:`p-confirmpopup-message`,footer:`p-confirmpopup-footer`,pcRejectButton:`p-confirmpopup-reject-button`,pcAcceptButton:`p-confirmpopup-accept-button`};var zt=(()=>{class a extends Rr{name=`confirmpopup`;style=Vt;classes=ue;static ɵfac=(()=>{let n;return function(r){return(n||(n=Sh(a)))(r||a)}})();static ɵprov=P({token:a,factory:a.ɵfac})}return a})();var qt=new T(`CONFIRMPOPUP_INSTANCE`);var it=(()=>{class a extends AU{el=g(He);confirmationService=g(b2);renderer=g(Et);cd=g(ma);overlayService=g(_2);document=g(ie);componentName=`ConfirmPopup`;$pcConfirmPopup=g(qt,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=g(q,{self:!0});onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptm(`host`))}key=Yt();defaultFocus=Yt(`accept`);showTransitionOptions=Yt(`.12s cubic-bezier(0, 0, 0.2, 1)`);hideTransitionOptions=Yt(`.1s linear`);autoZIndex=Yt(!0,{transform:YT});baseZIndex=Yt(0,{transform:ZT});style=Yt();styleClass=Yt();visible=Yt();_visible=se(!1);computedVisible=pa(()=>this.visible()??this._visible());render=se(!1);motionOptions=Yt(void 0);computedMotionOptions=pa(()=>D(D({},this.ptm(`motion`)),this.motionOptions()));appendTo=Yt(`body`);$appendTo=pa(()=>this.appendTo()||this.config.overlayAppendTo());container;subscription;confirmation;autoFocusAccept=!1;autoFocusReject=!1;contentTemplate;acceptIconTemplate=bB(`accepticon`,{descendants:!1});rejectIconTemplate=bB(`rejecticon`,{descendants:!1});headlessTemplate;acceptButtonViewChild=CB(`acceptButton`,{read:He});rejectButtonViewChild=CB(`rejectButton`,{read:He});_contentTemplate;_acceptIconTemplate;_rejectIconTemplate;_headlessTemplate;documentClickListener;documentResizeListener;scrollHandler;window;_componentStyle=g(zt);constructor(){super(),this.window=this.document.defaultView,this.subscription=this.confirmationService.requireConfirmation$.subscribe(n=>{if(!n){this.hide();return}this.computedVisible()&&requestAnimationFrame(()=>{this.alignOverlay(),this.cd.markForCheck()}),n.key===this.key()&&(this.confirmation=n,Object.keys(n).forEach(r=>{r===`key`||r===`defaultFocus`||(this[r]=n[r])}),this.confirmation.accept&&(this.confirmation.acceptEvent=new lt,this.confirmation.acceptEvent.subscribe(this.confirmation.accept)),this.confirmation.reject&&(this.confirmation.rejectEvent=new lt,this.confirmation.rejectEvent.subscribe(this.confirmation.reject)),this._visible.set(!0))}),Ut(()=>{this.computedVisible()&&Wo(()=>{this.render()||this.render.set(!0)})})}templates=wB(A2);onAfterContentInit(){this.templates()?.forEach(n=>{switch(n.getType()){case`content`:this._contentTemplate=n.template;break;case`rejecticon`:this._rejectIconTemplate=n.template;break;case`accepticon`:this._acceptIconTemplate=n.template;break;case`headless`:this._headlessTemplate=n.template}})}option(n,o){let r=this;if(Object.prototype.hasOwnProperty.call(r,n))return o?r[o]:r[n]}onEscapeKeydown(){this.confirmation&&this.confirmation.closeOnEscape!==!1&&this.onReject()}onBeforeEnter(n){if(this.confirmation){let o=this.confirmation.defaultFocus??this.defaultFocus();this.autoFocusAccept=o===`accept`,this.autoFocusReject=o===`reject`}this.container=n.element,this.appendOverlay(),this.alignOverlay(),this.alignArrow(),this.setZIndex(),this.handleFocus(),this.bindListeners()}handleFocus(){let n=this.defaultFocus();n&&(this.acceptButtonViewChild()||this.rejectButtonViewChild())&&(n===`accept`?xH(this.acceptButtonViewChild()?.nativeElement,`[data-pc-section="root"]`):xH(this.rejectButtonViewChild()?.nativeElement,`[data-pc-section="root"]`)).focus()}onAfterLeave(){this.autoFocusAccept=!1,this.autoFocusReject=!1,this.restoreAppend(),this.onContainerDestroy()}getAcceptButtonProps(){return this.option(`acceptButtonProps`)}getRejectButtonProps(){return this.option(`rejectButtonProps`)}alignOverlay(){!this.confirmation||!this.confirmation.target||wH(this.container,this.confirmation?.target,!1)}setZIndex(){this.autoZIndex()&&m.set(`overlay`,this.container,this.config.zIndex.overlay)}alignArrow(){let n=B_(this.container),o=B_(this.confirmation?.target),r=0;n&&o&&n.left<o.left&&(r=o.left-n.left),this.container&&this.container.style.setProperty(`--p-confirmpopup-arrow-left`,`${r}px`),n&&o&&n.top<o.top&&(this.container.setAttribute(`data-p-confirmpopup-flipped`,`true`),!this.$unstyled()&&Hy(this.container,`p-confirm-popup-flipped`))}appendOverlay(){this.$appendTo()&&this.$appendTo()!==`self`&&(this.$appendTo()===`body`?TH(this.document.body,this.container):TH(this.$appendTo(),this.container))}restoreAppend(){this.container&&this.$appendTo()!==`self`&&TH(this.el.nativeElement,this.container),this.onContainerDestroy()}hide(){this._visible.set(!1)}onAccept(){this.confirmation?.acceptEvent&&this.confirmation.acceptEvent.emit(),this.hide(),OH(this.confirmation?.target)}onReject(){this.confirmation?.rejectEvent&&this.confirmation.rejectEvent.emit(),this.hide(),OH(this.confirmation?.target)}onOverlayClick(n){this.overlayService.add({originalEvent:n,target:this.el.nativeElement})}bindListeners(){setTimeout(()=>{this.bindDocumentClickListener(),this.bindDocumentResizeListener(),this.bindScrollListener()})}unbindListeners(){this.unbindDocumentClickListener(),this.unbindDocumentResizeListener(),this.unbindScrollListener()}bindDocumentClickListener(){if(!this.documentClickListener){let n=zH()?`touchstart`:`click`,o=this.el?this.el.nativeElement.ownerDocument:this.document;this.documentClickListener=this.renderer.listen(o,n,r=>{if(this.confirmation&&this.confirmation.dismissableMask!==!1){let v=this.confirmation.target;this.container!==r.target&&!this.container?.contains(r.target)&&v!==r.target&&!v.contains(r.target)&&(this.hide(),OH(v))}})}}unbindDocumentClickListener(){this.documentClickListener&&(this.documentClickListener(),this.documentClickListener=null)}onWindowResize(){if(this.computedVisible()&&!YH()){let n=this.confirmation?.target;this.hide(),n&&OH(n)}}bindDocumentResizeListener(){this.documentResizeListener||(this.documentResizeListener=this.renderer.listen(this.window,`resize`,this.onWindowResize.bind(this)))}unbindDocumentResizeListener(){this.documentResizeListener&&(this.documentResizeListener(),this.documentResizeListener=null)}bindScrollListener(){this.scrollHandler||(this.scrollHandler=new x(this.confirmation?.target,()=>{this.computedVisible()&&this.hide()})),this.scrollHandler.bindScrollListener()}unbindScrollListener(){this.scrollHandler&&this.scrollHandler.unbindScrollListener()}unsubscribeConfirmationSubscriptions(){this.confirmation&&(this.confirmation.acceptEvent&&this.confirmation.acceptEvent.unsubscribe(),this.confirmation.rejectEvent&&this.confirmation.rejectEvent.unsubscribe())}onContainerDestroy(){this.unbindListeners(),this.unsubscribeConfirmationSubscriptions(),this.autoZIndex()&&m.clear(this.container),this.confirmation=null,this.render.set(!1),this.container=null}get acceptButtonLabel(){return this.confirmation?.acceptLabel||this.config.getTranslation(O2.ACCEPT)}get rejectButtonLabel(){return this.confirmation?.rejectLabel||this.config.getTranslation(O2.REJECT)}onDestroy(){this.restoreAppend(),this.subscription&&this.subscription.unsubscribe()}static ɵfac=function(o){return new(o||a)};static ɵcmp=(function(){let n=[`accepticon`],o=[`rejecticon`],r=[`content`],v=[`headless`],F=[`acceptButton`],$t=[`rejectButton`],ot=e=>({$implicit:e});function Ht$1(e,i){e&1&&Fm(0)}function Qt(e,i){if(e&1&&Tm(0,Ht$1,1,0,`ng-container`,4),e&2){let t=ES(2);Om(`ngTemplateOutlet`,t.headlessTemplate||t._headlessTemplate)(`ngTemplateOutletContext`,sT(2,ot,t.confirmation))}}function Ut(e,i){e&1&&Fm(0)}function Kt(e,i){if(e&1&&Tm(0,Ut,1,0,`ng-container`,4),e&2){let t=ES(3);Om(`ngTemplateOutlet`,t.contentTemplate||t._contentTemplate)(`ngTemplateOutletContext`,sT(2,ot,t.confirmation))}}function Wt(e,i){if(e&1&&Rm(0,`i`,5),e&2){let t=ES(4);$S(t.cx(`icon`)),Om(`pBind`,t.ptm(`icon`))}}function Jt(e,i){if(e&1&&(aS(0,Wt,1,3,`i`,8),Zs(1,`span`,5),QS(2),Fu()),e&2){let t=ES(3);lS(t.confirmation?.icon?0:-1),tb(),$S(t.cx(`message`)),Om(`pBind`,t.ptm(`message`)),tb(),ry(t.confirmation?.message)}}function Gt(e,i){if(e&1&&Rm(0,`i`),e&2){let t=ES(5);$S(t.confirmation?.rejectIcon)}}function Xt(e,i){e&1&&Fm(0)}function Yt(e,i){if(e&1&&Tm(0,Xt,1,0,`ng-container`,11),e&2){let t=ES(5);Om(`ngTemplateOutlet`,t.rejectIconTemplate()||t._rejectIconTemplate)}}function te(e,i){if(e&1&&aS(0,Gt,1,2,`i`,10)(1,Yt,1,1,`ng-container`),e&2){let t=ES(4);lS(t.confirmation?.rejectIcon?0:1)}}function ee(e,i){if(e&1){let t=DS();Zs(0,`p-button`,9),jm(`onClick`,function(){Uf(t);let s=ES(3);return Wf(s.onReject())}),Tm(1,te,2,1,`ng-template`,null,1,CT),Fu()}if(e&2){let t=ES(3);$S(t.cx(`pcRejectButton`)),Om(`label`,t.rejectButtonLabel)(`pt`,t.ptm(`pcRejectButton`))(`styleClass`,t.confirmation?.rejectButtonStyleClass)(`size`,t.confirmation?.rejectButtonProps?.size||`small`)(`text`,t.confirmation?.rejectButtonProps?.text||!1)(`buttonProps`,t.getRejectButtonProps())(`autofocus`,t.autoFocusReject)(`unstyled`,t.unstyled()),xm(`aria-label`,t.rejectButtonLabel)}}function ne(e,i){if(e&1&&Rm(0,`i`),e&2){let t=ES(5);$S(t.confirmation?.acceptIcon)}}function ie(e,i){e&1&&Fm(0)}function oe(e,i){if(e&1&&Tm(0,ie,1,0,`ng-container`,11),e&2){let t=ES(5);Om(`ngTemplateOutlet`,t.acceptIconTemplate()||t._acceptIconTemplate)}}function ae(e,i){if(e&1&&aS(0,ne,1,2,`i`,10)(1,oe,1,1,`ng-container`),e&2){let t=ES(4);lS(t.confirmation?.acceptIcon?0:1)}}function re(e,i){if(e&1){let t=DS();Zs(0,`p-button`,12),jm(`onClick`,function(){Uf(t);let s=ES(3);return Wf(s.onAccept())}),Tm(1,ae,2,1,`ng-template`,null,1,CT),Fu()}if(e&2){let t=ES(3);$S(t.cx(`pcAcceptButton`)),Om(`label`,t.acceptButtonLabel)(`pt`,t.ptm(`pcAcceptButton`))(`styleClass`,t.confirmation?.acceptButtonStyleClass)(`size`,t.confirmation?.acceptButtonProps?.size||`small`)(`buttonProps`,t.getAcceptButtonProps())(`autofocus`,t.autoFocusAccept)(`unstyled`,t.unstyled()),xm(`aria-label`,t.acceptButtonLabel)}}function ce(e,i){if(e&1&&(Zs(0,`div`,5,0),aS(2,Kt,1,4,`ng-container`)(3,Jt,3,5),Fu(),Zs(4,`div`,5),aS(5,ee,3,11,`p-button`,6),aS(6,re,3,10,`p-button`,7),Fu()),e&2){let t=ES(2);$S(t.cx(`content`)),Om(`pBind`,t.ptm(`content`)),tb(2),lS(t.contentTemplate||t._contentTemplate?2:3),tb(2),$S(t.cx(`footer`)),Om(`pBind`,t.ptm(`footer`)),tb(),lS(t.confirmation?.rejectVisible!==!1?5:-1),tb(),lS(t.confirmation?.acceptVisible!==!1?6:-1)}}function se(e,i){if(e&1){let t=DS();Zs(0,`div`,3),jm(`pMotionOnBeforeEnter`,function(s){Uf(t);let V=ES();return Wf(V.onBeforeEnter(s))})(`pMotionOnAfterLeave`,function(){Uf(t);let s=ES();return Wf(s.onAfterLeave())})(`click`,function(s){Uf(t);let V=ES();return Wf(V.onOverlayClick(s))}),aS(1,Qt,1,4,`ng-container`)(2,ce,7,9),Fu()}if(e&2){let t=ES();$S(t.cn(t.cx(`root`),t.styleClass())),Om(`pMotion`,t.computedVisible())(`pMotionAppear`,!0)(`pMotionName`,`p-anchored-overlay`)(`pMotionOptions`,t.computedMotionOptions())(`pBind`,t.ptm(`root`))(`ngStyle`,t.style()),tb(),lS(t.headlessTemplate||t._headlessTemplate?1:2)}}return ca({type:a,selectors:[[`p-confirmpopup`]],contentQueries:function(i,t,d){if(i&1&&(Hm(d,t.acceptIconTemplate,n,4)(d,t.rejectIconTemplate,o,4)(d,t.templates,A2,4),Bm(d,r,4)(d,v,4)),i&2){SS(3);let s;bS(s=wS())&&(t.contentTemplate=s.first),bS(s=wS())&&(t.headlessTemplate=s.first)}},viewQuery:function(i,t){i&1&&Um(t.acceptButtonViewChild,F,5,He)(t.rejectButtonViewChild,$t,5,He),i&2&&SS(2)},hostBindings:function(i,t){i&1&&jm(`keydown.escape`,function(){return t.onEscapeKeydown()},eC)},inputs:{key:[1,`key`],defaultFocus:[1,`defaultFocus`],showTransitionOptions:[1,`showTransitionOptions`],hideTransitionOptions:[1,`hideTransitionOptions`],autoZIndex:[1,`autoZIndex`],baseZIndex:[1,`baseZIndex`],style:[1,`style`],styleClass:[1,`styleClass`],visible:[1,`visible`],motionOptions:[1,`motionOptions`],appendTo:[1,`appendTo`]},features:[Hu([zt,{provide:qt,useExisting:a},{provide:hM,useExisting:a}]),Vw([q]),wm],decls:1,vars:1,consts:[[`content`,``],[`icon`,``],[`pFocusTrap`,``,`role`,`alertdialog`,3,`pMotion`,`pMotionAppear`,`pMotionName`,`pMotionOptions`,`pBind`,`class`,`ngStyle`],[`pFocusTrap`,``,`role`,`alertdialog`,3,`pMotionOnBeforeEnter`,`pMotionOnAfterLeave`,`click`,`pMotion`,`pMotionAppear`,`pMotionName`,`pMotionOptions`,`pBind`,`ngStyle`],[4,`ngTemplateOutlet`,`ngTemplateOutletContext`],[3,`pBind`],[`type`,`button`,3,`label`,`pt`,`class`,`styleClass`,`size`,`text`,`buttonProps`,`autofocus`,`unstyled`],[`type`,`button`,3,`label`,`pt`,`class`,`styleClass`,`size`,`buttonProps`,`autofocus`,`unstyled`],[3,`pBind`,`class`],[`type`,`button`,3,`onClick`,`label`,`pt`,`styleClass`,`size`,`text`,`buttonProps`,`autofocus`,`unstyled`],[3,`class`],[4,`ngTemplateOutlet`],[`type`,`button`,3,`onClick`,`label`,`pt`,`styleClass`,`size`,`buttonProps`,`autofocus`,`unstyled`]],template:function(i,t){i&1&&aS(0,se,3,9,`div`,2),i&2&&lS(t.render()?0:-1)},dependencies:[nd,y_,m_,x2,Bn,Ht,A,q,at,it$1],encapsulation:2})})()}return a})();var Zt=(()=>{class a{static ɵfac=function(o){return new(o||a)};static ɵmod=$o({type:a});static ɵinj=Xn({imports:[it,x2,x2]})}return a})();var We=(()=>{class a{constructor(){this.confirmationService=g(b2)}confirm(n){this.confirmationService.confirm({target:n.target,message:`Are you sure you want to proceed?`,icon:`pi pi-exclamation-triangle`})}static{this.ɵfac=function(o){return new(o||a)}}static{this.ɵcmp=ca({type:a,selectors:[[`uk-confirmpopup-demo`]],features:[Hu([b2])],decls:7,vars:0,consts:[[1,`demo-page__title`],[1,`demo-section`],[1,`demo-section__title`],[`label`,`Delete`,`icon`,`pi pi-trash`,`severity`,`danger`,3,`onClick`]],template:function(o,r){o&1&&(Zs(0,`h1`,0),QS(1,`ConfirmPopup`),Fu(),Zs(2,`section`,1)(3,`h2`,2),QS(4,`Basic`),Fu(),Rm(5,`p-confirmpopup`),Zs(6,`p-button`,3),jm(`onClick`,function(F){return r.confirm(F)}),Fu()())},dependencies:[Bn,Ht,Zt,it],encapsulation:2})}}return a})();export{We as ConfirmPopupDemo};