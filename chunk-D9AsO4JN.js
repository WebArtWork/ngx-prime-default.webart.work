import{$i as pa,$r as aT,Aa as xm,Bt as A2,Da as x2,Dn as Ku,Ea as wm,Ht as AU,Ii as k_,Ir as Xn,It as $m,K as X,Kr as Zs,Lt as $o,Mi as jm,Nr as Wf,Oa as xH,Oi as iT,Pt as $S,Q as A,Qi as p_,Qr as aS,Si as g,Sr as Uy,Ta as wS,Tr as VS,Un as Om,Ur as ZT,Vn as OH,Vr as Yt,Wi as m_,Wn as P,Xi as pS,Yn as QS,Yt as Bm,Z as d,Zn as Qy,Zt as CB,_i as fS,_n as Hy,aa as ry,ai as bS,at as m$2,br as Um,cn as F_,cr as Sh,ct as F,da as tb,dt as T$1,en as D,fi as dS,gi as fH,gn as Hu,gt as m,hi as eC,hn as Hm,ia as rp,ii as bB,in as ES,it,ja as y_,kr as Vw,li as ca,ln as Fm,lt as q,mr as Tm,nn as DS,nr as Rr,oa as sT,or as SS,pn as He,qi as nd,rn as EB,rt as at,sa as se,ti as av,tr as Rm,un as Fu,ur as T,ut as L,vn as IB,vt as m$1,wi as hM,xr as Ut,yr as Uf,zi as lS,zr as YT}from"./main-LIKQR2UW.js";import{t as u}from"./chunk-BiaBKpsr.js";import{t as d$1}from"./chunk-DAN5f4lr.js";var ct=`
    .p-galleria {
        overflow: hidden;
        border-style: solid;
        border-width: dt('galleria.border.width');
        border-color: dt('galleria.border.color');
        border-radius: dt('galleria.border.radius');
    }

    .p-galleria-content {
        display: flex;
        flex-direction: column;
    }

    .p-galleria-items-container {
        display: flex;
        flex-direction: column;
        position: relative;
    }

    .p-galleria-items {
        position: relative;
        display: flex;
        height: 100%;
    }

    .p-galleria-nav-button {
        position: absolute !important;
        top: 50%;
        display: inline-flex;
        justify-content: center;
        align-items: center;
        overflow: hidden;
        background: dt('galleria.nav.button.background');
        color: dt('galleria.nav.button.color');
        width: dt('galleria.nav.button.size');
        height: dt('galleria.nav.button.size');
        transition:
            background dt('galleria.transition.duration'),
            color dt('galleria.transition.duration'),
            outline-color dt('galleria.transition.duration'),
            box-shadow dt('galleria.transition.duration');
        margin: calc(-1 * calc(dt('galleria.nav.button.size')) / 2) dt('galleria.nav.button.gutter') 0 dt('galleria.nav.button.gutter');
        padding: 0;
        user-select: none;
        border: 0 none;
        cursor: pointer;
        outline-color: transparent;
    }

    .p-galleria-nav-button:not(.p-disabled):hover {
        background: dt('galleria.nav.button.hover.background');
        color: dt('galleria.nav.button.hover.color');
    }

    .p-galleria-nav-button:not(.p-disabled):focus-visible {
        box-shadow: dt('galleria.nav.button.focus.ring.shadow');
        outline: dt('galleria.nav.button.focus.ring.width') dt('galleria.nav.button.focus.ring.style') dt('galleria.nav.button.focus.ring.color');
        outline-offset: dt('galleria.nav.button.focus.ring.offset');
    }

    .p-galleria-next-icon,
    .p-galleria-prev-icon {
        font-size: dt('galleria.nav.icon.size');
        width: dt('galleria.nav.icon.size');
        height: dt('galleria.nav.icon.size');
    }

    .p-galleria-prev-button {
        border-radius: dt('galleria.nav.button.prev.border.radius');
        left: 0;
    }

    .p-galleria-next-button {
        border-radius: dt('galleria.nav.button.next.border.radius');
        right: 0;
    }

    .p-galleria-prev-button:dir(rtl) {
        left: auto;
        right: 0;
        transform: rotate(180deg);
    }

    .p-galleria-next-button:dir(rtl) {
        right: auto;
        left: 0;
        transform: rotate(180deg);
    }

    .p-galleria-item {
        display: flex;
        justify-content: center;
        align-items: center;
        height: 100%;
        width: 100%;
    }

    .p-galleria-hover-navigators .p-galleria-nav-button {
        pointer-events: none;
        opacity: 0;
        transition: opacity dt('galleria.transition.duration') ease-in-out;
    }

    .p-galleria-hover-navigators .p-galleria-items-container:hover .p-galleria-nav-button {
        pointer-events: all;
        opacity: 1;
    }

    .p-galleria-hover-navigators .p-galleria-items-container:hover .p-galleria-nav-button.p-disabled {
        pointer-events: none;
    }

    .p-galleria-caption {
        position: absolute;
        bottom: 0;
        left: 0;
        width: 100%;
        background: dt('galleria.caption.background');
        color: dt('galleria.caption.color');
        padding: dt('galleria.caption.padding');
    }

    .p-galleria-thumbnails {
        display: flex;
        flex-direction: column;
        overflow: auto;
        flex-shrink: 0;
    }

    .p-galleria-thumbnail-nav-button {
        align-self: center;
        flex: 0 0 auto;
        display: flex;
        justify-content: center;
        align-items: center;
        overflow: hidden;
        position: relative;
        margin: 0 dt('galleria.thumbnail.nav.button.gutter');
        padding: 0;
        border: none;
        user-select: none;
        cursor: pointer;
        background: transparent;
        color: dt('galleria.thumbnail.nav.button.color');
        width: dt('galleria.thumbnail.nav.button.size');
        height: dt('galleria.thumbnail.nav.button.size');
        transition:
            background dt('galleria.transition.duration'),
            color dt('galleria.transition.duration'),
            outline-color dt('galleria.transition.duration');
        outline-color: transparent;
        border-radius: dt('galleria.thumbnail.nav.button.border.radius');
    }

    .p-galleria-thumbnail-nav-button:hover {
        background: dt('galleria.thumbnail.nav.button.hover.background');
        color: dt('galleria.thumbnail.nav.button.hover.color');
    }

    .p-galleria-thumbnail-nav-button:focus-visible {
        box-shadow: dt('galleria.thumbnail.nav.button.focus.ring.shadow');
        outline: dt('galleria.thumbnail.nav.button.focus.ring.width') dt('galleria.thumbnail.nav.button.focus.ring.style') dt('galleria.thumbnail.nav.button.focus.ring.color');
        outline-offset: dt('galleria.thumbnail.nav.button.focus.ring.offset');
    }

    .p-galleria-thumbnail-nav-button .p-galleria-thumbnail-next-icon,
    .p-galleria-thumbnail-nav-button .p-galleria-thumbnail-prev-icon {
        font-size: dt('galleria.thumbnail.nav.button.icon.size');
        width: dt('galleria.thumbnail.nav.button.icon.size');
        height: dt('galleria.thumbnail.nav.button.icon.size');
    }

    .p-galleria-thumbnails-content {
        display: flex;
        flex-direction: row;
        background: dt('galleria.thumbnails.content.background');
        padding: dt('galleria.thumbnails.content.padding');
    }

    .p-galleria-thumbnails-viewport {
        overflow: hidden;
        width: 100%;
    }

    .p-galleria:not(.p-galleria-thumbnails-right):not(.p-galleria-thumbnails-left) .p-galleria-thumbnail-prev-button:dir(rtl),
    .p-galleria:not(.p-galleria-thumbnails-right):not(.p-galleria-thumbnails-left) .p-galleria-thumbnail-next-button:dir(rtl) {
        transform: rotate(180deg);
    }

    .p-galleria-thumbnail-items {
        display: flex;
    }

    .p-galleria-thumbnail-items:dir(rtl) {
        flex-direction: row-reverse;
    }

    .p-galleria-thumbnail-item {
        overflow: auto;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        opacity: 0.5;
    }

    .p-galleria-thumbnail {
        outline-color: transparent;
    }

    .p-galleria-thumbnail-item:hover {
        opacity: 1;
        transition: opacity 0.3s;
    }

    .p-galleria-thumbnail-item-current {
        opacity: 1;
    }

    .p-galleria-thumbnails-left .p-galleria-content,
    .p-galleria-thumbnails-right .p-galleria-content {
        flex-direction: row;
    }

    .p-galleria-thumbnails-left .p-galleria-items-container,
    .p-galleria-thumbnails-right .p-galleria-items-container {
        flex-direction: row;
    }

    .p-galleria-thumbnails-left .p-galleria-items-container,
    .p-galleria-thumbnails-top .p-galleria-items-container {
        order: 2;
    }

    .p-galleria-thumbnails-left .p-galleria-thumbnails,
    .p-galleria-thumbnails-top .p-galleria-thumbnails {
        order: 1;
    }

    .p-galleria-thumbnails-left .p-galleria-thumbnails-content,
    .p-galleria-thumbnails-right .p-galleria-thumbnails-content {
        flex-direction: column;
        flex-grow: 1;
    }

    .p-galleria-thumbnails-left .p-galleria-thumbnail-items,
    .p-galleria-thumbnails-right .p-galleria-thumbnail-items {
        flex-direction: column;
        height: 100%;
    }

    .p-galleria-indicator-list {
        display: flex;
        align-items: center;
        justify-content: center;
        padding: dt('galleria.indicator.list.padding');
        gap: dt('galleria.indicator.list.gap');
        margin: 0;
        list-style: none;
    }

    .p-galleria-indicator-button {
        display: inline-flex;
        align-items: center;
        background: dt('galleria.indicator.button.background');
        width: dt('galleria.indicator.button.width');
        height: dt('galleria.indicator.button.height');
        transition:
            background dt('galleria.transition.duration'),
            color dt('galleria.transition.duration'),
            outline-color dt('galleria.transition.duration'),
            box-shadow dt('galleria.transition.duration');
        outline-color: transparent;
        border-radius: dt('galleria.indicator.button.border.radius');
        margin: 0;
        padding: 0;
        border: none;
        user-select: none;
        cursor: pointer;
    }

    .p-galleria-indicator-button:hover {
        background: dt('galleria.indicator.button.hover.background');
    }

    .p-galleria-indicator-button:focus-visible {
        box-shadow: dt('galleria.indicator.button.focus.ring.shadow');
        outline: dt('galleria.indicator.button.focus.ring.width') dt('galleria.indicator.button.focus.ring.style') dt('galleria.indicator.button.focus.ring.color');
        outline-offset: dt('galleria.indicator.button.focus.ring.offset');
    }

    .p-galleria-indicator-active .p-galleria-indicator-button {
        background: dt('galleria.indicator.button.active.background');
    }

    .p-galleria-indicators-left .p-galleria-items-container,
    .p-galleria-indicators-right .p-galleria-items-container {
        flex-direction: row;
        align-items: center;
    }

    .p-galleria-indicators-left .p-galleria-items,
    .p-galleria-indicators-top .p-galleria-items {
        order: 2;
    }

    .p-galleria-indicators-left .p-galleria-indicator-list,
    .p-galleria-indicators-top .p-galleria-indicator-list {
        order: 1;
    }

    .p-galleria-indicators-left .p-galleria-indicator-list,
    .p-galleria-indicators-right .p-galleria-indicator-list {
        flex-direction: column;
    }

    .p-galleria-inset-indicators .p-galleria-indicator-list {
        position: absolute;
        display: flex;
        z-index: 1;
        background: dt('galleria.inset.indicator.list.background');
    }

    .p-galleria-inset-indicators .p-galleria-indicator-button {
        background: dt('galleria.inset.indicator.button.background');
    }

    .p-galleria-inset-indicators .p-galleria-indicator-button:hover {
        background: dt('galleria.inset.indicator.button.hover.background');
    }

    .p-galleria-inset-indicators .p-galleria-indicator-active .p-galleria-indicator-button {
        background: dt('galleria.inset.indicator.button.active.background');
    }

    .p-galleria-inset-indicators.p-galleria-indicators-top .p-galleria-indicator-list {
        top: 0;
        left: 0;
        width: 100%;
        align-items: flex-start;
    }

    .p-galleria-inset-indicators.p-galleria-indicators-right .p-galleria-indicator-list {
        right: 0;
        top: 0;
        height: 100%;
        align-items: flex-end;
    }

    .p-galleria-inset-indicators.p-galleria-indicators-bottom .p-galleria-indicator-list {
        bottom: 0;
        left: 0;
        width: 100%;
        align-items: flex-end;
    }

    .p-galleria-inset-indicators.p-galleria-indicators-left .p-galleria-indicator-list {
        left: 0;
        top: 0;
        height: 100%;
        align-items: flex-start;
    }

    .p-galleria-mask {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
    }

    .p-galleria-close-button {
        position: absolute !important;
        top: 0;
        right: 0;
        display: flex;
        justify-content: center;
        align-items: center;
        overflow: hidden;
        margin: dt('galleria.close.button.gutter');
        background: dt('galleria.close.button.background');
        color: dt('galleria.close.button.color');
        width: dt('galleria.close.button.size');
        height: dt('galleria.close.button.size');
        padding: 0;
        border: none;
        user-select: none;
        cursor: pointer;
        border-radius: dt('galleria.close.button.border.radius');
        outline-color: transparent;
        transition:
            background dt('galleria.transition.duration'),
            color dt('galleria.transition.duration'),
            outline-color dt('galleria.transition.duration');
    }

    .p-galleria-close-icon {
        font-size: dt('galleria.close.button.icon.size');
        width: dt('galleria.close.button.icon.size');
        height: dt('galleria.close.button.icon.size');
    }

    .p-galleria-close-button:hover {
        background: dt('galleria.close.button.hover.background');
        color: dt('galleria.close.button.hover.color');
    }

    .p-galleria-close-button:focus-visible {
        box-shadow: dt('galleria.close.button.focus.ring.shadow');
        outline: dt('galleria.close.button.focus.ring.width') dt('galleria.close.button.focus.ring.style') dt('galleria.close.button.focus.ring.color');
        outline-offset: dt('galleria.close.button.focus.ring.offset');
    }

    .p-galleria-mask .p-galleria-nav-button {
        position: fixed;
        top: 50%;
    }

       .p-items-hidden .p-galleria-thumbnail-item {
        visibility: hidden;
    }

    .p-items-hidden .p-galleria-thumbnail-item.p-galleria-thumbnail-item-active {
        visibility: visible;
    }

    .p-galleria-enter-active {
        animation: p-animate-galleria-enter 300ms cubic-bezier(.19,1,.22,1);
    }

    .p-galleria-leave-active {
        animation: p-animate-galleria-leave 300ms cubic-bezier(.19,1,.22,1);
    }

    .p-galleria-enter-active .p-galleria-nav-button {
        opacity: 0;
    }

    @keyframes p-animate-galleria-enter {
        from {
            opacity: 0;
            transform: scale(0.93);
        }
    }

    @keyframes p-animate-galleria-leave {
        from {
            opacity: 1;
            transform: scale(1);
        }
        to {
            opacity: 0;
            transform: scale(0.93);
        }
    }
`;var ht={mask:`p-galleria-mask p-overlay-mask`,root:({instance:o})=>{let H=o.galleria.showThumbnails()&&o.getPositionClass(`p-galleria-thumbnails`,o.galleria.thumbnailsPosition()),e=o.galleria.showIndicators()&&o.getPositionClass(`p-galleria-indicators`,o.galleria.indicatorsPosition());return[`p-galleria p-component`,{"p-galleria-fullscreen":o.galleria.fullScreen(),"p-galleria-inset-indicators":o.galleria.showIndicatorsOnItem(),"p-galleria-hover-navigators":o.galleria.showItemNavigatorsOnHover()&&!o.galleria.fullScreen()},H,e]},closeButton:`p-galleria-close-button`,closeIcon:`p-galleria-close-icon`,header:`p-galleria-header`,content:`p-galleria-content`,footer:`p-galleria-footer`,itemsContainer:`p-galleria-items-container`,items:`p-galleria-items`,prevButton:({instance:o})=>[`p-galleria-prev-button p-galleria-nav-button`,{"p-disabled":o.isNavBackwardDisabled()}],prevIcon:`p-galleria-prev-icon`,item:`p-galleria-item`,nextButton:({instance:o})=>[`p-galleria-next-button p-galleria-nav-button`,{"p-disabled":o.isNavForwardDisabled()}],nextIcon:`p-galleria-next-icon`,caption:`p-galleria-caption`,indicatorList:`p-galleria-indicator-list`,indicator:({instance:o,index:H})=>[`p-galleria-indicator`,{"p-galleria-indicator-active":o.isIndicatorItemActive(H)}],indicatorButton:`p-galleria-indicator-button`,thumbnails:`p-galleria-thumbnails`,thumbnailContent:`p-galleria-thumbnails-content`,thumbnailPrevButton:({instance:o})=>[`p-galleria-thumbnail-prev-button p-galleria-thumbnail-nav-button`,{"p-disabled":o.isNavBackwardDisabled()}],thumbnailPrevIcon:`p-galleria-thumbnail-prev-icon`,thumbnailsViewport:`p-galleria-thumbnails-viewport`,thumbnailItems:`p-galleria-thumbnail-items`,thumbnailItem:({instance:o,index:H,activeIndex:e})=>[`p-galleria-thumbnail-item`,{"p-galleria-thumbnail-item-current":e===H,"p-galleria-thumbnail-item-active":o.isItemActive(H),"p-galleria-thumbnail-item-start":o.firstItemAciveIndex()===H,"p-galleria-thumbnail-item-end":o.lastItemActiveIndex()===H}],thumbnail:`p-galleria-thumbnail`,thumbnailNextButton:({instance:o})=>[`p-galleria-thumbnail-next-button  p-galleria-thumbnail-nav-button`,{"p-disabled":o.isNavForwardDisabled()}],thumbnailNextIcon:`p-galleria-thumbnail-next-icon`};var R=(()=>{class o extends Rr{name=`galleria`;style=ct;classes=ht;static ɵfac=(()=>{let e;return function(c){return(e||(e=Sh(o)))(c||o)}})();static ɵprov=P({token:o,factory:o.ɵfac})}return o})();var de=new T(`GALLERIA_INSTANCE`);var ae=(()=>{class o extends AU{element=g(He);componentName=`Galleria`;bindDirectiveInstance=g(q,{self:!0});$pcGalleria=g(de,{optional:!0,skipSelf:!0})??void 0;onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptm(`host`))}activeIndex=IB(0);fullScreen=Yt(!1,{transform:YT});id=Yt();value=Yt();numVisible=Yt(3,{transform:ZT});responsiveOptions=Yt();showItemNavigators=Yt(!1,{transform:YT});showThumbnailNavigators=Yt(!0,{transform:YT});showItemNavigatorsOnHover=Yt(!1,{transform:YT});changeItemOnIndicatorHover=Yt(!1,{transform:YT});circular=Yt(!1,{transform:YT});autoPlay=Yt(!1,{transform:YT});shouldStopAutoplayByClick=Yt(!0,{transform:YT});transitionInterval=Yt(4e3,{transform:ZT});showThumbnails=Yt(!0,{transform:YT});thumbnailsPosition=Yt(`bottom`);verticalThumbnailViewPortHeight=Yt(`300px`);showIndicators=Yt(!1,{transform:YT});showIndicatorsOnItem=Yt(!1,{transform:YT});indicatorsPosition=Yt(`bottom`);baseZIndex=Yt(0,{transform:ZT});maskClass=Yt();containerClass=Yt();containerStyle=Yt();showTransitionOptions=Yt(`150ms cubic-bezier(0, 0, 0.2, 1)`);hideTransitionOptions=Yt(`150ms cubic-bezier(0, 0, 0.2, 1)`);motionOptions=Yt(void 0);computedMotionOptions=pa(()=>D(D({},this.ptm(`motion`)),this.motionOptions()));maskMotionOptions=Yt(void 0);computedMaskMotionOptions=pa(()=>D(D({},this.ptm(`maskMotion`)),this.maskMotionOptions()));visible=IB(!1);renderMask=se(!1);renderContent=se(!1);container;headerTemplate=bB(`header`,{descendants:!1});headerFacet;footerTemplate=bB(`footer`,{descendants:!1});footerFacet;indicatorTemplate=bB(`indicator`,{descendants:!1});indicatorFacet;captionTemplate=bB(`caption`,{descendants:!1});captionFacet;_closeIconTemplate=bB(`closeicon`,{descendants:!1});closeIconTemplate;_previousThumbnailIconTemplate=bB(`previousthumbnailicon`,{descendants:!1});previousThumbnailIconTemplate;_nextThumbnailIconTemplate=bB(`nextthumbnailicon`,{descendants:!1});nextThumbnailIconTemplate;_itemPreviousIconTemplate=bB(`itempreviousicon`,{descendants:!1});itemPreviousIconTemplate;_itemNextIconTemplate=bB(`itemnexticon`,{descendants:!1});itemNextIconTemplate;_itemTemplate=bB(`item`,{descendants:!1});itemTemplate;_thumbnailTemplate=bB(`thumbnail`,{descendants:!1});thumbnailTemplate;maskVisible=!1;numVisibleLimit=0;_componentStyle=g(R);mask;templates;constructor(){super(),Ut(()=>{let e=this.visible();e&&!this.maskVisible?(this.maskVisible=!0,this.renderMask.set(!0),this.renderContent.set(!0)):!e&&this.maskVisible&&(this.maskVisible=!1)}),Ut(()=>{let e=this.value();e&&e.length<this.numVisible()?this.numVisibleLimit=e.length:this.numVisibleLimit=0})}onAfterContentInit(){this.templates?.forEach(e=>{switch(e.getType()){case`header`:this.headerFacet=e.template;break;case`footer`:this.footerFacet=e.template;break;case`indicator`:this.indicatorFacet=e.template;break;case`closeicon`:this.closeIconTemplate=e.template;break;case`itemnexticon`:this.itemNextIconTemplate=e.template;break;case`itempreviousicon`:this.itemPreviousIconTemplate=e.template;break;case`previousthumbnailicon`:this.previousThumbnailIconTemplate=e.template;break;case`nextthumbnailicon`:this.nextThumbnailIconTemplate=e.template;break;case`caption`:this.captionFacet=e.template;break;case`item`:this.itemTemplate=e.template;break;case`thumbnail`:this.thumbnailTemplate=e.template}})}onMaskHide(e){(!e||e.target===e.currentTarget)&&this.visible.set(!1)}onActiveItemChange(e){this.activeIndex()!==e&&this.activeIndex.set(e)}onBeforeEnter(e){this.mask=e.element?.parentElement,this.enableModality(),setTimeout(()=>{let n=xH(this.container?.nativeElement,`[data-pc-section="closebutton"]`);n&&OH(n)},25)}onBeforeLeave(){this.mask&&(this.maskVisible=!1)}onAfterLeave(){this.disableModality(),this.renderContent.set(!1)}onMaskAfterLeave(){this.renderContent()||this.renderMask.set(!1)}enableModality(){T$1(),this.cd.markForCheck(),this.mask&&m.set(`modal`,this.mask,this.baseZIndex()||this.config.zIndex.modal)}disableModality(){L(),this.cd.markForCheck(),this.mask&&m.clear(this.mask)}onDestroy(){this.fullScreen()&&Uy(this.document.body,`p-overflow-hidden`),this.mask&&this.disableModality()}static ɵfac=function(n){return new(n||o)};static ɵcmp=(function(){let e=[`header`],n=[`footer`],c=[`indicator`],m=[`caption`],C=[`closeicon`],M=[`previousthumbnailicon`],A$1=[`nextthumbnailicon`],z=[`itempreviousicon`],Q=[`itemnexticon`],K=[`item`],j=[`thumbnail`],b=[`container`];function T(i,l){if(i&1){let t=DS();Zs(0,`div`,5),jm(`pMotionOnBeforeEnter`,function(d){Uf(t);let B=ES(3);return Wf(B.onBeforeEnter(d))})(`pMotionOnBeforeLeave`,function(){Uf(t);let d=ES(3);return Wf(d.onBeforeLeave())})(`pMotionOnAfterLeave`,function(){Uf(t);let d=ES(3);return Wf(d.onAfterLeave())})(`maskHide`,function(){Uf(t);let d=ES(3);return Wf(d.onMaskHide())})(`activeItemChange`,function(d){Uf(t);let B=ES(3);return Wf(B.onActiveItemChange(d))}),Fu()}if(i&2){let t=ES(3);Om(`pMotion`,t.visible())(`pMotionAppear`,!0)(`pMotionName`,`p-galleria`)(`pMotionOptions`,t.computedMotionOptions())(`value`,t.value())(`activeIndex`,t.activeIndex())(`numVisible`,t.numVisibleLimit||t.numVisible())(`ngStyle`,t.containerStyle())(`fullScreen`,t.fullScreen())(`pt`,t.pt())(`pFocusTrapDisabled`,!t.fullScreen())(`unstyled`,t.unstyled())}}function a(i,l){if(i&1){let t=DS();Zs(0,`div`,3),jm(`pMotionOnAfterLeave`,function(){Uf(t);let d=ES(2);return Wf(d.onMaskAfterLeave())})(`click`,function(d){Uf(t);let B=ES(2);return Wf(B.onMaskHide(d))}),aS(1,T,1,12,`div`,4),Fu()}if(i&2){let t=ES(2);$S(t.maskClass()),Om(`pBind`,t.ptm(`mask`))(`pMotion`,t.maskVisible)(`pMotionAppear`,!0)(`pMotionEnterActiveClass`,t.fullScreen()?`p-overlay-mask-enter-active`:``)(`pMotionLeaveActiveClass`,t.fullScreen()?`p-overlay-mask-leave-active`:``)(`pMotionOptions`,t.computedMaskMotionOptions())(`ngClass`,t.cx(`mask`)),xm(`role`,t.fullScreen()?`dialog`:`region`)(`aria-modal`,t.fullScreen()?`true`:void 0),tb(),lS(t.renderContent()?1:-1)}}function p(i,l){if(i&1&&(Zs(0,`div`,null,0),aS(2,a,2,12,`div`,2),Fu()),i&2){let t=ES();tb(2),lS(t.renderMask()?2:-1)}}function v(i,l){if(i&1){let t=DS();Zs(0,`div`,6),jm(`activeItemChange`,function(d){Uf(t);let B=ES();return Wf(B.onActiveItemChange(d))}),Fu()}if(i&2){let t=ES();Om(`pt`,t.pt())(`unstyled`,t.unstyled())(`value`,t.value())(`activeIndex`,t.activeIndex())(`numVisible`,t.numVisibleLimit||t.numVisible())}}return ca({type:o,selectors:[[`p-galleria`]],contentQueries:function(l,t,u){if(l&1&&(Hm(u,t.headerTemplate,e,4)(u,t.footerTemplate,n,4)(u,t.indicatorTemplate,c,4)(u,t.captionTemplate,m,4)(u,t._closeIconTemplate,C,4)(u,t._previousThumbnailIconTemplate,M,4)(u,t._nextThumbnailIconTemplate,A$1,4)(u,t._itemPreviousIconTemplate,z,4)(u,t._itemNextIconTemplate,Q,4)(u,t._itemTemplate,K,4)(u,t._thumbnailTemplate,j,4),Bm(u,A2,4)),l&2){SS(11);let d;bS(d=wS())&&(t.templates=d)}},viewQuery:function(l,t){if(l&1&&$m(b,5),l&2){let u;bS(u=wS())&&(t.container=u.first)}},inputs:{activeIndex:[1,`activeIndex`],fullScreen:[1,`fullScreen`],id:[1,`id`],value:[1,`value`],numVisible:[1,`numVisible`],responsiveOptions:[1,`responsiveOptions`],showItemNavigators:[1,`showItemNavigators`],showThumbnailNavigators:[1,`showThumbnailNavigators`],showItemNavigatorsOnHover:[1,`showItemNavigatorsOnHover`],changeItemOnIndicatorHover:[1,`changeItemOnIndicatorHover`],circular:[1,`circular`],autoPlay:[1,`autoPlay`],shouldStopAutoplayByClick:[1,`shouldStopAutoplayByClick`],transitionInterval:[1,`transitionInterval`],showThumbnails:[1,`showThumbnails`],thumbnailsPosition:[1,`thumbnailsPosition`],verticalThumbnailViewPortHeight:[1,`verticalThumbnailViewPortHeight`],showIndicators:[1,`showIndicators`],showIndicatorsOnItem:[1,`showIndicatorsOnItem`],indicatorsPosition:[1,`indicatorsPosition`],baseZIndex:[1,`baseZIndex`],maskClass:[1,`maskClass`],containerClass:[1,`containerClass`],containerStyle:[1,`containerStyle`],showTransitionOptions:[1,`showTransitionOptions`],hideTransitionOptions:[1,`hideTransitionOptions`],motionOptions:[1,`motionOptions`],maskMotionOptions:[1,`maskMotionOptions`],visible:[1,`visible`]},outputs:{activeIndex:`activeIndexChange`,visible:`visibleChange`},features:[Hu([R,{provide:de,useExisting:o},{provide:hM,useExisting:o}]),Vw([q]),wm],decls:2,vars:1,consts:[[`container`,``],[`pGalleriaContent`,``,3,`pt`,`unstyled`,`value`,`activeIndex`,`numVisible`],[3,`pBind`,`pMotion`,`pMotionAppear`,`pMotionEnterActiveClass`,`pMotionLeaveActiveClass`,`pMotionOptions`,`ngClass`,`class`],[3,`pMotionOnAfterLeave`,`click`,`pBind`,`pMotion`,`pMotionAppear`,`pMotionEnterActiveClass`,`pMotionLeaveActiveClass`,`pMotionOptions`,`ngClass`],[`pGalleriaContent`,``,`pFocusTrap`,``,3,`pMotion`,`pMotionAppear`,`pMotionName`,`pMotionOptions`,`value`,`activeIndex`,`numVisible`,`ngStyle`,`fullScreen`,`pt`,`pFocusTrapDisabled`,`unstyled`],[`pGalleriaContent`,``,`pFocusTrap`,``,3,`pMotionOnBeforeEnter`,`pMotionOnBeforeLeave`,`pMotionOnAfterLeave`,`maskHide`,`activeItemChange`,`pMotion`,`pMotionAppear`,`pMotionName`,`pMotionOptions`,`value`,`activeIndex`,`numVisible`,`ngStyle`,`fullScreen`,`pt`,`pFocusTrapDisabled`,`unstyled`],[`pGalleriaContent`,``,3,`activeItemChange`,`pt`,`unstyled`,`value`,`activeIndex`,`numVisible`]],template:function(l,t){l&1&&aS(0,p,3,1,`div`)(1,v,1,5,`div`,1),l&2&&lS(t.fullScreen()?0:1)},dependencies:()=>[q,it,p_,dt,A,m_],encapsulation:2})})()}return o})();var dt=(()=>{class o extends AU{galleria=g(ae);differs=g(Ku);hostName=`Galleria`;bindDirectiveInstance=g(q,{self:!0});onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.getPTOptions(`root`))}activeIndex=Yt(0);_activeIndexBacking=0;value=Yt([]);numVisible=Yt(void 0,{transform:ZT});fullScreen=Yt(void 0,{transform:YT});_fullScreenBacking=!1;maskHide=EB();activeItemChange=EB();closeButton=CB(`closeButton`);_componentStyle=g(R);$pcGalleria=g(de,{optional:!0,skipSelf:!0})??void 0;id;slideShowActive=!1;interval;styleClass;differ;constructor(){super(),this.id=this.galleria.id()||av(`pn_id_`),this.differ=this.differs.find(this.galleria).create(),Ut(()=>{this._activeIndexBacking=this.activeIndex()}),Ut(()=>{this._fullScreenBacking=this.fullScreen()})}handleFullscreenChange(){document?.fullscreenElement===this.el.nativeElement?.children[0]?this._fullScreenBacking=!0:this._fullScreenBacking=!1}onDoCheck(){if(fH(this.galleria.platformId)){let e=this.differ.diff(this.galleria);e&&e.forEachItem.length>0&&this.cd.markForCheck()}}shouldRenderFooter(){return this.galleria.footerFacet&&this.galleria.templates&&this.galleria.templates.toArray().length>0||this.galleria.footerTemplate()}toggleSlideShow(){this.slideShowActive?(this.interval&&clearInterval(this.interval),this.slideShowActive=!1):this.startSlideShow()}startSlideShow(){fH(this.galleria.platformId)&&!this.document.defaultView?.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches&&(this.interval=setInterval(()=>{let e=this.galleria.circular()&&this.value().length-1===this._activeIndexBacking?0:this._activeIndexBacking+1;this.onActiveIndexChange(e)},this.galleria.transitionInterval()),this.slideShowActive=!0)}stopSlideShow(){this.galleria.autoPlay()&&!this.galleria.shouldStopAutoplayByClick()||(this.interval&&clearInterval(this.interval),this.slideShowActive=!1)}getPositionClass(e,n){let m=[`top`,`left`,`bottom`,`right`].find(C=>C===n);return m?`${e}-${m}`:``}isVertical(){let e=this.galleria.thumbnailsPosition();return e===`left`||e===`right`}onActiveIndexChange(e){this._activeIndexBacking!==e&&(this._activeIndexBacking=e,this.activeItemChange.emit(this._activeIndexBacking))}closeAriaLabel(){return this.config.translation.aria?this.config.translation.aria.close:void 0}pauseAriaLabel(){return`Pause automatic slideshow`}playAriaLabel(){return`Start automatic slideshow`}getPTOptions(e){return this.ptm(e,{context:{pt:this.pt(),unstyled:this.unstyled()}})}static ɵfac=function(n){return new(n||o)};static ɵcmp=(function(){let e=[`closeButton`],n=()=>({});function c(b,T){if(b&1&&(rp(),Rm(0,`svg`,10)),b&2){let a=ES(3);$S(a.cx(`closeIcon`)),Om(`pBind`,a.getPTOptions(`closeIcon`))}}function m(b,T){}function C(b,T){b&1&&Tm(0,m,0,0,`ng-template`)}function M(b,T){if(b&1){let a=DS();Zs(0,`button`,7),jm(`click`,function(){Uf(a);let v=ES(2);return Wf(v.maskHide.emit())}),aS(1,c,1,3,`svg`,8),Tm(2,C,1,0,null,9),Fu()}if(b&2){let a=ES(2);$S(a.cx(`closeButton`)),Om(`pBind`,a.getPTOptions(`closeButton`)),xm(`aria-label`,a.closeAriaLabel()),tb(),lS(!a.galleria.closeIconTemplate&&!a.galleria._closeIconTemplate()?1:-1),tb(),Om(`ngTemplateOutlet`,a.galleria.closeIconTemplate||a.galleria._closeIconTemplate())}}function A(b,T){if(b&1){let a=DS();Zs(0,`button`,11),jm(`click`,function(){Uf(a);let v=ES(2);return Wf(v.toggleSlideShow())}),Zs(1,`span`,12),QS(2),Fu()()}if(b&2){let a=ES(2);$S(a.cx(`closeButton`)),xm(`aria-label`,a.slideShowActive?a.pauseAriaLabel():a.playAriaLabel())(`aria-pressed`,!a.slideShowActive),tb(2),ry(a.slideShowActive?`⏸`:`▶`)}}function z(b,T){if(b&1&&Rm(0,`div`,13),b&2){let a=ES(2);$S(a.cx(`header`)),Om(`unstyled`,a.unstyled())(`templates`,a.galleria.templates)(`pBind`,a.getPTOptions(`header`))}}function Q(b,T){if(b&1){let a=DS();Zs(0,`div`,14),jm(`onActiveIndexChange`,function(v){Uf(a);let i=ES(2);return Wf(i.onActiveIndexChange(v))})(`stopSlideShow`,function(){Uf(a);let v=ES(2);return Wf(v.stopSlideShow())}),Fu()}if(b&2){let a=ES(2);Om(`containerId`,a.id)(`value`,a.value())(`activeIndex`,a._activeIndexBacking)(`templates`,a.galleria.templates)(`numVisible`,a.numVisible())(`responsiveOptions`,a.galleria.responsiveOptions())(`circular`,a.galleria.circular())(`isVertical`,a.isVertical())(`contentHeight`,a.galleria.verticalThumbnailViewPortHeight())(`showThumbnailNavigators`,a.galleria.showThumbnailNavigators())(`slideShowActive`,a.slideShowActive)(`pt`,a.pt())(`unstyled`,a.unstyled())}}function K(b,T){if(b&1&&Rm(0,`div`,15),b&2){let a=ES(2);$S(a.cx(`footer`)),Om(`pBind`,a.getPTOptions(`footer`))(`templates`,a.galleria.templates)(`unstyled`,a.unstyled())}}function j(b,T){if(b&1){let a=DS();aS(0,M,3,6,`button`,0),aS(1,A,3,5,`button`,1),aS(2,z,1,5,`div`,2),Zs(3,`div`,3)(4,`div`,4),jm(`onActiveIndexChange`,function(v){Uf(a);let i=ES();return Wf(i.onActiveIndexChange(v))})(`startSlideShow`,function(){Uf(a);let v=ES();return Wf(v.startSlideShow())})(`stopSlideShow`,function(){Uf(a);let v=ES();return Wf(v.stopSlideShow())}),Fu(),aS(5,Q,1,13,`div`,5),Fu(),aS(6,K,1,5,`div`,6)}if(b&2){let a=ES();lS(a.galleria.fullScreen()?0:-1),tb(),lS(a.galleria.autoPlay()?1:-1),tb(),lS(a.galleria.templates&&(a.galleria.headerFacet||a.galleria.headerTemplate())?2:-1),tb(),$S(a.cx(`content`)),Om(`pBind`,a.getPTOptions(`content`)),xm(`aria-live`,a.galleria.autoPlay()?`polite`:`off`),tb(),$S(a.cx(`itemsContainer`)),Om(`id`,a.id)(`value`,a.value())(`activeIndex`,a._activeIndexBacking)(`circular`,a.galleria.circular())(`templates`,a.galleria.templates)(`showIndicators`,a.galleria.showIndicators())(`changeItemOnIndicatorHover`,a.galleria.changeItemOnIndicatorHover())(`indicatorFacet`,a.galleria.indicatorFacet)(`captionFacet`,a.galleria.captionFacet)(`showItemNavigators`,a.galleria.showItemNavigators())(`autoPlay`,a.galleria.autoPlay())(`slideShowActive`,a.slideShowActive)(`pt`,a.pt())(`unstyled`,a.unstyled()),tb(),lS(a.galleria.showThumbnails()?5:-1),tb(),lS(a.shouldRenderFooter()?6:-1)}}return ca({type:o,selectors:[[`div`,`pGalleriaContent`,``]],viewQuery:function(T,a){T&1&&Um(a.closeButton,e,5),T&2&&SS()},hostVars:7,hostBindings:function(T,a){T&1&&jm(`fullscreenchange`,function(){return a.handleFullscreenChange()},eC),T&2&&(xm(`id`,a.id)(`role`,`region`),VS(a.galleria.fullScreen()?iT(6,n):a.galleria.containerStyle()),$S(a.cn(a.cx(`root`))))},inputs:{activeIndex:[1,`activeIndex`],value:[1,`value`],numVisible:[1,`numVisible`],fullScreen:[1,`fullScreen`]},outputs:{maskHide:`maskHide`,activeItemChange:`activeItemChange`},features:[Hu([R]),Vw([q]),wm],decls:1,vars:1,consts:[[`type`,`button`,3,`pBind`,`class`],[`type`,`button`,3,`class`],[`pGalleriaItemSlot`,``,`type`,`header`,3,`unstyled`,`templates`,`pBind`,`class`],[3,`pBind`],[`pGalleriaItem`,``,3,`onActiveIndexChange`,`startSlideShow`,`stopSlideShow`,`id`,`value`,`activeIndex`,`circular`,`templates`,`showIndicators`,`changeItemOnIndicatorHover`,`indicatorFacet`,`captionFacet`,`showItemNavigators`,`autoPlay`,`slideShowActive`,`pt`,`unstyled`],[`pGalleriaThumbnails`,``,3,`containerId`,`value`,`activeIndex`,`templates`,`numVisible`,`responsiveOptions`,`circular`,`isVertical`,`contentHeight`,`showThumbnailNavigators`,`slideShowActive`,`pt`,`unstyled`],[`pGalleriaItemSlot`,``,`type`,`footer`,3,`pBind`,`class`,`templates`,`unstyled`],[`type`,`button`,3,`click`,`pBind`],[`data-p-icon`,`times`,3,`pBind`,`class`],[4,`ngTemplateOutlet`],[`data-p-icon`,`times`,3,`pBind`],[`type`,`button`,3,`click`],[`aria-hidden`,`true`],[`pGalleriaItemSlot`,``,`type`,`header`,3,`unstyled`,`templates`,`pBind`],[`pGalleriaThumbnails`,``,3,`onActiveIndexChange`,`stopSlideShow`,`containerId`,`value`,`activeIndex`,`templates`,`numVisible`,`responsiveOptions`,`circular`,`isVertical`,`contentHeight`,`showThumbnailNavigators`,`slideShowActive`,`pt`,`unstyled`],[`pGalleriaItemSlot`,``,`type`,`footer`,3,`pBind`,`templates`,`unstyled`]],template:function(T,a){T&1&&aS(0,j,7,25),T&2&&lS(a.value()&&a.value().length>0?0:-1)},dependencies:()=>[q,d,y_,Ve,ut,pt],encapsulation:2})})()}return o})();var Ve=(()=>{class o extends AU{hostName=`Galleria`;templates=Yt();index=Yt(void 0,{transform:ZT});item=Yt();constructor(){super(),Ut(()=>{this.item();let e=this.templates();e&&e?.toArray().length>0?e.forEach(n=>{let c=this.type();if(n.getType()===c)switch(c){case`item`:case`caption`:case`thumbnail`:this.context={$implicit:this.item()},this.contentTemplate=n.template;break;case`footer`:this.context={$implicit:this.item()},this.contentTemplate=n.template}}):this.getContentTemplate()})}shouldRender(){let e=this.galleria.captionTemplate();return this.contentTemplate||this.galleria._itemTemplate()||this.galleria.itemTemplate||e||e||this.galleria.captionFacet||this.galleria.thumbnailTemplate||this.galleria._thumbnailTemplate()||this.galleria.footerTemplate()}galleria=g(ae);$pcGalleria=g(de,{optional:!0,skipSelf:!0})??void 0;getTemplateFromQueryList(e){return this.galleria.templates?.find(n=>n.getType()===e)?.template}getContentTemplate(){switch(this.type()){case`item`:this.context={$implicit:this.item()},this.contentTemplate=this.galleria._itemTemplate()||this.getTemplateFromQueryList(`item`);break;case`caption`:this.context={$implicit:this.item()},this.contentTemplate=this.galleria.captionTemplate()||this.getTemplateFromQueryList(`caption`);break;case`thumbnail`:this.context={$implicit:this.item()},this.contentTemplate=this.galleria._thumbnailTemplate()||this.getTemplateFromQueryList(`thumbnail`);break;case`indicator`:this.context={$implicit:this.index()},this.contentTemplate=this.galleria.indicatorTemplate()||this.getTemplateFromQueryList(`indicator`);break;case`footer`:this.context={$implicit:this.item()},this.contentTemplate=this.galleria.footerTemplate()||this.getTemplateFromQueryList(`footer`);break;default:this.context={$implicit:this.item()},this.contentTemplate=this.galleria._itemTemplate()||this.getTemplateFromQueryList(`item`)}}type=Yt();contentTemplate;context;onAfterContentInit(){let e=this.templates();e&&e.toArray().length>0?e?.forEach(n=>{let c=this.type();if(n.getType()===c)switch(c){case`item`:case`caption`:case`thumbnail`:this.context={$implicit:this.item()},this.contentTemplate=n.template;break;case`indicator`:this.context={$implicit:this.index()},this.contentTemplate=n.template;break;case`footer`:this.context={$implicit:this.item()},this.contentTemplate=n.template;break;default:this.context={$implicit:this.item()},this.contentTemplate=n.template}}):this.getContentTemplate()}static ɵfac=function(n){return new(n||o)};static ɵcmp=(function(){function e(c,m){c&1&&Fm(0)}function n(c,m){if(c&1&&Tm(0,e,1,0,`ng-container`,0),c&2){let C=ES();Om(`ngTemplateOutlet`,C.contentTemplate)(`ngTemplateOutletContext`,C.context)}}return ca({type:o,selectors:[[`div`,`pGalleriaItemSlot`,``]],inputs:{templates:[1,`templates`],index:[1,`index`],item:[1,`item`],type:[1,`type`]},features:[wm],decls:1,vars:1,consts:[[4,`ngTemplateOutlet`,`ngTemplateOutletContext`]],template:function(m,C){m&1&&aS(0,n,1,2,`ng-container`),m&2&&lS(C.shouldRender()?0:-1)},dependencies:[y_],encapsulation:2})})()}return o})();var ut=(()=>{class o extends AU{galleria=g(ae);hostName=`Galleria`;bindDirectiveInstance=g(q,{self:!0});onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptm(`itemsContainer`))}id=Yt();circular=Yt(!1,{transform:YT});value=Yt();showItemNavigators=Yt(!1,{transform:YT});showIndicators=Yt(!0,{transform:YT});slideShowActive=Yt(!0,{transform:YT});changeItemOnIndicatorHover=Yt(!0,{transform:YT});autoPlay=Yt(!1,{transform:YT});templates=Yt();indicatorFacet=Yt();captionFacet=Yt();startSlideShow=EB();stopSlideShow=EB();onActiveIndexChange=EB();_componentStyle=g(R);activeIndex=Yt(0);get activeItem(){let e=this.value();return e&&e[this.activeIndex()]}leftButtonFocused=!1;rightButtonFocused=!1;constructor(){super(),Ut(()=>{this.autoPlay()?this.startSlideShow.emit(void 0):this.stopTheSlideShow()})}getIndicatorPTOptions(e){return this.ptm(`indicator`,{context:{highlighted:this.activeIndex()===e}})}next(){let e=this.activeIndex()+1,n=this.circular()&&this.value().length-1===this.activeIndex()?0:e;this.onActiveIndexChange.emit(n)}prev(){let e=this.activeIndex()!==0?this.activeIndex()-1:0,n=this.circular()&&this.activeIndex()===0?this.value().length-1:e;this.onActiveIndexChange.emit(n)}onButtonFocus(e){e===`left`?this.leftButtonFocused=!0:this.rightButtonFocused=!0}onButtonBlur(e){e===`left`?this.leftButtonFocused=!1:this.rightButtonFocused=!1}stopTheSlideShow(){this.slideShowActive()&&this.stopSlideShow&&this.stopSlideShow.emit(void 0)}navForward(e){this.stopTheSlideShow(),this.next(),e&&e.cancelable&&(e.stopPropagation(),e.preventDefault())}navBackward(e){this.stopTheSlideShow(),this.prev(),e&&e.cancelable&&(e.stopPropagation(),e.preventDefault())}onIndicatorClick(e){this.stopTheSlideShow(),this.onActiveIndexChange.emit(e)}onIndicatorMouseEnter(e){this.changeItemOnIndicatorHover()&&(this.stopTheSlideShow(),this.onActiveIndexChange.emit(e))}onIndicatorKeyDown(e,n){switch(e.code){case`Enter`:case`Space`:this.stopTheSlideShow(),this.onActiveIndexChange.emit(n),e.preventDefault();break;case`ArrowDown`:case`ArrowUp`:e.preventDefault()}}isNavForwardDisabled(){return!this.circular()&&this.activeIndex()===this.value().length-1}isNavBackwardDisabled(){return!this.circular()&&this.activeIndex()===0}isIndicatorItemActive(e){return this.activeIndex()===e}ariaSlideLabel(){return this.galleria.config.translation.aria?this.galleria.config.translation.aria.slide:void 0}ariaSlideNumber(e){return this.galleria.config.translation.aria?this.galleria.config.translation.aria.slideNumber?.replace(/{slideNumber}/g,e):void 0}ariaPageLabel(e){return this.galleria.config.translation.aria?this.galleria.config.translation.aria.pageLabel?.replace(/{page}/g,e):void 0}static ɵfac=function(n){return new(n||o)};static ɵcmp=(function(){let e=p=>({index:p});function n(p,v){if(p&1&&(rp(),Rm(0,`svg`,8)),p&2){let i=ES(2);$S(i.cx(`prevIcon`)),Om(`pBind`,i.ptm(`prevIcon`))}}function c(p,v){}function m(p,v){p&1&&Tm(0,c,0,0,`ng-template`)}function C(p,v){if(p&1){let i=DS();Zs(0,`button`,5),jm(`click`,function(t){Uf(i);let u=ES();return Wf(u.navBackward(t))})(`focus`,function(){Uf(i);let t=ES();return Wf(t.onButtonFocus(`left`))})(`blur`,function(){Uf(i);let t=ES();return Wf(t.onButtonBlur(`left`))}),aS(1,n,1,3,`svg`,6),Tm(2,m,1,0,null,7),Fu()}if(p&2){let i=ES();$S(i.cx(`prevButton`)),Om(`pBind`,i.ptm(`prevButton`)),tb(),lS(!i.galleria.itemPreviousIconTemplate&&!i.galleria._itemPreviousIconTemplate()?1:-1),tb(),Om(`ngTemplateOutlet`,i.galleria.itemPreviousIconTemplate||i.galleria._itemPreviousIconTemplate())}}function M(p,v){if(p&1&&(rp(),Rm(0,`svg`,10)),p&2){let i=ES(2);$S(i.cx(`nextIcon`)),Om(`pBind`,i.ptm(`nextIcon`))}}function A(p,v){}function z(p,v){p&1&&Tm(0,A,0,0,`ng-template`)}function Q(p,v){if(p&1){let i=DS();Zs(0,`button`,5),jm(`click`,function(t){Uf(i);let u=ES();return Wf(u.navForward(t))})(`focus`,function(){Uf(i);let t=ES();return Wf(t.onButtonFocus(`right`))})(`blur`,function(){Uf(i);let t=ES();return Wf(t.onButtonBlur(`right`))}),aS(1,M,1,3,`svg`,9),Tm(2,z,1,0,null,7),Fu()}if(p&2){let i=ES();$S(i.cx(`nextButton`)),Om(`pBind`,i.ptm(`nextButton`)),tb(),lS(!i.galleria.itemNextIconTemplate&&!i.galleria._itemNextIconTemplate()?1:-1),tb(),Om(`ngTemplateOutlet`,i.galleria.itemNextIconTemplate||i.galleria._itemNextIconTemplate())}}function K(p,v){if(p&1&&Rm(0,`div`,11),p&2){let i=ES();$S(i.cx(`caption`)),Om(`pBind`,i.ptm(`caption`))(`unstyled`,i.unstyled())(`item`,i.activeItem)(`templates`,i.templates())}}function j(p,v){if(p&1&&Rm(0,`button`,16),p&2){let i=ES().$index,l=ES(2);$S(l.cx(`indicatorButton`)),Om(`pBind`,l.ptm(`indicatorButton`,l.getIndicatorPTOptions(i)))}}function b(p,v){if(p&1&&Rm(0,`div`,15),p&2){let i=ES().$index,l=ES(2);Om(`index`,i)(`templates`,l.templates())(`pBind`,l.ptm(`item`))(`unstyled`,l.unstyled())}}function T(p,v){if(p&1){let i=DS();Zs(0,`li`,13),jm(`click`,function(){let t=Uf(i).$index,u=ES(2);return Wf(u.onIndicatorClick(t))})(`mouseenter`,function(){let t=Uf(i).$index,u=ES(2);return Wf(u.onIndicatorMouseEnter(t))})(`keydown`,function(t){let u=Uf(i).$index,d=ES(2);return Wf(d.onIndicatorKeyDown(t,u))}),aS(1,j,1,3,`button`,14),aS(2,b,1,4,`div`,15),Fu()}if(p&2){let i=v.$index,l=ES(2);$S(l.cx(`indicator`,sT(10,e,i))),Om(`pBind`,l.getIndicatorPTOptions(i))(`pBind`,l.ptm(`indicator`,l.getIndicatorPTOptions(i))),xm(`aria-label`,l.ariaPageLabel(i+1))(`aria-selected`,l.activeIndex()===i)(`aria-controls`,l.id()+`_item_`+i)(`data-p-active`,l.isIndicatorItemActive(i)),tb(),lS(!l.indicatorFacet()&&!l.galleria.indicatorTemplate()?1:-1),tb(),lS(l.indicatorFacet()||l.galleria.indicatorTemplate()?2:-1)}}function a(p,v){if(p&1&&(Zs(0,`ul`,0),fS(1,T,3,12,`li`,12,dS),Fu()),p&2){let i=ES();$S(i.cx(`indicatorList`)),Om(`pBind`,i.ptm(`indicatorList`)),tb(),pS(i.value())}}return ca({type:o,selectors:[[`div`,`pGalleriaItem`,``]],inputs:{id:[1,`id`],circular:[1,`circular`],value:[1,`value`],showItemNavigators:[1,`showItemNavigators`],showIndicators:[1,`showIndicators`],slideShowActive:[1,`slideShowActive`],changeItemOnIndicatorHover:[1,`changeItemOnIndicatorHover`],autoPlay:[1,`autoPlay`],templates:[1,`templates`],indicatorFacet:[1,`indicatorFacet`],captionFacet:[1,`captionFacet`],activeIndex:[1,`activeIndex`]},outputs:{startSlideShow:`startSlideShow`,stopSlideShow:`stopSlideShow`,onActiveIndexChange:`onActiveIndexChange`},features:[Hu([R]),Vw([q]),wm],decls:6,vars:16,consts:[[3,`pBind`],[`type`,`button`,`role`,`navigation`,`data-pc-group-section`,`itemnavigator`,3,`pBind`,`class`],[`pGalleriaItemSlot`,``,`role`,`group`,3,`pBind`,`unstyled`,`item`,`templates`,`id`],[`pGalleriaItemSlot`,``,`type`,`caption`,3,`pBind`,`unstyled`,`class`,`item`,`templates`],[3,`pBind`,`class`],[`type`,`button`,`role`,`navigation`,`data-pc-group-section`,`itemnavigator`,3,`click`,`focus`,`blur`,`pBind`],[`data-p-icon`,`chevron-left`,3,`pBind`,`class`],[4,`ngTemplateOutlet`],[`data-p-icon`,`chevron-left`,3,`pBind`],[`data-p-icon`,`chevron-right`,3,`pBind`,`class`],[`data-p-icon`,`chevron-right`,3,`pBind`],[`pGalleriaItemSlot`,``,`type`,`caption`,3,`pBind`,`unstyled`,`item`,`templates`],[`tabindex`,`0`,3,`pBind`,`class`],[`tabindex`,`0`,3,`click`,`mouseenter`,`keydown`,`pBind`],[`type`,`button`,`tabIndex`,`-1`,3,`pBind`,`class`],[`pGalleriaItemSlot`,``,`type`,`indicator`,3,`index`,`templates`,`pBind`,`unstyled`],[`type`,`button`,`tabIndex`,`-1`,3,`pBind`]],template:function(v,i){v&1&&(Zs(0,`div`,0),aS(1,C,3,5,`button`,1),Rm(2,`div`,2),aS(3,Q,3,5,`button`,1),aS(4,K,1,6,`div`,3),Fu(),aS(5,a,3,3,`ul`,4)),v&2&&($S(i.cx(`items`)),Om(`pBind`,i.ptm(`items`)),tb(),lS(i.showItemNavigators()?1:-1),tb(),$S(i.cx(`item`)),Om(`pBind`,i.ptm(`item`))(`unstyled`,i.unstyled())(`item`,i.activeItem)(`templates`,i.templates())(`id`,i.id()+`_item_`+i.activeIndex()),xm(`aria-label`,i.ariaSlideNumber(i.activeIndex()+1))(`aria-roledescription`,i.ariaSlideLabel()),tb(),lS(i.showItemNavigators()?3:-1),tb(),lS(i.captionFacet()||i.galleria.captionTemplate()?4:-1),tb(),lS(i.showIndicators()?5:-1))},dependencies:[q,d$1,y_,Ve,m$1],encapsulation:2})})()}return o})();var pt=(()=>{class o extends AU{galleria=g(ae);hostName=`Galleria`;bindDirectiveInstance=g(q,{self:!0});onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptm(`thumbnails`))}containerId=Yt();value=Yt();isVertical=Yt(!1,{transform:YT});slideShowActive=Yt(!1,{transform:YT});circular=Yt(!1,{transform:YT});responsiveOptions=Yt();contentHeight=Yt(`300px`);showThumbnailNavigators=Yt(!0);templates=Yt();onActiveIndexChange=EB();stopSlideShow=EB();itemsContainer=CB(`itemsContainer`);numVisible=Yt(0);activeIndex=Yt(0);constructor(){super(),Ut(()=>{let e=this.numVisible();this._numVisible=e,this._oldNumVisible=this.d_numVisible,this.d_numVisible=e}),Ut(()=>{let e=this.activeIndex();this._oldactiveIndex=this._activeIndex,this._activeIndex=e})}index;startPos=null;thumbnailsStyle=null;sortedResponsiveOptions=null;totalShiftedItems=0;page=0;documentResizeListener;_numVisible=0;d_numVisible=0;_oldNumVisible=0;_activeIndex=0;_oldactiveIndex=0;_componentStyle=g(R);onInit(){fH(this.platformId)&&(this.createStyle(),this.responsiveOptions()&&this.bindDocumentListeners())}onAfterContentChecked(){let e=this.totalShiftedItems,n=this.itemsContainer();(this._oldNumVisible!==this.d_numVisible||this._oldactiveIndex!==this._activeIndex)&&n&&(this._activeIndex<=this.getMedianItemIndex()?e=0:this.value().length-this.d_numVisible+this.getMedianItemIndex()<this._activeIndex?e=this.d_numVisible-this.value().length:this.value().length-this.d_numVisible<this._activeIndex&&this.d_numVisible%2===0?e=this._activeIndex*-1+this.getMedianItemIndex()+1:e=this._activeIndex*-1+this.getMedianItemIndex(),e!==this.totalShiftedItems&&(this.totalShiftedItems=e),n&&n.nativeElement&&(n.nativeElement.style.transform=this.isVertical()?`translate3d(0, ${e*(100/this.d_numVisible)}%, 0)`:`translate3d(${e*(100/this.d_numVisible)}%, 0, 0)`),this._oldactiveIndex!==this._activeIndex&&(this.document.body.setAttribute(`data-p-items-hidden`,`false`),!this.$unstyled()&&Uy(n.nativeElement,`p-items-hidden`),n.nativeElement.style.transition=`transform 500ms ease 0s`),this._oldactiveIndex=this._activeIndex,this._oldNumVisible=this.d_numVisible)}onAfterViewInit(){fH(this.platformId)&&this.calculatePosition()}createStyle(){this.thumbnailsStyle||(this.thumbnailsStyle=this.document.createElement(`style`),Qy(this.thumbnailsStyle,`nonce`,this.galleria.config?.csp()?.nonce),this.document.body.appendChild(this.thumbnailsStyle));let e=`
            #${this.containerId()} .p-galleria-thumbnail-item {
                flex: 1 0 ${100/this.d_numVisible}%
            }
        `,n=this.responsiveOptions();if(n&&!this.$unstyled()){this.sortedResponsiveOptions=[...n],this.sortedResponsiveOptions.sort((c,m)=>{let C=c.breakpoint,M=m.breakpoint,A;return C==null&&M!=null?A=-1:C!=null&&M==null?A=1:C==null&&M==null?A=0:typeof C==`string`&&typeof M==`string`?A=C.localeCompare(M,void 0,{numeric:!0}):A=C<M?-1:C>M?1:0,-1*A});for(let c=0;c<this.sortedResponsiveOptions.length;c++){let m=this.sortedResponsiveOptions[c];e+=`
                    @media screen and (max-width: ${m.breakpoint}) {
                        #${this.containerId()} .p-galleria-thumbnail-item {
                            flex: 1 0 ${100/m.numVisible}%
                        }
                    }
                `}}this.thumbnailsStyle.innerHTML=e,Qy(this.thumbnailsStyle,`nonce`,this.galleria.config?.csp()?.nonce)}calculatePosition(){if(fH(this.platformId)&&this.itemsContainer()&&this.sortedResponsiveOptions){let e=window.innerWidth,n={numVisible:this._numVisible};for(let c=0;c<this.sortedResponsiveOptions.length;c++){let m=this.sortedResponsiveOptions[c];parseInt(m.breakpoint,10)>=e&&(n=m)}this.d_numVisible!==n.numVisible&&(this.d_numVisible=n.numVisible,this.cd.markForCheck())}}getTabIndex(e){return this.isItemActive(e)?0:null}navForward(e){this.stopTheSlideShow();let n=this._activeIndex+1,c=this.circular();n+this.totalShiftedItems>this.getMedianItemIndex()&&(-1*this.totalShiftedItems<this.getTotalPageNumber()-1||c)&&this.step(-1);let m=c&&this.value().length-1===this._activeIndex?0:n;this.onActiveIndexChange.emit(m),e.cancelable&&e.preventDefault()}navBackward(e){this.stopTheSlideShow();let n=this._activeIndex!==0?this._activeIndex-1:0,c=n+this.totalShiftedItems,m=this.circular();this.d_numVisible-c-1>this.getMedianItemIndex()&&(-1*this.totalShiftedItems!==0||m)&&this.step(1);let C=m&&this._activeIndex===0?this.value().length-1:n;this.onActiveIndexChange.emit(C),e.cancelable&&e.preventDefault()}onItemClick(e){this.stopTheSlideShow();let n=e;if(n!==this._activeIndex){let c=n+this.totalShiftedItems,m=0;n<this._activeIndex?(m=this.d_numVisible-c-1-this.getMedianItemIndex(),m>0&&-1*this.totalShiftedItems!==0&&this.step(m)):(m=this.getMedianItemIndex()-c,m<0&&-1*this.totalShiftedItems<this.getTotalPageNumber()-1&&this.step(m)),this._oldactiveIndex=this._activeIndex,this._activeIndex=n,this.onActiveIndexChange.emit(this._activeIndex)}}onThumbnailKeydown(e,n){switch((e.code===`Enter`||e.code===`Space`)&&(this.onItemClick(n),e.preventDefault()),e.code){case`ArrowRight`:this.onRightKey();break;case`ArrowLeft`:this.onLeftKey();break;case`Home`:this.onHomeKey(),e.preventDefault();break;case`End`:this.onEndKey(),e.preventDefault();break;case`ArrowUp`:case`ArrowDown`:e.preventDefault();break;case`Tab`:this.onTabKey()}}onRightKey(){let e=k_(this.itemsContainer()?.nativeElement,`[data-pc-section="thumbnailitem"]`),n=this.findFocusedIndicatorIndex();this.changedFocusedIndicator(n,n+1===e.length?e.length-1:n+1)}onLeftKey(){let e=this.findFocusedIndicatorIndex();this.changedFocusedIndicator(e,e-1<=0?0:e-1)}onHomeKey(){let e=this.findFocusedIndicatorIndex();this.changedFocusedIndicator(e,0)}onEndKey(){let e=k_(this.itemsContainer()?.nativeElement,`[data-pc-section="thumbnailitem"]`),n=this.findFocusedIndicatorIndex();this.changedFocusedIndicator(n,e.length-1)}onTabKey(){let e=this.itemsContainer(),n=[...k_(e?.nativeElement,`[data-pc-section="thumbnailitem"]`)],c=n.findIndex(M=>F_(M,`data-p-active`)===!0),m=xH(e?.nativeElement,`[tabindex="0"]`),C=n.findIndex(M=>M===m?.parentElement);n[C].children[0].tabIndex=`-1`,n[c].children[0].tabIndex=`0`}findFocusedIndicatorIndex(){let e=this.itemsContainer(),n=[...k_(e?.nativeElement,`[data-pc-section="thumbnailitem"]`)],c=xH(e?.nativeElement,`[data-pc-section="thumbnailitem"] > [tabindex="0"]`);return n.findIndex(m=>m===c?.parentElement)}changedFocusedIndicator(e,n){let c=k_(this.itemsContainer()?.nativeElement,`[data-pc-section="thumbnailitem"]`);c[e].children[0].tabIndex=`-1`,c[n].children[0].tabIndex=`0`,c[n].children[0].focus()}step(e){let n=this.totalShiftedItems+e;if(e<0&&-1*n+this.d_numVisible>this.value().length-1?n=this.d_numVisible-this.value().length:e>0&&n>0&&(n=0),this.circular()){let m=this.value();e<0&&m.length-1===this._activeIndex?n=0:e>0&&this._activeIndex===0&&(n=this.d_numVisible-m.length)}let c=this.itemsContainer();c&&(this.document.body.setAttribute(`data-p-items-hidden`,`false`),!this.$unstyled()&&Uy(c.nativeElement,`p-items-hidden`),c.nativeElement.style.transform=this.isVertical()?`translate3d(0, ${n*(100/this.d_numVisible)}%, 0)`:`translate3d(${n*(100/this.d_numVisible)}%, 0, 0)`,c.nativeElement.style.transition=`transform 500ms ease 0s`),this.totalShiftedItems=n}stopTheSlideShow(){this.slideShowActive()&&this.stopSlideShow&&this.stopSlideShow.emit(void 0)}changePageOnTouch(e,n){n<0?this.navForward(e):this.navBackward(e)}getTotalPageNumber(){return this.value().length>this.d_numVisible?this.value().length-this.d_numVisible+1:0}getMedianItemIndex(){let e=Math.floor(this.d_numVisible/2);return this.d_numVisible%2?e:e-1}onTransitionEnd(){let e=this.itemsContainer();e&&e.nativeElement&&(this.document.body.setAttribute(`data-p-items-hidden`,`true`),!this.$unstyled()&&Hy(e.nativeElement,`p-items-hidden`),e.nativeElement.style.transition=``)}onTouchEnd(e){let n=e.changedTouches[0];this.isVertical()?this.changePageOnTouch(e,n.pageY-this.startPos.y):this.changePageOnTouch(e,n.pageX-this.startPos.x)}onTouchMove(e){e.cancelable&&e.preventDefault()}onTouchStart(e){let n=e.changedTouches[0];this.startPos={x:n.pageX,y:n.pageY}}isNavBackwardDisabled(){return!this.circular()&&this._activeIndex===0||this.value().length<=this.d_numVisible}isNavForwardDisabled(){let e=this.value();return!this.circular()&&this._activeIndex===e.length-1||e.length<=this.d_numVisible}firstItemAciveIndex(){return this.totalShiftedItems*-1}lastItemActiveIndex(){return this.firstItemAciveIndex()+this.d_numVisible-1}isItemActive(e){return this.firstItemAciveIndex()<=e&&this.lastItemActiveIndex()>=e}bindDocumentListeners(){if(fH(this.platformId)){let e=this.document.defaultView||`window`;this.documentResizeListener=this.renderer.listen(e,`resize`,()=>{this.calculatePosition()})}}unbindDocumentListeners(){this.documentResizeListener&&(this.documentResizeListener(),this.documentResizeListener=null)}onDestroy(){this.responsiveOptions()&&this.unbindDocumentListeners(),this.thumbnailsStyle&&this.thumbnailsStyle.parentNode?.removeChild(this.thumbnailsStyle)}ariaPrevButtonLabel(){return this.galleria.config.translation.aria?this.galleria.config.translation.aria.prevPageLabel:void 0}ariaNextButtonLabel(){return this.galleria.config.translation.aria?this.galleria.config.translation.aria.nextPageLabel:void 0}ariaPageLabel(e){return this.galleria.config.translation.aria?this.galleria.config.translation.aria.pageLabel?.replace(/{page}/g,e):void 0}static ɵfac=function(n){return new(n||o)};static ɵcmp=(function(){let e=[`itemsContainer`],n=i=>({height:i}),c=(i,l)=>({index:i,activeIndex:l});function m(i,l){if(i&1&&(rp(),Rm(0,`svg`,10)),i&2){let t=ES(3);$S(t.cx(`thumbnailPrevIcon`)),Om(`pBind`,t.ptm(`thumbnailPrevIcon`))}}function C(i,l){if(i&1&&(rp(),Rm(0,`svg`,11)),i&2){let t=ES(3);$S(t.cx(`thumbnailPrevIcon`)),Om(`pBind`,t.ptm(`thumbnailPrevIcon`))}}function M(i,l){if(i&1&&(aS(0,m,1,3,`svg`,8),aS(1,C,1,3,`svg`,9)),i&2){let t=ES(2);lS(t.isVertical()?-1:0),tb(),lS(t.isVertical()?1:-1)}}function A(i,l){}function z(i,l){i&1&&Tm(0,A,0,0,`ng-template`)}function Q(i,l){if(i&1){let t=DS();Zs(0,`button`,6),jm(`click`,function(d){Uf(t);let B=ES();return Wf(B.navBackward(d))}),aS(1,M,2,2),Tm(2,z,1,0,null,7),Fu()}if(i&2){let t=ES();$S(t.cx(`thumbnailPrevButton`)),Om(`pBind`,t.ptm(`thumbnailPrevButton`)),xm(`aria-label`,t.ariaPrevButtonLabel()),tb(),lS(!t.galleria.previousThumbnailIconTemplate&&!t.galleria._previousThumbnailIconTemplate()?1:-1),tb(),Om(`ngTemplateOutlet`,t.galleria.previousThumbnailIconTemplate||t.galleria._previousThumbnailIconTemplate())}}function K(i,l){if(i&1){let t=DS();Zs(0,`div`,12),jm(`keydown`,function(d){let B=Uf(t).$index,mt=ES();return Wf(mt.onThumbnailKeydown(d,B))}),Zs(1,`div`,13),jm(`click`,function(){let d=Uf(t).$index,B=ES();return Wf(B.onItemClick(d))})(`touchend`,function(){let d=Uf(t).$index,B=ES();return Wf(B.onItemClick(d))})(`keydown.enter`,function(){let d=Uf(t).$index,B=ES();return Wf(B.onItemClick(d))}),Rm(2,`div`,14),Fu()()}if(i&2){let t=l.$implicit,u=l.$index,d=ES();$S(d.cx(`thumbnailItem`,aT(16,c,u,d._activeIndex))),Om(`pBind`,d.ptm(`thumbnailItem`)),xm(`aria-selected`,d._activeIndex===u)(`aria-controls`,d.containerId()+`_item_`+u)(`data-p-active`,d._activeIndex===u),tb(),$S(d.cx(`thumbnail`)),Om(`pBind`,d.ptm(`thumbnail`)),xm(`tabindex`,d._activeIndex===u?0:-1)(`aria-current`,d._activeIndex===u?`page`:void 0)(`aria-label`,d.ariaPageLabel(u+1)),tb(),Om(`pBind`,d.ptm(`thumbnailItem`))(`item`,t)(`templates`,d.templates())(`unstyled`,d.unstyled())}}function j(i,l){if(i&1&&(rp(),Rm(0,`svg`,17)),i&2){let t=ES(3);$S(t.cx(`thumbnailNextIcon`)),Om(`pBind`,t.ptm(`thumbnailNextIcon`))}}function b(i,l){if(i&1&&(rp(),Rm(0,`svg`,18)),i&2){let t=ES(3);$S(t.cx(`thumbnailNextIcon`)),Om(`pBind`,t.ptm(`thumbnailNextIcon`))}}function T(i,l){if(i&1&&(aS(0,j,1,3,`svg`,15),aS(1,b,1,3,`svg`,16)),i&2){let t=ES(2);lS(t.isVertical()?-1:0),tb(),lS(t.isVertical()?1:-1)}}function a(i,l){}function p(i,l){i&1&&Tm(0,a,0,0,`ng-template`)}function v(i,l){if(i&1){let t=DS();Zs(0,`button`,6),jm(`click`,function(d){Uf(t);let B=ES();return Wf(B.navForward(d))}),aS(1,T,2,2),Tm(2,p,1,0,null,7),Fu()}if(i&2){let t=ES();$S(t.cx(`thumbnailNextButton`)),Om(`pBind`,t.ptm(`thumbnailNextButton`)),xm(`aria-label`,t.ariaNextButtonLabel()),tb(),lS(!t.galleria.nextThumbnailIconTemplate&&!t.galleria._nextThumbnailIconTemplate()?1:-1),tb(),Om(`ngTemplateOutlet`,t.galleria.nextThumbnailIconTemplate||t.galleria._nextThumbnailIconTemplate())}}return ca({type:o,selectors:[[`div`,`pGalleriaThumbnails`,``]],viewQuery:function(l,t){l&1&&Um(t.itemsContainer,e,5),l&2&&SS()},hostVars:2,hostBindings:function(l,t){l&2&&$S(t.cx(`thumbnails`))},inputs:{containerId:[1,`containerId`],value:[1,`value`],isVertical:[1,`isVertical`],slideShowActive:[1,`slideShowActive`],circular:[1,`circular`],responsiveOptions:[1,`responsiveOptions`],contentHeight:[1,`contentHeight`],showThumbnailNavigators:[1,`showThumbnailNavigators`],templates:[1,`templates`],numVisible:[1,`numVisible`],activeIndex:[1,`activeIndex`]},outputs:{onActiveIndexChange:`onActiveIndexChange`,stopSlideShow:`stopSlideShow`},features:[Hu([R]),Vw([q]),wm],decls:8,vars:14,consts:[[`itemsContainer`,``],[3,`pBind`],[`type`,`button`,`pRipple`,``,`data-pc-group-section`,`thumbnailnavigator`,3,`pBind`,`class`],[3,`pBind`,`ngStyle`],[`role`,`tablist`,3,`transitionend`,`touchstart`,`touchmove`,`pBind`],[3,`pBind`,`class`],[`type`,`button`,`pRipple`,``,`data-pc-group-section`,`thumbnailnavigator`,3,`click`,`pBind`],[4,`ngTemplateOutlet`],[`data-p-icon`,`chevron-left`,3,`pBind`,`class`],[`data-p-icon`,`chevron-up`,3,`pBind`,`class`],[`data-p-icon`,`chevron-left`,3,`pBind`],[`data-p-icon`,`chevron-up`,3,`pBind`],[3,`keydown`,`pBind`],[3,`click`,`touchend`,`keydown.enter`,`pBind`],[`pGalleriaItemSlot`,``,`type`,`thumbnail`,3,`pBind`,`item`,`templates`,`unstyled`],[`data-p-icon`,`chevron-right`,3,`pBind`,`class`],[`data-p-icon`,`chevron-down`,3,`pBind`,`class`],[`data-p-icon`,`chevron-right`,3,`pBind`],[`data-p-icon`,`chevron-down`,3,`pBind`]],template:function(l,t){l&1&&(Zs(0,`div`,1),aS(1,Q,3,6,`button`,2),Zs(2,`div`,3)(3,`div`,4,0),jm(`transitionend`,function(){return t.onTransitionEnd()})(`touchstart`,function(d){return t.onTouchStart(d)})(`touchmove`,function(d){return t.onTouchMove(d)}),fS(5,K,3,19,`div`,5,dS),Fu()(),aS(7,v,3,6,`button`,2),Fu()),l&2&&($S(t.cx(`thumbnailContent`)),Om(`pBind`,t.ptm(`thumbnailContent`)),tb(),lS(t.showThumbnailNavigators()?1:-1),tb(),$S(t.cx(`thumbnailsViewport`)),Om(`pBind`,t.ptm(`thumbnailsViewport`))(`ngStyle`,sT(12,n,t.isVertical()?t.contentHeight():``)),tb(),$S(t.cx(`thumbnailItems`)),Om(`pBind`,t.ptm(`thumbnailItems`)),tb(2),pS(t.value()),tb(2),lS(t.showThumbnailNavigators()?7:-1))},dependencies:[q,X,d$1,u,y_,m_,Ve,m$1,m$2],encapsulation:2})})()}return o})();var zt=(()=>{class o{static ɵfac=function(n){return new(n||o)};static ɵmod=$o({type:o});static ɵinj=Xn({imports:[nd,x2,d,m$1,u,m$2,d$1,F,at,ae,dt,ut,pt,nd,x2]})}return o})();export{zt as n,ae as t};