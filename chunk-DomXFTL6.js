import{t as u}from"./chunk-BuZvY7sb.js";import{Aa as xm,Br as Ym,Bt as A2,Ca as wB,Cr as V,Da as x2,Ea as wm,En as Ki,Fa as zo,Gt as Am,Ht as AU,Ir as Xn,K as X,Kr as Zs,Lt as $o,Mi as jm,Nr as Wf,Oa as xH,Oi as iT,Pt as $S,Qr as aS,Ri as l2,Rr as YH,Si as g,St as ps,Ta as wS,Tr as VS,Un as Om,Ur as ZT,Vn as OH,Vr as Yt,Wi as m_,Wn as P,X as ne,Xi as pS,Y as k,Yn as QS,Yt as Bm,Zr as a2,Zt as CB,_i as fS,aa as ry,ai as bS,br as Um,bt as Ht,cr as Sh,da as tb,fi as dS,gi as fH,gn as Hu,gt as m,hn as Hm,ia as rp,ii as bB,in as ES,ja as y_,kr as Vw,li as ca,ln as Fm,lt as q,mr as Tm,nn as DS,nr as Rr,oa as sT,or as SS,ot as dt,qi as nd,qn as Pm,rn as EB,sa as se,st as pt,ti as av,tr as Rm,ui as ce,un as Fu,ur as T,wi as hM,wn as KI,wt as ys,xn as Jh,xr as Ut,yr as Uf,zi as lS,zr as YT,zt as $u}from"./main-LIKQR2UW.js";import{t as m$1}from"./chunk-CyLBbvwc.js";import{t as m$2}from"./chunk-DFRFjxA2.js";var bt=`
    .p-megamenu {
        position: relative;
        display: flex;
        align-items: center;
        background: dt('megamenu.background');
        border: 1px solid dt('megamenu.border.color');
        border-radius: dt('megamenu.border.radius');
        color: dt('megamenu.color');
        gap: dt('megamenu.gap');
    }

    .p-megamenu-start,
    .p-megamenu-end {
        display: flex;
        align-items: center;
    }

    .p-megamenu-root-list {
        margin: 0;
        padding: 0;
        list-style: none;
        outline: 0 none;
        align-items: center;
        display: flex;
        flex-wrap: wrap;
        gap: dt('megamenu.gap');
    }

    .p-megamenu-root-list > .p-megamenu-item > .p-megamenu-item-content {
        border-radius: dt('megamenu.base.item.border.radius');
    }

    .p-megamenu-root-list > .p-megamenu-item > .p-megamenu-item-content > .p-megamenu-item-link {
        padding: dt('megamenu.base.item.padding');
    }

    .p-megamenu-item-content {
        transition:
            background dt('megamenu.transition.duration'),
            color dt('megamenu.transition.duration');
        border-radius: dt('megamenu.item.border.radius');
        color: dt('megamenu.item.color');
    }

    .p-megamenu-item-link {
        cursor: pointer;
        display: flex;
        align-items: center;
        text-decoration: none;
        overflow: hidden;
        position: relative;
        color: inherit;
        padding: dt('megamenu.item.padding');
        gap: dt('megamenu.item.gap');
        user-select: none;
        outline: 0 none;
    }

    .p-megamenu-item-label {
        line-height: 1;
    }

    .p-megamenu-item-icon {
        color: dt('megamenu.item.icon.color');
    }

    .p-megamenu-submenu-icon {
        color: dt('megamenu.submenu.icon.color');
        font-size: dt('megamenu.submenu.icon.size');
        width: dt('megamenu.submenu.icon.size');
        height: dt('megamenu.submenu.icon.size');
    }

    .p-megamenu-item.p-focus > .p-megamenu-item-content {
        color: dt('megamenu.item.focus.color');
        background: dt('megamenu.item.focus.background');
    }

    .p-megamenu-item.p-focus > .p-megamenu-item-content .p-megamenu-item-icon {
        color: dt('megamenu.item.icon.focus.color');
    }

    .p-megamenu-item.p-focus > .p-megamenu-item-content .p-megamenu-submenu-icon {
        color: dt('megamenu.submenu.icon.focus.color');
    }

    .p-megamenu-item:not(.p-disabled) > .p-megamenu-item-content:hover {
        color: dt('megamenu.item.focus.color');
        background: dt('megamenu.item.focus.background');
    }

    .p-megamenu-item:not(.p-disabled) > .p-megamenu-item-content:hover .p-megamenu-item-icon {
        color: dt('megamenu.item.icon.focus.color');
    }

    .p-megamenu-item:not(.p-disabled) > .p-megamenu-item-content:hover .p-megamenu-submenu-icon {
        color: dt('megamenu.submenu.icon.focus.color');
    }

    .p-megamenu-item-active > .p-megamenu-item-content {
        color: dt('megamenu.item.active.color');
        background: dt('megamenu.item.active.background');
    }

    .p-megamenu-item-active > .p-megamenu-item-content .p-megamenu-item-icon {
        color: dt('megamenu.item.icon.active.color');
    }

    .p-megamenu-item-active > .p-megamenu-item-content .p-megamenu-submenu-icon {
        color: dt('megamenu.submenu.icon.active.color');
    }

    .p-megamenu-overlay {
        display: none;
        position: absolute;
        width: auto;
        z-index: 1;
        left: 0;
        min-width: 100%;
        padding: dt('megamenu.overlay.padding');
        background: dt('megamenu.overlay.background');
        color: dt('megamenu.overlay.color');
        border: 1px solid dt('megamenu.overlay.border.color');
        border-radius: dt('megamenu.overlay.border.radius');
        box-shadow: dt('megamenu.overlay.shadow');
    }

    .p-megamenu-overlay:dir(rtl) {
        left: auto;
        right: 0;
    }

    .p-megamenu-root-list > .p-megamenu-item-active > .p-megamenu-overlay {
        display: block;
    }

    .p-megamenu-submenu {
        margin: 0;
        list-style: none;
        padding: dt('megamenu.submenu.padding');
        min-width: 12.5rem;
        display: flex;
        flex-direction: column;
        gap: dt('megamenu.submenu.gap');
    }

    .p-megamenu-submenu-label {
        padding: dt('megamenu.submenu.label.padding');
        color: dt('megamenu.submenu.label.color');
        font-weight: dt('megamenu.submenu.label.font.weight');
        background: dt('megamenu.submenu.label.background');
    }

    .p-megamenu-separator {
        border-block-start: 1px solid dt('megamenu.separator.border.color');
    }

    .p-megamenu-horizontal {
        align-items: center;
        padding: dt('megamenu.horizontal.orientation.padding');
    }

    .p-megamenu-horizontal .p-megamenu-root-list {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: dt('megamenu.horizontal.orientation.gap');
    }

    .p-megamenu-horizontal .p-megamenu-end {
        margin-left: auto;
        align-self: center;
    }

    .p-megamenu-horizontal .p-megamenu-end:dir(rtl) {
        margin-left: 0;
        margin-right: auto;
    }

    .p-megamenu-vertical {
        display: inline-flex;
        min-width: 12.5rem;
        flex-direction: column;
        align-items: stretch;
        padding: dt('megamenu.vertical.orientation.padding');
    }

    .p-megamenu-vertical .p-megamenu-root-list {
        align-items: stretch;
        flex-direction: column;
        gap: dt('megamenu.vertical.orientation.gap');
    }

    .p-megamenu-vertical .p-megamenu-root-list > .p-megamenu-item-active > .p-megamenu-overlay {
        left: 100%;
        top: 0;
    }

    .p-megamenu-vertical .p-megamenu-root-list > .p-megamenu-item-active > .p-megamenu-overlay:dir(rtl) {
        left: auto;
        right: 100%;
    }

    .p-megamenu-vertical .p-megamenu-root-list > .p-megamenu-item > .p-megamenu-item-content .p-megamenu-submenu-icon {
        margin-left: auto;
    }

    .p-megamenu-vertical .p-megamenu-root-list > .p-megamenu-item > .p-megamenu-item-content .p-megamenu-submenu-icon:dir(rtl) {
        margin-left: 0;
        margin-right: auto;
        transform: rotate(180deg);
    }

    .p-megamenu-grid {
        display: flex;
    }

    .p-megamenu-col-2,
    .p-megamenu-col-3,
    .p-megamenu-col-4,
    .p-megamenu-col-6,
    .p-megamenu-col-12 {
        flex: 0 0 auto;
        padding: dt('megamenu.overlay.gap');
    }

    .p-megamenu-col-2 {
        width: 16.6667%;
    }

    .p-megamenu-col-3 {
        width: 25%;
    }

    .p-megamenu-col-4 {
        width: 33.3333%;
    }

    .p-megamenu-col-6 {
        width: 50%;
    }

    .p-megamenu-col-12 {
        width: 100%;
    }

    .p-megamenu-button {
        display: none;
        justify-content: center;
        align-items: center;
        cursor: pointer;
        width: dt('megamenu.mobile.button.size');
        height: dt('megamenu.mobile.button.size');
        position: relative;
        color: dt('megamenu.mobile.button.color');
        border: 0 none;
        background: transparent;
        border-radius: dt('megamenu.mobile.button.border.radius');
        transition:
            background dt('megamenu.transition.duration'),
            color dt('megamenu.transition.duration'),
            outline-color dt('megamenu.transition.duration'),
            box-shadow dt('megamenu.transition.duration');
        outline-color: transparent;
    }

    .p-megamenu-button:hover {
        color: dt('megamenu.mobile.button.hover.color');
        background: dt('megamenu.mobile.button.hover.background');
    }

    .p-megamenu-button:focus-visible {
        box-shadow: dt('megamenu.mobile.button.focus.ring.shadow');
        outline: dt('megamenu.mobile.button.focus.ring.width') dt('megamenu.mobile.button.focus.ring.style') dt('megamenu.mobile.button.focus.ring.color');
        outline-offset: dt('megamenu.mobile.button.focus.ring.offset');
    }

    .p-megamenu-mobile {
        display: flex;
    }

    .p-megamenu-mobile .p-megamenu-button {
        display: flex;
    }

    .p-megamenu-mobile .p-megamenu-root-list {
        position: absolute;
        display: none;
        flex-direction: column;
        top: 100%;
        left: 0;
        z-index: 1;
        width: 100%;
        padding: dt('megamenu.submenu.padding');
        gap: dt('megamenu.submenu.gap');
        background: dt('megamenu.overlay.background');
        border: 1px solid dt('megamenu.overlay.border.color');
        box-shadow: dt('megamenu.overlay.shadow');
    }

    .p-megamenu-mobile .p-megamenu-root-list:dir(rtl) {
        left: auto;
        right: 0;
    }

    .p-megamenu-mobile-active .p-megamenu-root-list {
        display: block;
    }

    .p-megamenu-mobile .p-megamenu-root-list .p-megamenu-item {
        width: 100%;
        position: static;
    }

    .p-megamenu-mobile .p-megamenu-overlay {
        position: static;
        border: 0 none;
        border-radius: 0;
        box-shadow: none;
    }

    .p-megamenu-mobile .p-megamenu-grid {
        flex-wrap: wrap;
        overflow: auto;
        max-height: 90%;
    }

    .p-megamenu-mobile .p-megamenu-root-list > .p-megamenu-item > .p-megamenu-item-content .p-megamenu-submenu-icon {
        margin-left: auto;
        transition: transform 0.2s;
    }

    .p-megamenu-mobile .p-megamenu-root-list > .p-megamenu-item > .p-megamenu-item-content .p-megamenu-submenu-icon:dir(rtl) {
        margin-left: 0;
        margin-right: auto;
    }

    .p-megamenu-mobile .p-megamenu-root-list > .p-megamenu-item-active > .p-megamenu-item-content .p-megamenu-submenu-icon {
        transform: rotate(-180deg);
    }
`;var Et={rootList:({instance:l})=>({"max-height":l.scrollHeight(),overflow:`auto`})};var Dt={root:({instance:l})=>[`p-megamenu p-component`,{"p-megamenu-mobile":l.queryMatches(),"p-megamenu-mobile-active":l.mobileActive,"p-megamenu-horizontal":l.orientation()===`horizontal`,"p-megamenu-vertical":l.orientation()===`vertical`}],start:`p-megamenu-start`,button:`p-megamenu-button`,rootList:`p-megamenu-root-list`,submenuLabel:({instance:l,processedItem:D})=>[`p-megamenu-submenu-label`,{"p-disabled":l.isItemDisabled(D)}],item:({instance:l,processedItem:D})=>[`p-megamenu-item`,l.getItemProp(D,`styleClass`),l.getItemProp(D,`class`),{"p-megamenu-item-active":l.isItemActive(D),"p-focus":l.isItemFocused(D),"p-disabled":l.isItemDisabled(D)}],itemContent:`p-megamenu-item-content`,itemLink:`p-megamenu-item-link`,itemIcon:`p-megamenu-item-icon`,itemLabel:`p-megamenu-item-label`,submenuIcon:`p-megamenu-submenu-icon`,overlay:`p-megamenu-overlay`,grid:`p-megamenu-grid`,column:({instance:l,processedItem:D})=>{let e=l.isItemGroup(D)?D.items.length:0,o;if(l.megaMenu.queryMatches())o=`p-megamenu-col-12`;else switch(e){case 2:o=`p-megamenu-col-6`;break;case 3:o=`p-megamenu-col-4`;break;case 4:o=`p-megamenu-col-3`;break;case 6:o=`p-megamenu-col-2`;break;default:o=`p-megamenu-col-12`}return o},submenu:`p-megamenu-submenu`,separator:`p-megamenu-separator`,end:`p-megamenu-end`};var Re=(()=>{class l extends Rr{name=`megamenu`;style=bt;classes=Dt;inlineStyles=Et;static ɵfac=(()=>{let e;return function(m){return(e||(e=Sh(l)))(m||l)}})();static ɵprov=P({token:l,factory:l.ɵfac})}return l})();var ft=new T(`MEGAMENU_INSTANCE`);var _t=new T(`MEGAMENU_SUB_INSTANCE`);var At=(()=>{class l extends AU{bindDirectiveInstance=g(q,{self:!0});$pcMegaMenu=g(ft,{optional:!0,skipSelf:!0})??void 0;$pcMegaMenuSub=g(_t,{optional:!0,skipSelf:!0})??void 0;id=Yt();items=Yt();itemTemplate=Yt();menuId=Yt();ariaLabel=Yt();ariaLabelledBy=Yt();level=Yt(0,{transform:ZT});focusedItemId=Yt();disabled=Yt(!1,{transform:YT});orientation=Yt();activeItem=Yt();submenu=Yt();queryMatches=Yt(!1,{transform:YT});mobileActive=Yt(!1,{transform:YT});scrollHeight=Yt();tabindex=Yt(0,{transform:ZT});root=Yt(!1,{transform:YT});itemClick=EB();itemMouseEnter=EB();menuFocus=EB();menuBlur=EB();menuKeydown=EB();menuMouseDown=EB();megaMenu=g(Ki(()=>de));_componentStyle=g(Re);onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptm(this.root()?`rootList`:`submenu`))}onItemClick(e,o){this.getItemProp(o,`command`,{originalEvent:e,item:o.item}),this.itemClick.emit({originalEvent:e,processedItem:o,isFocus:!0})}getItemProp(e,o,m=null){return e&&e.item?ce(e.item[o],m):void 0}getItemId(e){return e.item&&e.item?.id?e.item.id:`${this.menuId()}_${e.key}`}getSubListId(e){return`${this.getItemId(e)}_list`}getItemLabel(e){return this.getItemProp(e,`label`)}isSubmenuVisible(e){return this.submenu()&&!this.root()?this.isItemVisible(e):!0}isItemVisible(e){return this.getItemProp(e,`visible`)!==!1}isItemActive(e){let o=this.activeItem();return V(o)?o.key===e.key:!1}isItemDisabled(e){return this.getItemProp(e,`disabled`)}isItemFocused(e){return this.focusedItemId()===this.getItemId(e)}isItemGroup(e){return V(e.items)}getAriaSetSize(){return this.items()?.filter(e=>this.isItemVisible(e)&&!this.getItemProp(e,`separator`)).length}getAriaPosInset(e){return e-(this.items()?.slice(0,e).filter(o=>this.isItemVisible(o)&&this.getItemProp(o,`separator`)).length||0)+1}onItemMouseEnter(e){let{event:o,processedItem:m}=e;this.itemMouseEnter.emit({originalEvent:o,processedItem:m})}getPTOptions(e,o,m){let p={context:{item:e.item,index:o,active:this.isItemActive(e),focused:this.isItemFocused(e),disabled:this.isItemDisabled(e)}};return this.ptm(m,p)}static ɵfac=(()=>{let e;return function(m){return(e||(e=Sh(l)))(m||l)}})();static ɵcmp=(function(){let e=a=>({processedItem:a}),o=()=>({exact:!1}),m=a=>({$implicit:a});function p(a,u){if(a&1&&(Zs(0,`li`,2),QS(1),Fu()),a&2){let i=ES();VS(i.getItemProp(i.submenu(),`style`)),$S(i.cn(i.cx(`submenuLabel`),i.getItemProp(i.submenu(),`class`))),Om(`pBind`,i.ptm(`submenuLabel`)),tb(),$u(` `,i.getItemLabel(i.submenu()),` `)}}function c(a,u){if(a&1&&Rm(0,`li`,5),a&2){let i=ES().$implicit,t=ES();VS(t.getItemProp(i,`style`)),$S(t.cn(t.cx(`separator`),t.getItemProp(i,`class`))),Om(`pBind`,t.ptm(`separator`)),xm(`id`,t.getItemId(i))}}function M(a,u){if(a&1&&Rm(0,`span`,15),a&2){let i=ES(4),t=i.$implicit,d=i.$index,n=ES();$S(n.cn(n.cx(`itemIcon`),n.getItemProp(t,`icon`),n.getItemProp(t,`iconClass`))),Om(`ngStyle`,n.getItemProp(t,`iconStyle`))(`pBind`,n.getPTOptions(t,d,`itemIcon`)),xm(`tabindex`,-1)}}function P(a,u){if(a&1&&(Zs(0,`span`,15),QS(1),Fu()),a&2){let i=ES(4),t=i.$implicit,d=i.$index,n=ES();$S(n.cn(n.cx(`itemLabel`),n.getItemProp(t,`labelClass`))),Om(`ngStyle`,n.getItemProp(t,`labelStyle`))(`pBind`,n.getPTOptions(t,d,`itemLabel`)),tb(),$u(` `,n.getItemLabel(t),` `)}}function E(a,u){if(a&1&&Rm(0,`span`,16),a&2){let i=ES(4),t=i.$implicit,d=i.$index,n=ES();$S(n.cn(n.cx(`itemLabel`),n.getItemProp(t,`labelClass`))),Om(`ngStyle`,n.getItemProp(t,`labelStyle`))(`innerHTML`,n.getItemLabel(t),KI)(`pBind`,n.getPTOptions(t,d,`itemLabel`))}}function B(a,u){if(a&1&&Rm(0,`p-badge`,17),a&2){let i=ES(4).$implicit,t=ES();$S(t.getItemProp(i,`badgeStyleClass`)),Om(`value`,t.getItemProp(i,`badge`))(`unstyled`,t.unstyled())}}function A(a,u){if(a&1&&(rp(),Rm(0,`svg`,20)),a&2){let i=ES(6),t=i.$implicit,d=i.$index,n=ES();$S(n.cx(`submenuIcon`)),Om(`pBind`,n.getPTOptions(t,d,`submenuIcon`)),xm(`aria-hidden`,!0)}}function Q(a,u){if(a&1&&(rp(),Rm(0,`svg`,22)),a&2){let i=ES(7),t=i.$implicit,d=i.$index,n=ES();$S(n.cx(`submenuIcon`)),Om(`pBind`,n.getPTOptions(t,d,`submenuIcon`)),xm(`aria-hidden`,!0)}}function j(a,u){if(a&1&&aS(0,Q,1,4,`svg`,21),a&2){let i=ES(7);lS(i.orientation()===`vertical`?0:-1)}}function ue(a,u){if(a&1&&aS(0,A,1,4,`svg`,19)(1,j,1,1),a&2){let i=ES(6);lS(i.orientation()===`horizontal`||i.mobileActive()?0:1)}}function ce(a,u){}function pe(a,u){a&1&&Tm(0,ce,0,0,`ng-template`,23),a&2&&Am(`aria-hidden`,!0)}function ge(a,u){if(a&1&&(aS(0,ue,2,1),Tm(1,pe,1,1,null,18)),a&2){let i=ES(5);lS(!i.megaMenu.submenuIconTemplate()&&!i.megaMenu._submenuIconTemplate?0:-1),tb(),Om(`ngTemplateOutlet`,i.megaMenu.submenuIconTemplate()||i.megaMenu._submenuIconTemplate)}}function Ie(a,u){if(a&1&&(Zs(0,`a`,11),aS(1,M,1,5,`span`,12),aS(2,P,2,5,`span`,12)(3,E,1,5,`span`,13),aS(4,B,1,4,`p-badge`,14),aS(5,ge,2,2),Fu()),a&2){let i=ES(3),t=i.$implicit,d=i.$index,n=ES();$S(n.cn(n.cx(`itemLink`),n.getItemProp(t,`linkClass`))),Om(`target`,n.getItemProp(t,`target`))(`ngStyle`,n.getItemProp(t,`linkStyle`))(`pBind`,n.getPTOptions(t,d,`itemLink`)),xm(`href`,n.getItemProp(t,`url`),Jh)(`data-automationid`,n.getItemProp(t,`automationId`))(`title`,n.getItemProp(t,`title`))(`tabindex`,-1),tb(),lS(n.getItemProp(t,`icon`)?1:-1),tb(),lS(n.getItemProp(t,`escape`)?2:3),tb(2),lS(n.getItemProp(t,`badge`)?4:-1),tb(),lS(n.isItemGroup(t)?5:-1)}}function be(a,u){if(a&1&&Rm(0,`span`,15),a&2){let i=ES(4),t=i.$implicit,d=i.$index,n=ES();$S(n.cn(n.cx(`itemIcon`),n.getItemProp(t,`icon`),n.getItemProp(t,`iconClass`))),Om(`ngStyle`,n.getItemProp(t,`iconStyle`))(`pBind`,n.getPTOptions(t,d,`itemIcon`)),xm(`tabindex`,-1)}}function _e(a,u){if(a&1&&(Zs(0,`span`,15),QS(1),Fu()),a&2){let i=ES(4),t=i.$implicit,d=i.$index,n=ES();$S(n.cn(n.cx(`itemLabel`),n.getItemProp(t,`labelClass`))),Om(`ngStyle`,n.getItemProp(t,`labelStyle`))(`pBind`,n.getPTOptions(t,d,`itemLabel`)),tb(),ry(n.getItemLabel(t))}}function b(a,u){if(a&1&&Rm(0,`span`,16),a&2){let i=ES(4),t=i.$implicit,d=i.$index,n=ES();$S(n.cn(n.cx(`itemLabel`),n.getItemProp(t,`labelClass`))),Om(`ngStyle`,n.getItemProp(t,`labelStyle`))(`innerHTML`,n.getItemLabel(t),KI)(`pBind`,n.getPTOptions(t,d,`itemLabel`))}}function x(a,u){if(a&1&&Rm(0,`p-badge`,25),a&2){let i=ES(4).$implicit,t=ES();Om(`styleClass`,t.getItemProp(i,`badgeStyleClass`))(`value`,t.getItemProp(i,`badge`))(`unstyled`,t.unstyled())}}function s(a,u){if(a&1&&(rp(),Rm(0,`svg`,20)),a&2){let i=ES(6),t=i.$implicit,d=i.$index,n=ES();$S(n.cx(`submenuIcon`)),Om(`pBind`,n.getPTOptions(t,d,`submenuIcon`)),xm(`aria-hidden`,!0)}}function T(a,u){if(a&1&&(rp(),Rm(0,`svg`,22)),a&2){let i=ES(6),t=i.$implicit,d=i.$index,n=ES();$S(n.cx(`submenuIcon`)),Om(`pBind`,n.getPTOptions(t,d,`submenuIcon`)),xm(`aria-hidden`,!0)}}function v(a,u){if(a&1&&(aS(0,s,1,4,`svg`,19),aS(1,T,1,4,`svg`,21)),a&2){let i=ES(6);lS(i.orientation()===`horizontal`?0:-1),tb(),lS(i.orientation()===`vertical`?1:-1)}}function W(a,u){}function yt(a,u){a&1&&Tm(0,W,0,0,`ng-template`,23),a&2&&Am(`aria-hidden`,!0)}function xt(a,u){if(a&1&&(aS(0,v,2,2),Tm(1,yt,1,1,null,18)),a&2){let i=ES(5);lS(!i.megaMenu.submenuIconTemplate()&&!i.megaMenu._submenuIconTemplate?0:-1),tb(),Om(`ngTemplateOutlet`,i.megaMenu.submenuIconTemplate()||i.megaMenu._submenuIconTemplate)}}function vt(a,u){if(a&1&&(Zs(0,`a`,24),aS(1,be,1,5,`span`,12),aS(2,_e,2,5,`span`,12)(3,b,1,5,`span`,13),aS(4,x,1,3,`p-badge`,25),aS(5,xt,2,2),Fu()),a&2){let i=ES(3),t=i.$implicit,d=i.$index,n=ES();$S(n.cn(n.cx(`itemLink`),n.getItemProp(t,`linkClass`))),Om(`routerLink`,n.getItemProp(t,`routerLink`))(`queryParams`,n.getItemProp(t,`queryParams`))(`routerLinkActive`,`p-megamenu-item-link-active`)(`routerLinkActiveOptions`,n.getItemProp(t,`routerLinkActiveOptions`)||iT(22,o))(`target`,n.getItemProp(t,`target`))(`ngStyle`,n.getItemProp(t,`linkStyle`))(`fragment`,n.getItemProp(t,`fragment`))(`queryParamsHandling`,n.getItemProp(t,`queryParamsHandling`))(`preserveFragment`,n.getItemProp(t,`preserveFragment`))(`skipLocationChange`,n.getItemProp(t,`skipLocationChange`))(`replaceUrl`,n.getItemProp(t,`replaceUrl`))(`state`,n.getItemProp(t,`state`))(`pBind`,n.getPTOptions(t,d,`itemLink`)),xm(`data-automationid`,n.getItemProp(t,`automationId`))(`title`,n.getItemProp(t,`title`))(`tabindex`,-1),tb(),lS(n.getItemProp(t,`icon`)?1:-1),tb(),lS(n.getItemProp(t,`escape`)?2:3),tb(2),lS(n.getItemProp(t,`badge`)?4:-1),tb(),lS(n.isItemGroup(t)?5:-1)}}function Ct(a,u){if(a&1&&(aS(0,Ie,6,13,`a`,9),aS(1,vt,6,23,`a`,10)),a&2){let i=ES(2).$implicit,t=ES();lS(t.getItemProp(i,`routerLink`)?-1:0),tb(),lS(t.getItemProp(i,`routerLink`)?1:-1)}}function Mt(a,u){}function Tt(a,u){a&1&&Tm(0,Mt,0,0,`ng-template`)}function St(a,u){if(a&1&&Tm(0,Tt,1,0,null,26),a&2){let i=ES(2).$implicit,t=ES();Om(`ngTemplateOutlet`,t.itemTemplate())(`ngTemplateOutletContext`,sT(2,m,i.item))}}function kt(a,u){if(a&1){let i=DS();Zs(0,`ul`,29),jm(`itemClick`,function(d){Uf(i);let n=ES(5);return Wf(n.itemClick.emit(d))})(`itemMouseEnter`,function(d){Uf(i);let n=ES(5);return Wf(n.onItemMouseEnter(d))}),Fu()}if(a&2){let i=u.$implicit,t=ES(5);Om(`id`,t.getSubListId(i))(`submenu`,i)(`items`,i.items)(`itemTemplate`,t.itemTemplate())(`mobileActive`,t.mobileActive())(`menuId`,t.menuId())(`focusedItemId`,t.focusedItemId())(`level`,t.level()+1)(`root`,!1)(`pt`,t.pt())(`unstyled`,t.unstyled())}}function Pt(a,u){if(a&1&&(Zs(0,`div`,27),fS(1,kt,1,11,`ul`,28,dS),Fu()),a&2){let i=u.$implicit,t=ES(3).$implicit,d=ES();$S(d.cx(`column`,sT(3,e,t))),Om(`pBind`,d.ptm(`column`)),tb(),pS(i)}}function Lt(a,u){if(a&1&&(Zs(0,`div`,27)(1,`div`,27),fS(2,Pt,3,5,`div`,8,dS),Fu()()),a&2){let i=ES(2).$implicit,t=ES();$S(t.cx(`overlay`)),Om(`pBind`,t.ptm(`overlay`)),tb(),$S(t.cx(`grid`)),Om(`pBind`,t.ptm(`grid`)),tb(),pS(i.items)}}function wt(a,u){if(a&1){let i=DS();Zs(0,`li`,6,0)(2,`div`,7),jm(`click`,function(d){Uf(i);let n=ES().$implicit,fe=ES();return Wf(fe.onItemClick(d,n))})(`mouseenter`,function(d){Uf(i);let n=ES().$implicit,fe=ES();return Wf(fe.onItemMouseEnter({$event:d,processedItem:n}))}),aS(3,Ct,2,2),aS(4,St,1,4),Fu(),aS(5,Lt,4,6,`div`,8),Fu()}if(a&2){let i=ES(),t=i.$implicit,d=i.$index,n=ES();$S(n.cn(n.cx(`item`,sT(23,e,t)),n.getItemProp(t,`styleClass`))),Om(`ngStyle`,n.getItemProp(t,`style`))(`tooltipOptions`,n.getItemProp(t,`tooltipOptions`))(`pBind`,n.getPTOptions(t,d,`item`))(`pTooltipUnstyled`,n.unstyled()),xm(`id`,n.getItemId(t))(`data-p-active`,n.isItemActive(t))(`data-p-focused`,n.isItemFocused(t))(`data-p-disabled`,n.isItemDisabled(t))(`aria-label`,n.getItemLabel(t))(`aria-disabled`,n.isItemDisabled(t)||void 0)(`aria-haspopup`,n.isItemGroup(t)&&!n.getItemProp(t,`to`)?`menu`:void 0)(`aria-expanded`,n.isItemGroup(t)?n.isItemActive(t):void 0)(`aria-level`,n.level()+1)(`aria-setsize`,n.getAriaSetSize())(`aria-posinset`,n.getAriaPosInset(d)),tb(2),$S(n.cx(`itemContent`)),Om(`pBind`,n.getPTOptions(t,d,`itemContent`)),tb(),lS(n.itemTemplate()?-1:3),tb(),lS(n.itemTemplate()?4:-1),tb(),lS(n.isItemVisible(t)&&n.isItemGroup(t)?5:-1)}}function Bt(a,u){if(a&1&&(aS(0,c,1,6,`li`,3),aS(1,wt,6,25,`li`,4)),a&2){let i=u.$implicit,t=ES();lS(t.isItemVisible(i)&&t.getItemProp(i,`separator`)?0:-1),tb(),lS(t.isItemVisible(i)&&!t.getItemProp(i,`separator`)?1:-1)}}return ca({type:l,selectors:[[`p-megaMenuSub`],[`p-megamenu-sub`],[`ul`,`pMegaMenuSub`,``]],hostVars:12,hostBindings:function(u,i){u&1&&jm(`keydown`,function(d){return i.menuKeydown.emit(d)})(`focus`,function(d){return i.menuFocus.emit(d)})(`blur`,function(d){return i.menuBlur.emit(d)})(`mousedown`,function(d){return i.menuMouseDown.emit(d)}),u&2&&(Pm(`tabIndex`,i.tabindex()),xm(`role`,i.root()?`menubar`:`menu`)(`id`,i.id())(`aria-orientation`,i.orientation())(`aria-activedescendant`,i.focusedItemId())(`data-pc-section`,i.root()?`rootlist`:`submenu`),VS(i.sx(`rootList`)),$S(i.root()?i.cx(`rootList`):i.cx(`submenu`)),Ym(`display`,i.isSubmenuVisible(i.submenu())?null:`none`))},inputs:{id:[1,`id`],items:[1,`items`],itemTemplate:[1,`itemTemplate`],menuId:[1,`menuId`],ariaLabel:[1,`ariaLabel`],ariaLabelledBy:[1,`ariaLabelledBy`],level:[1,`level`],focusedItemId:[1,`focusedItemId`],disabled:[1,`disabled`],orientation:[1,`orientation`],activeItem:[1,`activeItem`],submenu:[1,`submenu`],queryMatches:[1,`queryMatches`],mobileActive:[1,`mobileActive`],scrollHeight:[1,`scrollHeight`],tabindex:[1,`tabindex`],root:[1,`root`]},outputs:{itemClick:`itemClick`,itemMouseEnter:`itemMouseEnter`,menuFocus:`menuFocus`,menuBlur:`menuBlur`,menuKeydown:`menuKeydown`,menuMouseDown:`menuMouseDown`},features:[Hu([{provide:_t,useExisting:l},{provide:hM,useExisting:l}]),Vw([q]),wm],decls:3,vars:1,consts:[[`listItem`,``],[`role`,`presentation`,3,`class`,`style`,`pBind`],[`role`,`presentation`,3,`pBind`],[`role`,`separator`,3,`style`,`class`,`pBind`],[`role`,`menuitem`,`pTooltip`,``,3,`ngStyle`,`class`,`tooltipOptions`,`pBind`,`pTooltipUnstyled`],[`role`,`separator`,3,`pBind`],[`role`,`menuitem`,`pTooltip`,``,3,`ngStyle`,`tooltipOptions`,`pBind`,`pTooltipUnstyled`],[3,`click`,`mouseenter`,`pBind`],[3,`class`,`pBind`],[`pRipple`,``,3,`target`,`class`,`ngStyle`,`pBind`],[`pRipple`,``,3,`routerLink`,`queryParams`,`routerLinkActive`,`routerLinkActiveOptions`,`target`,`class`,`ngStyle`,`fragment`,`queryParamsHandling`,`preserveFragment`,`skipLocationChange`,`replaceUrl`,`state`,`pBind`],[`pRipple`,``,3,`target`,`ngStyle`,`pBind`],[3,`class`,`ngStyle`,`pBind`],[3,`class`,`ngStyle`,`innerHTML`,`pBind`],[3,`class`,`value`,`unstyled`],[3,`ngStyle`,`pBind`],[3,`ngStyle`,`innerHTML`,`pBind`],[3,`value`,`unstyled`],[4,`ngTemplateOutlet`],[`data-p-icon`,`angle-down`,3,`class`,`pBind`],[`data-p-icon`,`angle-down`,3,`pBind`],[`data-p-icon`,`angle-right`,3,`class`,`pBind`],[`data-p-icon`,`angle-right`,3,`pBind`],[3,`aria-hidden`],[`pRipple`,``,3,`routerLink`,`queryParams`,`routerLinkActive`,`routerLinkActiveOptions`,`target`,`ngStyle`,`fragment`,`queryParamsHandling`,`preserveFragment`,`skipLocationChange`,`replaceUrl`,`state`,`pBind`],[3,`styleClass`,`value`,`unstyled`],[4,`ngTemplateOutlet`,`ngTemplateOutletContext`],[3,`pBind`],[`pMegaMenuSub`,``,3,`id`,`submenu`,`items`,`itemTemplate`,`mobileActive`,`menuId`,`focusedItemId`,`level`,`root`,`pt`,`unstyled`],[`pMegaMenuSub`,``,3,`itemClick`,`itemMouseEnter`,`id`,`submenu`,`items`,`itemTemplate`,`mobileActive`,`menuId`,`focusedItemId`,`level`,`root`,`pt`,`unstyled`]],template:function(u,i){u&1&&(aS(0,p,2,6,`li`,1),fS(1,Bt,2,2,null,null,dS)),u&2&&(lS(i.submenu()?0:-1),tb(),pS(i.items()))},dependencies:[l,nd,y_,m_,ys,Ht,ps,X,dt,pt,q,m$2,m$1,ne,k,x2],encapsulation:2})})()}return l})();var de=(()=>{class l extends AU{componentName=`MegaMenu`;bindDirectiveInstance=g(q,{self:!0});model=Yt();styleClass=Yt();orientation=Yt(`horizontal`);id=Yt();ariaLabel=Yt();ariaLabelledBy=Yt();breakpoint=Yt(`960px`);scrollHeight=Yt(`20rem`);disabled=Yt(!1,{transform:YT});tabindex=Yt(0,{transform:ZT});startTemplate;endTemplate;menuIconTemplate=bB(`menuicon`,{descendants:!1});submenuIconTemplate=bB(`submenuicon`,{descendants:!1});itemTemplate=bB(`item`,{descendants:!1});buttonTemplate=bB(`button`,{descendants:!1});buttonIconTemplate=bB(`buttonicon`,{descendants:!1});templates=wB(A2);menubuttonViewChild=CB(`menubutton`);rootmenu=CB(`rootmenu`);_startTemplate;_endTemplate;_menuIconTemplate;_submenuIconTemplate;_itemTemplate;_buttonTemplate;_buttonIconTemplate;outsideClickListener;resizeListener;dirty=!1;focused=!1;activeItem=se(null);focusedItemInfo=se({index:-1,level:0,parentKey:``,item:null});searchValue=``;searchTimeout;_processedItems;_componentStyle=g(Re);matchMediaListener;query;queryMatches=se(!1);mobileActive=!1;_generatedId;get resolvedId(){return this.id()||(this._generatedId??=av(`pn_id_`))}get visibleItems(){let e=V(this.activeItem())?this.activeItem():null;return e?e.items.reduce((o,m)=>(m.forEach(p=>{p.items.forEach(c=>{o.push(c)})}),o),[]):this.processedItems}get processedItems(){return(!this._processedItems||!this._processedItems.length)&&(this._processedItems=this.createProcessedItems(this.model()||[])),this._processedItems}get focusedItemId(){let e=this.focusedItemInfo();return e?.item&&e.item?.id?e.item.id:V(e.key)?`${this.resolvedId}_${e.key}`:null}constructor(){super(),Ut(()=>{let e=this.activeItem();V(e)?(this.bindOutsideClickListener(),this.bindResizeListener()):(this.unbindOutsideClickListener(),this.unbindResizeListener())}),Ut(()=>{this._processedItems=this.createProcessedItems(this.model()||[])})}onInit(){this.bindMatchMediaListener()}onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms([`host`,`root`]))}onAfterContentInit(){this.templates()?.forEach(e=>{switch(e.getType()){case`start`:this._startTemplate=e.template;break;case`end`:this._endTemplate=e.template;break;case`menuicon`:this._menuIconTemplate=e.template;break;case`submenuicon`:this._submenuIconTemplate=e.template;break;case`item`:this._itemTemplate=e.template;break;case`button`:this._buttonTemplate=e.template;break;case`buttonicon`:this._buttonIconTemplate=e.template;break;default:this._itemTemplate=e.template}})}bindMatchMediaListener(){if(fH(this.platformId)&&!this.matchMediaListener){let e=window.matchMedia(`(max-width: ${this.breakpoint()})`);this.query=e,this.queryMatches.set(e.matches),this.matchMediaListener=()=>{this.queryMatches.set(e.matches),this.mobileActive=!1,this.cd.markForCheck()},e.addEventListener(`change`,this.matchMediaListener)}}unbindMatchMediaListener(){this.matchMediaListener&&(this.query.removeEventListener(`change`,this.matchMediaListener),this.matchMediaListener=null)}createProcessedItems(e,o=0,m={},p=``,c){let M=[];return e&&e.forEach((P,E)=>{let B=(p!==``?p+`_`:``)+(c!==void 0?c+`_`:``)+E,A={item:P,index:E,level:o,key:B,parent:m,parentKey:p,columnIndex:c!==void 0?c:m.columnIndex!==void 0?m.columnIndex:E};A.items=o===0&&P.items&&P.items.length>0?P.items.map((Q,j)=>this.createProcessedItems(Q,o+1,A,B,j)):this.createProcessedItems(P.items,o+1,A,B),M.push(A)}),M}getItemProp(e,o){return e?ce(e[o]):void 0}onItemClick(e){this.dirty=!0;let{originalEvent:o,processedItem:m}=e,p=this.isProcessedItemGroup(m),c=zo(m.parent);if(this.isSelected(m)){let{index:P,key:E,parentKey:B,item:A}=m;this.activeItem.set(null),this.focusedItemInfo.set({index:P,key:E,parentKey:B,item:A}),this.dirty=!c,this.mobileActive||OH(this.rootmenu()?.el?.nativeElement,{preventScroll:!0})}else p?this.onItemChange(e):this.hide(o)}onItemMouseEnter(e){!this.mobileActive&&this.dirty&&this.onItemChange(e)}menuButtonClick(e){this.toggle(e)}menuButtonKeydown(e){(e.code===`Enter`||e.code===`NumpadEnter`||e.code===`Space`)&&this.menuButtonClick(e)}toggle(e){this.mobileActive?(this.mobileActive=!1,m.clear(this.rootmenu()?.el.nativeElement),this.hide()):(this.mobileActive=!0,m.set(`menu`,this.rootmenu()?.el.nativeElement,this.config.zIndex.menu),setTimeout(()=>{this.show()},0)),this.bindOutsideClickListener(),e.preventDefault()}show(){this.focusedItemInfo.set({index:this.findFirstFocusedItemIndex(),level:0,parentKey:``}),OH(this.rootmenu()?.el.nativeElement)}scrollInView(e=-1){let o=e!==-1?`${this.resolvedId}_${e}`:this.focusedItemId,m;o===null&&this.queryMatches()?m=this.menubuttonViewChild()?.nativeElement:m=xH(this.rootmenu()?.el?.nativeElement,`li[id="${o}"]`),m&&m.scrollIntoView&&m.scrollIntoView({block:`nearest`,inline:`nearest`,behavior:`smooth`})}onItemChange(e){let{processedItem:o,isFocus:m}=e;if(zo(o))return;let{index:p,key:c,parentKey:M,items:P,item:E}=o,B=V(P);B&&this.activeItem.set(o),this.focusedItemInfo.set({index:p,key:c,parentKey:M,item:E}),B&&(this.dirty=!0),m&&OH(this.rootmenu()?.el?.nativeElement)}hide(e,o){this.mobileActive&&(this.mobileActive=!1,setTimeout(()=>{OH(this.menubuttonViewChild()?.nativeElement),this.scrollInView()},100)),this.activeItem.set(null),this.focusedItemInfo.set({index:-1,key:``,parentKey:``,item:null}),o&&OH(this.rootmenu()?.el?.nativeElement),this.dirty=!1}onMenuMouseDown(){this.dirty=!0}onMenuFocus(e){this.focused=!0;let o=e.relatedTarget;if((!o||!this.el.nativeElement.contains(o))&&this.focusedItemInfo().index===-1&&zo(this.activeItem())&&!this.dirty){let p=this.findFirstFocusedItemIndex(),c=this.findVisibleItem(p);this.focusedItemInfo.set({index:p,key:c.key,parentKey:c.parentKey,item:c.item})}}onMenuBlur(e){let o=e.relatedTarget;o&&this.el.nativeElement.contains(o)||setTimeout(()=>{let m=this.document.activeElement;m&&this.el.nativeElement.contains(m)||(this.focused=!1,this.focusedItemInfo.set({index:-1,level:0,parentKey:``,item:null}),this.searchValue=``,this.dirty=!1)})}onKeyDown(e){let o=e.metaKey||e.ctrlKey;switch(e.code){case`ArrowDown`:this.onArrowDownKey(e);break;case`ArrowUp`:this.onArrowUpKey(e);break;case`ArrowLeft`:this.onArrowLeftKey(e);break;case`ArrowRight`:this.onArrowRightKey(e);break;case`Home`:this.onHomeKey(e);break;case`End`:this.onEndKey(e);break;case`Space`:this.onSpaceKey(e);break;case`Enter`:this.onEnterKey(e);break;case`Escape`:this.onEscapeKey(e);break;case`Tab`:this.onTabKey(e);break;case`PageDown`:case`PageUp`:case`Backspace`:case`ShiftLeft`:case`ShiftRight`:break;default:!o&&l2(e.key)&&this.searchItems(e,e.key)}}findFirstFocusedItemIndex(){let e=this.findSelectedItemIndex();return e<0?this.findFirstItemIndex():e}findFirstItemIndex(){return this.visibleItems.findIndex(e=>this.isValidItem(e))}findSelectedItemIndex(){return this.visibleItems.findIndex(e=>this.isValidSelectedItem(e))}isProcessedItemGroup(e){return e&&V(e.items)}isSelected(e){return V(this.activeItem())?this.activeItem().key===e.key:!1}isValidSelectedItem(e){return this.isValidItem(e)&&this.isSelected(e)}isValidItem(e){return!!e&&!this.isItemDisabled(e.item)&&!this.isItemSeparator(e.item)}isItemDisabled(e){return this.getItemProp(e,`disabled`)}isItemSeparator(e){return this.getItemProp(e,`separator`)}isItemMatched(e){return this.isValidItem(e)&&this.getProccessedItemLabel(e).toLocaleLowerCase().startsWith(this.searchValue.toLocaleLowerCase())}isProccessedItemGroup(e){return e&&V(e.items)}searchItems(e,o){this.searchValue=(this.searchValue||``)+o;let m=-1,p=!1;return this.focusedItemInfo().index!==-1?(m=this.visibleItems.slice(this.focusedItemInfo().index).findIndex(c=>this.isItemMatched(c)),m=m===-1?this.visibleItems.slice(0,this.focusedItemInfo().index).findIndex(c=>this.isItemMatched(c)):m+this.focusedItemInfo().index):m=this.visibleItems.findIndex(c=>this.isItemMatched(c)),m!==-1&&(p=!0),m===-1&&this.focusedItemInfo().index===-1&&(m=this.findFirstFocusedItemIndex()),m!==-1&&this.changeFocusedItemInfo(e,m),this.searchTimeout&&clearTimeout(this.searchTimeout),this.searchTimeout=setTimeout(()=>{this.searchValue=``,this.searchTimeout=null},500),p}getProccessedItemLabel(e){return e?this.getItemLabel(e.item):void 0}getItemLabel(e){return this.getItemProp(e,`label`)}changeFocusedItemInfo(e,o){let m=this.findVisibleItem(o);if(V(m)){let{key:p,parentKey:c,item:M}=m;this.focusedItemInfo.set({index:o,key:p||``,parentKey:c,item:M})}this.scrollInView()}onArrowDownKey(e){if(this.orientation()===`horizontal`)if(V(this.activeItem())&&this.activeItem().key===this.focusedItemInfo().key){let{key:m,item:p}=this.activeItem();this.focusedItemInfo.set({index:-1,key:``,parentKey:m,item:p})}else{let m=this.findVisibleItem(this.focusedItemInfo().index);if(this.isProccessedItemGroup(m)){let{parentKey:c,key:M,item:P}=m;this.onItemChange({originalEvent:e,processedItem:m}),this.focusedItemInfo.set({index:-1,key:M,parentKey:c,item:P}),this.searchValue=``}}let o=this.focusedItemInfo().index!==-1?this.findNextItemIndex(this.focusedItemInfo().index):this.findFirstFocusedItemIndex();this.changeFocusedItemInfo(e,o),e.preventDefault()}onArrowRightKey(e){let o=this.findVisibleItem(this.focusedItemInfo().index);if(this.isProccessedItemGroup(o)){if(this.orientation()===`vertical`)if(V(this.activeItem())&&this.activeItem().key===o.key)this.focusedItemInfo.set({index:-1,key:``,parentKey:this.activeItem().key,item:o.item});else{let c=this.findVisibleItem(this.focusedItemInfo().index);this.isProccessedItemGroup(c)&&(this.onItemChange({originalEvent:e,processedItem:c}),this.focusedItemInfo.set({index:-1,key:c.key,parentKey:c.parentKey,item:c.item}),this.searchValue=``)}let p=this.focusedItemInfo().index!==-1?this.findNextItemIndex(this.focusedItemInfo().index):this.findFirstFocusedItemIndex();this.changeFocusedItemInfo(e,p)}else{let p=o.columnIndex+1,c=this.visibleItems.findIndex(M=>M.columnIndex===p);c!==-1&&this.changeFocusedItemInfo(e,c)}e.preventDefault()}onArrowUpKey(e){if(e.altKey&&this.orientation()===`horizontal`){if(this.focusedItemInfo().index!==-1){let o=this.findVisibleItem(this.focusedItemInfo().index);!this.isProccessedItemGroup(o)&&V(this.activeItem)&&(this.focusedItemInfo().index===0?(this.focusedItemInfo.set({index:this.activeItem().index,key:this.activeItem().key,parentKey:this.activeItem().parentKey,item:o.item}),this.activeItem.set(null)):this.changeFocusedItemInfo(e,this.findFirstItemIndex()))}e.preventDefault()}else{let o=this.focusedItemInfo().index!==-1?this.findPrevItemIndex(this.focusedItemInfo().index):this.findLastFocusedItemIndex();this.changeFocusedItemInfo(e,o),e.preventDefault()}}onArrowLeftKey(e){let o=this.findVisibleItem(this.focusedItemInfo().index);if(this.isProccessedItemGroup(o)){if(this.orientation()===`horizontal`){let p=this.focusedItemInfo().index!==-1?this.findPrevItemIndex(this.focusedItemInfo().index):this.findLastFocusedItemIndex();this.changeFocusedItemInfo(e,p)}}else{this.orientation()===`vertical`&&V(this.activeItem())&&o.columnIndex===0&&(this.focusedItemInfo.set({index:this.activeItem().index,key:this.activeItem().key,parentKey:this.activeItem().parentKey,item:o.item}),this.activeItem.set(null));let p=o.columnIndex-1,c=this.visibleItems.findIndex(M=>M.columnIndex===p);c!==-1&&this.changeFocusedItemInfo(e,c)}e.preventDefault()}onHomeKey(e){this.changeFocusedItemInfo(e,this.findFirstItemIndex()),e.preventDefault()}onEndKey(e){this.changeFocusedItemInfo(e,this.findLastItemIndex()),e.preventDefault()}onSpaceKey(e){this.onEnterKey(e)}onEscapeKey(e){V(this.activeItem())&&(this.focusedItemInfo.set({index:this.activeItem().index,key:this.activeItem().key,item:this.activeItem().item}),this.activeItem.set(null)),e.preventDefault()}onTabKey(e){if(this.focusedItemInfo().index!==-1){let o=this.findVisibleItem(this.focusedItemInfo().index);!this.isProccessedItemGroup(o)&&this.onItemChange({originalEvent:e,processedItem:o})}this.hide()}onEnterKey(e){if(this.focusedItemInfo().index!==-1){let o=xH(this.rootmenu()?.el?.nativeElement,`li[id="${`${this.focusedItemId}`}"]`),m=o&&(xH(o,`[data-pc-section="itemlink"]`)||xH(o,`a,button`));m?m.click():o&&o.click();let p=this.visibleItems[this.focusedItemInfo().index];!this.isProccessedItemGroup(p)&&this.changeFocusedItemInfo(e,this.findFirstFocusedItemIndex())}e.preventDefault()}findVisibleItem(e){return V(this.visibleItems)?this.visibleItems[e]:null}findLastFocusedItemIndex(){let e=this.findSelectedItemIndex();return e<0?this.findLastItemIndex():e}findLastItemIndex(){return a2(this.visibleItems,e=>this.isValidItem(e))}findPrevItemIndex(e){let o=e>0?a2(this.visibleItems.slice(0,e),m=>this.isValidItem(m)):-1;return o>-1?o:e}findNextItemIndex(e){let o=e<this.visibleItems.length-1?this.visibleItems.slice(e+1).findIndex(m=>this.isValidItem(m)):-1;return o>-1?o+e+1:e}bindResizeListener(){fH(this.platformId)&&(this.resizeListener||(this.resizeListener=e=>{YH()||this.hide(e,!0),this.mobileActive=!1},window.addEventListener(`resize`,this.resizeListener)))}bindOutsideClickListener(){fH(this.platformId)&&(this.outsideClickListener||(this.outsideClickListener=this.renderer.listen(this.document,`click`,e=>{this.el?.nativeElement!==e.target&&!this.el?.nativeElement.contains(e.target)&&this.hide()})))}unbindOutsideClickListener(){this.outsideClickListener&&(this.outsideClickListener(),this.outsideClickListener=null)}unbindResizeListener(){fH(this.platformId)&&this.resizeListener&&(window.removeEventListener(`resize`,this.resizeListener),this.resizeListener=null)}onDestroy(){this.unbindOutsideClickListener(),this.unbindResizeListener(),this.unbindMatchMediaListener()}static ɵfac=function(o){return new(o||l)};static ɵcmp=(function(){let e=[`menuicon`],o=[`submenuicon`],m=[`item`],p=[`button`],c=[`buttonicon`],M=[`start`],P=[`end`],E=[`menubutton`],B=[`rootmenu`];function A(b,x){b&1&&Fm(0)}function Q(b,x){if(b&1&&(Zs(0,`div`,5),Tm(1,A,1,0,`ng-container`,3),Fu()),b&2){let s=ES();$S(s.cx(`start`)),Om(`pBind`,s.ptm(`start`)),tb(),Om(`ngTemplateOutlet`,s.startTemplate||s._startTemplate)}}function j(b,x){if(b&1&&(rp(),Rm(0,`svg`,8)),b&2){let s=ES(3);Om(`pBind`,s.ptm(`buttonIcon`))}}function ue(b,x){}function ce(b,x){b&1&&Tm(0,ue,0,0,`ng-template`)}function pe(b,x){if(b&1){let s=DS();Zs(0,`a`,7,1),jm(`click`,function(v){Uf(s);let W=ES(2);return Wf(W.menuButtonClick(v))})(`keydown`,function(v){Uf(s);let W=ES(2);return Wf(W.menuButtonKeydown(v))}),aS(2,j,1,1,`svg`,8),Tm(3,ce,1,0,null,3),Fu()}if(b&2){let s=ES(2);$S(s.cx(`button`)),Om(`pBind`,s.ptm(`button`)),xm(`aria-haspopup`,!!(s.model().length&&s.model().length>0))(`aria-expanded`,s.mobileActive)(`aria-controls`,s.resolvedId)(`aria-label`,s.config.translation.aria.navigation),tb(2),lS(!s.buttonIconTemplate()&&!s._buttonIconTemplate?2:-1),tb(),Om(`ngTemplateOutlet`,s.buttonIconTemplate()||s._buttonIconTemplate)}}function ge(b,x){if(b&1&&aS(0,pe,4,9,`a`,6),b&2){let s=ES();lS(s.model()&&s.model().length>0?0:-1)}}function Ie(b,x){b&1&&Fm(0)}function be(b,x){b&1&&Fm(0)}function _e(b,x){if(b&1&&(Zs(0,`div`,5),Tm(1,be,1,0,`ng-container`,3),Fu()),b&2){let s=ES();$S(s.cx(`end`)),Om(`pBind`,s.ptm(`end`)),tb(),Om(`ngTemplateOutlet`,s.endTemplate||s._endTemplate)}}return ca({type:l,selectors:[[`p-megaMenu`],[`p-megamenu`],[`p-mega-menu`]],contentQueries:function(x,s,T){if(x&1&&(Hm(T,s.menuIconTemplate,e,4)(T,s.submenuIconTemplate,o,4)(T,s.itemTemplate,m,4)(T,s.buttonTemplate,p,4)(T,s.buttonIconTemplate,c,4)(T,s.templates,A2,4),Bm(T,M,4)(T,P,4)),x&2){SS(6);let v;bS(v=wS())&&(s.startTemplate=v.first),bS(v=wS())&&(s.endTemplate=v.first)}},viewQuery:function(x,s){x&1&&Um(s.menubuttonViewChild,E,5)(s.rootmenu,B,5),x&2&&SS(2)},hostVars:3,hostBindings:function(x,s){x&2&&(Pm(`id`,s.resolvedId),$S(s.cn(s.cx(`root`),s.styleClass())))},inputs:{model:[1,`model`],styleClass:[1,`styleClass`],orientation:[1,`orientation`],id:[1,`id`],ariaLabel:[1,`ariaLabel`],ariaLabelledBy:[1,`ariaLabelledBy`],breakpoint:[1,`breakpoint`],scrollHeight:[1,`scrollHeight`],disabled:[1,`disabled`],tabindex:[1,`tabindex`]},features:[Hu([Re,{provide:ft,useExisting:l},{provide:hM,useExisting:l}]),Vw([q]),wm],decls:6,vars:22,consts:[[`rootmenu`,``],[`menubutton`,``],[3,`class`,`pBind`],[4,`ngTemplateOutlet`],[`pMegaMenuSub`,``,3,`itemClick`,`menuFocus`,`menuBlur`,`menuKeydown`,`menuMouseDown`,`itemMouseEnter`,`itemTemplate`,`items`,`menuId`,`root`,`orientation`,`ariaLabel`,`disabled`,`tabindex`,`activeItem`,`level`,`ariaLabelledBy`,`focusedItemId`,`mobileActive`,`queryMatches`,`scrollHeight`,`pt`,`unstyled`],[3,`pBind`],[`role`,`button`,`tabindex`,`0`,3,`class`,`pBind`],[`role`,`button`,`tabindex`,`0`,3,`click`,`keydown`,`pBind`],[`data-p-icon`,`bars`,3,`pBind`]],template:function(x,s){x&1&&(aS(0,Q,2,4,`div`,2),aS(1,ge,1,1),Tm(2,Ie,1,0,`ng-container`,3),Zs(3,`ul`,4,0),jm(`itemClick`,function(v){return s.onItemClick(v)})(`menuFocus`,function(v){return s.onMenuFocus(v)})(`menuBlur`,function(v){return s.onMenuBlur(v)})(`menuKeydown`,function(v){return s.onKeyDown(v)})(`menuMouseDown`,function(){return s.onMenuMouseDown()})(`itemMouseEnter`,function(v){return s.onItemMouseEnter(v)}),Fu(),aS(5,_e,2,4,`div`,2)),x&2&&(lS(s.startTemplate||s._startTemplate?0:-1),tb(),lS(!s.buttonTemplate()&&!s._buttonTemplate?1:-1),tb(),Om(`ngTemplateOutlet`,s.buttonTemplate()||s._buttonTemplate),tb(),Om(`itemTemplate`,s.itemTemplate()||s._itemTemplate)(`items`,s.processedItems)(`menuId`,s.resolvedId)(`root`,!0)(`orientation`,s.orientation())(`ariaLabel`,s.ariaLabel())(`disabled`,s.disabled())(`tabindex`,s.disabled()?-1:s.tabindex())(`activeItem`,s.activeItem())(`level`,0)(`ariaLabelledBy`,s.ariaLabelledBy())(`focusedItemId`,s.focused?s.focusedItemId:void 0)(`mobileActive`,s.mobileActive)(`queryMatches`,s.queryMatches())(`scrollHeight`,s.scrollHeight())(`pt`,s.pt())(`unstyled`,s.unstyled()),xm(`id`,s.resolvedId+`_list`),tb(2),lS(s.endTemplate||s._endTemplate?5:-1))},dependencies:[nd,y_,ys,At,dt,q,u,ne,x2],encapsulation:2})})()}return l})();var ht=(()=>{class l{static ɵfac=function(o){return new(o||l)};static ɵmod=$o({type:l});static ɵinj=Xn({imports:[de,x2,x2]})}return l})();var fn=(()=>{class l{constructor(){this.items=[{label:`Category 1`,items:[[{label:`Sub 1`,items:[{label:`Item 1`},{label:`Item 2`}]},{label:`Sub 2`,items:[{label:`Item 3`},{label:`Item 4`}]}]]},{label:`Category 2`,items:[[{label:`Sub 3`,items:[{label:`Item 5`},{label:`Item 6`}]}]]}]}static{this.ɵfac=function(o){return new(o||l)}}static{this.ɵcmp=ca({type:l,selectors:[[`uk-megamenu-demo`]],decls:6,vars:1,consts:[[1,`demo-page__title`],[1,`demo-section`],[1,`demo-section__title`],[3,`model`]],template:function(o,m){o&1&&(Zs(0,`h1`,0),QS(1,`MegaMenu`),Fu(),Zs(2,`section`,1)(3,`h2`,2),QS(4,`Basic`),Fu(),Rm(5,`p-megaMenu`,3),Fu()),o&2&&(tb(5),Om(`model`,m.items))},dependencies:[ht,de],encapsulation:2})}}return l})();export{fn as MegaMenuDemo};