import{t as u}from"./chunk-BuZvY7sb.js";import{$n as RD,$r as aT,Aa as xm,Ar as W,Bt as A2,Ca as wB,Cr as V,Da as x2,Ea as wm,Fa as zo,Gi as ma,Gn as PD,Ht as AU,Ir as Xn,It as $m,K as X,Kr as Zs,Lt as $o,Mi as jm,Nr as Wf,Oa as xH,Oi as iT,Pt as $S,Qr as aS,Ri as l2,Rr as YH,Si as g,St as ps,Ta as wS,Tr as VS,Un as Om,Ur as ZT,Vn as OH,Vr as Yt,Wi as m_,Wn as P,X as ne,Xi as pS,Y as k,Yn as QS,Yt as Bm,Zr as a2,Zt as CB,_i as fS,aa as ry,ai as bS,br as Um,bt as Ht,cr as Sh,ct as F,da as tb,en as D,fi as dS,gi as fH,gn as Hu,gt as m,hn as Hm,hr as U,ia as rp,ii as bB,in as ES,ja as y_,ki as ie,kr as Vw,li as ca,ln as Fm,lt as q,mi as da,mn as Hi,mr as Tm,nn as DS,nr as Rr,on as Et,or as SS,ot as dt,pn as He,qi as nd,rn as EB,sa as se,st as pt,ti as av,tr as Rm,ui as ce,un as Fu,ur as T,wi as hM,wn as KI,wt as ys,xn as Jh,xr as Ut,ya as uo,yi as fa,yr as Uf,zi as lS,zr as YT,zt as $u}from"./main-LIKQR2UW.js";import{t as m$1}from"./chunk-CyLBbvwc.js";import{t as m$2}from"./chunk-DFRFjxA2.js";var Mt=`
    .p-menubar {
        display: flex;
        align-items: center;
        background: dt('menubar.background');
        border: 1px solid dt('menubar.border.color');
        border-radius: dt('menubar.border.radius');
        color: dt('menubar.color');
        padding: dt('menubar.padding');
        gap: dt('menubar.gap');
    }

    .p-menubar-start,
    .p-megamenu-end {
        display: flex;
        align-items: center;
    }

    .p-menubar-root-list,
    .p-menubar-submenu {
        display: flex;
        margin: 0;
        padding: 0;
        list-style: none;
        outline: 0 none;
    }

    .p-menubar-root-list {
        align-items: center;
        flex-wrap: wrap;
        gap: dt('menubar.gap');
    }

    .p-menubar-root-list > .p-menubar-item > .p-menubar-item-content {
        border-radius: dt('menubar.base.item.border.radius');
    }

    .p-menubar-root-list > .p-menubar-item > .p-menubar-item-content > .p-menubar-item-link {
        padding: dt('menubar.base.item.padding');
    }

    .p-menubar-item-content {
        transition:
            background dt('menubar.transition.duration'),
            color dt('menubar.transition.duration');
        border-radius: dt('menubar.item.border.radius');
        color: dt('menubar.item.color');
    }

    .p-menubar-item-link {
        cursor: pointer;
        display: flex;
        align-items: center;
        text-decoration: none;
        overflow: hidden;
        position: relative;
        color: inherit;
        padding: dt('menubar.item.padding');
        gap: dt('menubar.item.gap');
        user-select: none;
        outline: 0 none;
    }

    .p-menubar-item-label {
        line-height: 1;
    }

    .p-menubar-item-icon {
        color: dt('menubar.item.icon.color');
    }

    .p-menubar-submenu-icon {
        color: dt('menubar.submenu.icon.color');
        margin-left: auto;
        font-size: dt('menubar.submenu.icon.size');
        width: dt('menubar.submenu.icon.size');
        height: dt('menubar.submenu.icon.size');
    }

    .p-menubar-submenu .p-menubar-submenu-icon:dir(rtl) {
        margin-left: 0;
        margin-right: auto;
    }

    .p-menubar-item.p-focus > .p-menubar-item-content {
        color: dt('menubar.item.focus.color');
        background: dt('menubar.item.focus.background');
    }

    .p-menubar-item.p-focus > .p-menubar-item-content .p-menubar-item-icon {
        color: dt('menubar.item.icon.focus.color');
    }

    .p-menubar-item.p-focus > .p-menubar-item-content .p-menubar-submenu-icon {
        color: dt('menubar.submenu.icon.focus.color');
    }

    .p-menubar-item:not(.p-disabled) > .p-menubar-item-content:hover {
        color: dt('menubar.item.focus.color');
        background: dt('menubar.item.focus.background');
    }

    .p-menubar-item:not(.p-disabled) > .p-menubar-item-content:hover .p-menubar-item-icon {
        color: dt('menubar.item.icon.focus.color');
    }

    .p-menubar-item:not(.p-disabled) > .p-menubar-item-content:hover .p-menubar-submenu-icon {
        color: dt('menubar.submenu.icon.focus.color');
    }

    .p-menubar-item-active > .p-menubar-item-content {
        color: dt('menubar.item.active.color');
        background: dt('menubar.item.active.background');
    }

    .p-menubar-item-active > .p-menubar-item-content .p-menubar-item-icon {
        color: dt('menubar.item.icon.active.color');
    }

    .p-menubar-item-active > .p-menubar-item-content .p-menubar-submenu-icon {
        color: dt('menubar.submenu.icon.active.color');
    }

    .p-menubar-submenu {
        display: none;
        position: absolute;
        min-width: 12.5rem;
        z-index: 1;
        background: dt('menubar.submenu.background');
        border: 1px solid dt('menubar.submenu.border.color');
        border-radius: dt('menubar.submenu.border.radius');
        box-shadow: dt('menubar.submenu.shadow');
        color: dt('menubar.submenu.color');
        flex-direction: column;
        padding: dt('menubar.submenu.padding');
        gap: dt('menubar.submenu.gap');
    }

    .p-menubar-submenu .p-menubar-separator {
        border-block-start: 1px solid dt('menubar.separator.border.color');
    }

    .p-menubar-submenu .p-menubar-item {
        position: relative;
    }

    .p-menubar-submenu > .p-menubar-item-active > .p-menubar-submenu {
        display: block;
        left: 100%;
        top: 0;
    }

    .p-menubar-end {
        margin-left: auto;
        align-self: center;
    }

    .p-menubar-end:dir(rtl) {
        margin-left: 0;
        margin-right: auto;
    }

    .p-menubar-button {
        display: none;
        justify-content: center;
        align-items: center;
        cursor: pointer;
        width: dt('menubar.mobile.button.size');
        height: dt('menubar.mobile.button.size');
        position: relative;
        color: dt('menubar.mobile.button.color');
        border: 0 none;
        background: transparent;
        border-radius: dt('menubar.mobile.button.border.radius');
        transition:
            background dt('menubar.transition.duration'),
            color dt('menubar.transition.duration'),
            outline-color dt('menubar.transition.duration');
        outline-color: transparent;
    }

    .p-menubar-button:hover {
        color: dt('menubar.mobile.button.hover.color');
        background: dt('menubar.mobile.button.hover.background');
    }

    .p-menubar-button:focus-visible {
        box-shadow: dt('menubar.mobile.button.focus.ring.shadow');
        outline: dt('menubar.mobile.button.focus.ring.width') dt('menubar.mobile.button.focus.ring.style') dt('menubar.mobile.button.focus.ring.color');
        outline-offset: dt('menubar.mobile.button.focus.ring.offset');
    }

    .p-menubar-mobile {
        position: relative;
    }

    .p-menubar-mobile .p-menubar-button {
        display: flex;
    }

    .p-menubar-mobile .p-menubar-root-list {
        position: absolute;
        display: none;
        width: 100%;
        flex-direction: column;
        top: 100%;
        left: 0;
        z-index: 1;
        padding: dt('menubar.submenu.padding');
        background: dt('menubar.submenu.background');
        border: 1px solid dt('menubar.submenu.border.color');
        box-shadow: dt('menubar.submenu.shadow');
        border-radius: dt('menubar.submenu.border.radius');
        gap: dt('menubar.submenu.gap');
    }

    .p-menubar-mobile .p-menubar-root-list:dir(rtl) {
        left: auto;
        right: 0;
    }

    .p-menubar-mobile .p-menubar-root-list > .p-menubar-item > .p-menubar-item-content > .p-menubar-item-link {
        padding: dt('menubar.item.padding');
    }

    .p-menubar-mobile-active .p-menubar-root-list {
        display: flex;
    }

    .p-menubar-mobile .p-menubar-root-list .p-menubar-item {
        width: 100%;
        position: static;
    }

    .p-menubar-mobile .p-menubar-root-list .p-menubar-separator {
        border-block-start: 1px solid dt('menubar.separator.border.color');
    }

    .p-menubar-mobile .p-menubar-root-list > .p-menubar-item > .p-menubar-item-content .p-menubar-submenu-icon {
        margin-left: auto;
        transition: transform 0.2s;
    }

    .p-menubar-mobile .p-menubar-root-list > .p-menubar-item > .p-menubar-item-content .p-menubar-submenu-icon:dir(rtl),
    .p-menubar-mobile .p-menubar-submenu-icon:dir(rtl) {
        margin-left: 0;
        margin-right: auto;
    }

    .p-menubar-mobile .p-menubar-root-list > .p-menubar-item-active > .p-menubar-item-content .p-menubar-submenu-icon {
        transform: rotate(-180deg);
    }

    .p-menubar-mobile .p-menubar-submenu .p-menubar-submenu-icon {
        transition: transform 0.2s;
        transform: rotate(90deg);
    }

    .p-menubar-mobile .p-menubar-item-active > .p-menubar-item-content .p-menubar-submenu-icon {
        transform: rotate(-90deg);
    }

    .p-menubar-mobile .p-menubar-submenu {
        width: 100%;
        position: static;
        box-shadow: none;
        border: 0 none;
        padding-inline-start: dt('menubar.submenu.mobile.indent');
        padding-inline-end: 0;
    }
`;var $t={submenu:({instance:l,processedItem:G})=>({display:l.isItemActive(G)?`flex`:`none`})};var Nt={root:({instance:l})=>[`p-menubar p-component`,{"p-menubar-mobile":l.queryMatches(),"p-menubar-mobile-active":l.mobileActive}],start:`p-menubar-start`,button:`p-menubar-button`,rootList:`p-menubar-root-list`,item:({instance:l,processedItem:G})=>[`p-menubar-item`,{"p-menubar-item-active":l.isItemActive(G),"p-focus":l.isItemFocused(G),"p-disabled":l.isItemDisabled(G)}],itemContent:`p-menubar-item-content`,itemLink:`p-menubar-item-link`,itemIcon:`p-menubar-item-icon`,itemLabel:`p-menubar-item-label`,submenuIcon:`p-menubar-submenu-icon`,submenu:`p-menubar-submenu`,separator:`p-menubar-separator`,end:`p-menubar-end`};var Fe=(()=>{class l extends Rr{name=`menubar`;style=Mt;classes=Nt;inlineStyles=$t;static ɵfac=(()=>{let e;return function(r){return(e||(e=Sh(l)))(r||l)}})();static ɵprov=P({token:l,factory:l.ɵfac})}return l})();var Pt=new T(`MENUBAR_INSTANCE`);var Ee=(()=>{class l{autoHide;autoHideDelay;mouseLeaves=new W;mouseLeft$=this.mouseLeaves.pipe(PD(()=>RD(this.autoHideDelay)),Hi(e=>this.autoHide&&e));static ɵfac=function(i){return new(i||l)};static ɵprov=P({token:l,factory:l.ɵfac})}return l})();var Vt=(()=>{class l extends AU{items=Yt();itemTemplate=Yt();root=Yt(!1,{transform:YT});autoZIndex=Yt(!0,{transform:YT});baseZIndex=Yt(0,{transform:ZT});mobileActive=Yt(void 0,{transform:YT});autoDisplay=Yt(void 0,{transform:YT});menuId=Yt();ariaLabel=Yt();ariaLabelledBy=Yt();level=Yt(0,{transform:ZT});focusedItemId=Yt();activeItemPath=Yt();inlineStyles=Yt();submenuiconTemplate=Yt();itemClick=EB();itemMouseEnter=EB();menuFocus=EB();menuBlur=EB();menuKeydown=EB();mouseLeaveSubscriber;menubarService=g(Ee);_componentStyle=g(Fe);hostName=`Menubar`;onInit(){this.mouseLeaveSubscriber=this.menubarService.mouseLeft$.subscribe(()=>{this.cd.markForCheck()})}onItemClick(e,i){this.getItemProp(i,`command`,{originalEvent:e,item:i.item}),this.itemClick.emit({originalEvent:e,processedItem:i,isFocus:!0})}getItemProp(e,i,r=null){return e&&e.item?ce(e.item[i],r):void 0}getItemId(e){return e.item&&e.item?.id?e.item.id:`${this.menuId()}_${e.key}`}getItemLabelId(e){return`${this.menuId()}_${e.key}_label`}getItemLabel(e){return this.getItemProp(e,`label`)}isItemVisible(e){return this.getItemProp(e,`visible`)!==!1}isItemActive(e){let i=this.activeItemPath();return i?i.some(r=>r.key===e.key):!1}isItemDisabled(e){return this.getItemProp(e,`disabled`)}isItemFocused(e){return this.focusedItemId()===this.getItemId(e)}isItemGroup(e){return V(e.items)}getAriaSetSize(){return this.items()?.filter(e=>this.isItemVisible(e)&&!this.getItemProp(e,`separator`)).length}getAriaPosInset(e){return e-(this.items()?.slice(0,e).filter(i=>this.isItemVisible(i)&&this.getItemProp(i,`separator`)).length||0)+1}onItemMouseEnter(e){if(this.autoDisplay()){let{event:i,processedItem:r}=e;this.itemMouseEnter.emit({originalEvent:i,processedItem:r})}}getPTOptions(e,i,r){return this.ptm(r,{context:{item:e.item,index:i,active:this.isItemActive(e),focused:this.isItemFocused(e),disabled:this.isItemDisabled(e),level:this.level()}})}onDestroy(){this.mouseLeaveSubscriber?.unsubscribe()}static ɵfac=(()=>{let e;return function(r){return(e||(e=Sh(l)))(r||l)}})();static ɵcmp=(function(){let e=(a,d)=>({instance:a,processedItem:d}),i=()=>({exact:!1}),r=(a,d)=>({$implicit:a,root:d});function c(a,d){if(a&1&&Rm(0,`li`,3),a&2){let o=ES().$implicit,n=ES();VS(n.getItemProp(o,`style`)),$S(n.cn(n.cx(`separator`),o?.styleClass)),Om(`pBind`,n.ptm(`separator`)),xm(`id`,n.getItemId(o))}}function I(a,d){if(a&1&&Rm(0,`span`,14),a&2){let o=ES(4),n=o.$implicit,u=o.$index,t=ES();$S(t.cn(t.cx(`itemIcon`),t.getItemProp(n,`icon`),t.getItemProp(n,`iconClass`))),Om(`ngStyle`,t.getItemProp(n,`iconStyle`))(`pBind`,t.getPTOptions(n,u,`itemIcon`)),xm(`tabindex`,-1)}}function B(a,d){if(a&1&&(Zs(0,`span`,15),QS(1),Fu()),a&2){let o=ES(4),n=o.$implicit,u=o.$index,t=ES();$S(t.cn(t.cx(`itemLabel`),t.getItemProp(n,`labelClass`))),Om(`ngStyle`,t.getItemProp(n,`labelStyle`))(`id`,t.getItemLabelId(n))(`pBind`,t.getPTOptions(n,u,`itemLabel`)),tb(),$u(` `,t.getItemLabel(n),` `)}}function M(a,d){if(a&1&&Rm(0,`span`,16),a&2){let o=ES(4),n=o.$implicit,u=o.$index,t=ES();$S(t.cn(t.cx(`itemLabel`),t.getItemProp(n,`labelClass`))),Om(`ngStyle`,t.getItemProp(n,`labelStyle`))(`innerHTML`,t.getItemLabel(n),KI)(`id`,t.getItemLabelId(n))(`pBind`,t.getPTOptions(n,u,`itemLabel`))}}function T(a,d){if(a&1&&Rm(0,`p-badge`,17),a&2){let o=ES(4),n=o.$implicit,u=o.$index,t=ES();$S(t.getItemProp(n,`badgeStyleClass`)),Om(`value`,t.getItemProp(n,`badge`))(`pt`,t.getPTOptions(n,u,`pcBadge`))(`unstyled`,t.unstyled())}}function D(a,d){if(a&1&&(rp(),Rm(0,`svg`,21)),a&2){let o=ES(6),n=o.$implicit,u=o.$index,t=ES();$S(t.cx(`submenuIcon`)),Om(`pBind`,t.getPTOptions(n,u,`submenuIcon`))}}function V(a,d){if(a&1&&(rp(),Rm(0,`svg`,22)),a&2){let o=ES(6),n=o.$implicit,u=o.$index,t=ES();$S(t.cx(`submenuIcon`)),Om(`pBind`,t.getPTOptions(n,u,`submenuIcon`))}}function A(a,d){if(a&1&&(aS(0,D,1,3,`svg`,19),aS(1,V,1,3,`svg`,20)),a&2){let o=ES(6);lS(o.root()?0:-1),tb(),lS(o.root()?-1:1)}}function E(a,d){}function R(a,d){a&1&&Tm(0,E,0,0,`ng-template`)}function re(a,d){if(a&1&&(aS(0,A,2,2),Tm(1,R,1,0,null,18)),a&2){let o=ES(5);lS(o.submenuiconTemplate()?-1:0),tb(),Om(`ngTemplateOutlet`,o.submenuiconTemplate())}}function me(a,d){if(a&1&&(Zs(0,`a`,9),aS(1,I,1,5,`span`,10),aS(2,B,2,6,`span`,11)(3,M,1,6,`span`,12),aS(4,T,1,5,`p-badge`,13),aS(5,re,2,2),Fu()),a&2){let o=ES(3),n=o.$implicit,u=o.$index,t=ES();$S(t.cn(t.cx(`itemLink`),t.getItemProp(n,`linkClass`))),Om(`ngStyle`,t.getItemProp(n,`linkStyle`))(`pBind`,t.getPTOptions(n,u,`itemLink`)),xm(`href`,t.getItemProp(n,`url`),Jh)(`data-automationid`,t.getItemProp(n,`automationId`))(`title`,t.getItemProp(n,`title`))(`target`,t.getItemProp(n,`target`))(`tabindex`,-1),tb(),lS(t.getItemProp(n,`icon`)?1:-1),tb(),lS(t.getItemProp(n,`escape`)?2:3),tb(2),lS(t.getItemProp(n,`badge`)?4:-1),tb(),lS(t.isItemGroup(n)?5:-1)}}function le(a,d){if(a&1&&Rm(0,`span`,14),a&2){let o=ES(4),n=o.$implicit,u=o.$index,t=ES();$S(t.cn(t.cx(`itemIcon`),t.getItemProp(n,`icon`),t.getItemProp(n,`iconClass`))),Om(`ngStyle`,t.getItemProp(n,`iconStyle`))(`pBind`,t.getPTOptions(n,u,`itemIcon`)),xm(`tabindex`,-1)}}function de(a,d){if(a&1&&(Zs(0,`span`,14),QS(1),Fu()),a&2){let o=ES(4),n=o.$implicit,u=o.$index,t=ES();$S(t.cn(t.cx(`itemLabel`),t.getItemProp(n,`labelClass`))),Om(`ngStyle`,t.getItemProp(n,`labelStyle`))(`pBind`,t.getPTOptions(n,u,`itemLabel`)),tb(),ry(t.getItemLabel(n))}}function g(a,d){if(a&1&&Rm(0,`span`,25),a&2){let o=ES(4),n=o.$implicit,u=o.$index,t=ES();$S(t.cn(t.cx(`itemLabel`),t.getItemProp(n,`labelClass`))),Om(`ngStyle`,t.getItemProp(n,`labelStyle`))(`innerHTML`,t.getItemLabel(n),KI)(`pBind`,t.getPTOptions(n,u,`itemLabel`))}}function y(a,d){if(a&1&&Rm(0,`p-badge`,17),a&2){let o=ES(4),n=o.$implicit,u=o.$index,t=ES();$S(t.getItemProp(n,`badgeStyleClass`)),Om(`value`,t.getItemProp(n,`badge`))(`pt`,t.getPTOptions(n,u,`pcBadge`))(`unstyled`,t.unstyled())}}function s(a,d){if(a&1&&(rp(),Rm(0,`svg`,21)),a&2){let o=ES(6),n=o.$implicit,u=o.$index,t=ES();$S(t.cx(`submenuIcon`)),Om(`pBind`,t.getPTOptions(n,u,`submenuIcon`))}}function v(a,d){if(a&1&&(rp(),Rm(0,`svg`,22)),a&2){let o=ES(6),n=o.$implicit,u=o.$index,t=ES();$S(t.cx(`submenuIcon`)),Om(`pBind`,t.getPTOptions(n,u,`submenuIcon`))}}function C(a,d){if(a&1&&(aS(0,s,1,3,`svg`,19),aS(1,v,1,3,`svg`,20)),a&2){let o=ES(6);lS(o.root()?0:-1),tb(),lS(o.root()?-1:1)}}function U(a,d){}function St(a,d){a&1&&Tm(0,U,0,0,`ng-template`)}function kt(a,d){if(a&1&&(aS(0,C,2,2),Tm(1,St,1,0,null,18)),a&2){let o=ES(5);lS(o.submenuiconTemplate()?-1:0),tb(),Om(`ngTemplateOutlet`,o.submenuiconTemplate())}}function Lt(a,d){if(a&1&&(Zs(0,`a`,23),aS(1,le,1,5,`span`,10),aS(2,de,2,5,`span`,10)(3,g,1,5,`span`,24),aS(4,y,1,5,`p-badge`,13),aS(5,kt,2,2),Fu()),a&2){let o=ES(3),n=o.$implicit,u=o.$index,t=ES();$S(t.cn(t.cx(`itemLink`),t.getItemProp(n,`linkClass`))),Om(`routerLink`,t.getItemProp(n,`routerLink`))(`queryParams`,t.getItemProp(n,`queryParams`))(`routerLinkActive`,`p-menubar-item-link-active`)(`routerLinkActiveOptions`,t.getItemProp(n,`routerLinkActiveOptions`)||iT(22,i))(`target`,t.getItemProp(n,`target`))(`ngStyle`,t.getItemProp(n,`linkStyle`))(`fragment`,t.getItemProp(n,`fragment`))(`queryParamsHandling`,t.getItemProp(n,`queryParamsHandling`))(`preserveFragment`,t.getItemProp(n,`preserveFragment`))(`skipLocationChange`,t.getItemProp(n,`skipLocationChange`))(`replaceUrl`,t.getItemProp(n,`replaceUrl`))(`state`,t.getItemProp(n,`state`))(`pBind`,t.getPTOptions(n,u,`itemLink`)),xm(`data-automationid`,t.getItemProp(n,`automationId`))(`title`,t.getItemProp(n,`title`))(`tabindex`,-1),tb(),lS(t.getItemProp(n,`icon`)?1:-1),tb(),lS(t.getItemProp(n,`escape`)?2:3),tb(2),lS(t.getItemProp(n,`badge`)?4:-1),tb(),lS(t.isItemGroup(n)?5:-1)}}function Bt(a,d){if(a&1&&(aS(0,me,6,13,`a`,7),aS(1,Lt,6,23,`a`,8)),a&2){let o=ES(2).$implicit,n=ES();lS(n.getItemProp(o,`routerLink`)?-1:0),tb(),lS(n.getItemProp(o,`routerLink`)?1:-1)}}function Dt(a,d){}function wt(a,d){a&1&&Tm(0,Dt,0,0,`ng-template`)}function Ft(a,d){if(a&1&&Tm(0,wt,1,0,null,26),a&2){let o=ES(2).$implicit,n=ES();Om(`ngTemplateOutlet`,n.itemTemplate())(`ngTemplateOutletContext`,aT(2,r,o.item,n.root()))}}function Et(a,d){if(a&1){let o=DS();Zs(0,`ul`,27),jm(`itemClick`,function(u){Uf(o);let t=ES(3);return Wf(t.itemClick.emit(u))})(`itemMouseEnter`,function(u){Uf(o);let t=ES(3);return Wf(t.onItemMouseEnter(u))}),Fu()}if(a&2){let o=ES(2).$implicit,n=ES();Om(`itemTemplate`,n.itemTemplate())(`items`,o.items)(`mobileActive`,n.mobileActive())(`autoDisplay`,n.autoDisplay())(`menuId`,n.menuId())(`activeItemPath`,n.activeItemPath())(`focusedItemId`,n.focusedItemId())(`level`,n.level()+1)(`inlineStyles`,n.sx(`submenu`,!0,aT(13,e,n,o)))(`pt`,n.pt())(`pBind`,n.ptm(`submenu`))(`unstyled`,n.unstyled()),xm(`aria-labelledby`,n.getItemLabelId(o))}}function At(a,d){if(a&1){let o=DS();Zs(0,`li`,4,0)(2,`div`,5),jm(`click`,function(u){Uf(o);let t=ES().$implicit,ue=ES();return Wf(ue.onItemClick(u,t))})(`mouseenter`,function(u){Uf(o);let t=ES().$implicit,ue=ES();return Wf(ue.onItemMouseEnter({$event:u,processedItem:t}))}),aS(3,Bt,2,2),aS(4,Ft,1,5),Fu(),aS(5,Et,1,16,`ul`,6),Fu()}if(a&2){let o=ES(),n=o.$implicit,u=o.$index,t=ES();VS(t.getItemProp(n,`style`)),$S(t.cn(t.cx(`item`,aT(23,e,t,n)),t.getItemProp(n,`styleClass`))),Om(`pBind`,t.getPTOptions(n,u,`item`))(`tooltipOptions`,t.getItemProp(n,`tooltipOptions`))(`pTooltipUnstyled`,t.unstyled()),xm(`id`,t.getItemId(n))(`data-p-highlight`,t.isItemActive(n))(`data-p-focused`,t.isItemFocused(n))(`data-p-disabled`,t.isItemDisabled(n))(`aria-label`,t.getItemLabel(n))(`aria-disabled`,t.isItemDisabled(n)||void 0)(`aria-haspopup`,t.isItemGroup(n)&&!t.getItemProp(n,`to`)?`menu`:void 0)(`aria-expanded`,t.isItemGroup(n)?t.isItemActive(n):void 0)(`aria-setsize`,t.getAriaSetSize())(`aria-posinset`,t.getAriaPosInset(u)),tb(2),$S(t.cx(`itemContent`)),Om(`pBind`,t.getPTOptions(n,u,`itemContent`)),tb(),lS(t.itemTemplate()?-1:3),tb(),lS(t.itemTemplate()?4:-1),tb(),lS(t.isItemVisible(n)&&t.isItemGroup(n)?5:-1)}}function Ot(a,d){if(a&1&&(aS(0,c,1,6,`li`,1),aS(1,At,6,26,`li`,2)),a&2){let o=d.$implicit,n=ES();lS(n.isItemVisible(o)&&n.getItemProp(o,`separator`)?0:-1),tb(),lS(n.isItemVisible(o)&&!n.getItemProp(o,`separator`)?1:-1)}}return ca({type:l,selectors:[[`p-menubarSub`],[`p-menubarsub`],[``,`pMenubarSub`,``]],hostVars:7,hostBindings:function(d,o){d&2&&(xm(`id`,o.root()?o.menuId():null)(`aria-activedescendant`,o.focusedItemId())(`role`,`menubar`),VS(o.inlineStyles()),$S(o.level()===0?o.cx(`rootList`):o.cx(`submenu`)))},inputs:{items:[1,`items`],itemTemplate:[1,`itemTemplate`],root:[1,`root`],autoZIndex:[1,`autoZIndex`],baseZIndex:[1,`baseZIndex`],mobileActive:[1,`mobileActive`],autoDisplay:[1,`autoDisplay`],menuId:[1,`menuId`],ariaLabel:[1,`ariaLabel`],ariaLabelledBy:[1,`ariaLabelledBy`],level:[1,`level`],focusedItemId:[1,`focusedItemId`],activeItemPath:[1,`activeItemPath`],inlineStyles:[1,`inlineStyles`],submenuiconTemplate:[1,`submenuiconTemplate`]},outputs:{itemClick:`itemClick`,itemMouseEnter:`itemMouseEnter`,menuFocus:`menuFocus`,menuBlur:`menuBlur`,menuKeydown:`menuKeydown`},features:[wm],decls:2,vars:0,consts:[[`listItem`,``],[`role`,`separator`,3,`style`,`class`,`pBind`],[`role`,`menuitem`,`pTooltip`,``,3,`style`,`class`,`pBind`,`tooltipOptions`,`pTooltipUnstyled`],[`role`,`separator`,3,`pBind`],[`role`,`menuitem`,`pTooltip`,``,3,`pBind`,`tooltipOptions`,`pTooltipUnstyled`],[3,`click`,`mouseenter`,`pBind`],[`pMenubarSub`,``,3,`itemTemplate`,`items`,`mobileActive`,`autoDisplay`,`menuId`,`activeItemPath`,`focusedItemId`,`level`,`inlineStyles`,`pt`,`pBind`,`unstyled`],[`pRipple`,``,3,`class`,`ngStyle`,`pBind`],[`pRipple`,``,3,`routerLink`,`queryParams`,`routerLinkActive`,`routerLinkActiveOptions`,`target`,`class`,`ngStyle`,`fragment`,`queryParamsHandling`,`preserveFragment`,`skipLocationChange`,`replaceUrl`,`state`,`pBind`],[`pRipple`,``,3,`ngStyle`,`pBind`],[3,`class`,`ngStyle`,`pBind`],[3,`class`,`ngStyle`,`id`,`pBind`],[3,`class`,`ngStyle`,`innerHTML`,`id`,`pBind`],[3,`class`,`value`,`pt`,`unstyled`],[3,`ngStyle`,`pBind`],[3,`ngStyle`,`id`,`pBind`],[3,`ngStyle`,`innerHTML`,`id`,`pBind`],[3,`value`,`pt`,`unstyled`],[4,`ngTemplateOutlet`],[`data-p-icon`,`angle-down`,3,`class`,`pBind`],[`data-p-icon`,`angle-right`,3,`class`,`pBind`],[`data-p-icon`,`angle-down`,3,`pBind`],[`data-p-icon`,`angle-right`,3,`pBind`],[`pRipple`,``,3,`routerLink`,`queryParams`,`routerLinkActive`,`routerLinkActiveOptions`,`target`,`ngStyle`,`fragment`,`queryParamsHandling`,`preserveFragment`,`skipLocationChange`,`replaceUrl`,`state`,`pBind`],[3,`class`,`ngStyle`,`innerHTML`,`pBind`],[3,`ngStyle`,`innerHTML`,`pBind`],[4,`ngTemplateOutlet`,`ngTemplateOutletContext`],[`pMenubarSub`,``,3,`itemClick`,`itemMouseEnter`,`itemTemplate`,`items`,`mobileActive`,`autoDisplay`,`menuId`,`activeItemPath`,`focusedItemId`,`level`,`inlineStyles`,`pt`,`pBind`,`unstyled`]],template:function(d,o){d&1&&fS(0,Ot,2,2,null,null,dS),d&2&&pS(o.items())},dependencies:[l,nd,y_,m_,ys,Ht,ps,X,dt,pt,q,m$2,m$1,ne,k,x2,F],encapsulation:2})})()}return l})();var Kt=(()=>{class l extends AU{document=g(ie);platformId=g(uo);el=g(He);renderer=g(Et);cd=g(ma);menubarService=g(Ee);componentName=`Menubar`;$pcMenubar=g(Pt,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=g(q,{self:!0});onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms([`host`,`root`]))}model=Yt();styleClass=Yt();autoZIndex=Yt(!0,{transform:YT});baseZIndex=Yt(0,{transform:ZT});autoDisplay=Yt(!0,{transform:YT});autoHide=Yt(void 0,{transform:YT});breakpoint=Yt(`960px`);autoHideDelay=Yt(100,{transform:ZT});id=Yt();ariaLabel=Yt();ariaLabelledBy=Yt();onFocus=EB();onBlur=EB();menubutton=CB(`menubutton`);rootmenu;mobileActive;matchMediaListener;query;queryMatches=se(!1);outsideClickListener;resizeListener;mouseLeaveSubscriber;dirty=!1;focused=!1;activeItemPath=se([]);number=se(0);focusedItemInfo=se({index:-1,level:0,parentKey:``,item:null});searchValue=``;searchTimeout;_processedItems;_componentStyle=g(Fe);_generatedId;get resolvedId(){return this.id()||(this._generatedId??=av(`pn_id_`))}get visibleItems(){let e=this.activeItemPath().find(i=>i.key===this.focusedItemInfo().parentKey);return e?e.items:this.processedItems}get processedItems(){return(!this._processedItems||!this._processedItems.length)&&(this._processedItems=this.createProcessedItems(this.model()||[])),this._processedItems}get focusedItemId(){let e=this.focusedItemInfo();return e.item&&e.item?.id?e.item.id:e.index!==-1?`${this.resolvedId}${V(e.parentKey)?`_`+e.parentKey:``}_${e.index}`:null}constructor(){super(),Ut(()=>{let e=this.activeItemPath();V(e)?(this.bindOutsideClickListener(),this.bindResizeListener()):(this.unbindOutsideClickListener(),this.unbindResizeListener())}),Ut(()=>{this._processedItems=this.createProcessedItems(this.model()||[])})}onInit(){this.bindMatchMediaListener(),this.menubarService.autoHide=this.autoHide(),this.menubarService.autoHideDelay=this.autoHideDelay(),this.mouseLeaveSubscriber=this.menubarService.mouseLeft$.subscribe(()=>{this.hide()})}startTemplate;endTemplate;itemTemplate=bB(`item`,{descendants:!1});menuIconTemplate=bB(`menuicon`,{descendants:!1});submenuIconTemplate=bB(`submenuicon`,{descendants:!1});templates=wB(A2);_startTemplate;_endTemplate;_itemTemplate;_menuIconTemplate;_submenuIconTemplate;onAfterContentInit(){this.templates()?.forEach(e=>{switch(e.getType()){case`start`:this._startTemplate=e.template;break;case`end`:this._endTemplate=e.template;break;case`menuicon`:this._menuIconTemplate=e.template;break;case`submenuicon`:this._submenuIconTemplate=e.template;break;case`item`:this._itemTemplate=e.template;break;default:this._itemTemplate=e.template}})}createProcessedItems(e,i=0,r={},c=``){let I=[];return e&&e.forEach((B,M)=>{let T=(c!==``?c+`_`:``)+M,D={item:B,index:M,level:i,key:T,parent:r,parentKey:c};D.items=this.createProcessedItems(B.items,i+1,D,T),I.push(D)}),I}bindMatchMediaListener(){if(fH(this.platformId)&&!this.matchMediaListener){let e=window.matchMedia(`(max-width: ${this.breakpoint()})`);this.query=e,this.queryMatches.set(e.matches),this.matchMediaListener=()=>{this.queryMatches.set(e.matches),this.mobileActive=!1,this.cd.markForCheck()},e.addEventListener(`change`,this.matchMediaListener)}}unbindMatchMediaListener(){this.matchMediaListener&&(this.query.removeEventListener(`change`,this.matchMediaListener),this.matchMediaListener=null)}getItemProp(e,i){return e?ce(e[i]):void 0}menuButtonClick(e){this.toggle(e)}menuButtonKeydown(e){(e.code===`Enter`||e.code===`Space`)&&this.menuButtonClick(e)}onItemClick(e){this.dirty=!0;let{originalEvent:i,processedItem:r}=e,c=this.isProcessedItemGroup(r),I=zo(r.parent);if(this.isSelected(r)){let{index:M,key:T,level:D,parentKey:V,item:A}=r;this.activeItemPath.set(this.activeItemPath().filter(E=>T!==E.key&&T.startsWith(E.key))),this.focusedItemInfo.set({index:M,level:D,parentKey:V,item:A}),this.dirty=!I,OH(this.rootmenu?.el.nativeElement)}else if(c)this.onItemChange(e);else{let M=I?r:this.activeItemPath().find(T=>T.parentKey===``);this.hide(i),this.changeFocusedItemIndex(i,M?M.index:-1),this.mobileActive=!1,OH(this.rootmenu?.el.nativeElement)}}onItemMouseEnter(e){YH()?this.onItemChange({event:e,processedItem:e.processedItem,focus:this.autoDisplay},`hover`):this.dirty&&this.onItemChange(e,`hover`)}onMouseLeave(){let e=this.menubarService.autoHide,i=this.menubarService.autoHideDelay;e&&setTimeout(()=>{this.menubarService.mouseLeaves.next(!0)},i)}changeFocusedItemIndex(e,i){let r=this.findVisibleItem(i);if(this.focusedItemInfo().index!==i){let c=this.focusedItemInfo();this.focusedItemInfo.set(U(D({},c),{item:r.item,index:i})),this.scrollInView()}}scrollInView(e=-1){let i=e!==-1?`${this.resolvedId}_${e}`:this.focusedItemId,r=xH(this.rootmenu?.el.nativeElement,`li[id="${i}"]`);r&&r.scrollIntoView&&r.scrollIntoView({block:`nearest`,inline:`nearest`})}onItemChange(e,i){let{processedItem:r,isFocus:c}=e;if(zo(r))return;let{index:I,key:B,level:M,parentKey:T,items:D,item:V$1}=r,A=V(D),E=this.activeItemPath().filter(R=>R.parentKey!==T&&R.parentKey!==B);A&&E.push(r),this.focusedItemInfo.set({index:I,level:M,parentKey:T,item:V$1}),A&&(this.dirty=!0),c&&OH(this.rootmenu?.el.nativeElement),!(i===`hover`&&this.queryMatches())&&this.activeItemPath.set(E)}toggle(e){this.mobileActive?(this.mobileActive=!1,m.clear(this.rootmenu?.el.nativeElement),this.hide()):(this.mobileActive=!0,m.set(`menu`,this.rootmenu?.el.nativeElement,this.config.zIndex.menu),setTimeout(()=>{this.show()},0)),this.bindOutsideClickListener(),e.preventDefault()}hide(e,i){this.mobileActive&&setTimeout(()=>{OH(this.menubutton()?.nativeElement)},0),this.activeItemPath.set([]),this.focusedItemInfo.set({index:-1,level:0,parentKey:``,item:null}),i&&OH(this.rootmenu?.el.nativeElement),this.dirty=!1}show(){let e=this.findVisibleItem(this.findFirstFocusedItemIndex());this.focusedItemInfo.set({index:this.findFirstFocusedItemIndex(),level:0,parentKey:``,item:e?.item}),OH(this.rootmenu?.el.nativeElement)}onMenuMouseDown(){this.dirty=!0}onMenuFocus(e){this.focused=!0;let i=e.relatedTarget;if((!i||!this.el.nativeElement.contains(i))&&this.focusedItemInfo().index===-1&&!this.activeItemPath().length&&!this.dirty){let c=this.findVisibleItem(this.findFirstFocusedItemIndex());this.focusedItemInfo.set({index:this.findFirstFocusedItemIndex(),level:0,parentKey:``,item:c?.item})}this.onFocus.emit(e)}onMenuBlur(e){let i=e.relatedTarget;i&&this.el.nativeElement.contains(i)||setTimeout(()=>{let r=this.document.activeElement;r&&this.el.nativeElement.contains(r)||(this.focused=!1,this.focusedItemInfo.set({index:-1,level:0,parentKey:``,item:null}),this.searchValue=``,this.dirty=!1,this.onBlur.emit(e))})}onKeyDown(e){let i=e.metaKey||e.ctrlKey;switch(e.code){case`ArrowDown`:this.onArrowDownKey(e);break;case`ArrowUp`:this.onArrowUpKey(e);break;case`ArrowLeft`:this.onArrowLeftKey(e);break;case`ArrowRight`:this.onArrowRightKey(e);break;case`Home`:this.onHomeKey(e);break;case`End`:this.onEndKey(e);break;case`Space`:this.onSpaceKey(e);break;case`Enter`:this.onEnterKey(e);break;case`Escape`:this.onEscapeKey(e);break;case`Tab`:this.onTabKey(e);break;case`PageDown`:case`PageUp`:case`Backspace`:case`ShiftLeft`:case`ShiftRight`:break;default:!i&&l2(e.key)&&this.searchItems(e,e.key)}}findVisibleItem(e){return V(this.visibleItems)?this.visibleItems[e]:null}findFirstFocusedItemIndex(){let e=this.findSelectedItemIndex();return e<0?this.findFirstItemIndex():e}findFirstItemIndex(){return this.visibleItems.findIndex(e=>this.isValidItem(e))}findSelectedItemIndex(){return this.visibleItems.findIndex(e=>this.isValidSelectedItem(e))}isProcessedItemGroup(e){return e&&V(e.items)}isSelected(e){return this.activeItemPath().some(i=>i.key===e.key)}isValidSelectedItem(e){return this.isValidItem(e)&&this.isSelected(e)}isValidItem(e){return!!e&&!this.isItemDisabled(e.item)&&!this.isItemSeparator(e.item)}isItemDisabled(e){return this.getItemProp(e,`disabled`)}isItemSeparator(e){return this.getItemProp(e,`separator`)}isItemMatched(e){return this.isValidItem(e)&&this.getProccessedItemLabel(e).toLocaleLowerCase().startsWith(this.searchValue.toLocaleLowerCase())}isProccessedItemGroup(e){return e&&V(e.items)}searchItems(e,i){this.searchValue=(this.searchValue||``)+i;let r=-1,c=!1;return this.focusedItemInfo().index!==-1?(r=this.visibleItems.slice(this.focusedItemInfo().index).findIndex(I=>this.isItemMatched(I)),r=r===-1?this.visibleItems.slice(0,this.focusedItemInfo().index).findIndex(I=>this.isItemMatched(I)):r+this.focusedItemInfo().index):r=this.visibleItems.findIndex(I=>this.isItemMatched(I)),r!==-1&&(c=!0),r===-1&&this.focusedItemInfo().index===-1&&(r=this.findFirstFocusedItemIndex()),r!==-1&&this.changeFocusedItemIndex(e,r),this.searchTimeout&&clearTimeout(this.searchTimeout),this.searchTimeout=setTimeout(()=>{this.searchValue=``,this.searchTimeout=null},500),c}getProccessedItemLabel(e){return e?this.getItemLabel(e.item):void 0}getItemLabel(e){return this.getItemProp(e,`label`)}onArrowDownKey(e){let i=this.visibleItems[this.focusedItemInfo().index];if(i?zo(i.parent):null)this.isProccessedItemGroup(i)&&(this.onItemChange({originalEvent:e,processedItem:i}),this.focusedItemInfo.set({index:-1,parentKey:i.key,item:i.item}),this.onArrowRightKey(e));else{let c=this.focusedItemInfo().index!==-1?this.findNextItemIndex(this.focusedItemInfo().index):this.findFirstFocusedItemIndex();this.changeFocusedItemIndex(e,c),e.preventDefault()}}onArrowRightKey(e){let i=this.visibleItems[this.focusedItemInfo().index];if(i?this.activeItemPath().find(c=>c.key===i.parentKey):null)this.isProccessedItemGroup(i)&&(this.onItemChange({originalEvent:e,processedItem:i}),this.focusedItemInfo.set({index:-1,parentKey:i.key,item:i.item}),this.onArrowDownKey(e));else{let c=this.focusedItemInfo().index!==-1?this.findNextItemIndex(this.focusedItemInfo().index):this.findFirstFocusedItemIndex();this.changeFocusedItemIndex(e,c),e.preventDefault()}}onArrowUpKey(e){let i=this.visibleItems[this.focusedItemInfo().index];if(zo(i.parent)){if(this.isProccessedItemGroup(i)){this.onItemChange({originalEvent:e,processedItem:i}),this.focusedItemInfo.set({index:-1,parentKey:i.key,item:i.item});let I=this.findLastItemIndex();this.changeFocusedItemIndex(e,I)}}else{let c=this.activeItemPath().find(I=>I.key===i.parentKey);if(this.focusedItemInfo().index===0){this.focusedItemInfo.set({index:-1,parentKey:c?c.parentKey:``,item:i.item}),this.searchValue=``,this.onArrowLeftKey(e);let I=this.activeItemPath().filter(B=>B.parentKey!==this.focusedItemInfo().parentKey);this.activeItemPath.set(I)}else{let I=this.focusedItemInfo().index!==-1?this.findPrevItemIndex(this.focusedItemInfo().index):this.findLastFocusedItemIndex();this.changeFocusedItemIndex(e,I)}}e.preventDefault()}onArrowLeftKey(e){let i=this.visibleItems[this.focusedItemInfo().index],r=i?this.activeItemPath().find(c=>c.key===i.parentKey):null;if(r){this.onItemChange({originalEvent:e,processedItem:r});let c=this.activeItemPath().filter(I=>I.parentKey!==this.focusedItemInfo().parentKey);this.activeItemPath.set(c),e.preventDefault()}else{let c=this.focusedItemInfo().index!==-1?this.findPrevItemIndex(this.focusedItemInfo().index):this.findLastFocusedItemIndex();this.changeFocusedItemIndex(e,c),e.preventDefault()}}onHomeKey(e){this.changeFocusedItemIndex(e,this.findFirstItemIndex()),e.preventDefault()}onEndKey(e){this.changeFocusedItemIndex(e,this.findLastItemIndex()),e.preventDefault()}onSpaceKey(e){this.onEnterKey(e)}onEscapeKey(e){this.hide(e,!0),this.focusedItemInfo().index=this.findFirstFocusedItemIndex(),e.preventDefault()}onTabKey(e){if(this.focusedItemInfo().index!==-1){let i=this.visibleItems[this.focusedItemInfo().index];!this.isProccessedItemGroup(i)&&this.onItemChange({originalEvent:e,processedItem:i})}this.hide()}onEnterKey(e){if(this.focusedItemInfo().index!==-1){let i=xH(this.rootmenu?.el.nativeElement,`li[id="${`${this.focusedItemId}`}"]`),r=i&&(xH(i,`[data-pc-section="itemlink"]`)||xH(i,`a,button`));r?r.click():i&&i.click()}e.preventDefault()}findLastFocusedItemIndex(){let e=this.findSelectedItemIndex();return e<0?this.findLastItemIndex():e}findLastItemIndex(){return a2(this.visibleItems,e=>this.isValidItem(e))}findPrevItemIndex(e){let i=e>0?a2(this.visibleItems.slice(0,e),r=>this.isValidItem(r)):-1;return i>-1?i:e}findNextItemIndex(e){let i=e<this.visibleItems.length-1?this.visibleItems.slice(e+1).findIndex(r=>this.isValidItem(r)):-1;return i>-1?i+e+1:e}bindResizeListener(){fH(this.platformId)&&(this.resizeListener||(this.resizeListener=this.renderer.listen(this.document.defaultView,`resize`,e=>{YH()||this.hide(e,!0),this.mobileActive=!1})))}bindOutsideClickListener(){fH(this.platformId)&&(this.outsideClickListener||(this.outsideClickListener=this.renderer.listen(this.document,`click`,e=>{let i=this.rootmenu?.el.nativeElement!==e.target&&!this.rootmenu?.el.nativeElement?.contains(e.target),r=this.menubutton(),c=this.mobileActive&&r?.nativeElement!==e.target&&!r?.nativeElement?.contains(e.target);i&&(c?this.mobileActive=!1:this.hide())})))}unbindOutsideClickListener(){this.outsideClickListener&&(this.outsideClickListener(),this.outsideClickListener=null)}unbindResizeListener(){this.resizeListener&&(this.resizeListener(),this.resizeListener=null)}onDestroy(){this.mouseLeaveSubscriber?.unsubscribe(),this.unbindOutsideClickListener(),this.unbindResizeListener(),this.unbindMatchMediaListener()}static ɵfac=function(i){return new(i||l)};static ɵcmp=(function(){let e=[`item`],i=[`menuicon`],r=[`submenuicon`],c=[`start`],I=[`end`],B=[`menubutton`],M=[`rootmenu`],T=[`*`];function D(g,y){g&1&&Fm(0)}function V(g,y){if(g&1&&(Zs(0,`div`,6),Tm(1,D,1,0,`ng-container`,7),Fu()),g&2){let s=ES();$S(s.cx(`start`)),Om(`pBind`,s.ptm(`start`)),tb(),Om(`ngTemplateOutlet`,s.startTemplate||s._startTemplate)}}function A(g,y){if(g&1&&(rp(),Rm(0,`svg`,9)),g&2){let s=ES(2);Om(`pBind`,s.ptm(`buttonIcon`))}}function E(g,y){}function R(g,y){g&1&&Tm(0,E,0,0,`ng-template`)}function re(g,y){if(g&1){let s=DS();Zs(0,`a`,8,1),jm(`click`,function(C){Uf(s);let U=ES();return Wf(U.menuButtonClick(C))})(`keydown`,function(C){Uf(s);let U=ES();return Wf(U.menuButtonKeydown(C))}),aS(2,A,1,1,`svg`,9),Tm(3,R,1,0,null,7),Fu()}if(g&2){let s=ES();$S(s.cx(`button`)),Om(`pBind`,s.ptm(`button`)),xm(`aria-haspopup`,!!(s.model().length&&s.model().length>0))(`aria-expanded`,s.mobileActive)(`aria-controls`,s.resolvedId)(`aria-label`,s.config.translation.aria.navigation),tb(2),lS(!s.menuIconTemplate()&&!s._menuIconTemplate?2:-1),tb(),Om(`ngTemplateOutlet`,s.menuIconTemplate()||s._menuIconTemplate)}}function me(g,y){g&1&&Fm(0)}function le(g,y){if(g&1&&(Zs(0,`div`,6),Tm(1,me,1,0,`ng-container`,7),Fu()),g&2){let s=ES();$S(s.cx(`end`)),Om(`pBind`,s.ptm(`end`)),tb(),Om(`ngTemplateOutlet`,s.endTemplate||s._endTemplate)}}function de(g,y){if(g&1&&(Zs(0,`div`),fa(1),Fu()),g&2){let s=ES();$S(s.cx(`end`))}}return ca({type:l,selectors:[[`p-menubar`]],contentQueries:function(y,s,v){if(y&1&&(Hm(v,s.itemTemplate,e,4)(v,s.menuIconTemplate,i,4)(v,s.submenuIconTemplate,r,4)(v,s.templates,A2,4),Bm(v,c,4)(v,I,4)),y&2){SS(4);let C;bS(C=wS())&&(s.startTemplate=C.first),bS(C=wS())&&(s.endTemplate=C.first)}},viewQuery:function(y,s){if(y&1&&(Um(s.menubutton,B,5),$m(M,5)),y&2){SS();let v;bS(v=wS())&&(s.rootmenu=v.first)}},hostVars:2,hostBindings:function(y,s){y&2&&$S(s.cn(s.cx(`root`),s.styleClass()))},inputs:{model:[1,`model`],styleClass:[1,`styleClass`],autoZIndex:[1,`autoZIndex`],baseZIndex:[1,`baseZIndex`],autoDisplay:[1,`autoDisplay`],autoHide:[1,`autoHide`],breakpoint:[1,`breakpoint`],autoHideDelay:[1,`autoHideDelay`],id:[1,`id`],ariaLabel:[1,`ariaLabel`],ariaLabelledBy:[1,`ariaLabelledBy`]},outputs:{onFocus:`onFocus`,onBlur:`onBlur`},features:[Hu([Ee,Fe,{provide:Pt,useExisting:l},{provide:hM,useExisting:l}]),Vw([q]),wm],ngContentSelectors:T,decls:6,vars:19,consts:[[`rootmenu`,``],[`menubutton`,``],[3,`class`,`pBind`],[`tabindex`,`0`,`role`,`button`,3,`class`,`pBind`],[`pMenubarSub`,``,`tabindex`,`0`,3,`itemClick`,`mousedown`,`focus`,`blur`,`keydown`,`itemMouseEnter`,`mouseleave`,`items`,`itemTemplate`,`menuId`,`root`,`baseZIndex`,`autoZIndex`,`mobileActive`,`autoDisplay`,`focusedItemId`,`submenuiconTemplate`,`activeItemPath`,`pt`,`pBind`,`unstyled`],[3,`class`],[3,`pBind`],[4,`ngTemplateOutlet`],[`tabindex`,`0`,`role`,`button`,3,`click`,`keydown`,`pBind`],[`data-p-icon`,`bars`,3,`pBind`]],template:function(y,s){y&1&&(da(),aS(0,V,2,4,`div`,2),aS(1,re,4,9,`a`,3),Zs(2,`ul`,4,0),jm(`itemClick`,function(C){return s.onItemClick(C)})(`mousedown`,function(){return s.onMenuMouseDown()})(`focus`,function(C){return s.onMenuFocus(C)})(`blur`,function(C){return s.onMenuBlur(C)})(`keydown`,function(C){return s.onKeyDown(C)})(`itemMouseEnter`,function(C){return s.onItemMouseEnter(C)})(`mouseleave`,function(){return s.onMouseLeave()}),Fu(),aS(4,le,2,4,`div`,2)(5,de,2,2,`div`,5)),y&2&&(lS(s.startTemplate||s._startTemplate?0:-1),tb(),lS(s.model()&&s.model().length>0?1:-1),tb(),Om(`items`,s.processedItems)(`itemTemplate`,s.itemTemplate())(`menuId`,s.resolvedId)(`root`,!0)(`baseZIndex`,s.baseZIndex())(`autoZIndex`,s.autoZIndex())(`mobileActive`,s.mobileActive)(`autoDisplay`,s.autoDisplay())(`focusedItemId`,s.focused?s.focusedItemId:void 0)(`submenuiconTemplate`,s.submenuIconTemplate()||s._submenuIconTemplate)(`activeItemPath`,s.activeItemPath())(`pt`,s.pt())(`pBind`,s.ptm(`rootList`))(`unstyled`,s.unstyled()),xm(`aria-label`,s.ariaLabel())(`aria-labelledby`,s.ariaLabelledBy()),tb(2),lS(s.endTemplate||s._endTemplate?4:5))},dependencies:[nd,y_,ys,Vt,dt,q,u,ne,x2,F],encapsulation:2})})()}return l})();var Mn=(()=>{class l{static ɵfac=function(i){return new(i||l)};static ɵmod=$o({type:l});static ɵinj=Xn({imports:[Kt,x2,x2]})}return l})();export{Mn as n,Kt as t};