import{t as At}from"./chunk-iHClfwQb.js";import{n as xe}from"./chunk-GfLJfewr.js";import"./chunk-DKFnygQa.js";import{$i as pa,$r as aT,A as ln,Aa as xm,An as LH,Bt as A2,Ca as wB,Cr as V$1,Da as x2,Dr as Vb,Ea as wm,En as Ki,Ft as $b,G as V,Ir as Xn,Kn as PH,Kr as Zs,Lt as $o,Mi as jm,Nr as Wf,O as hn,Pt as $S,Qr as aS,Qt as CT,Si as g,T as Tt,Ta as wS,Tr as VS,U as N,Un as Om,Vn as OH,Vr as Yt,Wi as m_,Wn as P,Xi as pS,Yn as QS,Yt as Bm,Z as d,Zt as CB,_i as fS,ai as bS,at as m,br as Um,cr as Sh,da as tb,en as D,fi as dS,gn as Hu,h as Ve,hn as Hm,ia as rp,ii as bB,in as ES,j as re,ja as y_,kr as Vw,la as sy,li as ca,ln as Fm,lt as q,mr as Tm,ni as ay,nn as DS,nr as Rr,oa as sT,or as SS,qi as nd,qr as Zy,rn as EB,sa as se,ti as av,tr as Rm,ua as tT,un as Fu,ur as T,wi as hM,xr as Ut,y as c,yr as Uf,zi as lS,zr as YT,zt as $u}from"./main-LIKQR2UW.js";var jt=`
    
    .p-treeselect {
        display: inline-flex;
        cursor: pointer;
        position: relative;
        user-select: none;
        background: dt('treeselect.background');
        border: 1px solid dt('treeselect.border.color');
        transition:
            background dt('treeselect.transition.duration'),
            color dt('treeselect.transition.duration'),
            border-color dt('treeselect.transition.duration'),
            outline-color dt('treeselect.transition.duration'),
            box-shadow dt('treeselect.transition.duration');
        border-radius: dt('treeselect.border.radius');
        outline-color: transparent;
        box-shadow: dt('treeselect.shadow');
    }

    .p-treeselect:not(.p-disabled):hover {
        border-color: dt('treeselect.hover.border.color');
    }

    .p-treeselect:not(.p-disabled).p-focus {
        border-color: dt('treeselect.focus.border.color');
        box-shadow: dt('treeselect.focus.ring.shadow');
        outline: dt('treeselect.focus.ring.width') dt('treeselect.focus.ring.style') dt('treeselect.focus.ring.color');
        outline-offset: dt('treeselect.focus.ring.offset');
    }

    .p-treeselect.p-variant-filled {
        background: dt('treeselect.filled.background');
    }

    .p-treeselect.p-variant-filled:not(.p-disabled):hover {
        background: dt('treeselect.filled.hover.background');
    }

    .p-treeselect.p-variant-filled.p-focus {
        background: dt('treeselect.filled.focus.background');
    }

    .p-treeselect.p-invalid {
        border-color: dt('treeselect.invalid.border.color');
    }

    .p-treeselect.p-disabled {
        opacity: 1;
        background: dt('treeselect.disabled.background');
    }

    .p-treeselect-clear-icon {
        align-self: center;
        color: dt('treeselect.clear.icon.color');
        inset-inline-end: dt('treeselect.dropdown.width');
    }

    .p-treeselect-dropdown {
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        background: transparent;
        color: dt('treeselect.dropdown.color');
        width: dt('treeselect.dropdown.width');
        border-start-end-radius: dt('border.radius.md');
        border-end-end-radius: dt('border.radius.md');
    }

    .p-treeselect-label-container {
        overflow: hidden;
        flex: 1 1 auto;
        cursor: pointer;
    }

    .p-treeselect-label {
        display: flex;
        align-items: center;
        gap: calc(dt('treeselect.padding.y') / 2);
        white-space: nowrap;
        cursor: pointer;
        overflow: hidden;
        text-overflow: ellipsis;
        padding: dt('treeselect.padding.y') dt('treeselect.padding.x');
        color: dt('treeselect.color');
    }

    .p-treeselect-label.p-placeholder {
        color: dt('treeselect.placeholder.color');
    }

    .p-treeselect.p-invalid .p-treeselect-label.p-placeholder {
        color: dt('treeselect.invalid.placeholder.color');
    }

    .p-treeselect:has(.p-select-clear-icon) .p-treeselect-label {
        padding-inline-end: dt('treeselect.padding.x');
    }

    .p-treeselect.p-disabled .p-treeselect-label {
        color: dt('treeselect.disabled.color');
    }

    .p-treeselect-label-empty {
        overflow: hidden;
        visibility: hidden;
    }

    .p-treeselect-overlay {
        position: absolute;
        top: 0;
        left: 0;
        background: dt('treeselect.overlay.background');
        color: dt('treeselect.overlay.color');
        border: 1px solid dt('treeselect.overlay.border.color');
        border-radius: dt('treeselect.overlay.border.radius');
        box-shadow: dt('treeselect.overlay.shadow');
        overflow: hidden;
        min-width: 100%;
        will-change: transform;
    }

    .p-treeselect-tree-container {
        overflow: auto;
    }

    .p-treeselect-empty-message {
        padding: dt('treeselect.empty.message.padding');
        background: transparent;
    }

    .p-treeselect-fluid {
        display: flex;
    }

    .p-treeselect-overlay .p-tree {
        padding: dt('treeselect.tree.padding');
    }

    .p-treeselect-overlay .p-tree-loading {
        min-height: 3rem;
    }

    .p-treeselect-label .p-chip {
        padding-block-start: calc(dt('treeselect.padding.y') / 2);
        padding-block-end: calc(dt('treeselect.padding.y') / 2);
        border-radius: dt('treeselect.chip.border.radius');
    }

    .p-treeselect-label:has(.p-chip) {
        padding: calc(dt('treeselect.padding.y') / 2) calc(dt('treeselect.padding.x') / 2);
    }

    .p-treeselect-sm .p-treeselect-label {
        font-size: dt('treeselect.sm.font.size');
        padding-block: dt('treeselect.sm.padding.y');
        padding-inline: dt('treeselect.sm.padding.x');
    }

    .p-treeselect-sm .p-treeselect-dropdown .p-icon {
        font-size: dt('treeselect.sm.font.size');
        width: dt('treeselect.sm.font.size');
        height: dt('treeselect.sm.font.size');
    }

    .p-treeselect-lg .p-treeselect-label {
        font-size: dt('treeselect.lg.font.size');
        padding-block: dt('treeselect.lg.padding.y');
        padding-inline: dt('treeselect.lg.padding.x');
    }

    .p-treeselect-lg .p-treeselect-dropdown .p-icon {
        font-size: dt('treeselect.lg.font.size');
        width: dt('treeselect.lg.font.size');
        height: dt('treeselect.lg.font.size');
    }


    /* For ngx-prime */

    .p-treeselect.ng-invalid.ng-dirty {
        border-color: dt('treeselect.invalid.border.color');
    }

    p-treeselect.ng-invalid.ng-dirty.p-focus {
        border-color: dt('treeselect.focus.border.color');
    }

    p-treeselect.ng-invalid.ng-dirty .p-treeselect-label.p-placeholder {
        color: dt('treeselect.invalid.placeholder.color');
    }

    .p-treeselect-clear-icon.p-icon {
        flex-shrink: 0;
    }
`;var Wt={root:({instance:r})=>D({position:r.$appendTo()===`self`?`relative`:void 0},r.containerStyle())};var Gt={root:({instance:r})=>[`p-treeselect p-component p-inputwrapper`,{"p-treeselect-display-chip":r.display()===`chip`,"p-disabled":r.$disabled(),"p-invalid":r.invalid(),"p-focus":r.focused,"p-variant-filled":r.$variant()===`filled`,"p-inputwrapper-filled":!r.emptyValue,"p-inputwrapper-focus":r.focused||r.overlayVisible,"p-treeselect-open":r.overlayVisible,"p-treeselect-clearable":r.showClear(),"p-treeselect-fluid":r.hasFluid,"p-treeselect-sm p-inputfield-sm":r.size()===`small`,"p-treeselect-lg p-inputfield-lg":r.size()===`large`}],labelContainer:`p-treeselect-label-container`,label:({instance:r})=>[`p-treeselect-label`,{"p-placeholder":r.label===r.placeholder(),"p-treeselect-label-empty":!r.placeholder()&&r.emptyValue}],clearIcon:`p-treeselect-clear-icon`,chip:`p-treeselect-chip-item`,pcChip:`p-treeselect-chip`,dropdown:`p-treeselect-dropdown`,dropdownIcon:`p-treeselect-dropdown-icon`,panel:`p-treeselect-overlay p-component-overlay p-component`,treeContainer:`p-treeselect-tree-container`,emptyMessage:`p-treeselect-empty-message`};var Ke=(()=>{class r extends Rr{name=`treeselect`;style=jt;classes=Gt;inlineStyles=Wt;static ɵfac=(()=>{let t;return function(s){return(t||(t=Sh(r)))(s||r)}})();static ɵprov=P({token:r,factory:r.ɵfac})}return r})();var Jt={provide:re,useExisting:Ki(()=>W),multi:!0};var Qe=new T(`TREESELECT_INSTANCE`);var W=(()=>{class r extends c{componentName=`TreeSelect`;$pcTreeSelect=g(Qe,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=g(q,{self:!0});_componentStyle=g(Ke);onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms([`host`,`root`]))}inputId=Yt();scrollHeight=Yt(`400px`);metaKeySelection=Yt(!1,{transform:YT});display=Yt(`comma`);selectionMode=Yt(`single`);tabindex=Yt(`0`);ariaLabel=Yt();ariaLabelledBy=Yt();placeholder=Yt();panelClass=Yt();panelStyle=Yt();panelStyleClass=Yt();containerStyle=Yt();containerStyleClass=Yt();labelStyle=Yt();labelStyleClass=Yt();overlayOptions=Yt();emptyMessage=Yt(``);filter=Yt(!1,{transform:YT});filterBy=Yt(`label`);filterMode=Yt(`lenient`);filterPlaceholder=Yt();filterLocale=Yt();filterInputAutoFocus=Yt(!0,{transform:YT});propagateSelectionDown=Yt(!0,{transform:YT});propagateSelectionUp=Yt(!0,{transform:YT});showClear=Yt(!1,{transform:YT});resetFilterOnHide=Yt(!0,{transform:YT});virtualScroll=Yt();virtualScrollItemSize=Yt();virtualScrollOptions=Yt();autofocus=Yt(void 0,{transform:YT});options=Yt();loading=Yt(void 0,{transform:YT});loadingMode=Yt(`mask`);size=Yt();variant=Yt();fluid=Yt(void 0,{transform:YT});appendTo=Yt(void 0);motionOptions=Yt(void 0);onNodeExpand=EB();onNodeCollapse=EB();onShow=EB();onHide=EB();onClear=EB();onFilter=EB();onFocus=EB();onBlur=EB();onNodeUnselect=EB();onNodeSelect=EB();$appendTo=pa(()=>this.appendTo()||this.config.overlayAppendTo());focusInput=CB(`focusInput`);filterViewChild=CB(`filter`);treeViewChild=CB(`tree`);panelEl=CB(`panel`);overlayViewChild=CB(`overlay`);firstHiddenFocusableElementOnOverlay=CB(`firstHiddenFocusableEl`);lastHiddenFocusableElementOnOverlay=CB(`lastHiddenFocusableEl`);$variant=pa(()=>this.variant()||this.config.inputStyle()||this.config.inputVariant());pcFluid=g(V,{optional:!0,host:!0,skipSelf:!0});get hasFluid(){return this.fluid()??!!this.pcFluid}filteredNodes;filterValue=null;serializedValue;valueTemplate;headerTemplate=bB(`header`,{descendants:!1});emptyTemplate;footerTemplate=bB(`footer`,{descendants:!1});clearIconTemplate;triggerIconTemplate;dropdownIconTemplate;filterIconTemplate;closeIconTemplate=bB(`closeicon`,{descendants:!1});itemTogglerIconTemplate;itemCheckboxIconTemplate;itemLoadingIconTemplate;templates=wB(A2);_valueTemplate;_headerTemplate;_emptyTemplate;_footerTemplate;_clearIconTemplate;_triggerIconTemplate;_filterIconTemplate;_closeIconTemplate;_itemTogglerIconTemplate;_itemCheckboxIconTemplate;_itemLoadingIconTemplate;_dropdownIconTemplate;focused;overlayVisible;value;expandedNodes=[];templateMap;listId=``;constructor(){super(),Ut(()=>{this.options(),this.updateTreeState()})}onHostClick(t){this.onClick(t)}onInit(){this.listId=av(`pn_id_`)+`_list`,this.updateTreeState()}onAfterContentInit(){this.templates().length&&(this.templateMap={}),this.templates().forEach(t=>{switch(t.getType()){case`value`:this._valueTemplate=t.template;break;case`header`:this._headerTemplate=t.template;break;case`empty`:this._emptyTemplate=t.template;break;case`footer`:this._footerTemplate=t.template;break;case`clearicon`:this._clearIconTemplate=t.template;break;case`triggericon`:this._triggerIconTemplate=t.template;break;case`filtericon`:this._filterIconTemplate=t.template;break;case`closeicon`:this._closeIconTemplate=t.template;break;case`itemtogglericon`:this._itemTogglerIconTemplate=t.template;break;case`itemcheckboxicon`:this._itemCheckboxIconTemplate=t.template;break;case`dropdownicon`:this._dropdownIconTemplate=t.template;break;case`itemloadingicon`:this._itemLoadingIconTemplate=t.template;break;default:{let i=t.name();i?this.templateMap[i]=t.template:this.valueTemplate=t.template;break}}})}onOverlayBeforeEnter(){if(this.filter())V$1(this.filterValue)&&this.treeViewChild()?._filter(this.filterValue),this.filterInputAutoFocus()&&this.filterViewChild()?.nativeElement.focus();else{let t=this.panelEl()?.nativeElement,i=Zy(t);i&&i.length>0&&i[0].focus()}}onOverlayBeforeHide(){let t=Zy(this.el.nativeElement);t&&t.length>0&&t[0].focus()}onSelectionChange(t){this.value=t,this.onModelChange(this.value),this.cd.markForCheck()}onClick(t){if(this.$disabled())return;let i=t.target?.getAttribute?.(`data-pc-section`);!this.overlayViewChild()?.el?.nativeElement?.contains(t.target)&&i!==`box`&&i!==`icon`&&(this.overlayVisible?this.hide():this.show(),this.focusInput()?.nativeElement.focus())}onKeyDown(t){switch(t.code){case`ArrowDown`:this.overlayVisible||(this.show(),t.preventDefault()),this.onArrowDown(t),t.preventDefault();break;case`Space`:case`Enter`:this.overlayVisible||(this.show(),t.preventDefault());break;case`Escape`:this.overlayVisible&&(this.hide(),this.focusInput()?.nativeElement.focus(),t.preventDefault());break;case`Tab`:this.onTabKey(t)}}onFilterInput(t){this.filterValue=t.target.value;let i=this.treeViewChild();i?._filter(this.filterValue),this.onFilter.emit({filter:this.filterValue,filteredValue:i?._filteredNodesBacking}),setTimeout(()=>{this.overlayViewChild()?.alignOverlay()})}onArrowDown(t){let i=this.panelEl();if(this.overlayVisible&&i?.nativeElement){let s=Zy(i.nativeElement,`[data-pc-section="node"]`);s&&s.length>0&&s[0].focus(),t.preventDefault()}}onFirstHiddenFocus(t){let i=this.focusInput(),s=t.relatedTarget===i?.nativeElement?LH(this.overlayViewChild()?.overlayViewChild()?.nativeElement,`:not([data-p-hidden-focusable="true"])`):i?.nativeElement;OH(s)}onLastHiddenFocus(t){let i=this.focusInput(),s=t.relatedTarget===i?.nativeElement?PH(this.overlayViewChild()?.overlayViewChild()?.nativeElement,`:not([data-p-hidden-focusable="true"])`):i?.nativeElement;OH(s)}show(){this.overlayVisible=!0}hide(t){this.overlayVisible=!1,this.resetFilter(),this.onHide.emit(t),this.cd.markForCheck()}clear(t){this.value=null,this.resetExpandedNodes(),this.resetPartialSelected(),this.onModelChange(this.value),this.onClear.emit(void 0),t.stopPropagation()}checkValue(){return this.value!==null&&V$1(this.value)}onTabKey(t,i=!1){i||(this.overlayVisible&&this.hasFocusableElements()?(OH(t.shiftKey?this.lastHiddenFocusableElementOnOverlay()?.nativeElement:this.firstHiddenFocusableElementOnOverlay()?.nativeElement),t.preventDefault()):this.overlayVisible&&this.hide(this.filter()))}hasFocusableElements(){return Zy(this.overlayViewChild()?.overlayViewChild()?.nativeElement,`:not([data-p-hidden-focusable="true"])`).length>0}resetFilter(){if(this.filter()&&!this.resetFilterOnHide()){let t=this.treeViewChild();this.filteredNodes=t?._filteredNodesBacking,t?.resetFilter()}else this.filterValue=null}updateTreeState(){if(this.value){let t=this.selectionMode()===`single`?[this.value]:[...this.value];this.resetExpandedNodes(),this.resetPartialSelected(),t&&this.options()&&this.updateTreeBranchState(null,null,t)}}updateTreeBranchState(t,i,s){if(t){if(this.isSelected(t)&&(this.expandPath(i),s.splice(s.indexOf(t),1)),s.length>0&&t.children)for(let _ of t.children)this.updateTreeBranchState(_,[...i,t],s)}else for(let _ of this.options())this.updateTreeBranchState(_,[],s)}expandPath(t){for(let i of t)i.expanded=!0;this.expandedNodes=[...t]}nodeExpand(t){this.onNodeExpand.emit(t),this.expandedNodes.push(t.node),setTimeout(()=>{this.overlayViewChild()?.alignOverlay()})}nodeCollapse(t){this.onNodeCollapse.emit(t),this.expandedNodes.splice(this.expandedNodes.indexOf(t.node),1),setTimeout(()=>{this.overlayViewChild()?.alignOverlay()})}resetExpandedNodes(){for(let t of this.expandedNodes)t.expanded=!1;this.expandedNodes=[]}resetPartialSelected(t=this.options()){if(t)for(let i of t)i.partialSelected=!1,i.children&&i.children?.length>0&&this.resetPartialSelected(i.children)}findSelectedNodes(t,i,s){if(t){if(this.isSelected(t)&&(s.push(t),delete i[t.key]),Object.keys(i).length&&t.children)for(let _ of t.children)this.findSelectedNodes(_,i,s)}else for(let _ of this.options())this.findSelectedNodes(_,i,s)}isSelected(t){return this.findIndexInSelection(t)!=-1}findIndexInSelection(t){let i=-1;if(this.value)if(this.selectionMode()===`single`)i=this.value.key&&this.value.key===t.key||this.value==t?0:-1;else for(let s=0;s<this.value.length;s++){let _=this.value[s];if(_.key&&_.key===t.key||_==t){i=s;break}}return i}onSelect(t){this.onNodeSelect.emit(t),this.selectionMode()===`single`&&(this.hide(),this.focusInput()?.nativeElement.focus())}onUnselect(t){this.onNodeUnselect.emit(t)}onInputFocus(t){this.$disabled()||(this.focused=!0,this.onFocus.emit(t))}onInputBlur(t){this.focused=!1,this.onBlur.emit(t),this.onModelTouched()}writeControlValue(t){this.value=t,this.updateTreeState(),this.cd.markForCheck()}get emptyValue(){return!this.value||Object.keys(this.value).length===0}get emptyOptions(){return!this.options()||this.options().length===0}get label(){let t=this.value||[];return t.length?t.map(i=>i.label).join(`, `):this.selectionMode()===`single`&&this.value?t.label:this.placeholder()}static ɵfac=function(i){return new(i||r)};static ɵcmp=(function(){let t=[`header`],i=[`footer`],s=[`closeicon`],_=[`value`],w=[`empty`],We=[`clearicon`],Ge=[`triggericon`],Je=[`dropdownicon`],Xe=[`filtericon`],Ye=[`itemtogglericon`],Ze=[`itemcheckboxicon`],et=[`itemloadingicon`],tt=[`focusInput`],nt=[`filter`],lt=[`tree`],it=[`panel`],at=[`overlay`],ot=[`firstHiddenFocusableEl`],rt=[`lastHiddenFocusableEl`],st=(n,a)=>({$implicit:n,placeholder:a}),ae=(n,a)=>({$implicit:n,options:a}),dt=n=>({"max-height":n}),pt=n=>({$implicit:n}),ct=(n,a)=>({$implicit:n,partialSelected:a});function ut(n,a){n&1&&Fm(0)}function mt(n,a){if(n&1&&Tm(0,ut,1,0,`ng-container`,20),n&2){let e=ES();Om(`ngTemplateOutlet`,e.valueTemplate||e._valueTemplate)(`ngTemplateOutletContext`,aT(2,st,e.value,e.placeholder()))}}function gt(n,a){if(n&1&&QS(0),n&2){let e=ES(2);$u(` `,e.label||`empty`,` `)}}function ft(n,a){if(n&1&&(Zs(0,`div`,14),Rm(1,`p-chip`,21),Fu()),n&2){let e=a.$implicit,l=ES(3);$S(l.cx(`chipItem`)),Om(`pBind`,l.ptm(`chipItem`)),tb(),$S(l.cx(`pcChip`)),Om(`unstyled`,l.unstyled())(`label`,e.label)(`pt`,l.ptm(`pcChip`))}}function ht(n,a){if(n&1&&QS(0),n&2){let e=ES(3);$u(` `,e.placeholder()||`empty`,` `)}}function _t(n,a){if(n&1&&(fS(0,ft,2,8,`div`,18,dS),aS(2,ht,1,1)),n&2){let e=ES(2);pS(e.value),tb(2),lS(e.emptyValue?2:-1)}}function yt(n,a){if(n&1&&aS(0,gt,1,1)(1,_t,3,1),n&2){let e=ES();lS(e.display()===`comma`?0:1)}}function vt(n,a){if(n&1){let e=DS();rp(),Zs(0,`svg`,23),jm(`click`,function(o){Uf(e);let u=ES(2);return Wf(u.clear(o))}),Fu()}if(n&2){let e=ES(2);$S(e.cx(`clearIcon`)),Om(`pBind`,e.ptm(`clearIcon`))}}function bt(n,a){}function St(n,a){n&1&&Tm(0,bt,0,0,`ng-template`)}function Tt(n,a){if(n&1){let e=DS();Zs(0,`span`,24),jm(`click`,function(o){Uf(e);let u=ES(2);return Wf(u.clear(o))}),Tm(1,St,1,0,null,25),Fu()}if(n&2){let e=ES(2);$S(e.cx(`clearIcon`)),Om(`pBind`,e.ptm(`clearIcon`)),tb(),Om(`ngTemplateOutlet`,e.clearIconTemplate||e._clearIconTemplate)}}function Ct(n,a){if(n&1&&(aS(0,vt,1,3,`svg`,22),aS(1,Tt,2,4,`span`,18)),n&2){let e=ES();lS(!e.clearIconTemplate&&!e._clearIconTemplate?0:-1),tb(),lS(e.clearIconTemplate||e.clearIconTemplate?1:-1)}}function It(n,a){if(n&1&&(rp(),Rm(0,`svg`,26)),n&2){let e=ES();$S(e.cx(`dropdownIcon`)),Om(`pBind`,e.ptm(`dropdownIcon`))}}function wt(n,a){}function xt(n,a){n&1&&Tm(0,wt,0,0,`ng-template`)}function Mt(n,a){if(n&1&&(Zs(0,`span`,14),Tm(1,xt,1,0,null,25),Fu()),n&2){let e=ES();$S(e.cx(`dropdownIcon`)),Om(`pBind`,e.ptm(`dropdownIcon`)),tb(),Om(`ngTemplateOutlet`,e.triggerIconTemplate||e._triggerIconTemplate||e.dropdownIconTemplate||e._dropdownIconTemplate)}}function Et(n,a){n&1&&Fm(0)}function Nt(n,a){n&1&&Fm(0)}function Ot(n,a){if(n&1&&Tm(0,Nt,1,0,`ng-container`,25),n&2){let e=ES(3);Om(`ngTemplateOutlet`,e.emptyTemplate||e._emptyTemplate)}}function Ft(n,a){n&1&&Tm(0,Ot,1,1,`ng-template`,null,7,CT)}function kt(n,a){n&1&&Fm(0)}function Vt(n,a){if(n&1&&Tm(0,kt,1,0,`ng-container`,20),n&2){let e=a.$implicit,l=ES(3);Om(`ngTemplateOutlet`,l.itemTogglerIconTemplate||l._itemTogglerIconTemplate)(`ngTemplateOutletContext`,sT(2,pt,e))}}function Dt(n,a){n&1&&Tm(0,Vt,1,4,`ng-template`,null,8,CT)}function Bt(n,a){n&1&&Fm(0)}function Ht(n,a){if(n&1&&Tm(0,Bt,1,0,`ng-container`,20),n&2){let e=a.$implicit,l=a.partialSelected,o=ES(3);Om(`ngTemplateOutlet`,o.itemCheckboxIconTemplate||o._itemCheckboxIconTemplate)(`ngTemplateOutletContext`,aT(2,ct,e,l))}}function Lt(n,a){n&1&&Tm(0,Ht,1,5,`ng-template`,null,9,CT)}function qt(n,a){n&1&&Fm(0)}function At$1(n,a){if(n&1&&Tm(0,qt,1,0,`ng-container`,25),n&2){let e=ES(3);Om(`ngTemplateOutlet`,e.itemLoadingIconTemplate||e._itemLoadingIconTemplate)}}function $t(n,a){n&1&&Tm(0,At$1,1,1,`ng-template`,null,10,CT)}function zt(n,a){n&1&&Fm(0)}function Rt(n,a){if(n&1&&Tm(0,zt,1,0,`ng-container`,25),n&2){let e=ES(3);Om(`ngTemplateOutlet`,e.filterIconTemplate||e._filterIconTemplate)}}function Pt(n,a){n&1&&Tm(0,Rt,1,1,`ng-template`,null,11,CT)}function Ut(n,a){n&1&&Fm(0)}function Kt(n,a){if(n&1){let e=DS();Zs(0,`div`,15,3)(2,`span`,27,4),jm(`focus`,function(o){Uf(e);let u=ES();return Wf(u.onFirstHiddenFocus(o))}),Fu(),Tm(4,Et,1,0,`ng-container`,20),Zs(5,`div`,15)(6,`p-tree`,28,5),jm(`selectionChange`,function(o){Uf(e);let u=ES();return Wf(u.onSelectionChange(o))})(`onNodeExpand`,function(o){Uf(e);let u=ES();return Wf(u.nodeExpand(o))})(`onNodeCollapse`,function(o){Uf(e);let u=ES();return Wf(u.nodeCollapse(o))})(`onNodeSelect`,function(o){Uf(e);let u=ES();return Wf(u.onSelect(o))})(`onNodeUnselect`,function(o){Uf(e);let u=ES();return Wf(u.onUnselect(o))}),aS(8,Ft,2,0),aS(9,Dt,2,0),aS(10,Lt,2,0),aS(11,$t,2,0),aS(12,Pt,2,0),Fu()(),Tm(13,Ut,1,0,`ng-container`,20),Zs(14,`span`,27,6),jm(`focus`,function(o){Uf(e);let u=ES();return Wf(u.onLastHiddenFocus(o))}),Fu()()}if(n&2){let e,l=ES();$S(l.cn(l.cx(`panel`),l.panelStyleClass(),l.panelClass())),Om(`ngStyle`,l.panelStyle())(`pBind`,l.ptm(`panel`)),xm(`id`,l.listId),tb(2),Om(`pBind`,l.ptm(`hiddenFirstFocusableEl`)),xm(`tabindex`,0)(`data-p-hidden-accessible`,!0)(`data-p-hidden-focusable`,!0),tb(2),Om(`ngTemplateOutlet`,l.headerTemplate()||l._headerTemplate)(`ngTemplateOutletContext`,aT(48,ae,l.value,l.options())),tb(),$S(l.cx(`treeContainer`)),Om(`ngStyle`,sT(51,dt,l.scrollHeight()))(`pBind`,l.ptm(`treeContainer`)),tb(),Om(`value`,l.options())(`propagateSelectionDown`,l.propagateSelectionDown())(`propagateSelectionUp`,l.propagateSelectionUp())(`selectionMode`,l.selectionMode())(`selection`,l.value)(`metaKeySelection`,l.metaKeySelection())(`emptyMessage`,l.emptyMessage())(`filter`,l.filter())(`filterBy`,l.filterBy())(`filterMode`,l.filterMode())(`filterPlaceholder`,l.filterPlaceholder())(`filterLocale`,l.filterLocale())(`filteredNodes`,l.filteredNodes)(`virtualScroll`,l.virtualScroll())(`virtualScrollItemSize`,l.virtualScrollItemSize())(`virtualScrollOptions`,l.virtualScrollOptions())(`_templateMap`,l.templateMap)(`loading`,l.loading())(`filterInputAutoFocus`,l.filterInputAutoFocus())(`loadingMode`,l.loadingMode())(`pt`,l.ptm(`pcTree`))(`unstyled`,l.unstyled()),tb(2),lS(l.emptyTemplate||l._emptyTemplate?8:-1),tb(),lS((e=l.itemTogglerIconTemplate||l._itemTogglerIconTemplate)?9:-1,e),tb(),lS(l.itemCheckboxIconTemplate||l._itemCheckboxIconTemplate?10:-1),tb(),lS(l.itemLoadingIconTemplate||l._itemLoadingIconTemplate?11:-1),tb(),lS(l.filterIconTemplate||l._filterIconTemplate?12:-1),tb(),Om(`ngTemplateOutlet`,l.footerTemplate())(`ngTemplateOutletContext`,aT(53,ae,l.value,l.options())),tb(),Om(`pBind`,l.ptm(`hiddenLastFocusableEl`)),xm(`tabindex`,0)(`data-p-hidden-accessible`,!0)(`data-p-hidden-focusable`,!0)}}return ca({type:r,selectors:[[`p-treeSelect`],[`p-treeselect`],[`p-tree-select`]],contentQueries:function(a,e,l){if(a&1&&(Hm(l,e.headerTemplate,t,4)(l,e.footerTemplate,i,4)(l,e.closeIconTemplate,s,4)(l,e.templates,A2,4),Bm(l,_,4)(l,w,4)(l,We,4)(l,Ge,4)(l,Je,4)(l,Xe,4)(l,Ye,4)(l,Ze,4)(l,et,4)),a&2){SS(4);let o;bS(o=wS())&&(e.valueTemplate=o.first),bS(o=wS())&&(e.emptyTemplate=o.first),bS(o=wS())&&(e.clearIconTemplate=o.first),bS(o=wS())&&(e.triggerIconTemplate=o.first),bS(o=wS())&&(e.dropdownIconTemplate=o.first),bS(o=wS())&&(e.filterIconTemplate=o.first),bS(o=wS())&&(e.itemTogglerIconTemplate=o.first),bS(o=wS())&&(e.itemCheckboxIconTemplate=o.first),bS(o=wS())&&(e.itemLoadingIconTemplate=o.first)}},viewQuery:function(a,e){a&1&&Um(e.focusInput,tt,5)(e.filterViewChild,nt,5)(e.treeViewChild,lt,5)(e.panelEl,it,5)(e.overlayViewChild,at,5)(e.firstHiddenFocusableElementOnOverlay,ot,5)(e.lastHiddenFocusableElementOnOverlay,rt,5),a&2&&SS(7)},hostVars:4,hostBindings:function(a,e){a&1&&jm(`mousedown`,function(o){return e.onHostClick(o)}),a&2&&(VS(e.sx(`root`)),$S(e.cn(e.cx(`root`),e.containerStyleClass())))},inputs:{inputId:[1,`inputId`],scrollHeight:[1,`scrollHeight`],metaKeySelection:[1,`metaKeySelection`],display:[1,`display`],selectionMode:[1,`selectionMode`],tabindex:[1,`tabindex`],ariaLabel:[1,`ariaLabel`],ariaLabelledBy:[1,`ariaLabelledBy`],placeholder:[1,`placeholder`],panelClass:[1,`panelClass`],panelStyle:[1,`panelStyle`],panelStyleClass:[1,`panelStyleClass`],containerStyle:[1,`containerStyle`],containerStyleClass:[1,`containerStyleClass`],labelStyle:[1,`labelStyle`],labelStyleClass:[1,`labelStyleClass`],overlayOptions:[1,`overlayOptions`],emptyMessage:[1,`emptyMessage`],filter:[1,`filter`],filterBy:[1,`filterBy`],filterMode:[1,`filterMode`],filterPlaceholder:[1,`filterPlaceholder`],filterLocale:[1,`filterLocale`],filterInputAutoFocus:[1,`filterInputAutoFocus`],propagateSelectionDown:[1,`propagateSelectionDown`],propagateSelectionUp:[1,`propagateSelectionUp`],showClear:[1,`showClear`],resetFilterOnHide:[1,`resetFilterOnHide`],virtualScroll:[1,`virtualScroll`],virtualScrollItemSize:[1,`virtualScrollItemSize`],virtualScrollOptions:[1,`virtualScrollOptions`],autofocus:[1,`autofocus`],options:[1,`options`],loading:[1,`loading`],loadingMode:[1,`loadingMode`],size:[1,`size`],variant:[1,`variant`],fluid:[1,`fluid`],appendTo:[1,`appendTo`],motionOptions:[1,`motionOptions`]},outputs:{onNodeExpand:`onNodeExpand`,onNodeCollapse:`onNodeCollapse`,onShow:`onShow`,onHide:`onHide`,onClear:`onClear`,onFilter:`onFilter`,onFocus:`onFocus`,onBlur:`onBlur`,onNodeUnselect:`onNodeUnselect`,onNodeSelect:`onNodeSelect`},features:[Hu([Jt,Ke,{provide:Qe,useExisting:r},{provide:hM,useExisting:r}]),Vw([q]),wm],decls:15,vars:36,consts:[[`focusInput`,``],[`overlay`,``],[`content`,``],[`panel`,``],[`firstHiddenFocusableEl`,``],[`tree`,``],[`lastHiddenFocusableEl`,``],[`empty`,``],[`togglericon`,``],[`checkboxicon`,``],[`loadingicon`,``],[`filtericon`,``],[1,`p-hidden-accessible`,3,`pBind`],[`type`,`text`,`role`,`combobox`,`readonly`,``,3,`focus`,`blur`,`keydown`,`pAutoFocus`,`pBind`],[3,`pBind`],[3,`ngStyle`,`pBind`],[`role`,`button`,`aria-haspopup`,`tree`,3,`pBind`],[`data-p-icon`,`chevron-down`,3,`class`,`pBind`],[3,`class`,`pBind`],[3,`visibleChange`,`onBeforeEnter`,`onBeforeHide`,`onShow`,`onHide`,`hostAttrSelector`,`visible`,`options`,`target`,`appendTo`,`unstyled`,`pt`,`motionOptions`],[4,`ngTemplateOutlet`,`ngTemplateOutletContext`],[3,`unstyled`,`label`,`pt`],[`data-p-icon`,`times`,3,`class`,`pBind`],[`data-p-icon`,`times`,3,`click`,`pBind`],[3,`click`,`pBind`],[4,`ngTemplateOutlet`],[`data-p-icon`,`chevron-down`,3,`pBind`],[`role`,`presentation`,1,`p-hidden-accessible`,`p-hidden-focusable`,3,`focus`,`pBind`],[3,`selectionChange`,`onNodeExpand`,`onNodeCollapse`,`onNodeSelect`,`onNodeUnselect`,`value`,`propagateSelectionDown`,`propagateSelectionUp`,`selectionMode`,`selection`,`metaKeySelection`,`emptyMessage`,`filter`,`filterBy`,`filterMode`,`filterPlaceholder`,`filterLocale`,`filteredNodes`,`virtualScroll`,`virtualScrollItemSize`,`virtualScrollOptions`,`_templateMap`,`loading`,`filterInputAutoFocus`,`loadingMode`,`pt`,`unstyled`]],template:function(a,e){if(a&1){let l=DS();Zs(0,`div`,12)(1,`input`,13,0),jm(`focus`,function(u){return e.onInputFocus(u)})(`blur`,function(u){return e.onInputBlur(u)})(`keydown`,function(u){return e.onKeyDown(u)}),Fu()(),Zs(3,`div`,14)(4,`div`,15),aS(5,mt,1,5,`ng-container`)(6,yt,2,1),Fu()(),aS(7,Ct,2,2),Zs(8,`div`,16),aS(9,It,1,3,`svg`,17),aS(10,Mt,2,4,`span`,18),Fu(),Zs(11,`p-overlay`,19,1),ay(`visibleChange`,function(u){return Uf(l),tT(e.overlayVisible,u)||(e.overlayVisible=u),Wf(u)}),jm(`onBeforeEnter`,function(){return e.onOverlayBeforeEnter()})(`onBeforeHide`,function(){return e.onOverlayBeforeHide()})(`onShow`,function(u){return e.onShow.emit(u)})(`onHide`,function(u){return e.hide(u)}),Tm(13,Kt,16,56,`ng-template`,null,2,CT),Fu()}a&2&&(Om(`pBind`,e.ptm(`hiddenInputContainer`)),xm(`data-p-hidden-accessible`,!0),tb(),Om(`pAutoFocus`,e.autofocus())(`pBind`,e.ptm(`hiddenInput`)),xm(`id`,e.inputId())(`disabled`,e.$disabled()?``:void 0)(`tabindex`,e.$disabled()?-1:e.tabindex())(`aria-controls`,e.overlayVisible?e.listId:null)(`aria-haspopup`,`tree`)(`aria-expanded`,e.overlayVisible??!1)(`aria-labelledby`,e.ariaLabelledBy())(`aria-label`,e.ariaLabel()||(e.label===`p-emptylabel`?void 0:e.label)),tb(2),$S(e.cx(`labelContainer`)),Om(`pBind`,e.ptm(`labelContainer`)),tb(),$S(e.cn(e.cx(`label`),e.labelStyleClass())),Om(`ngStyle`,e.labelStyle())(`pBind`,e.ptm(`label`)),tb(),lS(e.valueTemplate||e._valueTemplate?5:6),tb(2),lS(e.checkValue()&&!e.$disabled()&&e.showClear()?7:-1),tb(),$S(e.cx(`dropdown`)),Om(`pBind`,e.ptm(`dropdown`)),xm(`aria-expanded`,e.overlayVisible??!1)(`aria-label`,`treeselect trigger`),tb(),lS(!e.triggerIconTemplate&&!e._triggerIconTemplate&&!e.dropdownIconTemplate&&!e._dropdownIconTemplate?9:-1),tb(),lS(e.triggerIconTemplate||e._triggerIconTemplate||e.dropdownIconTemplate||e._dropdownIconTemplate?10:-1),tb(),Om(`hostAttrSelector`,e.$attrSelector),sy(`visible`,e.overlayVisible),Om(`options`,e.overlayOptions())(`target`,`@parent`)(`appendTo`,e.$appendTo())(`unstyled`,e.unstyled())(`pt`,e.ptm(`pcOverlay`))(`motionOptions`,e.motionOptions()))},dependencies:[nd,y_,m_,Ve,x2,At,N,d,m,xe,q],encapsulation:2})})()}return r})();var je=(()=>{class r{static ɵfac=function(i){return new(i||r)};static ɵmod=$o({type:r});static ɵinj=Xn({imports:[W,x2,x2]})}return r})();var Ln=(()=>{class r{constructor(){this.nodes=[{key:`0`,label:`Documents`,data:`Documents Folder`,icon:`pi pi-fw pi-folder`,children:[{key:`0-0`,label:`Work`,data:`Work Folder`,icon:`pi pi-fw pi-folder`,children:[{key:`0-0-0`,label:`Expenses.doc`,icon:`pi pi-fw pi-file`,data:`Expenses Document`},{key:`0-0-1`,label:`Resume.doc`,icon:`pi pi-fw pi-file`,data:`Resume Document`}]},{key:`0-1`,label:`Home`,data:`Home Folder`,icon:`pi pi-fw pi-folder`,children:[{key:`0-1-0`,label:`Invoices.txt`,icon:`pi pi-fw pi-file`,data:`Invoices for this month`}]}]}],this.selection=se(void 0),this.multiSelection=se(void 0)}static{this.ɵfac=function(i){return new(i||r)}}static{this.ɵcmp=ca({type:r,selectors:[[`uk-treeselect-demo`]],decls:20,vars:13,consts:[[1,`demo-page__title`],[1,`demo-section`],[1,`demo-section__title`],[`placeholder`,`Select Item`,2,`min-width`,`14rem`,3,`ngModelChange`,`ngModel`,`options`],[`selectionMode`,`checkbox`,`display`,`chip`,`placeholder`,`Select Items`,2,`min-width`,`18rem`,3,`ngModelChange`,`ngModel`,`options`],[`placeholder`,`Select Item`,2,`min-width`,`14rem`,3,`ngModel`,`options`,`filter`],[1,`demo-section__row`],[`placeholder`,`Disabled`,3,`ngModel`,`options`,`disabled`],[`placeholder`,`Invalid`,3,`ngModel`,`options`,`invalid`]],template:function(i,s){i&1&&(Zs(0,`h1`,0),QS(1,`TreeSelect`),Fu(),Zs(2,`section`,1)(3,`h2`,2),QS(4,`Basic`),Fu(),Zs(5,`p-treeSelect`,3),Vb(),ay(`ngModelChange`,function(w){return tT(s.selection,w)||(s.selection=w),w}),Fu()(),Zs(6,`section`,1)(7,`h2`,2),QS(8,`Checkbox Selection`),Fu(),Zs(9,`p-treeSelect`,4),Vb(),ay(`ngModelChange`,function(w){return tT(s.multiSelection,w)||(s.multiSelection=w),w}),Fu()(),Zs(10,`section`,1)(11,`h2`,2),QS(12,`Filter`),Fu(),Zs(13,`p-treeSelect`,5),Vb(),Fu()(),Zs(14,`section`,1)(15,`h2`,2),QS(16,`States`),Fu(),Zs(17,`div`,6)(18,`p-treeSelect`,7),Vb(),Fu(),Zs(19,`p-treeSelect`,8),Vb(),Fu()()()),i&2&&(tb(5),sy(`ngModel`,s.selection),Om(`options`,s.nodes),$b(),tb(4),sy(`ngModel`,s.multiSelection),Om(`options`,s.nodes),$b(),tb(4),Om(`ngModel`,s.selection())(`options`,s.nodes)(`filter`,!0),$b(),tb(5),Om(`ngModel`,s.selection())(`options`,s.nodes)(`disabled`,!0),$b(),tb(),Om(`ngModel`,s.selection())(`options`,s.nodes)(`invalid`,!0),$b())},dependencies:[hn,ln,Tt,je,W],encapsulation:2})}}return r})();export{Ln as TreeSelectDemo};