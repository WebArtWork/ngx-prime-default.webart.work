import{t as d}from"./chunk-DAN5f4lr.js";import{$i as pa,Aa as xm,Bt as A2,Ca as wB,Da as x2,Ea as wm,En as Ki,Hn as O_,Ht as AU,Ir as Xn,Jt as B_,K as X,Kr as Zs,Lt as $o,Mi as jm,Nr as Wf,Oa as xH,Pt as $S,Qr as aS,Qt as CT,Si as g,Ta as wS,Un as Om,Ur as ZT,Vn as OH,Vr as Yt,Wn as P,Yt as Bm,Zt as CB,ai as bS,bi as fd,br as Um,cn as F_,cr as Sh,ct as F,da as tb,gi as fH,gn as Hu,hn as Hm,ia as rp,ii as bB,in as ES,ja as y_,ka as x_,kr as Vw,li as ca,ln as Fm,lt as q,mi as da,mr as Tm,nn as DS,nr as Rr,or as SS,pn as He,pr as TS,q as Y,qi as nd,qn as Pm,qt as BH,sa as se$1,ti as av,tr as Rm,un as Fu,ur as T,vn as IB,vt as m,wi as hM,xr as Ut,yi as fa,yr as Uf,zi as lS,zr as YT}from"./main-LIKQR2UW.js";var Pt=`
    .p-tabs {
        display: flex;
        flex-direction: column;
    }

    .p-tablist {
        display: flex;
        position: relative;
        overflow: hidden;
        background: dt('tabs.tablist.background');
    }

    .p-tablist-viewport {
        overflow-x: auto;
        overflow-y: hidden;
        scroll-behavior: smooth;
        scrollbar-width: none;
        overscroll-behavior: contain auto;
    }

    .p-tablist-viewport::-webkit-scrollbar {
        display: none;
    }

    .p-tablist-tab-list {
        position: relative;
        display: flex;
        border-style: solid;
        border-color: dt('tabs.tablist.border.color');
        border-width: dt('tabs.tablist.border.width');
    }

    .p-tablist-content {
        flex-grow: 1;
    }

    .p-tablist-nav-button {
        all: unset;
        position: absolute !important;
        flex-shrink: 0;
        inset-block-start: 0;
        z-index: 2;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        background: dt('tabs.nav.button.background');
        color: dt('tabs.nav.button.color');
        width: dt('tabs.nav.button.width');
        transition:
            color dt('tabs.transition.duration'),
            outline-color dt('tabs.transition.duration'),
            box-shadow dt('tabs.transition.duration');
        box-shadow: dt('tabs.nav.button.shadow');
        outline-color: transparent;
        cursor: pointer;
    }

    .p-tablist-nav-button:focus-visible {
        z-index: 1;
        box-shadow: dt('tabs.nav.button.focus.ring.shadow');
        outline: dt('tabs.nav.button.focus.ring.width') dt('tabs.nav.button.focus.ring.style') dt('tabs.nav.button.focus.ring.color');
        outline-offset: dt('tabs.nav.button.focus.ring.offset');
    }

    .p-tablist-nav-button:hover {
        color: dt('tabs.nav.button.hover.color');
    }

    .p-tablist-prev-button {
        inset-inline-start: 0;
    }

    .p-tablist-next-button {
        inset-inline-end: 0;
    }

    .p-tablist-prev-button:dir(rtl),
    .p-tablist-next-button:dir(rtl) {
        transform: rotate(180deg);
    }

    .p-tab {
        flex-shrink: 0;
        cursor: pointer;
        user-select: none;
        position: relative;
        border-style: solid;
        white-space: nowrap;
        gap: dt('tabs.tab.gap');
        background: dt('tabs.tab.background');
        border-width: dt('tabs.tab.border.width');
        border-color: dt('tabs.tab.border.color');
        color: dt('tabs.tab.color');
        padding: dt('tabs.tab.padding');
        font-weight: dt('tabs.tab.font.weight');
        transition:
            background dt('tabs.transition.duration'),
            border-color dt('tabs.transition.duration'),
            color dt('tabs.transition.duration'),
            outline-color dt('tabs.transition.duration'),
            box-shadow dt('tabs.transition.duration');
        margin: dt('tabs.tab.margin');
        outline-color: transparent;
    }

    .p-tab:not(.p-disabled):focus-visible {
        z-index: 1;
        box-shadow: dt('tabs.tab.focus.ring.shadow');
        outline: dt('tabs.tab.focus.ring.width') dt('tabs.tab.focus.ring.style') dt('tabs.tab.focus.ring.color');
        outline-offset: dt('tabs.tab.focus.ring.offset');
    }

    .p-tab:not(.p-tab-active):not(.p-disabled):hover {
        background: dt('tabs.tab.hover.background');
        border-color: dt('tabs.tab.hover.border.color');
        color: dt('tabs.tab.hover.color');
    }

    .p-tab-active {
        background: dt('tabs.tab.active.background');
        border-color: dt('tabs.tab.active.border.color');
        color: dt('tabs.tab.active.color');
    }

    .p-tabpanels {
        background: dt('tabs.tabpanel.background');
        color: dt('tabs.tabpanel.color');
        padding: dt('tabs.tabpanel.padding');
        outline: 0 none;
    }

    .p-tabpanel:focus-visible {
        box-shadow: dt('tabs.tabpanel.focus.ring.shadow');
        outline: dt('tabs.tabpanel.focus.ring.width') dt('tabs.tabpanel.focus.ring.style') dt('tabs.tabpanel.focus.ring.color');
        outline-offset: dt('tabs.tabpanel.focus.ring.offset');
    }

    .p-tablist-active-bar {
        z-index: 1;
        display: block;
        position: absolute;
        inset-block-end: dt('tabs.active.bar.bottom');
        height: dt('tabs.active.bar.height');
        background: dt('tabs.active.bar.background');
        transition: 250ms cubic-bezier(0.35, 0, 0.25, 1);
    }
`;var te={root:({instance:e})=>[`p-tabs p-component`,{"p-tabs-scrollable":e.scrollable()}]};var Ft=(()=>{class e extends Rr{name=`tabs`;style=Pt;classes=te;static ɵfac=(()=>{let t;return function(a){return(t||(t=Sh(e)))(a||e)}})();static ɵprov=P({token:e,factory:e.ɵfac})}return e})();var Ot=new T(`TABS_INSTANCE`);var nt=(()=>{class e extends AU{componentName=`Tabs`;$pcTabs=g(Ot,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=g(q,{self:!0});onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms([`host`,`root`]))}value=IB(void 0);scrollable=Yt(!1,{transform:YT});lazy=Yt(!1,{transform:YT});selectOnFocus=Yt(!1,{transform:YT});showNavigators=Yt(!0,{transform:YT});tabindex=Yt(0,{transform:ZT});id=se$1(av(`pn_id_`));_componentStyle=g(Ft);updateValue(t){this.value.update(()=>t)}static ɵfac=(()=>{let t;return function(a){return(t||(t=Sh(e)))(a||e)}})();static ɵcmp=(function(){return ca({type:e,selectors:[[`p-tabs`]],hostVars:3,hostBindings:function(a,o){a&2&&(xm(`id`,o.id()),$S(o.cx(`root`)))},inputs:{value:[1,`value`],scrollable:[1,`scrollable`],lazy:[1,`lazy`],selectOnFocus:[1,`selectOnFocus`],showNavigators:[1,`showNavigators`],tabindex:[1,`tabindex`]},outputs:{value:`valueChange`},features:[Hu([Ft,{provide:Ot,useExisting:e},{provide:hM,useExisting:e}]),Vw([q]),wm],ngContentSelectors:[`*`],decls:1,vars:0,template:function(a,o){a&1&&(da(),fa(0))},dependencies:[F],encapsulation:2})})()}return e})();var ee={root:({instance:e})=>[`p-tab`,{"p-tab-active":e.active(),"p-disabled":e.disabled()}]};var Vt=(()=>{class e extends Rr{name=`tab`;classes=ee;static ɵfac=(()=>{let t;return function(a){return(t||(t=Sh(e)))(a||e)}})();static ɵprov=P({token:e,factory:e.ɵfac})}return e})();var ne={root:`p-tablist`,content:`p-tablist-content p-tablist-viewport`,tabList:`p-tablist-tab-list`,activeBar:`p-tablist-active-bar`,prevButton:`p-tablist-prev-button p-tablist-nav-button`,nextButton:`p-tablist-next-button p-tablist-nav-button`};var Rt=(()=>{class e extends Rr{name=`tablist`;classes=ne;static ɵfac=(()=>{let t;return function(a){return(t||(t=Sh(e)))(a||e)}})();static ɵprov=P({token:e,factory:e.ɵfac})}return e})();var zt=new T(`TABLIST_INSTANCE`);var Qt=(()=>{class e extends AU{componentName=`TabList`;$pcTabList=g(zt,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=g(q,{self:!0});onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms([`host`,`root`]))}prevIconTemplate;nextIconTemplate;templates=wB(A2);content=CB.required(`content`);prevButton=CB.required(`prevButton`);nextButton=CB.required(`nextButton`);inkbar=CB.required(`inkbar`);tabs=CB.required(`tabs`);pcTabs=g(Ki(()=>nt));isPrevButtonEnabled=se$1(!1);isNextButtonEnabled=se$1(!1);resizeObserver;showNavigators=pa(()=>this.pcTabs.showNavigators());tabindex=pa(()=>this.pcTabs.tabindex());tabItems=se$1([]);registerTab(t){this.tabItems.update(n=>[...n,t])}unregisterTab(t){this.tabItems.update(n=>n.filter(a=>a!==t))}scrollable=pa(()=>this.pcTabs.scrollable());_componentStyle=g(Rt);constructor(){super(),Ut(()=>{this.pcTabs.value(),fH(this.platformId)&&setTimeout(()=>{this.updateInkBar()})})}get prevButtonAriaLabel(){return this.config?.translation?.aria?.previous}get nextButtonAriaLabel(){return this.config?.translation?.aria?.next}onAfterViewInit(){this.showNavigators()&&fH(this.platformId)&&(this.updateButtonState(),this.bindResizeObserver())}_prevIconTemplate;_nextIconTemplate;onAfterContentInit(){this.templates()?.forEach(t=>{switch(t.getType()){case`previcon`:this._prevIconTemplate=t.template;break;case`nexticon`:this._nextIconTemplate=t.template}})}onDestroy(){this.unbindResizeObserver()}onScroll(t){this.showNavigators()&&this.updateButtonState(),t.preventDefault()}onPrevButtonClick(){let t=this.content().nativeElement,n=BH(t),a=Math.abs(t.scrollLeft)-n,o=a<=0?0:a;t.scrollLeft=x_(t)?-1*o:o}onNextButtonClick(){let t=this.content().nativeElement,n=BH(t)-this.getVisibleButtonWidths(),a=t.scrollLeft+n,o=t.scrollWidth-n,b=a>=o?o:a;t.scrollLeft=x_(t)?-1*b:b}updateButtonState(){let t=this.content()?.nativeElement,n=this.el?.nativeElement,{scrollWidth:a,offsetWidth:o}=t,b=Math.abs(t.scrollLeft),c=BH(t);this.isPrevButtonEnabled.set(b!==0),this.isNextButtonEnabled.set(n.offsetWidth>=o&&Math.abs(b-a+c)>1)}updateInkBar(){let t=this.content()?.nativeElement,n=this.inkbar()?.nativeElement,a=this.tabs()?.nativeElement,o=xH(t,`[data-pc-name="tab"][data-p-active="true"]`);n&&(n.style.width=O_(o)+`px`,n.style.left=B_(o).left-B_(a).left+`px`)}getVisibleButtonWidths(){return[this.prevButton()?.nativeElement,this.nextButton()?.nativeElement].reduce((a,o)=>o?a+BH(o):a,0)}bindResizeObserver(){this.resizeObserver=new ResizeObserver(()=>this.updateButtonState()),this.resizeObserver.observe(this.el.nativeElement)}unbindResizeObserver(){this.resizeObserver&&(this.resizeObserver.unobserve(this.el.nativeElement),this.resizeObserver=null)}static ɵfac=function(n){return new(n||e)};static ɵcmp=(function(){let t=[`previcon`],n=[`nexticon`],a=[`content`],o=[`prevButton`],b=[`nextButton`],c=[`inkbar`],v=[`tabs`],u=[`*`];function j(s,l){s&1&&Fm(0)}function Wt(s,l){if(s&1&&Tm(0,j,1,0,`ng-container`,11),s&2){let i=ES(2);Om(`ngTemplateOutlet`,i.prevIconTemplate||i._prevIconTemplate)}}function Ut(s,l){s&1&&(rp(),Rm(0,`svg`,10))}function Gt(s,l){if(s&1){let i=DS();Zs(0,`button`,9,3),jm(`click`,function(){Uf(i);let g=ES();return Wf(g.onPrevButtonClick())}),aS(2,Wt,1,1,`ng-container`)(3,Ut,1,0,`svg`,10),Fu()}if(s&2){let i=ES();$S(i.cx(`prevButton`)),Om(`pBind`,i.ptm(`prevButton`)),xm(`aria-label`,i.prevButtonAriaLabel)(`tabindex`,i.tabindex())(`data-pc-group-section`,`navigator`),tb(2),lS(i.prevIconTemplate||i._prevIconTemplate?2:3)}}function Jt(s,l){s&1&&Fm(0)}function Xt(s,l){if(s&1&&Tm(0,Jt,1,0,`ng-container`,11),s&2){let i=ES(2);Om(`ngTemplateOutlet`,i.nextIconTemplate||i._nextIconTemplate)}}function Yt(s,l){s&1&&(rp(),Rm(0,`svg`,12))}function Zt(s,l){if(s&1){let i=DS();Zs(0,`button`,9,4),jm(`click`,function(){Uf(i);let g=ES();return Wf(g.onNextButtonClick())}),aS(2,Xt,1,1,`ng-container`)(3,Yt,1,0,`svg`,12),Fu()}if(s&2){let i=ES();$S(i.cx(`nextButton`)),Om(`pBind`,i.ptm(`nextButton`)),xm(`aria-label`,i.nextButtonAriaLabel)(`tabindex`,i.tabindex())(`data-pc-group-section`,`navigator`),tb(2),lS(i.nextIconTemplate||i._nextIconTemplate?2:3)}}return ca({type:e,selectors:[[`p-tablist`]],contentQueries:function(l,i,N){if(l&1&&(Hm(N,i.templates,A2,4),Bm(N,t,4)(N,n,4)),l&2){SS();let g;bS(g=wS())&&(i.prevIconTemplate=g.first),bS(g=wS())&&(i.nextIconTemplate=g.first)}},viewQuery:function(l,i){l&1&&Um(i.content,a,5)(i.prevButton,o,5)(i.nextButton,b,5)(i.inkbar,c,5)(i.tabs,v,5),l&2&&SS(5)},hostVars:2,hostBindings:function(l,i){l&2&&$S(i.cx(`root`))},features:[Hu([Rt,{provide:zt,useExisting:e},{provide:hM,useExisting:e}]),Vw([q]),wm],ngContentSelectors:u,decls:9,vars:11,consts:[[`content`,``],[`tabs`,``],[`inkbar`,``],[`prevButton`,``],[`nextButton`,``],[`type`,`button`,`pRipple`,``,3,`pBind`,`class`],[3,`scroll`,`pBind`],[`role`,`tablist`,3,`pBind`],[`role`,`presentation`,3,`pBind`],[`type`,`button`,`pRipple`,``,3,`click`,`pBind`],[`data-p-icon`,`chevron-left`],[4,`ngTemplateOutlet`],[`data-p-icon`,`chevron-right`]],template:function(l,i){l&1&&(da(),aS(0,Gt,4,7,`button`,5),Zs(1,`div`,6,0),jm(`scroll`,function(g){return i.onScroll(g)}),Zs(3,`div`,7,1),fa(5),Rm(6,`span`,8,2),Fu()(),aS(8,Zt,4,7,`button`,5)),l&2&&(lS(i.showNavigators()&&i.isPrevButtonEnabled()?0:-1),tb(),$S(i.cx(`content`)),Om(`pBind`,i.ptm(`content`)),tb(2),$S(i.cx(`tabList`)),Om(`pBind`,i.ptm(`tabList`)),tb(3),$S(i.cx(`activeBar`)),Om(`pBind`,i.ptm(`activeBar`)),tb(2),lS(i.showNavigators()&&i.isNextButtonEnabled()?8:-1))},dependencies:[nd,y_,d,m,Y,X,x2,F,q],encapsulation:2})})()}return e})();var jt=new T(`TAB_INSTANCE`);var ae=(()=>{class e extends AU{componentName=`Tab`;$pcTab=g(jt,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=g(q,{self:!0});onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms([`host`,`root`]))}value=IB();disabled=Yt(!1,{transform:YT});pcTabs=g(Ki(()=>nt));pcTabList=g(Ki(()=>Qt));constructor(){super(),this.pcTabList?.registerTab(this)}el=g(He);_componentStyle=g(Vt);ripple=pa(()=>this.config.ripple());id=pa(()=>`${this.pcTabs.id()}_tab_${this.value()}`);ariaControls=pa(()=>`${this.pcTabs.id()}_tabpanel_${this.value()}`);active=pa(()=>fd(this.pcTabs.value(),this.value()));isFallbackTabStop=pa(()=>{let t=this.pcTabList?.tabItems()??[];return!t.some(n=>n.active()&&!n.disabled())&&t.find(n=>!n.disabled())===this});tabindex=pa(()=>this.disabled()?-1:this.active()||this.isFallbackTabStop()?this.pcTabs.tabindex():-1);mutationObserver;onFocus(){this.disabled()||this.pcTabs.selectOnFocus()&&this.changeActiveValue()}onClick(){this.disabled()||this.changeActiveValue()}onKeyDown(t){switch(t.code){case`ArrowRight`:this.onArrowRightKey(t);break;case`ArrowLeft`:this.onArrowLeftKey(t);break;case`Home`:this.onHomeKey(t);break;case`End`:this.onEndKey(t);break;case`PageDown`:this.onPageDownKey(t);break;case`PageUp`:this.onPageUpKey(t);break;case`Enter`:case`NumpadEnter`:case`Space`:this.onEnterKey(t)}t.stopPropagation()}onAfterViewInit(){this.bindMutationObserver()}onArrowRightKey(t){let n=this.findNextTab(t.currentTarget);n?this.changeFocusedTab(t,n):this.onHomeKey(t),t.preventDefault()}onArrowLeftKey(t){let n=this.findPrevTab(t.currentTarget);n?this.changeFocusedTab(t,n):this.onEndKey(t),t.preventDefault()}onHomeKey(t){let n=this.findFirstTab();this.changeFocusedTab(t,n),t.preventDefault()}onEndKey(t){let n=this.findLastTab();this.changeFocusedTab(t,n),t.preventDefault()}onPageDownKey(t){this.scrollInView(this.findLastTab()),t.preventDefault()}onPageUpKey(t){this.scrollInView(this.findFirstTab()),t.preventDefault()}onEnterKey(t){this.disabled()||this.changeActiveValue(),t.preventDefault()}findNextTab(t,n=!1){let a=n?t:t.nextElementSibling;return a?F_(a,`data-p-disabled`)||F_(a,`data-pc-section`)===`activebar`?this.findNextTab(a):a:null}findPrevTab(t,n=!1){let a=n?t:t.previousElementSibling;return a?F_(a,`data-p-disabled`)||F_(a,`data-pc-section`)===`activebar`?this.findPrevTab(a):a:null}findFirstTab(){return this.findNextTab(this.pcTabList?.tabs()?.nativeElement?.firstElementChild,!0)}findLastTab(){return this.findPrevTab(this.pcTabList?.tabs()?.nativeElement?.lastElementChild,!0)}changeActiveValue(){this.pcTabs.updateValue(this.value())}changeFocusedTab(t,n){OH(n),this.scrollInView(n)}scrollInView(t){t?.scrollIntoView?.({block:`nearest`})}bindMutationObserver(){fH(this.platformId)&&(this.mutationObserver=new MutationObserver(t=>{t.forEach(()=>{this.active()&&this.pcTabList?.updateInkBar()})}),this.mutationObserver.observe(this.el.nativeElement,{childList:!0,characterData:!0,subtree:!0}))}unbindMutationObserver(){this.mutationObserver?.disconnect()}onDestroy(){this.pcTabList?.unregisterTab(this),this.mutationObserver&&this.unbindMutationObserver()}static ɵfac=function(n){return new(n||e)};static ɵcmp=(function(){return ca({type:e,selectors:[[`p-tab`]],hostVars:10,hostBindings:function(a,o){a&1&&jm(`focus`,function(){return o.onFocus()})(`click`,function(){return o.onClick()})(`keydown`,function(c){return o.onKeyDown(c)}),a&2&&(xm(`id`,o.id())(`aria-controls`,o.ariaControls())(`role`,`tab`)(`aria-selected`,o.active())(`aria-disabled`,o.disabled())(`data-p-disabled`,o.disabled())(`data-p-active`,o.active())(`tabindex`,o.tabindex()),$S(o.cx(`root`)))},inputs:{value:[1,`value`],disabled:[1,`disabled`]},outputs:{value:`valueChange`},features:[Hu([Vt,{provide:jt,useExisting:e},{provide:hM,useExisting:e}]),Vw([X,q]),wm],ngContentSelectors:[`*`],decls:1,vars:0,template:function(a,o){a&1&&(da(),fa(0))},dependencies:[x2,F],encapsulation:2})})()}return e})();var ie={root:({instance:e})=>[`p-tabpanel`,{"p-tabpanel-active":e.active()}]};var qt=(()=>{class e extends Rr{name=`tabpanel`;classes=ie;static ɵfac=(()=>{let t;return function(a){return(t||(t=Sh(e)))(a||e)}})();static ɵprov=P({token:e,factory:e.ɵfac})}return e})();var Ht=new T(`TABPANEL_INSTANCE`);var oe=(()=>{class e extends AU{componentName=`TabPanel`;$pcTabPanel=g(Ht,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=g(q,{self:!0});pcTabs=g(Ki(()=>nt));onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms([`host`,`root`]))}lazy=Yt(!1,{transform:YT});value=IB(void 0);content=bB(`content`,{descendants:!1});id=pa(()=>`${this.pcTabs.id()}_tabpanel_${this.value()}`);ariaLabelledby=pa(()=>`${this.pcTabs.id()}_tab_${this.value()}`);active=pa(()=>fd(this.pcTabs.value(),this.value()));isLazyEnabled=pa(()=>this.pcTabs.lazy()||this.lazy());hasBeenRendered=!1;shouldRender=pa(()=>!this.isLazyEnabled()||this.hasBeenRendered?!0:this.active()?(this.hasBeenRendered=!0,!0):!1);_componentStyle=g(qt);static ɵfac=(()=>{let t;return function(a){return(t||(t=Sh(e)))(a||e)}})();static ɵcmp=(function(){let t=[`content`],n=[`*`];function a(c,v){c&1&&fa(0)}function o(c,v){c&1&&Fm(0)}function b(c,v){if(c&1&&Tm(0,o,1,0,`ng-container`,1),c&2){let u=ES(),j=TS(1);Om(`ngTemplateOutlet`,u.content()?u.content():j)}}return ca({type:e,selectors:[[`p-tabpanel`]],contentQueries:function(v,u,j){v&1&&Hm(j,u.content,t,4),v&2&&SS()},hostVars:7,hostBindings:function(v,u){v&2&&(Pm(`hidden`,!u.active()),xm(`id`,u.id())(`role`,`tabpanel`)(`aria-labelledby`,u.ariaLabelledby())(`data-p-active`,u.active()),$S(u.cx(`root`)))},inputs:{lazy:[1,`lazy`],value:[1,`value`]},outputs:{value:`valueChange`},features:[Hu([qt,{provide:Ht,useExisting:e},{provide:hM,useExisting:e}]),Vw([q]),wm],ngContentSelectors:n,decls:3,vars:1,consts:[[`defaultContent`,``],[4,`ngTemplateOutlet`]],template:function(v,u){v&1&&(da(),Tm(0,a,1,0,`ng-template`,null,0,CT),aS(2,b,1,1,`ng-container`)),v&2&&(tb(2),lS(u.shouldRender()?2:-1))},dependencies:[y_,F],encapsulation:2})})()}return e})();var se={root:`p-tabpanels`};var Kt=(()=>{class e extends Rr{name=`tabpanels`;classes=se;static ɵfac=(()=>{let t;return function(a){return(t||(t=Sh(e)))(a||e)}})();static ɵprov=P({token:e,factory:e.ɵfac})}return e})();var $t=new T(`TABPANELS_INSTANCE`);var re=(()=>{class e extends AU{componentName=`TabPanels`;$pcTabPanels=g($t,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=g(q,{self:!0});_componentStyle=g(Kt);onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms([`host`,`root`]))}static ɵfac=(()=>{let t;return function(a){return(t||(t=Sh(e)))(a||e)}})();static ɵcmp=(function(){return ca({type:e,selectors:[[`p-tabpanels`]],hostVars:3,hostBindings:function(a,o){a&2&&(xm(`role`,`presentation`),$S(o.cx(`root`)))},features:[Hu([Kt,{provide:$t,useExisting:e},{provide:hM,useExisting:e}]),Vw([q]),wm],ngContentSelectors:[`*`],decls:1,vars:0,template:function(a,o){a&1&&(da(),fa(0))},dependencies:[F],encapsulation:2})})()}return e})();var Pe=(()=>{class e{static ɵfac=function(n){return new(n||e)};static ɵmod=$o({type:e});static ɵinj=Xn({imports:[nt,re,oe,Qt,ae,F,F]})}return e})();export{oe as a,nt as i,Qt as n,re as o,ae as r,Pe as t};