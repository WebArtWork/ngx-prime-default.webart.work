import{$r as aT,Aa as xm,Ct as q$1,Da as x2,Ea as wm,Ht as AU,Ii as k_,Ir as Xn,Kr as Zs,Lt as $o,Mi as jm,Nr as Wf,Oa as xH,Oi as iT,Pt as $S,Qr as aS,Si as g,Un as Om,Ur as ZT,Vr as Yt,Wi as m_,Wn as P,Xi as pS,Yn as QS,Zt as CB,_i as fS,aa as ry,br as Um,bt as Ht,cr as Sh,da as tb,gn as Hu,in as ES,li as ca,nn as DS,nr as Rr,or as SS,ot as dt,qi as nd,rn as EB,sa as se,st as pt,tr as Rm,un as Fu,wn as KI,wt as ys,xn as Jh,xt as Q,yr as Uf,zi as lS,zr as YT}from"./main-LIKQR2UW.js";var ue=`
    .p-steps {
        position: relative;
    }

    .p-steps-list {
        padding: 0;
        margin: 0;
        list-style-type: none;
        display: flex;
    }

    .p-steps-item {
        position: relative;
        display: flex;
        justify-content: center;
        flex: 1 1 auto;
    }

    .p-steps-item.p-disabled,
    .p-steps-item.p-disabled * {
        opacity: 1;
        pointer-events: auto;
        user-select: auto;
        cursor: auto;
    }

    .p-steps-item:before {
        content: ' ';
        border-top: 2px solid dt('steps.separator.background');
        width: 100%;
        top: 50%;
        left: 0;
        display: block;
        position: absolute;
        margin-top: calc(-1rem + 1px);
    }

    .p-steps-item:first-child::before {
        width: calc(50% + 1rem);
        transform: translateX(100%);
    }

    .p-steps-item:last-child::before {
        width: 50%;
    }

    .p-steps-item-link {
        display: inline-flex;
        flex-direction: column;
        align-items: center;
        overflow: hidden;
        text-decoration: none;
        transition:
            outline-color dt('steps.transition.duration'),
            box-shadow dt('steps.transition.duration');
        border-radius: dt('steps.item.link.border.radius');
        outline-color: transparent;
        gap: dt('steps.item.link.gap');
    }

    .p-steps-item-link:not(.p-disabled):focus-visible {
        box-shadow: dt('steps.item.link.focus.ring.shadow');
        outline: dt('steps.item.link.focus.ring.width') dt('steps.item.link.focus.ring.style') dt('steps.item.link.focus.ring.color');
        outline-offset: dt('steps.item.link.focus.ring.offset');
    }

    .p-steps-item-label {
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        max-width: 100%;
        color: dt('steps.item.label.color');
        display: block;
        font-weight: dt('steps.item.label.font.weight');
    }

    .p-steps-item-number {
        display: flex;
        align-items: center;
        justify-content: center;
        color: dt('steps.item.number.color');
        border: 2px solid dt('steps.item.number.border.color');
        background: dt('steps.item.number.background');
        min-width: dt('steps.item.number.size');
        height: dt('steps.item.number.size');
        line-height: dt('steps.item.number.size');
        font-size: dt('steps.item.number.font.size');
        z-index: 1;
        border-radius: dt('steps.item.number.border.radius');
        position: relative;
        font-weight: dt('steps.item.number.font.weight');
    }

    .p-steps-item-number::after {
        content: ' ';
        position: absolute;
        width: 100%;
        height: 100%;
        border-radius: dt('steps.item.number.border.radius');
        box-shadow: dt('steps.item.number.shadow');
    }

    .p-steps:not(.p-readonly) .p-steps-item {
        cursor: pointer;
    }

    .p-steps-item-active .p-steps-item-number {
        background: dt('steps.item.number.active.background');
        border-color: dt('steps.item.number.active.border.color');
        color: dt('steps.item.number.active.color');
    }

    .p-steps-item-active .p-steps-item-label {
        color: dt('steps.item.label.active.color');
    }
`;var Se={root:({instance:r})=>[`p-steps p-component`,{"p-readonly":r.readonly()}],list:`p-steps-list`,item:({instance:r,item:H,index:e})=>[`p-steps-item`,{"p-steps-item-active":r.isActive(H,e),"p-disabled":r.isItemDisabled(H,e)}],itemLink:`p-steps-item-link`,itemNumber:`p-steps-item-number`,itemLabel:`p-steps-item-label`};var xe=(()=>{class r extends Rr{name=`steps`;style=ue;classes=Se;static ɵfac=(()=>{let e;return function(c){return(e||(e=Sh(r)))(c||r)}})();static ɵprov=P({token:r,factory:r.ɵfac})}return r})();var q=(()=>{class r extends AU{componentName=`Steps`;activeIndex=Yt(0,{transform:ZT});model=Yt();readonly=Yt(!0,{transform:YT});style=Yt();styleClass=Yt();exact=Yt(!0,{transform:YT});activeIndexChange=EB();listViewChild=CB(`list`);router=g(q$1);route=g(Q);_componentStyle=g(xe);subscription;onInit(){this.subscription=this.router.events.subscribe(()=>this.cd.markForCheck())}onItemClick(e,t,c){if(this.readonly()||t.disabled){e.preventDefault();return}this.activeIndexChange.emit(c),!t.url&&!t.routerLink&&e.preventDefault(),t.command&&t.command({originalEvent:e,item:t,index:c})}onItemKeydown(e,t,c){switch(e.code){case`ArrowRight`:this.navigateToNextItem(e.target),e.preventDefault();break;case`ArrowLeft`:this.navigateToPrevItem(e.target),e.preventDefault();break;case`Home`:this.navigateToFirstItem(e.target),e.preventDefault();break;case`End`:this.navigateToLastItem(e.target),e.preventDefault();break;case`Tab`:if(c!==(this.activeIndex()??-1)){let L=k_(this.listViewChild()?.nativeElement,`[data-pc-section="menuitem"]`);L[c].children[0].tabIndex=`-1`,L[this.activeIndex()??0].children[0].tabIndex=`0`}break;case`Enter`:case`Space`:this.onItemClick(e,t,c),e.preventDefault()}}navigateToNextItem(e){let t=this.findNextItem(e);t&&this.setFocusToMenuitem(e,t)}navigateToPrevItem(e){let t=this.findPrevItem(e);t&&this.setFocusToMenuitem(e,t)}navigateToFirstItem(e){let t=this.findFirstItem();t&&this.setFocusToMenuitem(e,t)}navigateToLastItem(e){let t=this.findLastItem();t&&this.setFocusToMenuitem(e,t)}findNextItem(e){let t=e.parentElement.nextElementSibling;return t?t.children[0]:null}findPrevItem(e){let t=e.parentElement.previousElementSibling;return t?t.children[0]:null}findFirstItem(){let e=xH(this.listViewChild()?.nativeElement,`[data-pc-section="menuitem"]`);return e?e.children[0]:null}findLastItem(){let e=k_(this.listViewChild()?.nativeElement,`[data-pc-section="menuitem"]`);return e?e[e.length-1].children[0]:null}setFocusToMenuitem(e,t){e.tabIndex=`-1`,t.tabIndex=`0`,t.focus()}isClickableRouterLink(e){return e.routerLink&&!this.readonly()&&!e.disabled}isItemDisabled(e,t){return e.disabled||this.readonly()&&!this.isActive(e,t)}isActive(e,t){if(e.routerLink){let c=Array.isArray(e.routerLink)?e.routerLink:[e.routerLink];return this.router.isActive(this.router.createUrlTree(c,{relativeTo:this.route}).toString(),!1)}return t===this.activeIndex()}getItemTabIndex(e,t){return e.disabled?`-1`:!e.disabled&&this.activeIndex()===t?e.tabindex||`0`:e.tabindex??`-1`}onDestroy(){this.subscription&&this.subscription.unsubscribe()}static ɵfac=(()=>{let e;return function(c){return(e||(e=Sh(r)))(c||r)}})();static ɵcmp=(function(){let e=[`list`],t=(s,d)=>({item:s,index:d}),c=()=>({exact:!1}),L=(s,d)=>d.label;function be(s,d){if(s&1&&(Zs(0,`span`),QS(1),Fu()),s&2){let n=ES(3).$implicit,i=ES();$S(i.cx(`itemLabel`)),tb(),ry(n.label)}}function ge(s,d){if(s&1&&Rm(0,`span`,10),s&2){let n=ES(3).$implicit,i=ES();$S(i.cx(`itemLabel`)),Om(`innerHTML`,n.label,KI)}}function _e(s,d){if(s&1){let n=DS();Zs(0,`a`,7),jm(`click`,function(l){Uf(n);let a=ES(2),g=a.$implicit,_=a.$index,y=ES();return Wf(y.onItemClick(l,g,_))})(`keydown`,function(l){Uf(n);let a=ES(2),g=a.$implicit,_=a.$index,y=ES();return Wf(y.onItemKeydown(l,g,_))}),Zs(1,`span`),QS(2),Fu(),aS(3,be,2,3,`span`,8)(4,ge,1,3,`span`,9),Fu()}if(s&2){let n=ES(2),i=n.$implicit,l=n.$index,a=ES();$S(a.cx(`itemLink`)),Om(`routerLink`,i.routerLink)(`queryParams`,i.queryParams)(`routerLinkActiveOptions`,i.routerLinkActiveOptions||iT(20,c))(`target`,i.target)(`fragment`,i.fragment)(`queryParamsHandling`,i.queryParamsHandling)(`preserveFragment`,i.preserveFragment)(`skipLocationChange`,i.skipLocationChange)(`replaceUrl`,i.replaceUrl)(`state`,i.state),xm(`tabindex`,a.getItemTabIndex(i,l))(`aria-expanded`,l===a.activeIndex())(`aria-disabled`,i.disabled||a.readonly()&&l!==a.activeIndex())(`aria-current`,a.isActive(i,l)?`step`:null),tb(),$S(a.cx(`itemNumber`)),tb(),ry(l+1),tb(),lS(i.escape!==!1?3:4)}}function ye(s,d){if(s&1&&(Zs(0,`span`),QS(1),Fu()),s&2){let n=ES(3).$implicit,i=ES();$S(i.cx(`itemLabel`)),tb(),ry(n.label)}}function ve(s,d){if(s&1&&Rm(0,`span`,10),s&2){let n=ES(3).$implicit,i=ES();$S(i.cx(`itemLabel`)),Om(`innerHTML`,n.label,KI)}}function he(s,d){if(s&1){let n=DS();Zs(0,`a`,11),jm(`click`,function(l){Uf(n);let a=ES(2),g=a.$implicit,_=a.$index,y=ES();return Wf(y.onItemClick(l,g,_))})(`keydown`,function(l){Uf(n);let a=ES(2),g=a.$implicit,_=a.$index,y=ES();return Wf(y.onItemKeydown(l,g,_))}),Zs(1,`span`),QS(2),Fu(),aS(3,ye,2,3,`span`,8)(4,ve,1,3,`span`,9),Fu()}if(s&2){let n=ES(2),i=n.$implicit,l=n.$index,a=ES();$S(a.cx(`itemLink`)),Om(`target`,i.target),xm(`href`,i.url,Jh)(`tabindex`,a.getItemTabIndex(i,l))(`aria-expanded`,l===a.activeIndex())(`aria-disabled`,i.disabled||a.readonly()&&l!==a.activeIndex())(`aria-current`,a.isActive(i,l)?`step`:null),tb(),$S(a.cx(`itemNumber`)),tb(),ry(l+1),tb(),lS(i.escape!==!1?3:4)}}function Ce(s,d){if(s&1&&(Zs(0,`li`,4,1),aS(2,_e,5,21,`a`,5)(3,he,5,12,`a`,6),Fu()),s&2){let n=ES(),i=n.$implicit,l=n.$index,a=ES();$S(a.cx(`item`,aT(9,t,i,l))),Om(`ngStyle`,i.style)(`tooltipOptions`,i.tooltipOptions)(`pTooltipUnstyled`,a.unstyled()),xm(`aria-current`,a.isActive(i,l)?`step`:void 0)(`id`,i.id)(`data-pc-section`,`menuitem`),tb(2),lS(a.isClickableRouterLink(i)?2:3)}}function Ie(s,d){if(s&1&&aS(0,Ce,4,12,`li`,3),s&2){let n=d.$implicit;lS(n.visible!==!1?0:-1)}}return ca({type:r,selectors:[[`p-steps`]],viewQuery:function(d,n){d&1&&Um(n.listViewChild,e,5),d&2&&SS()},inputs:{activeIndex:[1,`activeIndex`],model:[1,`model`],readonly:[1,`readonly`],style:[1,`style`],styleClass:[1,`styleClass`],exact:[1,`exact`]},outputs:{activeIndexChange:`activeIndexChange`},features:[Hu([xe]),wm],decls:5,vars:7,consts:[[`list`,``],[`menuitem`,``],[3,`ngStyle`],[`pTooltip`,``,3,`class`,`ngStyle`,`tooltipOptions`,`pTooltipUnstyled`],[`pTooltip`,``,3,`ngStyle`,`tooltipOptions`,`pTooltipUnstyled`],[`role`,`link`,3,`routerLink`,`queryParams`,`routerLinkActiveOptions`,`class`,`target`,`fragment`,`queryParamsHandling`,`preserveFragment`,`skipLocationChange`,`replaceUrl`,`state`],[`role`,`link`,3,`class`,`target`],[`role`,`link`,3,`click`,`keydown`,`routerLink`,`queryParams`,`routerLinkActiveOptions`,`target`,`fragment`,`queryParamsHandling`,`preserveFragment`,`skipLocationChange`,`replaceUrl`,`state`],[3,`class`],[3,`class`,`innerHTML`],[3,`innerHTML`],[`role`,`link`,3,`click`,`keydown`,`target`]],template:function(d,n){d&1&&(Zs(0,`nav`,2)(1,`ul`,null,0),fS(3,Ie,1,1,null,null,L),Fu()()),d&2&&($S(n.cn(n.cx(`root`),n.styleClass())),Om(`ngStyle`,n.style()),xm(`data-pc-name`,`steps`),tb(),$S(n.cx(`list`)),xm(`data-pc-section`,`menu`),tb(2),pS(n.model()))},dependencies:[nd,m_,ys,Ht,dt,pt,x2],encapsulation:2})})()}return r})();var fe=(()=>{class r{static ɵfac=function(t){return new(t||r)};static ɵmod=$o({type:r});static ɵinj=Xn({imports:[q,x2,x2]})}return r})();var Ze=(()=>{class r{constructor(){this.activeIndex=se(1),this.items=[{label:`Personal`},{label:`Payment`},{label:`Confirmation`}]}static{this.ɵfac=function(t){return new(t||r)}}static{this.ɵcmp=ca({type:r,selectors:[[`uk-steps-demo`]],decls:10,vars:5,consts:[[1,`demo-page__title`],[1,`demo-section`],[1,`demo-section__title`],[3,`model`,`activeIndex`],[3,`model`,`activeIndex`,`readonly`]],template:function(t,c){t&1&&(Zs(0,`h1`,0),QS(1,`Steps`),Fu(),Zs(2,`section`,1)(3,`h2`,2),QS(4,`Basic`),Fu(),Rm(5,`p-steps`,3),Fu(),Zs(6,`section`,1)(7,`h2`,2),QS(8,`Readonly (non-linear disabled)`),Fu(),Rm(9,`p-steps`,4),Fu()),t&2&&(tb(5),Om(`model`,c.items)(`activeIndex`,c.activeIndex()),tb(4),Om(`model`,c.items)(`activeIndex`,c.activeIndex())(`readonly`,!0))},dependencies:[fe,q],encapsulation:2})}}return r})();export{Ze as StepsDemo};