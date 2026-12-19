import{t as u}from"./chunk-BiaBKpsr.js";import{$i as pa,Aa as xm,Br as Ym,Da as x2,Ea as wm,En as Ki,Ht as AU,Ir as Xn,K as X,Kr as Zs,Lt as $o,Mi as jm,Oa as xH,Oi as iT,Pt as $S,Qr as aS,Si as g,Ta as wS,Un as Om,Vn as OH,Vr as Yt,Wn as P,Yn as QS,Yt as Bm,ai as bS,at as m,cn as F_,cr as Sh,ct as F,da as tb,en as D,gn as Hu,ia as rp,in as ES,ja as y_,kr as Vw,li as ca,lt as q$1,mi as da,mr as Tm,mt as I,nr as Rr,nt as Re,oa as sT,rn as EB,rt as at,sa as se,ti as av,tr as Rm,un as Fu,ur as T,vn as IB,wi as hM,yi as fa,zi as lS}from"./main-LIKQR2UW.js";var He=`

    .p-accordionpanel {
        display: flex;
        flex-direction: column;
        border-style: solid;
        border-width: dt('accordion.panel.border.width');
        border-color: dt('accordion.panel.border.color');
    }

    .p-accordionheader {
        all: unset;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: dt('accordion.header.padding');
        color: dt('accordion.header.color');
        background: dt('accordion.header.background');
        border-style: solid;
        border-width: dt('accordion.header.border.width');
        border-color: dt('accordion.header.border.color');
        font-weight: dt('accordion.header.font.weight');
        border-radius: dt('accordion.header.border.radius');
        transition:
            background dt('accordion.transition.duration'),
            color dt('accordion.transition.duration'),
            outline-color dt('accordion.transition.duration'),
            box-shadow dt('accordion.transition.duration');
        outline-color: transparent;
    }

    .p-accordionpanel:first-child > .p-accordionheader {
        border-width: dt('accordion.header.first.border.width');
        border-start-start-radius: dt('accordion.header.first.top.border.radius');
        border-start-end-radius: dt('accordion.header.first.top.border.radius');
    }

    .p-accordionpanel:last-child > .p-accordionheader {
        border-end-start-radius: dt('accordion.header.last.bottom.border.radius');
        border-end-end-radius: dt('accordion.header.last.bottom.border.radius');
    }

    .p-accordionpanel:last-child.p-accordionpanel-active > .p-accordionheader {
        border-end-start-radius: dt('accordion.header.last.active.bottom.border.radius');
        border-end-end-radius: dt('accordion.header.last.active.bottom.border.radius');
    }

    .p-accordionheader-toggle-icon {
        color: dt('accordion.header.toggle.icon.color');
    }

    .p-accordionpanel:not(.p-disabled) .p-accordionheader:focus-visible {
        box-shadow: dt('accordion.header.focus.ring.shadow');
        outline: dt('accordion.header.focus.ring.width') dt('accordion.header.focus.ring.style') dt('accordion.header.focus.ring.color');
        outline-offset: dt('accordion.header.focus.ring.offset');
    }

    .p-accordionpanel:not(.p-accordionpanel-active):not(.p-disabled) > .p-accordionheader:hover {
        background: dt('accordion.header.hover.background');
        color: dt('accordion.header.hover.color');
    }

    .p-accordionpanel:not(.p-accordionpanel-active):not(.p-disabled) .p-accordionheader:hover .p-accordionheader-toggle-icon {
        color: dt('accordion.header.toggle.icon.hover.color');
    }

    .p-accordionpanel:not(.p-disabled).p-accordionpanel-active > .p-accordionheader {
        background: dt('accordion.header.active.background');
        color: dt('accordion.header.active.color');
    }

    .p-accordionpanel:not(.p-disabled).p-accordionpanel-active > .p-accordionheader .p-accordionheader-toggle-icon {
        color: dt('accordion.header.toggle.icon.active.color');
    }

    .p-accordionpanel:not(.p-disabled).p-accordionpanel-active > .p-accordionheader:hover {
        background: dt('accordion.header.active.hover.background');
        color: dt('accordion.header.active.hover.color');
    }

    .p-accordionpanel:not(.p-disabled).p-accordionpanel-active > .p-accordionheader:hover .p-accordionheader-toggle-icon {
        color: dt('accordion.header.toggle.icon.active.hover.color');
    }

    .p-accordioncontent {
        display: grid;
        grid-template-rows: 1fr;
    }

    .p-accordioncontent-wrapper {
        min-height: 0;
    }

    .p-accordioncontent-content {
        border-style: solid;
        border-width: dt('accordion.content.border.width');
        border-color: dt('accordion.content.border.color');
        background-color: dt('accordion.content.background');
        color: dt('accordion.content.color');
        padding: dt('accordion.content.padding');
    }


/* For ngx-prime */
.p-accordionheader-toggle-icon.icon-start {
    order: -1;
}

.p-accordionheader:has(.p-accordionheader-toggle-icon.icon-start) {
    justify-content: flex-start;
    gap: dt('accordion.header.padding');
}

.p-accordionheader.p-ripple {
    overflow: hidden;
    position: relative;
}

.p-accordioncontent .p-motion {
    display: grid;
    grid-template-rows: 1fr;
}
`;var Te={root:`p-accordion p-component`,panel:({instance:t})=>[`p-accordionpanel`,{"p-accordionpanel-active":t.active(),"p-disabled":t.disabled()}],header:`p-accordionheader`,toggleicon:`p-accordionheader-toggle-icon`,contentContainer:`p-accordioncontent`,contentWrapper:`p-accordioncontent-wrapper`,content:`p-accordioncontent-content`};var _=(()=>{class t extends Rr{name=`accordion`;style=He;classes=Te;static ɵfac=(()=>{let e;return function(o){return(e||(e=Sh(t)))(o||t)}})();static ɵprov=P({token:t,factory:t.ɵfac})}return t})();var Ce=new T(`ACCORDION_PANEL_INSTANCE`);var ye=new T(`ACCORDION_HEADER_INSTANCE`);var _e=new T(`ACCORDION_CONTENT_INSTANCE`);var De=new T(`ACCORDION_INSTANCE`);var q=(()=>{class t extends AU{$pcAccordionPanel=g(Ce,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=g(q$1,{self:!0});componentName=`AccordionPanel`;onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptm(`root`))}pcAccordion=g(Ki(()=>M));value=IB(void 0);disabled=Yt(!1,{transform:e=>I(e)});active=pa(()=>this.pcAccordion.multiple()?this.valueEquals(this.pcAccordion.value(),this.value()):this.pcAccordion.value()===this.value());valueEquals(e,n){return Array.isArray(e)?e.includes(n):e===n}_componentStyle=g(_);static ɵfac=(()=>{let e;return function(o){return(e||(e=Sh(t)))(o||t)}})();static ɵcmp=(function(){return ca({type:t,selectors:[[`p-accordion-panel`],[`p-accordionpanel`]],hostVars:4,hostBindings:function(o,a){o&2&&(xm(`data-p-disabled`,a.disabled())(`data-p-active`,a.active()),$S(a.cx(`panel`)))},inputs:{value:[1,`value`],disabled:[1,`disabled`]},outputs:{value:`valueChange`},features:[Hu([_,{provide:Ce,useExisting:t},{provide:hM,useExisting:t}]),Vw([q$1]),wm],ngContentSelectors:[`*`],decls:1,vars:0,template:function(o,a){o&1&&(da(),fa(0))},dependencies:[F],encapsulation:2})})()}return t})();var Y=(()=>{class t extends AU{$pcAccordionHeader=g(ye,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=g(q$1,{self:!0});componentName=`AccordionHeader`;onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptm(`root`))}pcAccordion=g(Ki(()=>M));pcAccordionPanel=g(Ki(()=>q));id=pa(()=>`${this.pcAccordion.id()}_accordionheader_${this.pcAccordionPanel.value()}`);active=pa(()=>this.pcAccordionPanel.active());panel=Yt();headerDisabled=Yt(!1,{alias:`disabled`,transform:e=>I(e)});disabled=pa(()=>this.pcAccordionPanel.disabled()||this.headerDisabled());ariaControls=pa(()=>`${this.pcAccordion.id()}_accordioncontent_${this.pcAccordionPanel.value()}`);toggleicon;onClick(e){if(this.focusFromPointer=!1,this.disabled())return;let n=this.active();this.changeActiveValue();let o=this.active(),a=this.pcAccordionPanel.value();!n&&o?this.pcAccordion.onOpen.emit({originalEvent:e,index:a}):n&&!o&&this.pcAccordion.onClose.emit({originalEvent:e,index:a})}focusFromPointer=!1;onMouseDown(){this.focusFromPointer=!0}onFocus(){let e=this.focusFromPointer;this.focusFromPointer=!1,!e&&this.pcAccordion.selectOnFocus()&&!this.active()&&this.onClick()}onKeydown(e){switch(e.code){case`ArrowDown`:this.arrowDownKey(e);break;case`ArrowUp`:this.arrowUpKey(e);break;case`Home`:this.onHomeKey(e);break;case`End`:this.onEndKey(e);break;case`Enter`:case`Space`:case`NumpadEnter`:this.onEnterKey(e)}}_componentStyle=g(_);changeActiveValue(){this.pcAccordion.updateValue(this.pcAccordionPanel.value())}findPanel(e){return e?.closest(`[data-pc-name="accordionpanel"]`)}findHeader(e){return xH(e,`[data-pc-name="accordionheader"]`)}findNextPanel(e,n=!1){let o=n?e:e.nextElementSibling;return o?this.isPanelSkipped(o)?this.findNextPanel(o):this.findHeader(o):null}findPrevPanel(e,n=!1){let o=n?e:e.previousElementSibling;return o?this.isPanelSkipped(o)?this.findPrevPanel(o):this.findHeader(o):null}isPanelSkipped(e){let n=this.findHeader(e);return!!F_(e,`data-p-disabled`)||!!n&&!!F_(n,`data-p-disabled`)}findFirstPanel(){return this.findNextPanel(this.pcAccordion.el.nativeElement.firstElementChild,!0)}findLastPanel(){return this.findPrevPanel(this.pcAccordion.el.nativeElement.lastElementChild,!0)}changeFocusedPanel(e,n){OH(n)}arrowDownKey(e){let n=this.findNextPanel(this.findPanel(e.currentTarget));n?this.changeFocusedPanel(e,n):this.onHomeKey(e),e.preventDefault()}arrowUpKey(e){let n=this.findPrevPanel(this.findPanel(e.currentTarget));n?this.changeFocusedPanel(e,n):this.onEndKey(e),e.preventDefault()}onHomeKey(e){let n=this.findFirstPanel();this.changeFocusedPanel(e,n),e.preventDefault()}onEndKey(e){let n=this.findLastPanel();this.changeFocusedPanel(e,n),e.preventDefault()}onEnterKey(e){this.onClick(e),e.preventDefault()}get dataP(){return this.cn({active:this.active()})}static ɵfac=(()=>{let e;return function(o){return(e||(e=Sh(t)))(o||t)}})();static ɵcmp=(function(){let e=[`toggleicon`],n=[`*`],o=c=>({active:c});function a(c,r){}function ee(c,r){c&1&&Tm(0,a,0,0,`ng-template`)}function U(c,r){if(c&1&&Tm(0,ee,1,0,null,0),c&2){let i=ES();Om(`ngTemplateOutlet`,i.toggleicon)(`ngTemplateOutletContext`,sT(2,o,i.active()))}}function Ee(c,r){if(c&1&&Rm(0,`span`,3),c&2){let i=ES(3);$S(i.cn(i.cx(`toggleicon`),i.pcAccordion.collapseIcon())),Om(`pBind`,i.ptm(`toggleicon`)),xm(`aria-hidden`,!0)}}function Ne(c,r){if(c&1&&(rp(),Rm(0,`svg`,4)),c&2){let i=ES(3);$S(i.cx(`toggleicon`)),Om(`pBind`,i.ptm(`toggleicon`)),xm(`aria-hidden`,!0)}}function Ie(c,r){if(c&1&&(aS(0,Ee,1,4,`span`,1),aS(1,Ne,1,4,`svg`,2)),c&2){let i=ES(2);lS(i.pcAccordion.collapseIcon()?0:-1),tb(),lS(i.pcAccordion.collapseIcon()?-1:1)}}function Pe(c,r){if(c&1&&Rm(0,`span`,3),c&2){let i=ES(3);$S(i.cn(i.cx(`toggleicon`),i.pcAccordion.expandIcon())),Om(`pBind`,i.ptm(`toggleicon`)),xm(`aria-hidden`,!0)}}function Me(c,r){if(c&1&&(rp(),Rm(0,`svg`,5)),c&2){let i=ES(3);Om(`pBind`,i.ptm(`toggleicon`)),xm(`aria-hidden`,!0)}}function Se(c,r){if(c&1&&(aS(0,Pe,1,4,`span`,1),aS(1,Me,1,2,`svg`,5)),c&2){let i=ES(2);lS(i.pcAccordion.expandIcon()?0:-1),tb(),lS(i.pcAccordion.expandIcon()?-1:1)}}function Oe(c,r){if(c&1&&(aS(0,Ie,2,2),aS(1,Se,2,2)),c&2){let i=ES();lS(i.active()?0:-1),tb(),lS(i.active()?-1:1)}}return ca({type:t,selectors:[[`p-accordion-header`],[`p-accordionheader`]],contentQueries:function(r,i,S){if(r&1&&Bm(S,e,5),r&2){let E;bS(E=wS())&&(i.toggleicon=E.first)}},hostVars:13,hostBindings:function(r,i){r&1&&jm(`click`,function(E){return i.onClick(E)})(`mousedown`,function(){return i.onMouseDown()})(`focus`,function(){return i.onFocus()})(`keydown`,function(E){return i.onKeydown(E)}),r&2&&(xm(`id`,i.id())(`aria-expanded`,i.active())(`aria-controls`,i.ariaControls())(`aria-disabled`,i.disabled())(`role`,`button`)(`tabindex`,i.disabled()?`-1`:`0`)(`data-p-active`,i.active())(`data-p-disabled`,i.disabled())(`data-p`,i.dataP),$S(i.cx(`header`)),Ym(`user-select`,`none`))},inputs:{panel:[1,`panel`],headerDisabled:[1,`disabled`,`headerDisabled`]},features:[Hu([_,{provide:ye,useExisting:t},{provide:hM,useExisting:t}]),Vw([X,q$1]),wm],ngContentSelectors:n,decls:3,vars:1,consts:[[4,`ngTemplateOutlet`,`ngTemplateOutletContext`],[3,`class`,`pBind`],[`data-p-icon`,`chevron-up`,3,`class`,`pBind`],[3,`pBind`],[`data-p-icon`,`chevron-up`,3,`pBind`],[`data-p-icon`,`chevron-down`,3,`pBind`]],template:function(r,i){r&1&&(da(),fa(0),aS(1,U,1,4)(2,Oe,2,2)),r&2&&(tb(),lS(i.toggleicon?1:2))},dependencies:[m,u,F,q$1,y_],encapsulation:2})})()}return t})();var Z=(()=>{class t extends AU{$pcAccordionContent=g(_e,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=g(q$1,{self:!0});componentName=`AccordionContent`;onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptm(`root`))}pcAccordion=g(Ki(()=>M));pcAccordionPanel=g(Ki(()=>q));active=pa(()=>this.pcAccordionPanel.active());ariaLabelledby=pa(()=>`${this.pcAccordion.id()}_accordionheader_${this.pcAccordionPanel.value()}`);id=pa(()=>`${this.pcAccordion.id()}_accordioncontent_${this.pcAccordionPanel.value()}`);_componentStyle=g(_);ptParams=pa(()=>({context:this.active()}));computedMotionOptions=pa(()=>D(D({},this.ptm(`motion`,this.ptParams())),this.pcAccordion.computedMotionOptions()));static ɵfac=(()=>{let e;return function(o){return(e||(e=Sh(t)))(o||t)}})();static ɵcmp=(function(){return ca({type:t,selectors:[[`p-accordion-content`],[`p-accordioncontent`]],hostVars:6,hostBindings:function(o,a){o&2&&(xm(`id`,a.id())(`role`,`region`)(`data-p-active`,a.active())(`aria-labelledby`,a.ariaLabelledby()),$S(a.cx(`contentContainer`)))},exportAs:[`ngAccordionPanel`],features:[Hu([_,{provide:_e,useExisting:t},{provide:hM,useExisting:t}]),Vw([q$1]),wm],ngContentSelectors:[`*`],decls:4,vars:10,consts:[[`name`,`p-collapsible`,`hideStrategy`,`visibility`,3,`visible`,`mountOnEnter`,`unmountOnLeave`,`options`],[3,`pBind`]],template:function(o,a){o&1&&(da(),Zs(0,`p-motion`,0)(1,`div`,1)(2,`div`,1),fa(3),Fu()()()),o&2&&(Om(`visible`,a.active())(`mountOnEnter`,!1)(`unmountOnLeave`,!1)(`options`,a.computedMotionOptions()),tb(),$S(a.cx(`contentWrapper`)),Om(`pBind`,a.ptm(`contentWrapper`,a.ptParams())),tb(),$S(a.cx(`content`)),Om(`pBind`,a.ptm(`content`,a.ptParams())))},dependencies:[F,q$1,at,Re],encapsulation:2})})()}return t})();var M=(()=>{class t extends AU{componentName=`Accordion`;$pcAccordion=g(De,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=g(q$1,{self:!0});onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptm(`root`))}value=IB(void 0);multiple=Yt(!1,{transform:e=>I(e)});styleClass=Yt();expandIcon=Yt();collapseIcon=Yt();selectOnFocus=Yt(!1,{transform:e=>I(e)});transitionOptions=Yt(`400ms cubic-bezier(0.86, 0, 0.07, 1)`);motionOptions=Yt(void 0);computedMotionOptions=pa(()=>D(D({},this.ptm(`motion`)),this.motionOptions()));onClose=EB();onOpen=EB();id=se(av(`pn_id_`));_componentStyle=g(_);onKeydown(e){if(e.target?.closest?.(`p-accordion-header, p-accordionheader`))switch(e.code){case`ArrowDown`:this.onTabArrowDownKey(e);break;case`ArrowUp`:this.onTabArrowUpKey(e);break;case`Home`:e.shiftKey||this.onTabHomeKey(e);break;case`End`:e.shiftKey||this.onTabEndKey(e)}}onTabArrowDownKey(e){let n=this.findNextHeaderAction(e.target.parentElement);n?this.changeFocusedTab(n):this.onTabHomeKey(e),e.preventDefault()}onTabArrowUpKey(e){let n=this.findPrevHeaderAction(e.target.parentElement);n?this.changeFocusedTab(n):this.onTabEndKey(e),e.preventDefault()}onTabHomeKey(e){let n=this.findFirstHeaderAction();this.changeFocusedTab(n),e.preventDefault()}changeFocusedTab(e){e&&OH(e)}findNextHeaderAction(e,n=!1){let o=n?e:e.nextElementSibling,a=xH(o,`[data-pc-section="accordionheader"]`);return a?F_(a,`data-p-disabled`)?this.findNextHeaderAction(a.parentElement):xH(a.parentElement,`[data-pc-section="accordionheader"]`):null}findPrevHeaderAction(e,n=!1){let o=n?e:e.previousElementSibling,a=xH(o,`[data-pc-section="accordionheader"]`);return a?F_(a,`data-p-disabled`)?this.findPrevHeaderAction(a.parentElement):xH(a.parentElement,`[data-pc-section="accordionheader"]`):null}findFirstHeaderAction(){let e=this.el.nativeElement.firstElementChild;return this.findNextHeaderAction(e,!0)}findLastHeaderAction(){let e=this.el.nativeElement.lastElementChild;return this.findPrevHeaderAction(e,!0)}onTabEndKey(e){let n=this.findLastHeaderAction();this.changeFocusedTab(n),e.preventDefault()}getBlockableElement(){return this.el.nativeElement.children[0]}updateValue(e){let n=this.value();if(this.multiple()){let o=Array.isArray(n)?[...n]:[],a=o.indexOf(e);a!==-1?o.splice(a,1):o.push(e),this.value.set(o)}else n===e?this.value.set(void 0):this.value.set(e)}static ɵfac=(()=>{let e;return function(o){return(e||(e=Sh(t)))(o||t)}})();static ɵcmp=(function(){return ca({type:t,selectors:[[`p-accordion`]],hostVars:2,hostBindings:function(o,a){o&1&&jm(`keydown`,function(U){return a.onKeydown(U)}),o&2&&$S(a.cn(a.cx(`root`),a.styleClass()))},inputs:{value:[1,`value`],multiple:[1,`multiple`],styleClass:[1,`styleClass`],expandIcon:[1,`expandIcon`],collapseIcon:[1,`collapseIcon`],selectOnFocus:[1,`selectOnFocus`],transitionOptions:[1,`transitionOptions`],motionOptions:[1,`motionOptions`]},outputs:{value:`valueChange`,onClose:`onClose`,onOpen:`onOpen`},features:[Hu([_,{provide:De,useExisting:t},{provide:hM,useExisting:t}]),Vw([q$1]),wm],ngContentSelectors:[`*`],decls:1,vars:0,template:function(o,a){o&1&&(da(),fa(0))},dependencies:[x2,F],encapsulation:2})})()}return t})();var xe=(()=>{class t{static ɵfac=function(n){return new(n||t)};static ɵmod=$o({type:t});static ɵinj=Xn({imports:[M,x2,q,Y,Z,F,x2,F]})}return t})();var Be=()=>[`0`,`1`];var pn=(()=>{class t{static{this.ɵfac=function(n){return new(n||t)}}static{this.ɵcmp=ca({type:t,selectors:[[`uk-accordion-demo`]],decls:40,vars:3,consts:[[1,`demo-page__title`],[1,`demo-section`],[1,`demo-section__title`],[`value`,`0`],[2,`margin`,`0`],[`value`,`1`],[`value`,`2`],[3,`value`,`multiple`]],template:function(n,o){n&1&&(Zs(0,`h1`,0),QS(1,`Accordion`),Fu(),Zs(2,`section`,1)(3,`h2`,2),QS(4,`Basic`),Fu(),Zs(5,`p-accordion`,3)(6,`p-accordion-panel`,3)(7,`p-accordion-header`),QS(8,`Header I`),Fu(),Zs(9,`p-accordion-content`)(10,`p`,4),QS(11,`Content of the first panel.`),Fu()()(),Zs(12,`p-accordion-panel`,5)(13,`p-accordion-header`),QS(14,`Header II`),Fu(),Zs(15,`p-accordion-content`)(16,`p`,4),QS(17,`Content of the second panel.`),Fu()()(),Zs(18,`p-accordion-panel`,6)(19,`p-accordion-header`),QS(20,`Header III`),Fu(),Zs(21,`p-accordion-content`)(22,`p`,4),QS(23,`Content of the third panel.`),Fu()()()()(),Zs(24,`section`,1)(25,`h2`,2),QS(26,`Multiple`),Fu(),Zs(27,`p-accordion`,7)(28,`p-accordion-panel`,3)(29,`p-accordion-header`),QS(30,`Header I`),Fu(),Zs(31,`p-accordion-content`)(32,`p`,4),QS(33,`Content of the first panel.`),Fu()()(),Zs(34,`p-accordion-panel`,5)(35,`p-accordion-header`),QS(36,`Header II`),Fu(),Zs(37,`p-accordion-content`)(38,`p`,4),QS(39,`Content of the second panel.`),Fu()()()()()),n&2&&(tb(27),Om(`value`,iT(2,Be))(`multiple`,!0))},dependencies:[xe,M,q,Y,Z],encapsulation:2})}}return t})();export{pn as AccordionDemo};