import{$i as pa,Aa as xm,B as Ht,Bt as A2,Ca as wB,Da as x2,Ea as wm,Ht as AU,Ir as Xn,Jr as _2,Jt as B_,Kr as Zs,Lt as $o,Mi as jm,Nr as Wf,Oa as xH,Pa as zH,Pt as $S,Q as A,Qr as aS,Rr as YH,Si as g,Tr as VS,Un as Om,Ur as ZT,Vn as OH,Vr as Yt,Wi as m_,Wn as P,Wt as Ae$1,Yn as QS,Zt as CB,_n as Hy,br as Um,cr as Sh,da as tb,en as D,fr as TH,gi as fH,gn as Hu,gr as U2,gt as m,hi as eC,hn as Hm,ii as bB,in as ES,it,ja as y_,kr as Vw,li as ca,lt as q,mi as da,mr as Tm,nn as DS,nr as Rr,oa as sT,or as SS,pr as TS,pt as x,qi as nd,rn as EB,rt as at,un as Fu,ur as T,wa as wH,wi as hM,yi as fa,yr as Uf,z as Bn,zi as lS,zr as YT}from"./main-LIKQR2UW.js";var Ie=`
    .p-popover {
        margin-block-start: dt('popover.gutter');
        background: dt('popover.background');
        color: dt('popover.color');
        border: 1px solid dt('popover.border.color');
        border-radius: dt('popover.border.radius');
        box-shadow: dt('popover.shadow');
        will-change: transform;
    }

    .p-popover-content {
        padding: dt('popover.content.padding');
    }

    .p-popover-flipped {
        margin-block-start: calc(dt('popover.gutter') * -1);
        margin-block-end: dt('popover.gutter');
    }

    .p-popover:after,
    .p-popover:before {
        bottom: 100%;
        left: calc(dt('popover.arrow.offset') + dt('popover.arrow.left'));
        content: ' ';
        height: 0;
        width: 0;
        position: absolute;
        pointer-events: none;
    }

    .p-popover:after {
        border-width: calc(dt('popover.gutter') - 2px);
        margin-left: calc(-1 * (dt('popover.gutter') - 2px));
        border-style: solid;
        border-color: transparent;
        border-bottom-color: dt('popover.background');
    }

    .p-popover:before {
        border-width: dt('popover.gutter');
        margin-left: calc(-1 * dt('popover.gutter'));
        border-style: solid;
        border-color: transparent;
        border-bottom-color: dt('popover.border.color');
    }

    .p-popover-flipped:after,
    .p-popover-flipped:before {
        bottom: auto;
        top: 100%;
    }

    .p-popover.p-popover-flipped:after {
        border-bottom-color: transparent;
        border-top-color: dt('popover.background');
    }

    .p-popover.p-popover-flipped:before {
        border-bottom-color: transparent;
        border-top-color: dt('popover.border.color');
    }
`;var Ae={root:()=>({position:`absolute`})};var Be={root:`p-popover p-component`,content:`p-popover-content`};var Pe=(()=>{class i extends Rr{name=`popover`;style=Ie;classes=Be;inlineStyles=Ae;static ɵfac=(()=>{let e;return function(n){return(e||(e=Sh(i)))(n||i)}})();static ɵprov=P({token:i,factory:i.ɵfac})}return i})();var Ee=new T(`POPOVER_INSTANCE`);var R=(()=>{class i extends AU{componentName=`Popover`;$pcPopover=g(Ee,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=g(q,{self:!0});onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptm(`host`))}ariaLabel=Yt();ariaLabelledBy=Yt();dismissable=Yt(!0,{transform:YT});style=Yt();styleClass=Yt();appendTo=Yt(`body`);autoZIndex=Yt(!0,{transform:YT});ariaCloseLabel=Yt();baseZIndex=Yt(0,{transform:ZT});focusOnShow=Yt(!0,{transform:YT});showTransitionOptions=Yt(`.12s cubic-bezier(0, 0, 0.2, 1)`);hideTransitionOptions=Yt(`.1s linear`);motionOptions=Yt(void 0);computedMotionOptions=pa(()=>D(D({},this.ptm(`motion`)),this.motionOptions()));onShow=EB();onHide=EB();$appendTo=pa(()=>this.appendTo()||this.config.overlayAppendTo());container;overlayVisible=!1;render=!1;selfClick=!1;documentClickListener;target;willHide;scrollHandler;documentResizeListener;contentTemplate=bB(`content`,{descendants:!1});templates=wB(A2);_contentTemplate;destroyCallback;overlayEventListener;overlaySubscription;_componentStyle=g(Pe);zone=g(Ae$1);overlayService=g(_2);onAfterContentInit(){this.templates().forEach(e=>{e.getType()===`content`&&(this._contentTemplate=e.template)})}bindDocumentClickListener(){if(fH(this.platformId)&&!this.documentClickListener){let e=zH()?`touchstart`:`click`,t=this.el?this.el.nativeElement.ownerDocument:this.document;this.documentClickListener=this.renderer.listen(t,e,n=>{this.dismissable()&&(!this.container?.contains(n.target)&&this.target!==n.target&&!this.target.contains(n.target)&&!this.selfClick&&this.hide(),this.selfClick=!1,this.cd.markForCheck())})}}unbindDocumentClickListener(){this.documentClickListener&&(this.documentClickListener(),this.documentClickListener=null,this.selfClick=!1)}toggle(e,t){this.overlayVisible?(this.hasTargetChanged(e,t)&&(this.destroyCallback=()=>{this.show(null,t||e.currentTarget||e.target)}),this.hide()):this.show(e,t)}show(e,t){t&&e&&e.stopPropagation(),this.container&&!this.overlayVisible&&(this.container=null),this.target=t||e.currentTarget||e.target,this.overlayVisible=!0,this.render=!0,this.cd.markForCheck()}onOverlayClick(e){this.overlayService.add({originalEvent:e,target:this.el.nativeElement}),this.selfClick=!0}onContentClick(e){let t=e.target;this.selfClick=e.offsetX<t.clientWidth&&e.offsetY<t.clientHeight}hasTargetChanged(e,t){return this.target!=null&&this.target!==(t||e.currentTarget||e.target)}appendOverlay(){this.$appendTo()&&this.$appendTo()!==`self`&&(this.$appendTo()===`body`?TH(this.document.body,this.container):TH(this.$appendTo(),this.container))}restoreAppend(){this.container&&this.$appendTo()&&this.$appendTo()!==`self`&&TH(this.el.nativeElement,this.container)}setZIndex(){this.autoZIndex()&&m.set(`overlay`,this.container,this.baseZIndex()+this.config.zIndex.overlay)}align(){if(this.target&&this.container){wH(this.container,this.target,!1);let e=B_(this.container),t=B_(this.target),n=this.document.defaultView?.getComputedStyle(this.container).getPropertyValue(`border-radius`),v=0;e.left<t.left&&(v=t.left-e.left-parseFloat(n)*2),this.container.style.setProperty(U2(`popover.arrow.left`).name,`${v}px`),e.top<t.top&&(this.container.setAttribute(`data-p-popover-flipped`,`true`),!this.$unstyled()&&Hy(this.container,`p-popover-flipped`))}}onAnimationStart(e){this.container=e.element,this.container?.setAttribute(this.$attrSelector,``),this.appendOverlay(),this.align(),this.setZIndex(),this.bindDocumentClickListener(),this.bindDocumentResizeListener(),this.bindScrollListener(),this.focusOnShow()&&this.focus(),this.overlayEventListener=t=>{this.container&&this.container.contains(t.target)&&(this.selfClick=!0)},this.overlaySubscription=this.overlayService.clickObservable.subscribe(this.overlayEventListener),this.onShow.emit(null)}onAnimationEnd(){this.overlayVisible||(this.destroyCallback&&(this.destroyCallback(),this.destroyCallback=null),this.overlaySubscription&&this.overlaySubscription.unsubscribe(),this.autoZIndex()&&m.clear(this.container),this.onContainerDestroy(),this.onHide.emit({}),this.render=!1,this.container=null)}focus(){let e=xH(this.container,`[autofocus]`);e&&this.zone.runOutsideAngular(()=>{setTimeout(()=>e.focus(),5)})}hide(){let e=this.overlayVisible;this.overlayVisible=!1,this.cd.markForCheck(),e&&this.target&&OH(this.target)}onCloseClick(e){this.hide(),e.preventDefault()}onEscapeKeydown(){this.hide()}onWindowResize(){this.overlayVisible&&!YH()&&this.hide()}bindDocumentResizeListener(){if(fH(this.platformId)&&!this.documentResizeListener){let e=this.document.defaultView;this.documentResizeListener=this.renderer.listen(e,`resize`,this.onWindowResize.bind(this))}}unbindDocumentResizeListener(){this.documentResizeListener&&(this.documentResizeListener(),this.documentResizeListener=null)}bindScrollListener(){fH(this.platformId)&&(this.scrollHandler||(this.scrollHandler=new x(this.target,()=>{this.overlayVisible&&this.hide()})),this.scrollHandler.bindScrollListener())}unbindScrollListener(){this.scrollHandler&&this.scrollHandler.unbindScrollListener()}onContainerDestroy(){this.cd.destroyed||(this.target=null),this.unbindDocumentClickListener(),this.unbindDocumentResizeListener(),this.unbindScrollListener()}onDestroy(){this.scrollHandler&&(this.scrollHandler.destroy(),this.scrollHandler=null),this.container&&this.autoZIndex()&&m.clear(this.container),this.cd.destroyed||(this.target=null),this.destroyCallback=null,this.container&&(this.restoreAppend(),this.onContainerDestroy()),this.overlaySubscription&&this.overlaySubscription.unsubscribe()}static ɵfac=(()=>{let e;return function(n){return(e||(e=Sh(i)))(n||i)}})();static ɵcmp=(function(){let e=[`content`],t=[`*`],n=s=>({closeCallback:s});function v(s,a){}function I(s,a){s&1&&Tm(0,v,0,0,`ng-template`)}function y(s,a){if(s&1){let o=DS();Zs(0,`div`,1),jm(`click`,function(l){Uf(o);let h=ES();return Wf(h.onOverlayClick(l))})(`pMotionOnEnter`,function(l){Uf(o);let h=ES();return Wf(h.onAnimationStart(l))})(`pMotionOnAfterLeave`,function(){Uf(o);let l=ES();return Wf(l.onAnimationEnd())}),Zs(1,`div`,2),jm(`click`,function(l){Uf(o);let h=ES();return Wf(h.onContentClick(l))})(`mousedown`,function(l){Uf(o);let h=ES();return Wf(h.onContentClick(l))}),fa(2),Tm(3,I,1,0,null,3),Fu()()}if(s&2){let o=ES();VS(o.sx(`root`)),$S(o.cn(o.cx(`root`),o.styleClass())),Om(`pBind`,o.ptm(`root`))(`ngStyle`,o.style())(`pMotion`,o.overlayVisible)(`pMotionAppear`,!0)(`pMotionOptions`,o.computedMotionOptions()),xm(`aria-modal`,o.overlayVisible)(`aria-label`,o.ariaLabel())(`aria-labelledBy`,o.ariaLabelledBy()),tb(),$S(o.cx(`content`)),Om(`pBind`,o.ptm(`content`)),tb(2),Om(`ngTemplateOutlet`,o.contentTemplate()||o._contentTemplate)(`ngTemplateOutletContext`,sT(17,n,o.onCloseClick.bind(o)))}}return ca({type:i,selectors:[[`p-popover`]],contentQueries:function(a,o,d){a&1&&Hm(d,o.contentTemplate,e,4)(d,o.templates,A2,4),a&2&&SS(2)},hostBindings:function(a,o){a&1&&jm(`keydown.escape`,function(){return o.onEscapeKeydown()},eC)},inputs:{ariaLabel:[1,`ariaLabel`],ariaLabelledBy:[1,`ariaLabelledBy`],dismissable:[1,`dismissable`],style:[1,`style`],styleClass:[1,`styleClass`],appendTo:[1,`appendTo`],autoZIndex:[1,`autoZIndex`],ariaCloseLabel:[1,`ariaCloseLabel`],baseZIndex:[1,`baseZIndex`],focusOnShow:[1,`focusOnShow`],showTransitionOptions:[1,`showTransitionOptions`],hideTransitionOptions:[1,`hideTransitionOptions`],motionOptions:[1,`motionOptions`]},outputs:{onShow:`onShow`,onHide:`onHide`},features:[Hu([Pe,{provide:Ee,useExisting:i},{provide:hM,useExisting:i}]),Vw([q]),wm],ngContentSelectors:t,decls:1,vars:1,consts:[[`role`,`dialog`,`pFocusTrap`,``,`pMotionName`,`p-anchored-overlay`,3,`pBind`,`class`,`style`,`ngStyle`,`pMotion`,`pMotionAppear`,`pMotionOptions`],[`role`,`dialog`,`pFocusTrap`,``,`pMotionName`,`p-anchored-overlay`,3,`click`,`pMotionOnEnter`,`pMotionOnAfterLeave`,`pBind`,`ngStyle`,`pMotion`,`pMotionAppear`,`pMotionOptions`],[3,`click`,`mousedown`,`pBind`],[4,`ngTemplateOutlet`,`ngTemplateOutletContext`]],template:function(a,o){a&1&&(da(),aS(0,y,4,19,`div`,0)),a&2&&lS(o.render?0:-1)},dependencies:[nd,y_,m_,x2,q,at,it,A],encapsulation:2})})()}return i})();var Ne=(()=>{class i{static ɵfac=function(t){return new(t||i)};static ɵmod=$o({type:i});static ɵinj=Xn({imports:[R,x2,x2]})}return i})();var Fe=[`op`];var _t=(()=>{class i{constructor(){this.op=CB.required(`op`)}toggle(e){this.op().toggle(e)}static{this.ɵfac=function(t){return new(t||i)}}static{this.ɵcmp=ca({type:i,selectors:[[`uk-popover-demo`]],viewQuery:function(t,n){t&1&&Um(n.op,Fe,5),t&2&&SS()},decls:12,vars:0,consts:[[`op`,``],[1,`demo-page__title`],[1,`demo-section`],[1,`demo-section__title`],[`label`,`Show`,3,`onClick`],[2,`padding`,`0.5rem`,`max-width`,`20rem`],[2,`margin`,`0 0 0.5rem`],[`label`,`Close`,`size`,`small`,3,`onClick`]],template:function(t,n){if(t&1){let v=DS();Zs(0,`h1`,1),QS(1,`Popover`),Fu(),Zs(2,`section`,2)(3,`h2`,3),QS(4,`Basic`),Fu(),Zs(5,`p-button`,4),jm(`onClick`,function(y){return n.toggle(y)}),Fu(),Zs(6,`p-popover`,null,0)(8,`div`,5)(9,`p`,6),QS(10,`Popover content rendered on demand.`),Fu(),Zs(11,`p-button`,7),jm(`onClick`,function(){Uf(v);let y=TS(7);return Wf(y.hide())}),Fu()()()()}},dependencies:[Bn,Ht,Ne,R],encapsulation:2})}}return i})();export{_t as PopoverDemo};