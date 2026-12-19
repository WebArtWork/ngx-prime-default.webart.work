import{$r as aT,Aa as xm,Bt as A2,Ca as wB,Da as x2,Ea as wm,Gi as ma,Ht as AU,Ii as k_,Ir as Xn,K as X,Kr as Zs,Lt as $o,Mi as jm,Nr as Wf,Oa as xH,Oi as iT,Pt as $S,Qr as aS,Si as g,St as ps,Un as Om,Vr as Yt,Wi as m_,Wn as P,Xi as pS,Y as k,Yn as QS,Zt as CB,_i as fS,br as Um,bt as Ht,cr as Sh,da as tb,gi as fH,gn as Hu,hn as Hm,ii as bB,in as ES,ja as y_,kr as Vw,li as ca,ln as Fm,lt as q$1,mr as Tm,nn as DS,nr as Rr,oa as sT,or as SS,ot as dt,qi as nd,rn as EB,sa as se,st as pt,ti as av,tr as Rm,ui as ce,un as Fu,ur as T,wi as hM,wt as ys,xn as Jh,yr as Uf,zi as lS}from"./main-LIKQR2UW.js";var ve=`
    .p-dock {
        position: absolute;
        z-index: 1;
        display: flex;
        justify-content: center;
        align-items: center;
        pointer-events: none;
    }

    .p-dock-list-container {
        display: flex;
        pointer-events: auto;
        background: dt('dock.background');
        border: 1px solid dt('dock.border.color');
        padding: dt('dock.padding');
        border-radius: dt('dock.border.radius');
    }

    .p-dock-list {
        margin: 0;
        padding: 0;
        list-style: none;
        display: flex;
        align-items: center;
        justify-content: center;
        outline: 0 none;
    }

    .p-dock-item {
        transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
        will-change: transform;
        padding: dt('dock.item.padding');
        border-radius: dt('dock.item.border.radius');
    }

    .p-dock-item.p-focus {
        box-shadow: dt('dock.item.focus.ring.shadow');
        outline: dt('dock.item.focus.ring.width') dt('dock.item.focus.ring.style') dt('dock.item.focus.ring.color');
        outline-offset: dt('dock.item.focus.ring.offset');
    }

    .p-dock-item-link {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        position: relative;
        overflow: hidden;
        cursor: default;
        width: dt('dock.item.size');
        height: dt('dock.item.size');
    }

    .p-dock-top {
        left: 0;
        top: 0;
        width: 100%;
    }

    .p-dock-bottom {
        left: 0;
        bottom: 0;
        width: 100%;
    }

    .p-dock-right {
        right: 0;
        top: 0;
        height: 100%;
    }

    .p-dock-right .p-dock-list {
        flex-direction: column;
    }

    .p-dock-left {
        left: 0;
        top: 0;
        height: 100%;
    }

    .p-dock-left .p-dock-list {
        flex-direction: column;
    }

    .p-dock-mobile.p-dock-top .p-dock-list-container,
    .p-dock-mobile.p-dock-bottom .p-dock-list-container {
        overflow-x: auto;
        width: 100%;
    }

    .p-dock-mobile.p-dock-top .p-dock-list-container .p-dock-list,
    .p-dock-mobile.p-dock-bottom .p-dock-list-container .p-dock-list {
        margin: 0 auto;
    }

    .p-dock-mobile.p-dock-left .p-dock-list-container,
    .p-dock-mobile.p-dock-right .p-dock-list-container {
        overflow-y: auto;
        height: 100%;
    }

    .p-dock-mobile.p-dock-left .p-dock-list-container .p-dock-list,
    .p-dock-mobile.p-dock-right .p-dock-list-container .p-dock-list {
        margin: auto 0;
    }

    .p-dock-mobile .p-dock-list .p-dock-item {
        transform: none;
        margin: 0;
    }
`;var Ue={root:({instance:l})=>[`p-dock p-component`,`p-dock-${l.position()}`,{"p-dock-mobile":l.queryMatches()}],listContainer:`p-dock-list-container`,list:`p-dock-list`,item:({instance:l,item:De,id:t})=>[`p-dock-item`,{"p-focus":l.isItemActive(t),"p-disabled":l.disabled(De)}],itemContent:`p-dock-item-content`,itemLink:`p-dock-item-link`,itemIcon:`p-dock-item-icon`};var Ie=(()=>{class l extends Rr{name=`dock`;style=ve;classes=Ue;static ɵfac=(()=>{let t;return function(c){return(t||(t=Sh(l)))(c||l)}})();static ɵprov=P({token:l,factory:l.ɵfac})}return l})();var Te=new T(`DOCK_INSTANCE`);var q=(()=>{class l extends AU{cd=g(ma);componentName=`Dock`;id=Yt();styleClass=Yt();model=Yt(null);position=Yt(`bottom`);ariaLabel=Yt();breakpoint=Yt(`960px`);ariaLabelledBy=Yt();onFocus=EB();onBlur=EB();_generatedId=av(`pn_id_`);get resolvedId(){return this.id()||this._generatedId}listViewChild=CB(`list`);currentIndex;tabindex=0;focused=!1;focusedOptionIndex=-1;_componentStyle=g(Ie);bindDirectiveInstance=g(q$1,{self:!0});$pcDock=g(Te,{optional:!0,skipSelf:!0})??void 0;matchMediaListener;query;queryMatches=se(!1);mobileActive=se(!1);get focusedOptionId(){return this.focusedOptionIndex!==-1&&this.focusedOptionIndex!==`-1`?String(this.focusedOptionIndex):null}constructor(){super(),this.currentIndex=-3}onInit(){this.bindMatchMediaListener()}onDestroy(){this.unbindMatchMediaListener()}itemTemplate=bB(`item`);_itemTemplate;getItemId(t,a){return t&&t?.id?t.id:`${a}`}getItemProp(t,a){return t&&t.item?ce(t.item[a]):void 0}disabled(t){return typeof t.disabled==`function`?t.disabled():t.disabled||!1}isItemActive(t){return String(t)===String(this.focusedOptionIndex)}onListMouseLeave(){this.currentIndex=-3,this.cd.markForCheck()}onItemMouseEnter(t){this.currentIndex=t,this.cd.markForCheck()}onItemClick(t,a){a.command&&a.command({originalEvent:t,item:a})}onListFocus(t){this.focused=!0,this.changeFocusedOptionIndex(0),this.onFocus.emit(t)}onListBlur(t){this.focused=!1,this.focusedOptionIndex=-1,this.onBlur.emit(t)}onListKeyDown(t){switch(t.code){case`ArrowDown`:(this.position()===`left`||this.position()===`right`)&&this.onArrowDownKey(),t.preventDefault();break;case`ArrowUp`:(this.position()===`left`||this.position()===`right`)&&this.onArrowUpKey(),t.preventDefault();break;case`ArrowRight`:(this.position()===`top`||this.position()===`bottom`)&&this.onArrowDownKey(),t.preventDefault();break;case`ArrowLeft`:(this.position()===`top`||this.position()===`bottom`)&&this.onArrowUpKey(),t.preventDefault();break;case`Home`:this.onHomeKey(),t.preventDefault();break;case`End`:this.onEndKey(),t.preventDefault();break;case`Enter`:case`Space`:this.onSpaceKey(),t.preventDefault()}}onArrowDownKey(){let t=this.findNextOptionIndex(this.focusedOptionIndex);this.changeFocusedOptionIndex(t)}onArrowUpKey(){let t=this.findPrevOptionIndex(this.focusedOptionIndex);this.changeFocusedOptionIndex(t)}onHomeKey(){this.changeFocusedOptionIndex(0)}onEndKey(){this.changeFocusedOptionIndex(k_(this.listViewChild()?.nativeElement,`li[data-pc-section="item"][data-p-disabled="false"]`).length-1)}onSpaceKey(){let t=xH(this.listViewChild()?.nativeElement,`li[id="${`${this.focusedOptionIndex}`}"]`),a=t&&xH(t,`a,button`);a?a.click():t&&t.click()}findNextOptionIndex(t){let c=[...k_(this.listViewChild()?.nativeElement,`li[data-pc-section="item"][data-p-disabled="false"]`)].findIndex(b=>b.id===t);return c>-1?c+1:0}changeFocusedOptionIndex(t){let a=k_(this.listViewChild()?.nativeElement,`li[data-pc-section="item"][data-p-disabled="false"]`),c=t>=a.length?a.length-1:t<0?0:t;this.focusedOptionIndex=a[c]?.getAttribute(`id`)}findPrevOptionIndex(t){let c=[...k_(this.listViewChild()?.nativeElement,`li[data-pc-section="item"][data-p-disabled="false"]`)].findIndex(b=>b.id===t);return c>-1?c-1:0}isClickableRouterLink(t){return!!t.routerLink&&!this.disabled(t)}templates=wB(A2);onAfterContentInit(){this.templates()?.forEach(t=>{t.getType()===`item`?this._itemTemplate=t.template:this._itemTemplate=t.template})}onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms([`host`,`root`]))}getPTOptions(t,a,c){return this.ptm(c,{context:{item:t,index:a}})}bindMatchMediaListener(){if(fH(this.platformId)&&!this.matchMediaListener){let t=window.matchMedia(`(max-width: ${this.breakpoint()})`);this.query=t,this.queryMatches.set(t.matches),this.matchMediaListener=()=>{this.queryMatches.set(t.matches),this.mobileActive.set(!1)},this.renderer.listen(this.query,`change`,this.matchMediaListener.bind(this))}}unbindMatchMediaListener(){this.matchMediaListener&&(this.matchMediaListener(),this.matchMediaListener=null,this.query=null)}static ɵfac=function(a){return new(a||l)};static ɵcmp=(function(){let t=[`item`],a=[`list`],c=(o,r)=>({item:o,id:r}),b=()=>({exact:!1}),R=o=>({$implicit:o}),Me=(o,r)=>r.label;function Oe(o,r){if(o&1&&Rm(0,`span`,11),o&2){let i=ES(3),e=i.$implicit,s=i.$index,n=ES();$S(n.cn(n.cx(`itemIcon`),e.icon,e.iconClass)),Om(`ngStyle`,e.iconStyle)(`pBind`,n.getPTOptions(e,s,`itemIcon`))}}function Se(o,r){o&1&&Fm(0)}function we(o,r){if(o&1&&Rm(0,`p-badge`,10),o&2){let i=ES(3),e=i.$implicit,s=i.$index,n=ES();Om(`styleClass`,e.badgeStyleClass)(`value`,e.badge)(`pt`,n.getPTOptions(e,s,`pcBadge`))(`unstyled`,n.unstyled())}}function Be(o,r){if(o&1&&(Zs(0,`a`,7),aS(1,Oe,1,4,`span`,8),Tm(2,Se,1,0,`ng-container`,9),aS(3,we,1,4,`p-badge`,10),Fu()),o&2){let i=ES(2),e=i.$implicit,s=i.$index,n=ES();$S(n.cn(n.cx(`itemLink`),e?.linkClass)),Om(`routerLink`,e.routerLink)(`queryParams`,e.queryParams)(`ngStyle`,e?.linkStyle)(`routerLinkActiveOptions`,e.routerLinkActiveOptions||iT(24,b))(`target`,e.target)(`tooltipOptions`,e.tooltipOptions)(`pTooltipUnstyled`,n.unstyled())(`fragment`,e.fragment)(`queryParamsHandling`,e.queryParamsHandling)(`preserveFragment`,e.preserveFragment)(`skipLocationChange`,e.skipLocationChange)(`replaceUrl`,e.replaceUrl)(`state`,e.state)(`pBind`,n.getPTOptions(e,s,`itemLink`)),xm(`title`,e.title)(`data-automationid`,e.automationId)(`tabindex`,e.disabled?null:e.tabindex?e.tabindex:`-1`)(`aria-hidden`,!0),tb(),lS(e.icon&&!n.itemTemplate()&&!n._itemTemplate?1:-1),tb(),Om(`ngTemplateOutlet`,n.itemTemplate()||n.itemTemplate())(`ngTemplateOutletContext`,sT(25,R,e)),tb(),lS(e.badge?3:-1)}}function Fe(o,r){if(o&1&&Rm(0,`span`,11),o&2){let i=ES(3),e=i.$implicit,s=i.$index,n=ES();$S(n.cn(n.cx(`itemIcon`),e.icon,e.iconClass)),Om(`ngStyle`,e.iconStyle)(`pBind`,n.getPTOptions(e,s,`itemIcon`))}}function Pe(o,r){o&1&&Fm(0)}function Ae(o,r){if(o&1&&Rm(0,`p-badge`,10),o&2){let i=ES(3),e=i.$implicit,s=i.$index,n=ES();Om(`styleClass`,e.badgeStyleClass)(`value`,e.badge)(`pt`,n.getPTOptions(e,s,`pcBadge`))(`unstyled`,n.unstyled())}}function $e(o,r){if(o&1&&(Zs(0,`a`,12),aS(1,Fe,1,4,`span`,8),Tm(2,Pe,1,0,`ng-container`,9),aS(3,Ae,1,4,`p-badge`,10),Fu()),o&2){let i=ES(2),e=i.$implicit,s=i.$index,n=ES();$S(n.cn(n.cx(`itemLink`),e?.linkClass)),Om(`tooltipPosition`,e.tooltipPosition)(`ngStyle`,e?.linkStyle)(`tooltipOptions`,e.tooltipOptions)(`pTooltipUnstyled`,n.unstyled())(`target`,e.target)(`pBind`,n.getPTOptions(e,s,`itemLink`)),xm(`href`,e.url||null,Jh)(`title`,e.title)(`data-automationid`,e.automationId)(`tabindex`,e.disabled?null:e.tabindex?e.tabindex:`-1`)(`aria-hidden`,!0),tb(),lS(e.icon&&!n.itemTemplate()&&!n._itemTemplate?1:-1),tb(),Om(`ngTemplateOutlet`,n.itemTemplate()||n._itemTemplate)(`ngTemplateOutletContext`,sT(17,R,e)),tb(),lS(e.badge?3:-1)}}function Ee(o,r){if(o&1){let i=DS();Zs(0,`li`,4),jm(`click`,function(s){Uf(i);let n=ES().$implicit,qe=ES();return Wf(qe.onItemClick(s,n))})(`mouseenter`,function(){Uf(i);let s=ES().$index,n=ES();return Wf(n.onItemMouseEnter(s))}),Zs(1,`div`,1),aS(2,Be,4,27,`a`,5)(3,$e,4,19,`a`,6),Fu()()}if(o&2){let i=ES(),e=i.$implicit,s=i.$index,n=ES();$S(n.cn(n.cx(`item`,aT(13,c,e,n.getItemId(e,s))),e?.styleClass)),Om(`ngStyle`,e.style)(`pBind`,n.getPTOptions(e,s,`item`)),xm(`id`,n.getItemId(e,s))(`aria-label`,e.label)(`aria-disabled`,n.disabled(e)||!1)(`data-p-focused`,n.isItemActive(n.getItemId(e,s)))(`data-p-disabled`,n.disabled(e)||!1),tb(),$S(n.cx(`itemContent`)),Om(`pBind`,n.getPTOptions(e,s,`itemContent`)),tb(),lS(n.isClickableRouterLink(e)?2:3)}}function Ne(o,r){if(o&1&&aS(0,Ee,4,16,`li`,3),o&2){let i=r.$implicit;lS(i.visible!==!1?0:-1)}}return ca({type:l,selectors:[[`p-dock`]],contentQueries:function(r,i,e){r&1&&Hm(e,i.itemTemplate,t,5)(e,i.templates,A2,4),r&2&&SS(2)},viewQuery:function(r,i){r&1&&Um(i.listViewChild,a,5),r&2&&SS()},hostVars:2,hostBindings:function(r,i){r&2&&$S(i.cn(i.cx(`root`),i.styleClass()))},inputs:{id:[1,`id`],styleClass:[1,`styleClass`],model:[1,`model`],position:[1,`position`],ariaLabel:[1,`ariaLabel`],breakpoint:[1,`breakpoint`],ariaLabelledBy:[1,`ariaLabelledBy`]},outputs:{onFocus:`onFocus`,onBlur:`onBlur`},features:[Hu([Ie,{provide:Te,useExisting:l},{provide:hM,useExisting:l}]),Vw([q$1]),wm],decls:5,vars:12,consts:[[`list`,``],[3,`pBind`],[`role`,`menu`,3,`focus`,`blur`,`keydown`,`mouseleave`,`tabindex`,`pBind`],[`role`,`menuitem`,3,`class`,`ngStyle`,`pBind`],[`role`,`menuitem`,3,`click`,`mouseenter`,`ngStyle`,`pBind`],[`pRipple`,``,`routerLinkActive`,`router-link-active`,`pTooltip`,``,3,`routerLink`,`queryParams`,`class`,`ngStyle`,`routerLinkActiveOptions`,`target`,`tooltipOptions`,`pTooltipUnstyled`,`fragment`,`queryParamsHandling`,`preserveFragment`,`skipLocationChange`,`replaceUrl`,`state`,`pBind`],[`pRipple`,``,`pTooltip`,``,3,`tooltipPosition`,`class`,`ngStyle`,`tooltipOptions`,`pTooltipUnstyled`,`target`,`pBind`],[`pRipple`,``,`routerLinkActive`,`router-link-active`,`pTooltip`,``,3,`routerLink`,`queryParams`,`ngStyle`,`routerLinkActiveOptions`,`target`,`tooltipOptions`,`pTooltipUnstyled`,`fragment`,`queryParamsHandling`,`preserveFragment`,`skipLocationChange`,`replaceUrl`,`state`,`pBind`],[3,`class`,`ngStyle`,`pBind`],[4,`ngTemplateOutlet`,`ngTemplateOutletContext`],[3,`styleClass`,`value`,`pt`,`unstyled`],[3,`ngStyle`,`pBind`],[`pRipple`,``,`pTooltip`,``,3,`tooltipPosition`,`ngStyle`,`tooltipOptions`,`pTooltipUnstyled`,`target`,`pBind`]],template:function(r,i){r&1&&(Zs(0,`div`,1)(1,`ul`,2,0),jm(`focus`,function(s){return i.onListFocus(s)})(`blur`,function(s){return i.onListBlur(s)})(`keydown`,function(s){return i.onListKeyDown(s)})(`mouseleave`,function(){return i.onListMouseLeave()}),fS(3,Ne,1,1,null,null,Me),Fu()()),r&2&&($S(i.cx(`listContainer`)),Om(`pBind`,i.ptm(`listContainer`)),tb(),$S(i.cx(`list`)),Om(`tabindex`,i.tabindex)(`pBind`,i.ptm(`list`)),xm(`id`,i.resolvedId)(`aria-orientation`,i.position()===`bottom`||i.position()===`top`?`horizontal`:`vertical`)(`aria-activedescendant`,i.focused?i.focusedOptionId:void 0)(`aria-label`,i.ariaLabel())(`aria-labelledby`,i.ariaLabelledBy()),tb(2),pS(i.model()))},dependencies:[nd,y_,m_,ys,Ht,ps,X,dt,pt,q$1,x2,k],encapsulation:2})})()}return l})();var Le=(()=>{class l{static ɵfac=function(a){return new(a||l)};static ɵmod=$o({type:l});static ɵinj=Xn({imports:[q,x2,x2]})}return l})();var Ct=(()=>{class l{constructor(){this.items=[{label:`Finder`,icon:`pi pi-desktop`},{label:`Terminal`,icon:`pi pi-server`},{label:`Mail`,icon:`pi pi-envelope`},{label:`Settings`,icon:`pi pi-cog`}]}static{this.ɵfac=function(a){return new(a||l)}}static{this.ɵcmp=ca({type:l,selectors:[[`uk-dock-demo`]],decls:6,vars:1,consts:[[1,`demo-page__title`],[1,`demo-section`,2,`position`,`relative`,`height`,`8rem`],[1,`demo-section__title`],[`position`,`bottom`,3,`model`]],template:function(a,c){a&1&&(Zs(0,`h1`,0),QS(1,`Dock`),Fu(),Zs(2,`section`,1)(3,`h2`,2),QS(4,`Basic`),Fu(),Rm(5,`p-dock`,3),Fu()),a&2&&(tb(5),Om(`model`,c.items))},dependencies:[Le,q],encapsulation:2})}}return l})();export{Ct as DockDemo};