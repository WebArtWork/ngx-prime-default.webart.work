import{t as m}from"./chunk-CyLBbvwc.js";import{$i as pa,$r as aT,A as ln,Aa as xm,Bn as O2,Bt as A2,Ca as wB,Cr as V,Da as x2,Dr as Vb,Ea as wm,En as Ki,Er as V_,Fa as zo,Fr as Wy,Ft as $b,G as V$1,Hi as ld,Hn as O_,Ht as AU,Ir as Xn,Jr as _2,Jt as B_,K as X,Kr as Zs,Lt as $o,Mi as jm,Nr as Wf,O as hn,Oa as xH,Oi as iT,Pt as $S,Qr as aS,Qt as CT,Ri as l2,Si as g,T as Tt,Ta as wS,Tr as VS,U as N,Un as Om,Ur as ZT,Vn as OH,Vr as Yt,Wi as m_,Wn as P,Xi as pS,Yn as QS,Yt as Bm,Z as d,Zr as a2,Zt as CB,_i as fS,aa as ry,ai as bS,at as m$1,bi as fd,br as Um,cr as Sh,da as tb,en as D,fi as dS,gn as Hu,h as Ve,hn as Hm,hr as U,ia as rp,ii as bB,in as ES,j as re,ja as y_,kr as Vw,la as sy,li as ca,ln as Fm,lt as q,mr as Tm,ni as ay,nn as DS,nr as Rr,oa as sT,oi as ba,or as SS,qi as nd,rn as EB,sa as se,ti as av,tr as Rm,ua as tT,un as Fu,ur as T,wi as hM,xr as Ut,y as c,yr as Uf,zi as lS,zr as YT,zt as $u}from"./main-LIKQR2UW.js";var Kt=`
    
    .p-cascadeselect {
        display: inline-flex;
        cursor: pointer;
        position: relative;
        user-select: none;
        background: dt('cascadeselect.background');
        border: 1px solid dt('cascadeselect.border.color');
        transition:
            background dt('cascadeselect.transition.duration'),
            color dt('cascadeselect.transition.duration'),
            border-color dt('cascadeselect.transition.duration'),
            outline-color dt('cascadeselect.transition.duration'),
            box-shadow dt('cascadeselect.transition.duration');
        border-radius: dt('cascadeselect.border.radius');
        outline-color: transparent;
        box-shadow: dt('cascadeselect.shadow');
    }

    .p-cascadeselect:not(.p-disabled):hover {
        border-color: dt('cascadeselect.hover.border.color');
    }

    .p-cascadeselect:not(.p-disabled).p-focus {
        border-color: dt('cascadeselect.focus.border.color');
        box-shadow: dt('cascadeselect.focus.ring.shadow');
        outline: dt('cascadeselect.focus.ring.width') dt('cascadeselect.focus.ring.style') dt('cascadeselect.focus.ring.color');
        outline-offset: dt('cascadeselect.focus.ring.offset');
    }

    .p-cascadeselect.p-variant-filled {
        background: dt('cascadeselect.filled.background');
    }

    .p-cascadeselect.p-variant-filled:not(.p-disabled):hover {
        background: dt('cascadeselect.filled.hover.background');
    }

    .p-cascadeselect.p-variant-filled.p-focus {
        background: dt('cascadeselect.filled.focus.background');
    }

    .p-cascadeselect.p-invalid {
        border-color: dt('cascadeselect.invalid.border.color');
    }

    .p-cascadeselect.p-disabled {
        opacity: 1;
        background: dt('cascadeselect.disabled.background');
    }

    .p-cascadeselect-dropdown {
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        background: transparent;
        color: dt('cascadeselect.dropdown.color');
        width: dt('cascadeselect.dropdown.width');
        border-start-end-radius: dt('border.radius.md');
        border-end-end-radius: dt('border.radius.md');
    }

    .p-cascadeselect-clear-icon {
        align-self: center;
        color: dt('cascadeselect.clear.icon.color');
        inset-inline-end: dt('cascadeselect.dropdown.width');
    }

    .p-cascadeselect-label {
        display: block;
        white-space: nowrap;
        overflow: hidden;
        flex: 1 1 auto;
        width: 1%;
        text-overflow: ellipsis;
        cursor: pointer;
        padding: dt('cascadeselect.padding.y') dt('cascadeselect.padding.x');
        background: transparent;
        border: 0 none;
        outline: 0 none;
    }

    .p-cascadeselect-label.p-placeholder {
        color: dt('cascadeselect.placeholder.color');
    }

    .p-cascadeselect.p-invalid .p-cascadeselect-label.p-placeholder {
        color: dt('cascadeselect.invalid.placeholder.color');
    }

    .p-cascadeselect.p-disabled .p-cascadeselect-label {
        color: dt('cascadeselect.disabled.color');
    }

    .p-cascadeselect-label-empty {
        overflow: hidden;
        visibility: hidden;
    }

    .p-cascadeselect-overlay {
        background: dt('cascadeselect.overlay.background');
        color: dt('cascadeselect.overlay.color');
        border: 1px solid dt('cascadeselect.overlay.border.color');
        border-radius: dt('cascadeselect.overlay.border.radius');
        box-shadow: dt('cascadeselect.overlay.shadow');
    }

    .p-cascadeselect .p-cascadeselect-overlay {
        min-width: 100%;
    }

    .p-cascadeselect-option-list {
        display: none;
        min-width: 100%;
        position: absolute;
        z-index: 1;
    }

    .p-cascadeselect-list {
        min-width: 100%;
        margin: 0;
        padding: 0;
        list-style-type: none;
        padding: dt('cascadeselect.list.padding');
        display: flex;
        flex-direction: column;
        gap: dt('cascadeselect.list.gap');
    }

    .p-cascadeselect-option {
        cursor: pointer;
        font-weight: normal;
        white-space: nowrap;
        border: 0 none;
        color: dt('cascadeselect.option.color');
        background: transparent;
        border-radius: dt('cascadeselect.option.border.radius');
    }

    .p-cascadeselect-option-active {
        overflow: visible;
    }

    .p-cascadeselect-option-active > .p-cascadeselect-option-content {
        background: dt('cascadeselect.option.focus.background');
        color: dt('cascadeselect.option.focus.color');
    }

    .p-cascadeselect-option:not(.p-cascadeselect-option-selected):not(.p-disabled).p-focus > .p-cascadeselect-option-content {
        background: dt('cascadeselect.option.focus.background');
        color: dt('cascadeselect.option.focus.color');
    }

    .p-cascadeselect-option:not(.p-cascadeselect-option-selected):not(.p-disabled):hover > .p-cascadeselect-option-content {
        background: dt('cascadeselect.option.focus.background');
        color: dt('cascadeselect.option.focus.color');
    }

    .p-cascadeselect-option:not(.p-cascadeselect-option-selected):not(.p-disabled).p-focus > .p-cascadeselect-option-content > .p-cascadeselect-group-icon-container > .p-cascadeselect-group-icon {
        color: dt('cascadeselect.option.icon.focus.color');
    }

    .p-cascadeselect-option:not(.p-cascadeselect-option-selected):not(.p-disabled):hover > .p-cascadeselect-option-content > .p-cascadeselect-group-icon-container > .p-cascadeselect-group-icon {
        color: dt('cascadeselect.option.icon.focus.color');
    }

    .p-cascadeselect-option-selected > .p-cascadeselect-option-content {
        background: dt('cascadeselect.option.selected.background');
        color: dt('cascadeselect.option.selected.color');
    }

    .p-cascadeselect-option-selected.p-focus > .p-cascadeselect-option-content {
        background: dt('cascadeselect.option.selected.focus.background');
        color: dt('cascadeselect.option.selected.focus.color');
    }

    .p-cascadeselect-option-active > .p-cascadeselect-option-list {
        inset-inline-start: 100%;
        inset-block-start: 0;
    }

    .p-cascadeselect-option-content {
        display: flex;
        align-items: center;
        justify-content: space-between;
        overflow: hidden;
        position: relative;
        padding: dt('cascadeselect.option.padding');
        border-radius: dt('cascadeselect.option.border.radius');
        transition:
            background dt('cascadeselect.transition.duration'),
            color dt('cascadeselect.transition.duration'),
            border-color dt('cascadeselect.transition.duration'),
            box-shadow dt('cascadeselect.transition.duration'),
            outline-color dt('cascadeselect.transition.duration');
    }

    .p-cascadeselect-group-icon {
        font-size: dt('cascadeselect.option.icon.size');
        width: dt('cascadeselect.option.icon.size');
        height: dt('cascadeselect.option.icon.size');
        color: dt('cascadeselect.option.icon.color');
    }

    .p-cascadeselect-group-icon:dir(rtl) {
        transform: rotate(180deg);
    }

    .p-cascadeselect-mobile-active .p-cascadeselect-option-list {
        position: static;
        box-shadow: none;
        border: 0 none;
        padding-inline-start: dt('tieredmenu.submenu.mobile.indent');
        padding-inline-end: 0;
    }

    .p-cascadeselect-mobile-active .p-cascadeselect-group-icon {
        transition: transform 0.2s;
        transform: rotate(90deg);
    }

    .p-cascadeselect-mobile-active .p-cascadeselect-option-active > .p-cascadeselect-option-content .p-cascadeselect-group-icon {
        transform: rotate(-90deg);
    }

    .p-cascadeselect-sm .p-cascadeselect-label {
        font-size: dt('cascadeselect.sm.font.size');
        padding-block: dt('cascadeselect.sm.padding.y');
        padding-inline: dt('cascadeselect.sm.padding.x');
    }

    .p-cascadeselect-sm .p-cascadeselect-dropdown .p-icon {
        font-size: dt('cascadeselect.sm.font.size');
        width: dt('cascadeselect.sm.font.size');
        height: dt('cascadeselect.sm.font.size');
    }

    .p-cascadeselect-lg .p-cascadeselect-label {
        font-size: dt('cascadeselect.lg.font.size');
        padding-block: dt('cascadeselect.lg.padding.y');
        padding-inline: dt('cascadeselect.lg.padding.x');
    }

    .p-cascadeselect-lg .p-cascadeselect-dropdown .p-icon {
        font-size: dt('cascadeselect.lg.font.size');
        width: dt('cascadeselect.lg.font.size');
        height: dt('cascadeselect.lg.font.size');
    }

    .p-cascadeselect-fluid {
        display: flex;
    }

    .p-cascadeselect-fluid .p-cascadeselect-label {
        width: 1%;
    }

    .p-cascadeselect-fluid .p-cascadeselect-overlay .p-cascadeselect-overlay {
         min-width: 12.5rem;
    }


    /* For ngx-prime */
    .p-cascadeselect.ng-invalid.ng-dirty:not(.ng-untouched):not(.ng-pristine) {
        border-color: dt('cascadeselect.invalid.border.color');
    }

    .p-cascadeselect.ng-invalid.ng-dirty:not(.ng-untouched):not(.ng-pristine) .p-cascadeselect-label.p-placeholder {
        color: dt('cascadeselect.invalid.placeholder.color');
    }
`;var Ht={root:({instance:o})=>({position:o.$appendTo()===`self`?`relative`:void 0})};var zt={root:({instance:o})=>[`p-cascadeselect p-component p-inputwrapper`,{"p-cascadeselect p-component p-inputwrapper":!0,"p-cascadeselect-clearable":o.showClear()&&!o.$disabled(),"p-cascadeselect-mobile":o.queryMatches(),"p-disabled":o.$disabled(),"p-invalid":o.invalid(),"p-focus":o.focused,"p-inputwrapper-filled":o.modelValue(),"p-variant-filled":o.$variant()===`filled`,"p-inputwrapper-focus":o.focused||o.overlayVisible,"p-cascadeselect-open":o.overlayVisible,"p-cascadeselect-fluid":o.hasFluid,"p-cascadeselect-sm p-inputfield-sm":o.size()===`small`,"p-cascadeselect-lg p-inputfield-lg":o.size()===`large`}],label:({instance:o})=>[`p-cascadeselect-label`,{"p-placeholder":o.label()===o.placeholder(),"p-cascadeselect-label-empty":!o.modelValue()&&(o.label()===`p-emptylabel`||o.label().length===0)}],clearIcon:`p-cascadeselect-clear-icon`,dropdown:`p-cascadeselect-dropdown`,loadingIcon:`p-cascadeselect-loading-icon`,dropdownIcon:`p-cascadeselect-dropdown-icon`,overlay:({instance:o})=>[`p-cascadeselect-overlay p-component-overlay p-component`,{"p-cascadeselect-mobile-active":o.queryMatches()}],listContainer:`p-cascadeselect-list-container`,list:`p-cascadeselect-list`,option:({instance:o,processedOption:K})=>[`p-cascadeselect-option`,{"p-cascadeselect-option-group":o.isOptionGroup(K),"p-cascadeselect-option-active":o.isOptionActive(K),"p-cascadeselect-option-selected":o.isOptionSelected(K),"p-focus":o.isOptionFocused(K),"p-disabled":o.isOptionDisabled(K)}],optionContent:`p-cascadeselect-option-content`,optionText:`p-cascadeselect-option-text`,groupIcon:`p-cascadeselect-group-icon`,optionList:`p-cascadeselect-list p-cascadeselect-overlay p-cascadeselect-option-list`};var _e=(()=>{class o extends Rr{name=`cascadeselect`;style=Kt;classes=zt;inlineStyles=Ht;static ɵfac=(()=>{let e;return function(i){return(e||(e=Sh(o)))(i||o)}})();static ɵprov=P({token:o,factory:o.ɵfac})}return o})();var _t=new T(`CASCADESELECT_INSTANCE`);var Rt={provide:re,useExisting:Ki(()=>ce),multi:!0};var Wt=(()=>{class o extends AU{cascadeselect=g(ce);selectId=Yt();activeOptionPath=Yt(void 0);optionDisabled=Yt(void 0);focusedOptionId=Yt();options=Yt();optionGroupChildren=Yt();optionTemplate=Yt();groupicon=Yt();level=Yt(0,{transform:ZT});optionLabel=Yt();optionValue=Yt();optionGroupLabel=Yt();dirty=Yt(void 0,{transform:YT});root=Yt(void 0,{transform:YT});onChange=EB();onFocusChange=EB();onFocusEnterChange=EB();_componentStyle=g(_e);getPTOptions(e,n,i){return this.ptm(i,{context:{option:e,index:n,level:this.level(),optionGroup:this.isOptionGroup(e),active:this.isOptionActive(e),focused:this.isOptionFocused(e),disabled:this.isOptionDisabled(e)}})}onInit(){this.root()||this.position()}onOptionClick(e,n){this.onChange.emit({originalEvent:e,processedOption:n,isFocus:!0})}onOptionMouseEnter(e,n){this.onFocusEnterChange.emit({originalEvent:e,processedOption:n})}onOptionMouseMove(e,n){this.onFocusChange.emit({originalEvent:e,processedOption:n})}getOptionId(e){return`${this.selectId()}_${e.key}`}getOptionLabel(e){let n=this.optionLabel();return n?ba(e.option,n):e.option}getOptionValue(e){let n=this.optionValue();return n?ba(e.option,n):e.option}getOptionLabelToRender(e){return this.isOptionGroup(e)?this.getOptionGroupLabel(e):this.getOptionLabel(e)}isOptionDisabled(e){let n=this.optionDisabled();return n?ba(e.option,n):!1}getOptionGroupLabel(e){let n=this.optionGroupLabel();return n?ba(e.option,n):null}getOptionGroupChildren(e){return e.children}isOptionGroup(e){return V(e.children)}isOptionSelected(e){return fd(this.cascadeselect?.modelValue(),e?.option)}isOptionActive(e){return this.activeOptionPath().some(n=>n.key===e.key)}isOptionFocused(e){return this.focusedOptionId()===this.getOptionId(e)}position(){let e=this.el.nativeElement.parentElement,n=B_(e),i=ld(),h=this.el.nativeElement.childNodes[0].offsetParent?this.el.nativeElement.children[0].offsetWidth:V_(this.el.nativeElement.children[0]),d=O_(e.children[0]);parseInt(n.left,10)+d+h>i.width-Wy()&&(this.el.nativeElement.children[0].style.left=`-200%`)}static ɵfac=(()=>{let e;return function(i){return(e||(e=Sh(o)))(i||o)}})();static ɵcmp=(function(){let e=g=>({processedOption:g}),n=(g,O)=>({$implicit:g,level:O});function i(g,O){g&1&&Fm(0)}function h(g,O){if(g&1&&Tm(0,i,1,0,`ng-container`,5),g&2){let m=ES().$implicit,r=ES();Om(`ngTemplateOutlet`,r.optionTemplate())(`ngTemplateOutletContext`,aT(2,n,m?.option,r.level()))}}function d(g,O){if(g&1&&(Zs(0,`span`,6),QS(1),Fu()),g&2){let m=ES(),r=m.$implicit,f=m.$index,I=ES();$S(I.cx(`optionText`)),Om(`pBind`,I.getPTOptions(r,f,`optionText`)),tb(),ry(I.getOptionLabelToRender(r))}}function C(g,O){if(g&1&&(rp(),Rm(0,`svg`,7)),g&2){let m=ES(2).$implicit,r=ES();Om(`pBind`,r.getPTOptions(m,r.index,`groupIcon`))}}function x(g,O){}function B(g,O){g&1&&Tm(0,x,0,0,`ng-template`)}function D(g,O){if(g&1&&(Zs(0,`span`,6),aS(1,C,1,1,`svg`,7),Tm(2,B,1,0,null,8),Fu()),g&2){let m=ES(),r=m.$implicit,f=m.$index,I=ES();$S(I.cx(`groupIcon`)),Om(`pBind`,I.getPTOptions(r,f,`groupIcon`)),tb(),lS(I.groupicon()?-1:1),tb(),Om(`ngTemplateOutlet`,I.groupicon())}}function q$1(g,O){if(g&1){let m=DS();Zs(0,`ul`,9),jm(`onChange`,function(f){Uf(m);let I=ES(2);return Wf(I.onChange.emit(f))})(`onFocusChange`,function(f){Uf(m);let I=ES(2);return Wf(I.onFocusChange.emit(f))})(`onFocusEnterChange`,function(f){Uf(m);let I=ES(2);return Wf(I.onFocusEnterChange.emit(f))}),Fu()}if(g&2){let m=ES().$implicit,r=ES();$S(r.cx(`optionList`)),Om(`attrrole`,`group`)(`selectId`,r.selectId())(`focusedOptionId`,r.focusedOptionId())(`activeOptionPath`,r.activeOptionPath())(`options`,r.getOptionGroupChildren(m))(`optionLabel`,r.optionLabel())(`optionValue`,r.optionValue())(`level`,r.level()+1)(`optionGroupLabel`,r.optionGroupLabel())(`optionGroupChildren`,r.optionGroupChildren())(`dirty`,r.dirty())(`optionTemplate`,r.optionTemplate())(`pBind`,r.ptm(`optionList`))(`pt`,r.pt)(`unstyled`,r.unstyled())}}function H(g,O){if(g&1){let m=DS();Zs(0,`li`,1)(1,`div`,2),jm(`click`,function(f){let I=Uf(m).$implicit,z=ES();return Wf(z.onOptionClick(f,I))})(`mouseenter`,function(f){let I=Uf(m).$implicit,z=ES();return Wf(z.onOptionMouseEnter(f,I))})(`mousemove`,function(f){let I=Uf(m).$implicit,z=ES();return Wf(z.onOptionMouseMove(f,I))}),aS(2,h,1,5,`ng-container`)(3,d,2,4,`span`,3),aS(4,D,3,5,`span`,3),Fu(),aS(5,q$1,1,17,`ul`,4),Fu()}if(g&2){let m=O.$implicit,r=O.$index,f=ES();$S(f.cx(`option`,sT(15,e,m))),Om(`pBind`,f.getPTOptions(m,r,`option`))(`id`,f.getOptionId(m)),xm(`aria-level`,f.level()+1)(`aria-setsize`,f.options().length)(`aria-label`,f.getOptionLabelToRender(m))(`aria-selected`,f.isOptionGroup(m)?void 0:f.isOptionSelected(m))(`aria-posinset`,r+1),tb(),$S(f.cx(`optionContent`)),Om(`pBind`,f.getPTOptions(m,r,`optionContent`)),tb(),lS(f.optionTemplate()?2:3),tb(2),lS(f.isOptionGroup(m)?4:-1),tb(),lS(f.isOptionGroup(m)&&f.isOptionActive(m)?5:-1)}}return ca({type:o,selectors:[[`ul`,`pCascadeSelectSub`,``]],inputs:{selectId:[1,`selectId`],activeOptionPath:[1,`activeOptionPath`],optionDisabled:[1,`optionDisabled`],focusedOptionId:[1,`focusedOptionId`],options:[1,`options`],optionGroupChildren:[1,`optionGroupChildren`],optionTemplate:[1,`optionTemplate`],groupicon:[1,`groupicon`],level:[1,`level`],optionLabel:[1,`optionLabel`],optionValue:[1,`optionValue`],optionGroupLabel:[1,`optionGroupLabel`],dirty:[1,`dirty`],root:[1,`root`]},outputs:{onChange:`onChange`,onFocusChange:`onFocusChange`,onFocusEnterChange:`onFocusEnterChange`},features:[Hu([_e,{provide:hM,useExisting:o}]),wm],decls:2,vars:0,consts:[[`role`,`treeitem`,3,`class`,`pBind`,`id`],[`role`,`treeitem`,3,`pBind`,`id`],[`pRipple`,``,3,`click`,`mouseenter`,`mousemove`,`pBind`],[3,`class`,`pBind`],[`pCascadeSelectSub`,``,3,`attrrole`,`class`,`selectId`,`focusedOptionId`,`activeOptionPath`,`options`,`optionLabel`,`optionValue`,`level`,`optionGroupLabel`,`optionGroupChildren`,`dirty`,`optionTemplate`,`pBind`,`pt`,`unstyled`],[4,`ngTemplateOutlet`,`ngTemplateOutletContext`],[3,`pBind`],[`data-p-icon`,`angle-right`,3,`pBind`],[4,`ngTemplateOutlet`],[`pCascadeSelectSub`,``,3,`onChange`,`onFocusChange`,`onFocusEnterChange`,`attrrole`,`selectId`,`focusedOptionId`,`activeOptionPath`,`options`,`optionLabel`,`optionValue`,`level`,`optionGroupLabel`,`optionGroupChildren`,`dirty`,`optionTemplate`,`pBind`,`pt`,`unstyled`]],template:function(O,m){O&1&&fS(0,H,6,17,`li`,0,dS),O&2&&pS(m.options())},dependencies:[o,nd,y_,X,m,x2,q],encapsulation:2})})()}return o})();var ce=(()=>{class o extends c{overlayService=g(_2);componentName=`CascadeSelect`;$pcCascadeSelect=g(_t,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=g(q,{self:!0});onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms([`host`,`root`]))}id=Yt();_generatedId;get resolvedId(){return this.id()||(this._generatedId??=av(`pn_id_`))}searchMessage=Yt();emptyMessage=Yt();selectionMessage=Yt();emptySearchMessage=Yt();emptySelectionMessage=Yt();searchLocale=Yt();optionDisabled=Yt();focusOnHover=Yt(!0,{transform:YT});selectOnFocus=Yt(!1,{transform:YT});autoOptionFocus=Yt(!1,{transform:YT});styleClass=Yt();options=Yt();optionLabel=Yt();optionValue=Yt();optionGroupLabel=Yt();optionGroupChildren=Yt();placeholder=Yt();value=Yt();dataKey=Yt();inputId=Yt();tabindex=Yt(0,{transform:ZT});ariaLabelledBy=Yt();inputLabel=Yt();ariaLabel=Yt();showClear=Yt(!1,{transform:YT});panelStyleClass=Yt();panelStyle=Yt();overlayOptions=Yt();autofocus=Yt(void 0,{transform:YT});loading=Yt(!1,{transform:YT});loadingIcon=Yt();breakpoint=Yt(`960px`);size=Yt();variant=Yt();fluid=Yt(void 0,{transform:YT});appendTo=Yt(void 0);motionOptions=Yt(void 0);onChange=EB();onGroupChange=EB();onShow=EB();onHide=EB();onClear=EB();onBeforeShow=EB();onBeforeHide=EB();onFocus=EB();onBlur=EB();focusInputViewChild=CB(`focusInput`);panelViewChild=CB(`panel`);overlayViewChild=CB(`overlay`);valueTemplate;optionTemplate=bB(`option`,{descendants:!1});headerTemplate=bB(`header`,{descendants:!1});footerTemplate=bB(`footer`,{descendants:!1});triggerIconTemplate;loadingIconTemplate;groupIconTemplate=bB(`optiongroupicon`,{descendants:!1});clearIconTemplate;_valueTemplate;_optionTemplate;_headerTemplate;_footerTemplate;_triggerIconTemplate;_loadingIconTemplate;_groupIconTemplate;_clearIconTemplate;selectionPath=null;focused=!1;overlayVisible=!1;clicked=!1;dirty=!1;searchValue;searchTimeout;focusedOptionInfo=se({index:-1,level:0,parentKey:``});activeOptionPath=se([]);processedOptions=[];_componentStyle=g(_e);initialized=!1;$variant=pa(()=>this.variant()||this.config.inputStyle()||this.config.inputVariant());$appendTo=pa(()=>this.appendTo()||this.config.overlayAppendTo());pcFluid=g(V$1,{optional:!0,host:!0,skipSelf:!0});get hasFluid(){return this.fluid()??!!this.pcFluid}onHostClick(e){this.onContainerClick(e)}get listLabel(){return this.config.getTranslation(O2.ARIA).listLabel}get focusedOptionId(){return this.focusedOptionInfo().index!==-1?`${this.resolvedId}${V(this.focusedOptionInfo().parentKey)?`_`+this.focusedOptionInfo().parentKey:``}_${this.focusedOptionInfo().index}`:null}get searchResultMessageText(){return V(this.visibleOptions())?this.searchMessageText.replaceAll(`{0}`,this.visibleOptions().length):this.emptySearchMessageText}get searchMessageText(){return this.searchMessage()||this.config.translation.searchMessage||``}get emptySearchMessageText(){return this.emptySearchMessage()||this.config.translation.emptySearchMessage||``}get emptyMessageText(){return this.emptyMessage()||this.config.translation.emptyMessage||``}get selectionMessageText(){return this.selectionMessage()||this.config.translation.selectionMessage||``}get emptySelectionMessageText(){return this.emptySelectionMessage()||this.config.translation.emptySelectionMessage||``}get selectedMessageText(){return this.hasSelectedOption()?this.selectionMessageText.replaceAll(`{0}`,`1`):this.emptySelectionMessageText}visibleOptions=pa(()=>{let e=this.activeOptionPath().find(n=>n.key===this.focusedOptionInfo().parentKey);return e?e.children:this.processedOptions});label=pa(()=>{let e=this.placeholder()||`p-emptylabel`;if(this.hasSelectedOption()){let n=this.findOptionPathByValue(this.modelValue(),null),i=V(n)?n[n.length-1]:null;return i?this.getOptionLabel(i.option):e}return e});get _label(){let e=this.placeholder()||`p-emptylabel`;if(this.hasSelectedOption()){let n=this.findOptionPathByValue(this.modelValue(),null),i=V(n)?n[n.length-1]:null;return i?this.getOptionLabel(i.option):e}return e}templates=wB(A2);onAfterContentInit(){this.templates().forEach(e=>{switch(e.getType()){case`value`:this._valueTemplate=e.template;break;case`option`:this._optionTemplate=e.template;break;case`header`:this._headerTemplate=e.template;break;case`footer`:this._footerTemplate=e.template;break;case`triggericon`:this._triggerIconTemplate=e.template;break;case`loadingicon`:this._loadingIconTemplate=e.template;break;case`clearicon`:this._clearIconTemplate=e.template;break;case`optiongroupicon`:this._groupIconTemplate=e.template}})}hasSelectedOption(){return V(this.modelValue())}createProcessedOptions(e,n=0,i={},h=``){let d=[];return e&&e.forEach((C,x)=>{let B=(h!==``?h+`_`:``)+x,D={option:C,index:x,level:n,key:B,parent:i,parentKey:h};D.children=this.createProcessedOptions(this.getOptionGroupChildren(C,n),n+1,D,B),d.push(D)}),d}onInputFocus(e){this.$disabled()||(this.focused=!0,this.onFocus.emit(e))}onInputBlur(e){this.focused=!1,this.focusedOptionInfo.set({indeX:-1,level:0,parentKey:``}),this.searchValue=``,this.onModelTouched(),this.onBlur.emit(e)}onInputKeyDown(e){if(this.$disabled()||this.loading()){e.preventDefault();return}let n=e.metaKey||e.ctrlKey;switch(e.code){case`ArrowDown`:this.onArrowDownKey(e);break;case`ArrowUp`:this.onArrowUpKey(e);break;case`ArrowLeft`:this.onArrowLeftKey(e);break;case`ArrowRight`:this.onArrowRightKey(e);break;case`Home`:this.onHomeKey(e);break;case`End`:this.onEndKey(e);break;case`Space`:this.onSpaceKey(e);break;case`Enter`:case`NumpadEnter`:this.onEnterKey(e);break;case`Escape`:this.onEscapeKey(e);break;case`Tab`:this.onTabKey(e);break;case`Backspace`:this.onBackspaceKey(e);break;case`PageDown`:case`PageUp`:case`ShiftLeft`:case`ShiftRight`:break;default:!n&&l2(e.key)&&(!this.overlayVisible&&this.show(),this.searchOptions(e,e.key))}this.clicked=!1}onArrowDownKey(e){if(!this.overlayVisible)this.show();else{let n=this.focusedOptionInfo().index!==-1?this.findNextOptionIndex(this.focusedOptionInfo().index):this.clicked?this.findFirstOptionIndex():this.findFirstFocusedOptionIndex();this.changeFocusedOptionIndex(e,n,!0)}e.preventDefault()}onArrowUpKey(e){if(e.altKey){if(this.focusedOptionInfo().index!==-1){let n=this.visibleOptions[this.focusedOptionInfo().index];!this.isProccessedOptionGroup(n)&&this.onOptionChange({originalEvent:e,processedOption:n})}this.overlayVisible&&this.hide(),e.preventDefault()}else{let n=this.focusedOptionInfo().index!==-1?this.findPrevOptionIndex(this.focusedOptionInfo().index):this.clicked?this.findLastOptionIndex():this.findLastFocusedOptionIndex();this.changeFocusedOptionIndex(e,n,!0),!this.overlayVisible&&this.show(),e.preventDefault()}}onArrowLeftKey(e){if(this.overlayVisible){let n=this.visibleOptions()[this.focusedOptionInfo().index],i=this.activeOptionPath().find(C=>C.key===n.parentKey),h=this.focusedOptionInfo().parentKey===``||i&&i.key===this.focusedOptionInfo().parentKey,d=zo(n.parent);if(h){let C=this.activeOptionPath().filter(x=>x.parentKey!==this.focusedOptionInfo().parentKey);this.activeOptionPath.set(C)}d||(this.focusedOptionInfo.set({index:-1,parentKey:i?i.parentKey:``}),this.searchValue=``,this.onArrowDownKey(e)),e.preventDefault()}}onArrowRightKey(e){if(this.overlayVisible){let n=this.visibleOptions()[this.focusedOptionInfo().index];this.isProccessedOptionGroup(n)&&(this.activeOptionPath().some(d=>n.key===d.key)?(this.focusedOptionInfo.set({index:-1,parentKey:n.key}),this.searchValue=``,this.onArrowDownKey(e)):this.onOptionChange({originalEvent:e,processedOption:n})),e.preventDefault()}}onHomeKey(e){this.changeFocusedOptionIndex(e,this.findFirstOptionIndex()),!this.overlayVisible&&this.show(),e.preventDefault()}onEndKey(e){this.changeFocusedOptionIndex(e,this.findLastOptionIndex()),!this.overlayVisible&&this.show(),e.preventDefault()}onEnterKey(e){if(!this.overlayVisible)this.focusedOptionInfo.set(U(D({},this.focusedOptionInfo()),{index:-1})),this.onArrowDownKey(e);else if(this.focusedOptionInfo().index!==-1){let n=this.visibleOptions()[this.focusedOptionInfo().index],i=this.isProccessedOptionGroup(n);this.onOptionClick({originalEvent:e,processedOption:n}),!i&&this.hide()}e.preventDefault()}onSpaceKey(e){this.onEnterKey(e)}onEscapeKey(e){this.overlayVisible&&this.hide(e,!0),e.preventDefault()}onTabKey(e){if(this.focusedOptionInfo().index!==-1){let n=this.visibleOptions()[this.focusedOptionInfo().index];!this.isProccessedOptionGroup(n)&&this.onOptionChange({originalEvent:e,processedOption:n})}this.overlayVisible&&this.hide()}onBackspaceKey(e){V(this.modelValue())&&this.showClear()&&this.clear(),e.stopPropagation()}equalityKey(){return this.optionValue()?void 0:this.dataKey()}updateModel(e,n){this.onModelChange(e),this.writeModelValue(e),this.initialized&&this.onChange.emit({originalEvent:n,value:e})}autoUpdateModel(){this.selectOnFocus()&&this.autoOptionFocus()&&!this.hasSelectedOption()&&(this.focusedOptionInfo().index=this.findFirstFocusedOptionIndex(),this.onOptionChange({originalEvent:null,processedOption:this.visibleOptions()[this.focusedOptionInfo().index],isHide:!1}),!this.overlayVisible&&this.focusedOptionInfo.set({index:-1,level:0,parentKey:``}))}scrollInView(e=-1){let n=e!==-1?`${this.resolvedId}_${e}`:this.focusedOptionId,i=xH(this.panelViewChild()?.nativeElement,`li[id="${n}"]`);i&&i.scrollIntoView&&i.scrollIntoView({block:`nearest`,inline:`start`})}changeFocusedOptionIndex(e,n,i){let h=this.focusedOptionInfo();h.index!==n&&(this.focusedOptionInfo.set(U(D({},h),{index:n})),this.scrollInView(),this.focusOnHover()&&this.onOptionClick({originalEvent:e,processedOption:this.visibleOptions()[n],isHide:!1,preventSelection:i}),this.selectOnFocus()&&this.onOptionChange({originalEvent:e,processedOption:this.visibleOptions()[n],isHide:!1}))}matchMediaListener;onOptionSelect(e){let{originalEvent:n,value:i,isHide:h}=e,d=this.getOptionValue(i),C=this.activeOptionPath();C.forEach(x=>x.selected=!0),this.activeOptionPath.set(C),this.updateModel(d,n),h&&this.hide(e,!0)}onOptionGroupSelect(e){this.dirty=!0,this.onGroupChange.emit(e)}onContainerClick(e){this.$disabled()||this.loading()||(this.overlayViewChild()?.el?.nativeElement?.contains(e.target)||(this.overlayVisible?this.hide():this.show(),this.focusInputViewChild()?.nativeElement.focus()),this.clicked=!0)}isOptionMatched(e){return this.isValidOption(e)&&this.getProccessedOptionLabel(e).toLocaleLowerCase(this.searchLocale()).startsWith(this.searchValue?.toLocaleLowerCase(this.searchLocale()))}isOptionDisabled(e){let n=this.optionDisabled();return n?ba(e,n):!1}isValidOption(e){return!!e&&!this.isOptionDisabled(e.option)}isValidSelectedOption(e){return this.isValidOption(e)&&this.isSelected(e)}isSelected(e){return this.activeOptionPath().some(n=>n.key===e.key)}findOptionPathByValue(e,n,i=0){if(n=n||i===0&&this.processedOptions,!n)return null;if(zo(e))return[];for(let h=0;h<n.length;h++){let d=n[h];if(fd(e,this.getOptionValue(d.option),this.equalityKey()))return[d];let C=this.findOptionPathByValue(e,d.children,i+1);if(C)return C.unshift(d),C}}findFirstOptionIndex(){return this.visibleOptions().findIndex(e=>this.isValidOption(e))}findLastOptionIndex(){return a2(this.visibleOptions(),e=>this.isValidOption(e))}findNextOptionIndex(e){let n=e<this.visibleOptions().length-1?this.visibleOptions().slice(e+1).findIndex(i=>this.isValidOption(i)):-1;return n>-1?n+e+1:e}findPrevOptionIndex(e){let n=e>0?a2(this.visibleOptions().slice(0,e),i=>this.isValidOption(i)):-1;return n>-1?n:e}findSelectedOptionIndex(){return this.visibleOptions().findIndex(e=>this.isValidSelectedOption(e))}findFirstFocusedOptionIndex(){let e=this.findSelectedOptionIndex();return e<0?this.findFirstOptionIndex():e}findLastFocusedOptionIndex(){let e=this.findSelectedOptionIndex();return e<0?this.findLastOptionIndex():e}searchOptions(e,n){this.searchValue=(this.searchValue||``)+n;let i=-1,h=!1,d=this.focusedOptionInfo();return d.index!==-1?(i=this.visibleOptions().slice(d.index).findIndex(C=>this.isOptionMatched(C)),i=i===-1?this.visibleOptions().slice(0,d.index).findIndex(C=>this.isOptionMatched(C)):i+d.index):i=this.visibleOptions().findIndex(C=>this.isOptionMatched(C)),i!==-1&&(h=!0),i===-1&&d.index===-1&&(i=this.findFirstFocusedOptionIndex()),i!==-1&&this.changeFocusedOptionIndex(e,i),this.searchTimeout&&clearTimeout(this.searchTimeout),this.searchTimeout=setTimeout(()=>{this.searchValue=``,this.searchTimeout=null},500),h}hide(e,n=!1){let i=()=>{this.overlayVisible=!1,this.clicked=!1,this.activeOptionPath.set([]),this.focusedOptionInfo.set({index:-1,level:0,parentKey:``}),n&&OH(this.focusInputViewChild()?.nativeElement),this.onHide.emit(e),this.cd.markForCheck()};setTimeout(()=>{i()},0)}show(e,n=!1){this.onShow.emit(e),this.overlayVisible=!0;let i=this.hasSelectedOption()?this.findOptionPathByValue(this.modelValue()):this.activeOptionPath();this.activeOptionPath.set(i);let h;if(this.hasSelectedOption()&&V(this.activeOptionPath())){let d=this.activeOptionPath()[this.activeOptionPath().length-1];h={index:d.index,level:d.level,parentKey:d.parentKey}}else h={index:this.autoOptionFocus()?this.findFirstFocusedOptionIndex():this.findSelectedOptionIndex(),level:0,parentKey:``};this.focusedOptionInfo.set(h),n&&OH(this.focusInputViewChild()?.nativeElement)}clear(e){V(this.modelValue())&&this.showClear()&&(this.updateModel(null),this.focusedOptionInfo.set({index:-1,level:0,parentKey:``}),this.activeOptionPath.set([]),this.onClear.emit(e)),e&&e.stopPropagation()}getOptionLabel(e){let n=this.optionLabel();return n?ba(e,n):e}getOptionValue(e){let n=this.optionValue();return n?ba(e,n):e}getOptionGroupLabel(e){let n=this.optionGroupLabel();return n?ba(e,n):null}getOptionGroupChildren(e,n){return ba(e,this.optionGroupChildren()?.[n])}isOptionGroup(e,n){return Object.prototype.hasOwnProperty.call(e,this.optionGroupChildren()?.[n])}isProccessedOptionGroup(e){return V(e?.children)}getProccessedOptionLabel(e){return this.isProccessedOptionGroup(e)?this.getOptionGroupLabel(e.option):this.getOptionLabel(e.option)}constructor(){super(),Ut(()=>{let e=this.activeOptionPath();V(e)&&this.overlayViewChild()?.alignOverlay()}),Ut(()=>{let e=this.options();this.processedOptions=this.createProcessedOptions(e||[]),this.updateModel(null)})}query;queryMatches=se(!1);mobileActive=se(!1);onOptionChange(e){let{processedOption:n,type:i}=e;if(zo(n))return;let{index:h,key:d,level:C,parentKey:x,children:B}=n,D=V(B),q=this.activeOptionPath().filter(H=>H.parentKey!==x&&H.parentKey!==d);this.focusedOptionInfo.set({index:h,level:C,parentKey:x}),!(i==`hover`&&this.queryMatches())&&(D&&q.push(n),this.activeOptionPath.set([...q]))}onOptionClick(e){let{originalEvent:n,processedOption:i,isFocus:h,preventSelection:d}=e,{index:C,key:x,level:B,parentKey:D}=i,q=this.isProccessedOptionGroup(i);if(this.isSelected(i)){let g=this.activeOptionPath().filter(O=>x!==O.key&&x.startsWith(O.key));this.activeOptionPath.set([...g]),this.focusedOptionInfo.set({index:C,level:B,parentKey:D})}else if(q)this.onOptionChange(e),this.onOptionGroupSelect({originalEvent:n,value:i.option,isFocus:!1});else{let g=this.activeOptionPath().filter(O=>O.parentKey!==D);g.push(i),this.focusedOptionInfo.set({index:C,level:B,parentKey:D}),(!d||i?.children.length!==0)&&(this.activeOptionPath.set([...g]),this.onOptionSelect({originalEvent:n,value:i.option,isHide:h}))}h&&OH(this.focusInputViewChild()?.nativeElement)}onOptionMouseEnter(e){this.focusOnHover()&&(this.dirty||!this.dirty&&V(this.modelValue())?this.onOptionChange(U(D({},e),{type:`hover`})):!this.dirty&&e.processedOption.level===0&&this.onOptionClick(U(D({},e),{type:`hover`})))}onOptionMouseMove(e){this.focused&&this.focusOnHover()&&this.changeFocusedOptionIndex(e,e.processedOption.index)}onInit(){this.autoUpdateModel(),this.bindMatchMediaListener()}onAfterViewInit(){this.initialized=!0}bindMatchMediaListener(){if(!this.matchMediaListener){let e=this.document.defaultView;if(e&&e.matchMedia){let n=e.matchMedia(`(max-width: ${this.breakpoint()})`);this.query=n,this.queryMatches.set(n?.matches),this.matchMediaListener=()=>{this.queryMatches.set(n?.matches),this.mobileActive.set(!1)},this.query.addEventListener(`change`,this.matchMediaListener)}}}unbindMatchMediaListener(){this.matchMediaListener&&(this.query.removeEventListener(`change`,this.matchMediaListener),this.matchMediaListener=null)}onOverlayAfterLeave(){this.dirty=!1}writeControlValue(e,n){n(e),this.cd.markForCheck()}onDestroy(){this.matchMediaListener&&this.unbindMatchMediaListener()}static ɵfac=function(n){return new(n||o)};static ɵcmp=(function(){let e=[`option`],n=[`header`],i=[`footer`],h=[`optiongroupicon`],d$1=[`value`],C=[`triggericon`],x=[`loadingicon`],B=[`clearicon`],D=[`focusInput`],q$2=[`panel`],H=[`overlay`],g=(a,p)=>({$implicit:a,placeholder:p});function O(a,p){a&1&&Fm(0)}function m(a,p){if(a&1&&Tm(0,O,1,0,`ng-container`,10),a&2){let t=ES();Om(`ngTemplateOutlet`,t.valueTemplate||t._valueTemplate)(`ngTemplateOutletContext`,aT(2,g,t.value(),t.placeholder()))}}function r(a,p){if(a&1&&QS(0),a&2){let t=ES();$u(` `,t.label(),` `)}}function f(a,p){if(a&1){let t=DS();rp(),Zs(0,`svg`,13),jm(`click`,function(b){Uf(t);let _=ES(2);return Wf(_.clear(b))}),Fu()}if(a&2){let t=ES(2);$S(t.cx(`clearIcon`)),Om(`pBind`,t.ptm(`clearIcon`)),xm(`aria-hidden`,!0)}}function I(a,p){}function z(a,p){a&1&&Tm(0,I,0,0,`ng-template`)}function It(a,p){if(a&1){let t=DS();Zs(0,`span`,14),jm(`click`,function(b){Uf(t);let _=ES(2);return Wf(_.clear(b))}),Tm(1,z,1,0,null,15),Fu()}if(a&2){let t=ES(2);$S(t.cx(`clearIcon`)),Om(`pBind`,t.ptm(`clearIcon`)),xm(`aria-hidden`,!0),tb(),Om(`ngTemplateOutlet`,t.clearIconTemplate||t._clearIconTemplate)}}function St(a,p){if(a&1&&(aS(0,f,1,4,`svg`,11),aS(1,It,2,5,`span`,12)),a&2){let t=ES();lS(!t.clearIconTemplate&&!t._clearIconTemplate?0:-1),tb(),lS(t.clearIconTemplate||t._clearIconTemplate?1:-1)}}function Tt(a,p){a&1&&Fm(0)}function xt(a,p){if(a&1&&Tm(0,Tt,1,0,`ng-container`,15),a&2){let t=ES(2);Om(`ngTemplateOutlet`,t.loadingIconTemplate||t._loadingIconTemplate)}}function Mt(a,p){if(a&1&&Rm(0,`span`,17),a&2){let t=ES(3);$S(t.cn(t.cx(`loadingIcon`),t.loadingIcon()+`pi-spin`)),Om(`pBind`,t.ptm(`loadingIcon`))}}function wt(a,p){if(a&1&&Rm(0,`span`,17),a&2){let t=ES(3);$S(t.cn(t.cx(`loadingIcon`),t.loadingIcon()+` pi pi-spinner pi-spin`)),Om(`pBind`,t.ptm(`loadingIcon`))}}function Lt(a,p){if(a&1&&(aS(0,Mt,1,3,`span`,16),aS(1,wt,1,3,`span`,16)),a&2){let t=ES(2);lS(t.loadingIcon()?0:-1),tb(),lS(t.loadingIcon()?-1:1)}}function Vt(a,p){if(a&1&&(aS(0,xt,1,1,`ng-container`),aS(1,Lt,2,2)),a&2){let t=ES();lS(t.loadingIconTemplate||t._loadingIconTemplate?0:-1),tb(),lS(!t.loadingIconTemplate&&!t._loadingIconTemplate?1:-1)}}function Dt(a,p){if(a&1&&(rp(),Rm(0,`svg`,19)),a&2){let t=ES(2);$S(t.cx(`dropdownIcon`)),Om(`pBind`,t.ptm(`dropdownIcon`))}}function Ft(a,p){}function Et(a,p){a&1&&Tm(0,Ft,0,0,`ng-template`)}function kt(a,p){if(a&1&&(Zs(0,`span`,6),Tm(1,Et,1,0,null,15),Fu()),a&2){let t=ES(2);$S(t.cx(`dropdownIcon`)),Om(`pBind`,t.ptm(`dropdownIcon`)),tb(),Om(`ngTemplateOutlet`,t.triggerIconTemplate||t._triggerIconTemplate)}}function Bt(a,p){if(a&1&&(aS(0,Dt,1,3,`svg`,18),aS(1,kt,2,4,`span`,12)),a&2){let t=ES();lS(!t.triggerIconTemplate&&!t._triggerIconTemplate?0:-1),tb(),lS(t.triggerIconTemplate||t._triggerIconTemplate?1:-1)}}function Gt(a,p){}function Nt(a,p){a&1&&Tm(0,Gt,0,0,`ng-template`)}function Pt(a,p){}function At(a,p){a&1&&Tm(0,Pt,0,0,`ng-template`)}function qt(a,p){if(a&1){let t=DS();Zs(0,`div`,20,3),Tm(2,Nt,1,0,null,15),Zs(3,`div`,6)(4,`ul`,21),jm(`onChange`,function(b){Uf(t);let _=ES();return Wf(_.onOptionClick(b))})(`onFocusChange`,function(b){Uf(t);let _=ES();return Wf(_.onOptionMouseMove(b))})(`onFocusEnterChange`,function(b){Uf(t);let _=ES();return Wf(_.onOptionMouseEnter(b))}),Fu()(),Zs(5,`span`,8),QS(6),Fu(),Tm(7,At,1,0,null,15),Fu()}if(a&2){let t=ES();$S(t.cn(t.cx(`overlay`),t.panelStyleClass())),Om(`ngStyle`,t.panelStyle())(`pBind`,t.ptm(`overlay`)),tb(2),Om(`ngTemplateOutlet`,t.headerTemplate()||t._headerTemplate),tb(),$S(t.cx(`listContainer`)),Om(`pBind`,t.ptm(`listContainer`)),tb(),$S(t.cx(`list`)),Om(`options`,t.processedOptions)(`selectId`,t.resolvedId)(`focusedOptionId`,t.focused?t.focusedOptionId:void 0)(`activeOptionPath`,t.activeOptionPath())(`optionLabel`,t.optionLabel())(`optionValue`,t.optionValue())(`level`,0)(`optionTemplate`,t.optionTemplate()||t._optionTemplate)(`groupicon`,t.groupIconTemplate()||t.groupIconTemplate())(`optionGroupLabel`,t.optionGroupLabel())(`optionGroupChildren`,t.optionGroupChildren())(`optionDisabled`,t.optionDisabled())(`root`,!0)(`dirty`,t.dirty)(`pBind`,t.ptm(`list`))(`pt`,t.pt)(`unstyled`,t.unstyled()),xm(`role`,`tree`)(`aria-orientation`,`horizontal`)(`aria-label`,t.listlabel),tb(),Om(`pBind`,t.ptm(`selectedMessageText`)),tb(),$u(` `,t.selectedMessageText,` `),tb(),Om(`ngTemplateOutlet`,t.footerTemplate()||t._footerTemplate)}}return ca({type:o,selectors:[[`p-cascadeSelect`],[`p-cascadeselect`],[`p-cascade-select`]],contentQueries:function(p,t,T){if(p&1&&(Hm(T,t.optionTemplate,e,4)(T,t.headerTemplate,n,4)(T,t.footerTemplate,i,4)(T,t.groupIconTemplate,h,4)(T,t.templates,A2,4),Bm(T,d$1,4)(T,C,4)(T,x,4)(T,B,4)),p&2){SS(5);let b;bS(b=wS())&&(t.valueTemplate=b.first),bS(b=wS())&&(t.triggerIconTemplate=b.first),bS(b=wS())&&(t.loadingIconTemplate=b.first),bS(b=wS())&&(t.clearIconTemplate=b.first)}},viewQuery:function(p,t){p&1&&Um(t.focusInputViewChild,D,5)(t.panelViewChild,q$2,5)(t.overlayViewChild,H,5),p&2&&SS(3)},hostVars:4,hostBindings:function(p,t){p&1&&jm(`mousedown`,function(b){return t.onHostClick(b)}),p&2&&(VS(t.sx(`root`)),$S(t.cn(t.cx(`root`),t.styleClass())))},inputs:{id:[1,`id`],searchMessage:[1,`searchMessage`],emptyMessage:[1,`emptyMessage`],selectionMessage:[1,`selectionMessage`],emptySearchMessage:[1,`emptySearchMessage`],emptySelectionMessage:[1,`emptySelectionMessage`],searchLocale:[1,`searchLocale`],optionDisabled:[1,`optionDisabled`],focusOnHover:[1,`focusOnHover`],selectOnFocus:[1,`selectOnFocus`],autoOptionFocus:[1,`autoOptionFocus`],styleClass:[1,`styleClass`],options:[1,`options`],optionLabel:[1,`optionLabel`],optionValue:[1,`optionValue`],optionGroupLabel:[1,`optionGroupLabel`],optionGroupChildren:[1,`optionGroupChildren`],placeholder:[1,`placeholder`],value:[1,`value`],dataKey:[1,`dataKey`],inputId:[1,`inputId`],tabindex:[1,`tabindex`],ariaLabelledBy:[1,`ariaLabelledBy`],inputLabel:[1,`inputLabel`],ariaLabel:[1,`ariaLabel`],showClear:[1,`showClear`],panelStyleClass:[1,`panelStyleClass`],panelStyle:[1,`panelStyle`],overlayOptions:[1,`overlayOptions`],autofocus:[1,`autofocus`],loading:[1,`loading`],loadingIcon:[1,`loadingIcon`],breakpoint:[1,`breakpoint`],size:[1,`size`],variant:[1,`variant`],fluid:[1,`fluid`],appendTo:[1,`appendTo`],motionOptions:[1,`motionOptions`]},outputs:{onChange:`onChange`,onGroupChange:`onGroupChange`,onShow:`onShow`,onHide:`onHide`,onClear:`onClear`,onBeforeShow:`onBeforeShow`,onBeforeHide:`onBeforeHide`,onFocus:`onFocus`,onBlur:`onBlur`},features:[Hu([Rt,_e,{provide:hM,useExisting:o},{provide:_t,useExisting:o}]),Vw([q]),wm],decls:16,vars:36,consts:[[`focusInput`,``],[`overlay`,``],[`content`,``],[`panel`,``],[1,`p-hidden-accessible`,3,`pBind`],[`readonly`,``,`type`,`text`,`role`,`combobox`,3,`focus`,`blur`,`keydown`,`pAutoFocus`,`pBind`],[3,`pBind`],[`role`,`button`,`aria-haspopup`,`listbox`,3,`pBind`],[`role`,`status`,`aria-live`,`polite`,1,`p-hidden-accessible`,3,`pBind`],[3,`visibleChange`,`onAfterLeave`,`onBeforeShow`,`onShow`,`onBeforeHide`,`onHide`,`hostAttrSelector`,`visible`,`options`,`target`,`appendTo`,`unstyled`,`pt`,`motionOptions`],[4,`ngTemplateOutlet`,`ngTemplateOutletContext`],[`data-p-icon`,`times`,3,`class`,`pBind`],[3,`class`,`pBind`],[`data-p-icon`,`times`,3,`click`,`pBind`],[3,`click`,`pBind`],[4,`ngTemplateOutlet`],[`aria-hidden`,`true`,3,`class`,`pBind`],[`aria-hidden`,`true`,3,`pBind`],[`data-p-icon`,`chevron-down`,3,`class`,`pBind`],[`data-p-icon`,`chevron-down`,3,`pBind`],[3,`ngStyle`,`pBind`],[`pCascadeSelectSub`,``,3,`onChange`,`onFocusChange`,`onFocusEnterChange`,`options`,`selectId`,`focusedOptionId`,`activeOptionPath`,`optionLabel`,`optionValue`,`level`,`optionTemplate`,`groupicon`,`optionGroupLabel`,`optionGroupChildren`,`optionDisabled`,`root`,`dirty`,`pBind`,`pt`,`unstyled`]],template:function(p,t){if(p&1){let T=DS();Zs(0,`div`,4)(1,`input`,5,0),jm(`focus`,function(_){return t.onInputFocus(_)})(`blur`,function(_){return t.onInputBlur(_)})(`keydown`,function(_){return t.onInputKeyDown(_)}),Fu()(),Zs(3,`span`,6),aS(4,m,1,5,`ng-container`)(5,r,1,1),Fu(),aS(6,St,2,2),Zs(7,`div`,7),aS(8,Vt,2,2)(9,Bt,2,2),Fu(),Zs(10,`span`,8),QS(11),Fu(),Zs(12,`p-overlay`,9,1),ay(`visibleChange`,function(_){return Uf(T),tT(t.overlayVisible,_)||(t.overlayVisible=_),Wf(_)}),jm(`onAfterLeave`,function(){return t.onOverlayAfterLeave()})(`onBeforeShow`,function(_){return t.onBeforeShow.emit(_)})(`onShow`,function(_){return t.show(_)})(`onBeforeHide`,function(_){return t.onBeforeHide.emit(_)})(`onHide`,function(_){return t.hide(_)}),Tm(14,qt,8,33,`ng-template`,null,2,CT),Fu()}p&2&&(Om(`pBind`,t.ptm(`hiddenInputWrapper`)),tb(),Om(`pAutoFocus`,t.autofocus())(`pBind`,t.ptm(`hiddenInput`)),xm(`name`,t.name())(`required`,t.required()?``:void 0)(`disabled`,t.$disabled()?``:void 0)(`placeholder`,t.placeholder())(`tabindex`,t.$disabled()?-1:t.tabindex())(`id`,t.inputId())(`aria-label`,t.ariaLabel())(`aria-labelledby`,t.ariaLabelledBy())(`aria-haspopup`,`tree`)(`aria-expanded`,t.overlayVisible??!1)(`aria-controls`,t.overlayVisible?t.id()+`_tree`:null)(`aria-activedescendant`,t.focused?t.focusedOptionId:void 0),tb(2),$S(t.cx(`label`)),Om(`pBind`,t.ptm(`label`)),tb(),lS(t.valueTemplate||t._valueTemplate?4:5),tb(2),lS(t.$filled()&&!t.$disabled()&&t.showClear()?6:-1),tb(),$S(t.cx(`dropdown`)),Om(`pBind`,t.ptm(`dropdown`)),xm(`aria-expanded`,t.overlayVisible??!1)(`aria-hidden`,!0),tb(),lS(t.loading()?8:9),tb(2),Om(`pBind`,t.ptm(`hiddenSearchResult`)),tb(),$u(` `,t.searchResultMessageText,` `),tb(),Om(`hostAttrSelector`,t.$attrSelector),sy(`visible`,t.overlayVisible),Om(`options`,t.overlayOptions())(`target`,`@parent`)(`appendTo`,t.$appendTo())(`unstyled`,t.unstyled())(`pt`,t.ptm(`pcOverlay`))(`motionOptions`,t.motionOptions()))},dependencies:[nd,y_,m_,Ve,N,Wt,m$1,d,x2,q],encapsulation:2})})()}return o})();var Ot=(()=>{class o{static ɵfac=function(n){return new(n||o)};static ɵmod=$o({type:o});static ɵinj=Xn({imports:[ce,x2,x2]})}return o})();var Y=()=>[`states`,`cities`];function jt(o,K){if(o&1&&(Zs(0,`p-cascadeSelect`,5),Vb(),Fu()),o&2){let e=K.$implicit,n=ES();Om(`ngModel`,n.selectedCity())(`options`,n.countries)(`optionGroupChildren`,iT(4,Y))(`size`,e),$b()}}var En=(()=>{class o{constructor(){this.sizes=[void 0,`small`,`large`],this.countries=[{name:`Australia`,code:`AU`,states:[{name:`New South Wales`,cities:[{cname:`Sydney`,code:`A-SY`},{cname:`Newcastle`,code:`A-NE`}]},{name:`Queensland`,cities:[{cname:`Brisbane`,code:`A-BR`},{cname:`Cairns`,code:`A-CA`}]}]},{name:`Canada`,code:`CA`,states:[{name:`Ontario`,cities:[{cname:`Toronto`,code:`C-TO`},{cname:`Ottawa`,code:`C-OT`}]},{name:`Quebec`,cities:[{cname:`Montreal`,code:`C-MO`},{cname:`Quebec City`,code:`C-QC`}]}]}],this.selectedCity=se(void 0)}static{this.ɵfac=function(n){return new(n||o)}}static{this.ɵcmp=ca({type:o,selectors:[[`uk-cascadeselect-demo`]],decls:24,vars:22,consts:[[1,`demo-page__title`],[1,`demo-section`],[1,`demo-section__title`],[`optionLabel`,`cname`,`optionGroupLabel`,`name`,`placeholder`,`Select a City`,2,`min-width`,`14rem`,3,`ngModelChange`,`ngModel`,`options`,`optionGroupChildren`],[1,`demo-section__row`],[`optionLabel`,`cname`,`optionGroupLabel`,`name`,`placeholder`,`Select a City`,3,`ngModel`,`options`,`optionGroupChildren`,`size`],[`optionLabel`,`cname`,`optionGroupLabel`,`name`,`placeholder`,`Select a City`,`variant`,`outlined`,3,`ngModel`,`options`,`optionGroupChildren`],[`optionLabel`,`cname`,`optionGroupLabel`,`name`,`placeholder`,`Select a City`,`variant`,`filled`,3,`ngModel`,`options`,`optionGroupChildren`],[`optionLabel`,`cname`,`optionGroupLabel`,`name`,`placeholder`,`Disabled`,3,`ngModel`,`options`,`optionGroupChildren`,`disabled`],[`optionLabel`,`cname`,`optionGroupLabel`,`name`,`placeholder`,`Invalid`,3,`ngModel`,`options`,`optionGroupChildren`,`invalid`]],template:function(n,i){n&1&&(Zs(0,`h1`,0),QS(1,`CascadeSelect`),Fu(),Zs(2,`section`,1)(3,`h2`,2),QS(4,`Basic`),Fu(),Zs(5,`p-cascadeSelect`,3),Vb(),ay(`ngModelChange`,function(d){return tT(i.selectedCity,d)||(i.selectedCity=d),d}),Fu()(),Zs(6,`section`,1)(7,`h2`,2),QS(8,`Sizes`),Fu(),Zs(9,`div`,4),fS(10,jt,1,5,`p-cascadeSelect`,5,dS),Fu()(),Zs(12,`section`,1)(13,`h2`,2),QS(14,`Variants`),Fu(),Zs(15,`div`,4)(16,`p-cascadeSelect`,6),Vb(),Fu(),Zs(17,`p-cascadeSelect`,7),Vb(),Fu()()(),Zs(18,`section`,1)(19,`h2`,2),QS(20,`States`),Fu(),Zs(21,`div`,4)(22,`p-cascadeSelect`,8),Vb(),Fu(),Zs(23,`p-cascadeSelect`,9),Vb(),Fu()()()),n&2&&(tb(5),sy(`ngModel`,i.selectedCity),Om(`options`,i.countries)(`optionGroupChildren`,iT(17,Y)),$b(),tb(5),pS(i.sizes),tb(6),Om(`ngModel`,i.selectedCity())(`options`,i.countries)(`optionGroupChildren`,iT(18,Y)),$b(),tb(),Om(`ngModel`,i.selectedCity())(`options`,i.countries)(`optionGroupChildren`,iT(19,Y)),$b(),tb(5),Om(`ngModel`,i.selectedCity())(`options`,i.countries)(`optionGroupChildren`,iT(20,Y))(`disabled`,!0),$b(),tb(),Om(`ngModel`,i.selectedCity())(`options`,i.countries)(`optionGroupChildren`,iT(21,Y))(`invalid`,!0),$b())},dependencies:[hn,ln,Tt,Ot,ce],encapsulation:2})}}return o})();export{En as CascadeSelectDemo};