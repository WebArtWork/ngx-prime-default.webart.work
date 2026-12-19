import{n as xe}from"./chunk-GfLJfewr.js";import{t as I}from"./chunk-DKFnygQa.js";import{$i as pa,$r as aT,A as ln,Aa as xm,Bn as O2,Br as Ym,Bt as A2,Ca as wB,Cr as V,Da as x2,Dr as Vb,Ea as wm,En as Ki,Fa as zo,Ft as $b,Ir as Xn,J as E,Jr as _2,K as X,Kr as Zs,Lt as $o,Mi as jm,Nr as Wf,O as hn,Oa as xH,Oi as iT,Or as Vu,Pt as $S,Qi as p_,Qr as aS,Qt as CT,Si as g,T as Tt,Ta as wS,Tr as VS,U as N,Un as Om,Ur as ZT,Vn as OH,Vr as Yt,Wi as m_,Wn as P,Wt as Ae,Xi as pS,Xt as Bu,Yn as QS,Yt as Bm,Z as d,Zr as a2,Zt as CB,_i as fS,aa as ry,ai as bS,at as m,bi as fd,br as Um,ci as cT,cr as Sh,ct as F,da as tb,fi as dS,gn as Hu,h as Ve,hn as Hm,i as L,ia as rp,ii as bB,in as ES,j as re,ja as y_,kr as Vw,la as sy,li as ca,ln as Fm,lt as q,mr as Tm,ni as ay,nn as DS,nr as Rr,o as D,oa as sT,oi as ba,or as SS,pr as TS,qi as nd,rn as EB,s as ie,sa as se,ti as av,tr as Rm,ua as tT,un as Fu,ur as T,wi as hM,xr as Ut,yr as Uf,zi as lS,zr as YT,zt as $u}from"./main-LIKQR2UW.js";var Dn=`

    .p-autocomplete {
        display: inline-flex;
    }

    .p-autocomplete-loader {
        position: absolute;
        top: 50%;
        margin-top: -0.5rem;
        inset-inline-end: dt('autocomplete.padding.x');
    }

    .p-autocomplete:has(.p-autocomplete-dropdown) .p-autocomplete-loader {
        inset-inline-end: calc(dt('autocomplete.dropdown.width') + dt('autocomplete.padding.x'));
    }

    .p-autocomplete:has(.p-autocomplete-dropdown) .p-autocomplete-input {
        flex: 1 1 auto;
        width: 1%;
    }

    .p-autocomplete:has(.p-autocomplete-dropdown) .p-autocomplete-input,
    .p-autocomplete:has(.p-autocomplete-dropdown) .p-autocomplete-input-multiple {
        border-start-end-radius: 0;
        border-end-end-radius: 0;
    }

    .p-autocomplete-dropdown {
        cursor: pointer;
        display: inline-flex;
        user-select: none;
        align-items: center;
        justify-content: center;
        overflow: hidden;
        position: relative;
        width: dt('autocomplete.dropdown.width');
        border-start-end-radius: dt('autocomplete.dropdown.border.radius');
        border-end-end-radius: dt('autocomplete.dropdown.border.radius');
        background: dt('autocomplete.dropdown.background');
        border: 1px solid dt('autocomplete.dropdown.border.color');
        border-inline-start: 0 none;
        color: dt('autocomplete.dropdown.color');
        transition:
            background dt('autocomplete.transition.duration'),
            color dt('autocomplete.transition.duration'),
            border-color dt('autocomplete.transition.duration'),
            outline-color dt('autocomplete.transition.duration'),
            box-shadow dt('autocomplete.transition.duration');
        outline-color: transparent;
    }

    .p-autocomplete-dropdown:not(:disabled):hover {
        background: dt('autocomplete.dropdown.hover.background');
        border-color: dt('autocomplete.dropdown.hover.border.color');
        color: dt('autocomplete.dropdown.hover.color');
    }

    .p-autocomplete-dropdown:not(:disabled):active {
        background: dt('autocomplete.dropdown.active.background');
        border-color: dt('autocomplete.dropdown.active.border.color');
        color: dt('autocomplete.dropdown.active.color');
    }

    .p-autocomplete-dropdown:focus-visible {
        box-shadow: dt('autocomplete.dropdown.focus.ring.shadow');
        outline: dt('autocomplete.dropdown.focus.ring.width') dt('autocomplete.dropdown.focus.ring.style') dt('autocomplete.dropdown.focus.ring.color');
        outline-offset: dt('autocomplete.dropdown.focus.ring.offset');
    }

    .p-autocomplete-overlay {
        position: absolute;
        top: 0;
        left: 0;
        background: dt('autocomplete.overlay.background');
        color: dt('autocomplete.overlay.color');
        border: 1px solid dt('autocomplete.overlay.border.color');
        border-radius: dt('autocomplete.overlay.border.radius');
        box-shadow: dt('autocomplete.overlay.shadow');
        min-width: 100%;
    }

    .p-autocomplete-list-container {
        overflow: auto;
    }

    .p-autocomplete-list {
        margin: 0;
        list-style-type: none;
        display: flex;
        flex-direction: column;
        gap: dt('autocomplete.list.gap');
        padding: dt('autocomplete.list.padding');
    }

    .p-autocomplete-option {
        cursor: pointer;
        white-space: nowrap;
        position: relative;
        overflow: hidden;
        display: flex;
        align-items: center;
        padding: dt('autocomplete.option.padding');
        border: 0 none;
        color: dt('autocomplete.option.color');
        background: transparent;
        transition:
            background dt('autocomplete.transition.duration'),
            color dt('autocomplete.transition.duration'),
            border-color dt('autocomplete.transition.duration');
        border-radius: dt('autocomplete.option.border.radius');
    }

    .p-autocomplete-option:not(.p-autocomplete-option-selected):not(.p-disabled).p-focus {
        background: dt('autocomplete.option.focus.background');
        color: dt('autocomplete.option.focus.color');
    }

    .p-autocomplete-option:not(.p-autocomplete-option-selected):not(.p-disabled):hover {
        background: dt('autocomplete.option.focus.background');
        color: dt('autocomplete.option.focus.color');
    }

    .p-autocomplete-option-selected {
        background: dt('autocomplete.option.selected.background');
        color: dt('autocomplete.option.selected.color');
    }

    .p-autocomplete-option-selected.p-focus {
        background: dt('autocomplete.option.selected.focus.background');
        color: dt('autocomplete.option.selected.focus.color');
    }

    .p-autocomplete-option-group {
        margin: 0;
        padding: dt('autocomplete.option.group.padding');
        color: dt('autocomplete.option.group.color');
        background: dt('autocomplete.option.group.background');
        font-weight: dt('autocomplete.option.group.font.weight');
    }

    .p-autocomplete-input-multiple {
        margin: 0;
        list-style-type: none;
        cursor: text;
        overflow: hidden;
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        padding: calc(dt('autocomplete.padding.y') / 2) dt('autocomplete.padding.x');
        gap: calc(dt('autocomplete.padding.y') / 2);
        color: dt('autocomplete.color');
        background: dt('autocomplete.background');
        border: 1px solid dt('autocomplete.border.color');
        border-radius: dt('autocomplete.border.radius');
        width: 100%;
        transition:
            background dt('autocomplete.transition.duration'),
            color dt('autocomplete.transition.duration'),
            border-color dt('autocomplete.transition.duration'),
            outline-color dt('autocomplete.transition.duration'),
            box-shadow dt('autocomplete.transition.duration');
        outline-color: transparent;
        box-shadow: dt('autocomplete.shadow');
    }

    .p-autocomplete-input-multiple.p-disabled {
        opacity: 1;
        background: dt('autocomplete.disabled.background');
        color: dt('autocomplete.disabled.color');
    }

    .p-autocomplete-input-multiple:not(.p-disabled):hover {
        border-color: dt('autocomplete.hover.border.color');
    }

    .p-autocomplete.p-focus .p-autocomplete-input-multiple:not(.p-disabled) {
        border-color: dt('autocomplete.focus.border.color');
        box-shadow: dt('autocomplete.focus.ring.shadow');
        outline: dt('autocomplete.focus.ring.width') dt('autocomplete.focus.ring.style') dt('autocomplete.focus.ring.color');
        outline-offset: dt('autocomplete.focus.ring.offset');
    }

    .p-autocomplete.p-invalid .p-autocomplete-input-multiple {
        border-color: dt('autocomplete.invalid.border.color');
    }

    .p-variant-filled.p-autocomplete-input-multiple {
        background: dt('autocomplete.filled.background');
    }

    .p-autocomplete-input-multiple.p-variant-filled:not(.p-disabled):hover {
        background: dt('autocomplete.filled.hover.background');
    }

    .p-autocomplete.p-focus .p-autocomplete-input-multiple.p-variant-filled:not(.p-disabled) {
        background: dt('autocomplete.filled.focus.background');
    }

    .p-autocomplete-chip.p-chip {
        padding-block-start: calc(dt('autocomplete.padding.y') / 2);
        padding-block-end: calc(dt('autocomplete.padding.y') / 2);
        border-radius: dt('autocomplete.chip.border.radius');
    }

    .p-autocomplete-input-multiple:has(.p-autocomplete-chip) {
        padding-inline-start: calc(dt('autocomplete.padding.y') / 2);
        padding-inline-end: calc(dt('autocomplete.padding.y') / 2);
    }

    .p-autocomplete-chip-item.p-focus .p-autocomplete-chip {
        background: dt('autocomplete.chip.focus.background');
        color: dt('autocomplete.chip.focus.color');
    }

    .p-autocomplete-input-chip {
        flex: 1 1 auto;
        display: inline-flex;
        padding-block-start: calc(dt('autocomplete.padding.y') / 2);
        padding-block-end: calc(dt('autocomplete.padding.y') / 2);
    }

    .p-autocomplete-input-chip input {
        border: 0 none;
        outline: 0 none;
        background: transparent;
        margin: 0;
        padding: 0;
        box-shadow: none;
        border-radius: 0;
        width: 100%;
        font-family: inherit;
        font-feature-settings: inherit;
        font-size: 1rem;
        color: inherit;
    }

    .p-autocomplete-input-chip input::placeholder {
        color: dt('autocomplete.placeholder.color');
    }

    .p-autocomplete.p-invalid .p-autocomplete-input-chip input::placeholder {
        color: dt('autocomplete.invalid.placeholder.color');
    }

    .p-autocomplete-empty-message {
        padding: dt('autocomplete.empty.message.padding');
    }

    .p-autocomplete-fluid {
        display: flex;
    }

    .p-autocomplete-fluid:has(.p-autocomplete-dropdown) .p-autocomplete-input {
        width: 1%;
    }

    .p-autocomplete:has(.p-inputtext-sm) .p-autocomplete-dropdown {
        width: dt('autocomplete.dropdown.sm.width');
    }

    .p-autocomplete:has(.p-inputtext-sm) .p-autocomplete-dropdown .p-icon {
        font-size: dt('form.field.sm.font.size');
        width: dt('form.field.sm.font.size');
        height: dt('form.field.sm.font.size');
    }

    .p-autocomplete:has(.p-inputtext-lg) .p-autocomplete-dropdown {
        width: dt('autocomplete.dropdown.lg.width');
    }

    .p-autocomplete:has(.p-inputtext-lg) .p-autocomplete-dropdown .p-icon {
        font-size: dt('form.field.lg.font.size');
        width: dt('form.field.lg.font.size');
        height: dt('form.field.lg.font.size');
    }

    .p-autocomplete-clear-icon {
        position: absolute;
        top: 50%;
        margin-top: -0.5rem;
        cursor: pointer;
        color: dt('form.field.icon.color');
        inset-inline-end: dt('autocomplete.padding.x');
    }

    .p-autocomplete:has(.p-autocomplete-dropdown) .p-autocomplete-clear-icon {
        inset-inline-end: calc(dt('autocomplete.padding.x') + dt('autocomplete.dropdown.width'));
    }

    .p-autocomplete:has(.p-autocomplete-clear-icon) .p-autocomplete-input {
        padding-inline-end: calc((dt('form.field.padding.x') * 2) + dt('icon.size'));
    }

    .p-inputgroup .p-autocomplete-dropdown {
        border-radius: 0;
    }

    .p-inputgroup > .p-autocomplete:last-child:has(.p-autocomplete-dropdown) > .p-autocomplete-input {
        border-start-end-radius: 0;
        border-end-end-radius: 0;
    }

    .p-inputgroup > .p-autocomplete:last-child .p-autocomplete-dropdown {
        border-start-end-radius: dt('autocomplete.dropdown.border.radius');
        border-end-end-radius: dt('autocomplete.dropdown.border.radius');
    }


/* For ngx-prime */
p-autoComplete.ng-invalid.ng-dirty .p-autocomplete-input,
p-autoComplete.ng-invalid.ng-dirty .p-autocomplete-input-multiple,
p-auto-complete.ng-invalid.ng-dirty .p-autocomplete-input,
p-auto-complete.ng-invalid.ng-dirty .p-autocomplete-input-multiple p-autocomplete.ng-invalid.ng-dirty .p-autocomplete-input,
p-autocomplete.ng-invalid.ng-dirty .p-autocomplete-input-multiple {
    border-color: dt('autocomplete.invalid.border.color');
}

p-autoComplete.ng-invalid.ng-dirty .p-autocomplete-input:enabled:focus,
p-autoComplete.ng-invalid.ng-dirty:not(.p-disabled).p-focus .p-autocomplete-input-multiple,
p-auto-complete.ng-invalid.ng-dirty .p-autocomplete-input:enabled:focus,
p-auto-complete.ng-invalid.ng-dirty:not(.p-disabled).p-focus .p-autocomplete-input-multiple,
p-autocomplete.ng-invalid.ng-dirty .p-autocomplete-input:enabled:focus,
p-autocomplete.ng-invalid.ng-dirty:not(.p-disabled).p-focus .p-autocomplete-input-multiple {
    border-color: dt('autocomplete.focus.border.color');
}

p-autoComplete.ng-invalid.ng-dirty .p-autocomplete-input-chip input::placeholder,
p-auto-complete.ng-invalid.ng-dirty .p-autocomplete-input-chip input::placeholder,
p-autocomplete.ng-invalid.ng-dirty .p-autocomplete-input-chip input::placeholder {
    color: dt('autocomplete.invalid.placeholder.color');
}

p-autoComplete.ng-invalid.ng-dirty .p-autocomplete-input::placeholder,
p-auto-complete.ng-invalid.ng-dirty .p-autocomplete-input::placeholder,
p-autocomplete.ng-invalid.ng-dirty .p-autocomplete-input::placeholder {
    color: dt('autocomplete.invalid.placeholder.color');
}
`;var Ln={root:{position:`relative`}};var An={root:({instance:u})=>[`p-autocomplete p-component p-inputwrapper`,{"p-invalid":u.invalid(),"p-focus":u.focused,"p-inputwrapper-filled":u.$filled(),"p-inputwrapper-focus":u.focused&&!u.$disabled()||u.autofocus||u.overlayVisible,"p-autocomplete-open":u.overlayVisible,"p-autocomplete-clearable":u.showClear&&!u.$disabled(),"p-autocomplete-fluid":u.hasFluid}],pcInputText:`p-autocomplete-input`,inputMultiple:({instance:u})=>[`p-autocomplete-input-multiple`,{"p-disabled":u.$disabled(),"p-variant-filled":u.$variant()===`filled`}],chipItem:({instance:u,i:te})=>[`p-autocomplete-chip-item`,{"p-focus":u.focusedMultipleOptionIndex()===te}],pcChip:`p-autocomplete-chip`,chipIcon:`p-autocomplete-chip-icon`,inputChip:`p-autocomplete-input-chip`,loader:`p-autocomplete-loader`,dropdown:`p-autocomplete-dropdown`,overlay:({instance:u})=>[`p-autocomplete-overlay p-component-overlay p-component`,{"p-input-filled":u.$variant()===`filled`,"p-ripple-disabled":u.config.ripple()===!1}],listContainer:`p-autocomplete-list-container`,list:`p-autocomplete-list`,optionGroup:`p-autocomplete-option-group`,option:({instance:u,option:te,i:e,scrollerOptions:n})=>({"p-autocomplete-option":!0,"p-autocomplete-option-selected":u.isSelected(te),"p-focus":u.focusedOptionIndex()===u.getOptionIndex(e,n),"p-disabled":u.isOptionDisabled(te)}),emptyMessage:`p-autocomplete-empty-message`,clearIcon:`p-autocomplete-clear-icon`};var _t=(()=>{class u extends Rr{name=`autocomplete`;style=Dn;classes=An;inlineStyles=Ln;static ɵfac=(()=>{let e;return function(o){return(e||(e=Sh(u)))(o||u)}})();static ɵprov=P({token:u,factory:u.ɵfac})}return u})();var ft=new T(`AUTOCOMPLETE_INSTANCE`);var kn={provide:re,useExisting:Ki(()=>ce),multi:!0};var ce=(()=>{class u extends D{overlayService=g(_2);zone=g(Ae);componentName=`AutoComplete`;$pcAutoComplete=g(ft,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=g(q,{self:!0});minLength=Yt(1,{transform:ZT});minQueryLength=Yt(void 0,{transform:ZT});delay=Yt(300,{transform:ZT});panelStyle=Yt();styleClass=Yt();panelStyleClass=Yt();inputStyle=Yt();inputId=Yt();inputStyleClass=Yt();placeholder=Yt();readonly=Yt(void 0,{transform:YT});scrollHeight=Yt(`200px`);lazy=Yt(!1,{transform:YT});virtualScroll=Yt(void 0,{transform:YT});virtualScrollItemSize=Yt(void 0,{transform:ZT});virtualScrollOptions=Yt();autoHighlight=Yt(void 0,{transform:YT});forceSelection=Yt(void 0,{transform:YT});type=Yt(`text`);autoZIndex=Yt(!0,{transform:YT});baseZIndex=Yt(0,{transform:ZT});ariaLabel=Yt();dropdownAriaLabel=Yt();ariaLabelledBy=Yt();dropdownIcon=Yt();unique=Yt(!0,{transform:YT});group=Yt(void 0,{transform:YT});completeOnFocus=Yt(!1,{transform:YT});showClear=Yt(!1,{transform:YT});dropdown=Yt(void 0,{transform:YT});showEmptyMessage=Yt(!0,{transform:YT});dropdownMode=Yt(`blank`);multiple=Yt(void 0,{transform:YT});addOnTab=Yt(!1,{transform:YT});tabindex=Yt(void 0,{transform:ZT});dataKey=Yt();emptyMessage=Yt();showTransitionOptions=Yt(`.12s cubic-bezier(0, 0, 0.2, 1)`);hideTransitionOptions=Yt(`.1s linear`);autofocus=Yt(void 0,{transform:YT});autocomplete=Yt(`off`);optionGroupChildren=Yt(`items`);optionGroupLabel=Yt(`label`);overlayOptions=Yt();suggestions=Yt();optionLabel=Yt();optionValue=Yt();id=Yt();_generatedId;get resolvedId(){return this.id()||(this._generatedId??=av(`pn_id_`))}searchMessage=Yt();emptySelectionMessage=Yt();selectionMessage=Yt();autoOptionFocus=Yt(!1,{transform:YT});selectOnFocus=Yt(void 0,{transform:YT});searchLocale=Yt(void 0,{transform:YT});optionDisabled=Yt();focusOnHover=Yt(!0,{transform:YT});typeahead=Yt(!0,{transform:YT});addOnBlur=Yt(!1,{transform:YT});separator=Yt();appendTo=Yt(void 0);motionOptions=Yt(void 0);completeMethod=EB();onSelect=EB();onUnselect=EB();onAdd=EB();onFocus=EB();onBlur=EB();onDropdownClick=EB();onClear=EB();onInputKeydown=EB();onKeyUp=EB();onShow=EB();onHide=EB();onLazyLoad=EB();inputEL=CB(`focusInput`);multiInputEl=CB(`multiIn`);multiContainerEL=CB(`multiContainer`);dropdownButton=CB(`ddBtn`);itemsViewChild=CB(`items`);scroller=CB(`scroller`);overlayViewChild=CB.required(`overlay`);itemsWrapper;itemTemplate=bB(`item`);emptyTemplate=bB(`empty`);headerTemplate=bB(`header`);footerTemplate=bB(`footer`);selectedItemTemplate=bB(`selecteditem`);groupTemplate=bB(`group`);loaderTemplate;removeIconTemplate;loadingIconTemplate;clearIconTemplate;dropdownIconTemplate=bB(`dropdownicon`);onHostClick(e){this.onContainerClick(e)}value;_suggestions=se(null);timeout;overlayVisible;suggestionsUpdated;highlightOption;highlightOptionChanged;focused=!1;loading;scrollHandler;listId;searchTimeout;dirty=!1;_itemTemplate;_groupTemplate;_selectedItemTemplate;_headerTemplate;_emptyTemplate;_footerTemplate;_loaderTemplate;_removeIconTemplate;_loadingIconTemplate;_clearIconTemplate;_dropdownIconTemplate;focusedMultipleOptionIndex=se(-1);focusedOptionIndex=se(-1);_componentStyle=g(_t);$appendTo=pa(()=>this.appendTo()||this.config.overlayAppendTo());visibleOptions=pa(()=>this.group()?this.flatOptions(this._suggestions()):this._suggestions()||[]);inputValue=pa(()=>{let e=this.modelValue(),n=this.optionValueSelected?(this._suggestions()||[]).find(o=>fd(o,e,this.equalityKey())):e;if(V(e))if(typeof e==`object`||this.optionValueSelected)return this.getOptionLabel(n)??e;else return e;else return``});get focusedMultipleOptionId(){return this.focusedMultipleOptionIndex()!==-1?`${this.resolvedId}_multiple_option_${this.focusedMultipleOptionIndex()}`:null}get focusedOptionId(){return this.focusedOptionIndex()!==-1?`${this.resolvedId}_${this.focusedOptionIndex()}`:null}get searchResultMessageText(){return V(this.visibleOptions())&&this.overlayVisible?this.searchMessageText.replaceAll(`{0}`,this.visibleOptions().length):this.emptySearchMessageText}get searchMessageText(){return this.searchMessage()||this.config.translation.searchMessage||``}get emptySearchMessageText(){return this.emptyMessage()||this.config.translation.emptySearchMessage||``}get selectionMessageText(){return this.selectionMessage()||this.config.translation.selectionMessage||``}get emptySelectionMessageText(){return this.emptySelectionMessage()||this.config.translation.emptySelectionMessage||``}get selectedMessageText(){return this.hasSelectedOption()?this.selectionMessageText.replaceAll(`{0}`,this.multiple()?this.modelValue()?.length:`1`):this.emptySelectionMessageText}get ariaSetSize(){return this.visibleOptions().filter(e=>!this.isOptionGroup(e)).length}get listLabel(){return this.config.getTranslation(O2.ARIA).listLabel}get virtualScrollerDisabled(){return!this.virtualScroll()}get optionValueSelected(){return typeof this.modelValue()==`string`&&this.optionValue()}chipItemClass(e){return this._componentStyle.classes.chipItem({instance:this,i:e})}constructor(){super(),Ut(()=>{this._suggestions.set(this.suggestions()),this.handleSuggestionsChange()})}onInit(){this.cd.detectChanges()}templates=wB(A2);onAfterContentInit(){this.templates().forEach(e=>{switch(e.getType()){case`item`:this._itemTemplate=e.template;break;case`group`:this._groupTemplate=e.template;break;case`selecteditem`:this._selectedItemTemplate=e.template;break;case`selectedItem`:this._selectedItemTemplate=e.template;break;case`header`:this._headerTemplate=e.template;break;case`empty`:this._emptyTemplate=e.template;break;case`footer`:this._footerTemplate=e.template;break;case`loader`:this._loaderTemplate=e.template;break;case`removetokenicon`:this._removeIconTemplate=e.template;break;case`loadingicon`:this._loadingIconTemplate=e.template;break;case`clearicon`:this._clearIconTemplate=e.template;break;case`dropdownicon`:this._dropdownIconTemplate=e.template;break;default:this._itemTemplate=e.template}})}onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms([`host`,`root`])),this.suggestionsUpdated&&this.overlayViewChild()&&this.zone.runOutsideAngular(()=>{setTimeout(()=>{let e=this.overlayViewChild();e&&e.alignOverlay()},1),this.suggestionsUpdated=!1})}handleSuggestionsChange(){if(this.loading){this._suggestions()?.length>0||this.showEmptyMessage()||this.emptyTemplate()?this.show():this.hide();let e=this.overlayVisible&&this.autoOptionFocus()?this.findFirstFocusedOptionIndex():-1;this.focusedOptionIndex.set(e),this.suggestionsUpdated=!0,this.loading=!1,this.cd.markForCheck()}}flatOptions(e){return(e||[]).reduce((n,o,g)=>{n.push({optionGroup:o,group:!0,index:g});let _=this.getOptionGroupChildren(o);return _&&_.forEach(V=>n.push(V)),n},[])}isOptionGroup(e){return this.optionGroupLabel()&&e.optionGroup&&e.group}findFirstOptionIndex(){return this.visibleOptions().findIndex(e=>this.isValidOption(e))}findLastOptionIndex(){return a2(this.visibleOptions(),e=>this.isValidOption(e))}findFirstFocusedOptionIndex(){let e=this.findSelectedOptionIndex();return e<0?this.findFirstOptionIndex():e}findLastFocusedOptionIndex(){let e=this.findSelectedOptionIndex();return e<0?this.findLastOptionIndex():e}findSelectedOptionIndex(){return this.hasSelectedOption()?this.visibleOptions().findIndex(e=>this.isValidSelectedOption(e)):-1}findNextOptionIndex(e){let n=e<this.visibleOptions().length-1?this.visibleOptions().slice(e+1).findIndex(o=>this.isValidOption(o)):-1;return n>-1?n+e+1:e}findPrevOptionIndex(e){let n=e>0?a2(this.visibleOptions().slice(0,e),o=>this.isValidOption(o)):-1;return n>-1?n:e}isValidSelectedOption(e){return this.isValidOption(e)&&this.isSelected(e)}isValidOption(e){return e&&!(this.isOptionDisabled(e)||this.isOptionGroup(e))}isOptionDisabled(e){let n=this.optionDisabled();return n?ba(e,n):!1}isSelected(e){return this.multiple()?this.unique()?this.modelValue()?.some(n=>fd(n,e,this.equalityKey())):!1:fd(this.modelValue(),e,this.equalityKey())}isOptionMatched(e,n){return this.isValidOption(e)&&this.getOptionLabel(e).toLocaleLowerCase(this.searchLocale())===n.toLocaleLowerCase(this.searchLocale())}isInputClicked(e){return e.target===this.inputEL()?.nativeElement}isDropdownClicked(e){let n=this.dropdownButton();return n?.nativeElement?e.target===n.nativeElement||n.nativeElement.contains(e.target):!1}equalityKey(){return this.optionValue()?void 0:this.dataKey()}onContainerClick(e){if(this.$disabled()||this.loading||this.isInputClicked(e)||this.isDropdownClicked(e))return;let n=this.overlayViewChild();(!n||!n.overlayViewChild()?.nativeElement.contains(e.target))&&OH(this.inputEL()?.nativeElement)}handleDropdownClick(e){let n;if(this.overlayVisible)this.hide(!0);else{let o=this.inputEL();OH(o?.nativeElement),n=o?.nativeElement?.value;let g=this.dropdownMode();g===`blank`?this.search(e,``,`dropdown`):g===`current`&&this.search(e,n,`dropdown`)}this.onDropdownClick.emit({originalEvent:e,query:n})}onInput(e){if(this.typeahead()){let n=this.minQueryLength()||this.minLength();this.searchTimeout&&clearTimeout(this.searchTimeout);let o=e.target.value;this.maxlength()!==null&&(o=o.split(``).slice(0,this.maxlength()).join(``));let g=this.multiple();!g&&!this.forceSelection()&&this.updateModel(o),o.length===0&&!g?(this.onClear.emit(void 0),setTimeout(()=>{this.hide()},this.delay()/2)):o.length>=n?(this.focusedOptionIndex.set(-1),this.searchTimeout=setTimeout(()=>{this.search(e,o,`input`)},this.delay())):this.hide()}}onInputChange(e){this.updateInputWithForceSelection(e)}onInputFocus(e){if(this.$disabled())return;!this.dirty&&this.completeOnFocus()&&this.search(e,e.target.value,`focus`),this.dirty=!0,this.focused=!0;let n=this.focusedOptionIndex()!==-1?this.focusedOptionIndex():this.overlayVisible&&this.autoOptionFocus()?this.findFirstFocusedOptionIndex():-1;this.focusedOptionIndex.set(n),this.overlayVisible&&this.scrollInView(this.focusedOptionIndex()),this.onFocus.emit(e)}onMultipleContainerFocus(){this.$disabled()||(this.focused=!0)}onMultipleContainerBlur(){this.focusedMultipleOptionIndex.set(-1),this.focused=!1}onMultipleContainerKeyDown(e){if(this.$disabled()){e.preventDefault();return}switch(e.code){case`ArrowLeft`:this.onArrowLeftKeyOnMultiple();break;case`ArrowRight`:this.onArrowRightKeyOnMultiple();break;case`Backspace`:this.onBackspaceKeyOnMultiple(e)}}onInputBlur(e){if(this.dirty=!1,this.focused=!1,this.focusedOptionIndex.set(-1),this.addOnBlur()&&this.multiple()&&!this.typeahead()){let n=(this.multiInputEl()?.nativeElement?.value||e.target.value||``).trim();if(n&&!this.isSelected(n)){this.updateModel([...this.modelValue()||[],n]),this.onAdd.emit({originalEvent:e,value:n});let o=this.multiInputEl();o?.nativeElement?o.nativeElement.value=``:e.target.value=``}}this.onModelTouched(),this.onBlur.emit(e)}onInputPaste(e){let n=this.separator();if(n&&this.multiple()&&!this.typeahead()){let o=(e.clipboardData||window.clipboardData)?.getData(`Text`);if(o){let g=o.split(n),_=[...this.modelValue()||[]];if(g.forEach(V=>{let B=V.trim();B&&!this.isSelected(B)&&_.push(B)}),_.length>(this.modelValue()||[]).length){let V=_.slice((this.modelValue()||[]).length);this.updateModel(_),V.forEach(me=>{this.onAdd.emit({originalEvent:e,value:me})});let B=this.multiInputEl();B?.nativeElement?B.nativeElement.value=``:e.target.value=``,e.preventDefault()}}}else this.onKeyDown(e)}onInputKeyUp(e){this.onKeyUp.emit(e)}onKeyDown(e){if(this.$disabled()){e.preventDefault();return}switch(this.onInputKeydown.emit(e),e.code){case`ArrowDown`:this.onArrowDownKey(e);break;case`ArrowUp`:this.onArrowUpKey(e);break;case`ArrowLeft`:this.onArrowLeftKey(e);break;case`ArrowRight`:this.onArrowRightKey(e);break;case`Home`:this.onHomeKey(e);break;case`End`:this.onEndKey(e);break;case`PageDown`:this.onPageDownKey(e);break;case`PageUp`:this.onPageUpKey(e);break;case`Enter`:case`NumpadEnter`:this.onEnterKey(e);break;case`Escape`:this.onEscapeKey(e);break;case`Tab`:this.onTabKey(e);break;case`Backspace`:this.onBackspaceKey(e);break;case`ShiftLeft`:case`ShiftRight`:break;default:this.handleSeparatorKey(e)}}handleSeparatorKey(e){let n=this.separator();if(n&&this.multiple()&&!this.typeahead()&&(n===e.key||typeof n==`string`&&e.key===n||n instanceof RegExp&&e.key.match(n))){let o=(this.multiInputEl()?.nativeElement?.value||e.target.value||``).trim();if(o&&!this.isSelected(o)){this.updateModel([...this.modelValue()||[],o]),this.onAdd.emit({originalEvent:e,value:o});let g=this.multiInputEl();g?.nativeElement?g.nativeElement.value=``:e.target.value=``,e.preventDefault()}}}onArrowDownKey(e){if(!this.overlayVisible)return;let n=this.focusedOptionIndex()!==-1?this.findNextOptionIndex(this.focusedOptionIndex()):this.findFirstFocusedOptionIndex();this.changeFocusedOptionIndex(e,n),e.preventDefault(),e.stopPropagation()}onArrowUpKey(e){if(this.overlayVisible)if(e.altKey)this.focusedOptionIndex()!==-1&&this.onOptionSelect(e,this.visibleOptions()[this.focusedOptionIndex()]),this.overlayVisible&&this.hide(),e.preventDefault();else{let n=this.focusedOptionIndex()!==-1?this.findPrevOptionIndex(this.focusedOptionIndex()):this.findLastFocusedOptionIndex();this.changeFocusedOptionIndex(e,n),e.preventDefault(),e.stopPropagation()}}onArrowLeftKey(e){let n=e.currentTarget;this.focusedOptionIndex.set(-1),this.multiple()&&(zo(n.value)&&this.hasSelectedOption()?(OH(this.multiContainerEL()?.nativeElement),this.focusedMultipleOptionIndex.set(this.modelValue().length)):e.stopPropagation())}onArrowRightKey(e){this.focusedOptionIndex.set(-1),this.multiple()&&e.stopPropagation()}onHomeKey(e){let{currentTarget:n}=e,o=n.value.length;n.setSelectionRange(0,e.shiftKey?o:0),this.focusedOptionIndex.set(-1),e.preventDefault()}onEndKey(e){let{currentTarget:n}=e,o=n.value.length;n.setSelectionRange(e.shiftKey?0:o,o),this.focusedOptionIndex.set(-1),e.preventDefault()}onPageDownKey(e){this.scrollInView(this.visibleOptions().length-1),e.preventDefault()}onPageUpKey(e){this.scrollInView(0),e.preventDefault()}onEnterKey(e){if(!this.typeahead()&&!this.forceSelection()&&this.multiple()){let n=e.target.value?.trim();if(n&&!this.isSelected(n)){this.updateModel([...this.modelValue()||[],n]),this.onAdd.emit({originalEvent:e,value:n});let o=this.inputEL();o?.nativeElement&&(o.nativeElement.value=``)}}if(this.overlayVisible)this.focusedOptionIndex()!==-1&&this.onOptionSelect(e,this.visibleOptions()[this.focusedOptionIndex()]),this.hide();else return;e.preventDefault()}onEscapeKey(e){this.overlayVisible&&this.hide(!0),e.preventDefault()}onTabKey(e){if(this.focusedOptionIndex()!==-1){this.onOptionSelect(e,this.visibleOptions()[this.focusedOptionIndex()]);return}if(this.multiple()&&!this.typeahead()){let n=(this.multiInputEl()?.nativeElement?.value||this.inputEL()?.nativeElement?.value||``).trim();if(this.addOnTab()&&n&&!this.isSelected(n)){this.updateModel([...this.modelValue()||[],n]),this.onAdd.emit({originalEvent:e,value:n});let o=this.inputEL(),g=this.multiInputEl();g?.nativeElement?g.nativeElement.value=``:o?.nativeElement&&(o.nativeElement.value=``),this.updateInputValue(),e.preventDefault(),this.overlayVisible&&this.hide();return}}this.overlayVisible&&this.hide()}onBackspaceKey(e){if(this.multiple()){if(V(this.modelValue())&&!this.inputEL()?.nativeElement?.value){let n=this.modelValue()[this.modelValue().length-1],o=this.modelValue().slice(0,-1);this.updateModel(o),this.onUnselect.emit({originalEvent:e,value:n})}e.stopPropagation()}}onArrowLeftKeyOnMultiple(){let e=this.focusedMultipleOptionIndex()<1?0:this.focusedMultipleOptionIndex()-1;this.focusedMultipleOptionIndex.set(e)}onArrowRightKeyOnMultiple(){let e=this.focusedMultipleOptionIndex();e++,this.focusedMultipleOptionIndex.set(e),e>this.modelValue().length-1&&(this.focusedMultipleOptionIndex.set(-1),OH(this.inputEL()?.nativeElement))}onBackspaceKeyOnMultiple(e){this.focusedMultipleOptionIndex()!==-1&&this.removeOption(e,this.focusedMultipleOptionIndex())}onOptionSelect(e,n,o=!0){if(this.multiple()){let g=this.inputEL();g?.nativeElement&&(g.nativeElement.value=``),this.isSelected(n)||this.updateModel([...this.modelValue()||[],n])}else this.updateModel(n);this.onSelect.emit({originalEvent:e,value:n}),o&&this.hide(!0)}onOptionMouseEnter(e,n){this.focusOnHover()&&this.changeFocusedOptionIndex(e,n)}search(e,n,o){n!=null&&(o===`input`&&n.trim().length===0||(this.loading=!0,this.completeMethod.emit({originalEvent:e,query:n})))}removeOption(e,n){e.stopPropagation();let o=this.modelValue()[n],g=this.modelValue().filter((_,V)=>V!==n);this.updateModel(g),this.onUnselect.emit({originalEvent:e,value:o}),OH(this.inputEL()?.nativeElement)}updateModel(e){let n=null;e&&(n=this.multiple()?e.map(o=>this.getOptionValue(o)):this.getOptionValue(e)),this.value=n,this.writeModelValue(e),this.onModelChange(n),this.updateInputValue(),this.cd.markForCheck()}updateInputValue(){let e=this.inputEL();e&&e.nativeElement&&(this.multiple()?e.nativeElement.value=``:e.nativeElement.value=this.inputValue())}updateInputWithForceSelection(e){let n=this.inputEL()?.nativeElement,o=!n?.value&&V(this.modelValue());if(!this.forceSelection()||this.overlayVisible||!n?.value&&!o)return;let g=this.minQueryLength()??this.minLength();if(!o&&n.value.length<g)return;let _=this.visibleOptions()?.find(V=>this.isOptionMatched(V,n.value));if(!_){n.value=``,this.multiple()||this.clear();return}_&&!this.isSelected(_)&&this.onOptionSelect(e,_)}autoUpdateModel(){if((this.selectOnFocus()||this.autoHighlight())&&this.autoOptionFocus()&&!this.hasSelectedOption()){let e=this.findFirstFocusedOptionIndex();this.focusedOptionIndex.set(e),this.onOptionSelect(null,this.visibleOptions()[this.focusedOptionIndex()],!1)}}scrollInView(e=-1){let n=e!==-1?`${this.resolvedId}_${e}`:this.focusedOptionId,o=this.itemsViewChild();if(o&&o.nativeElement){let g=xH(o.nativeElement,`li[id="${n}"]`);g?g.scrollIntoView&&g.scrollIntoView({block:`nearest`,inline:`nearest`}):this.virtualScrollerDisabled||setTimeout(()=>{this.virtualScroll()&&this.scroller()?.scrollToIndex(e!==-1?e:this.focusedOptionIndex())},0)}}changeFocusedOptionIndex(e,n){this.focusedOptionIndex()!==n&&(this.focusedOptionIndex.set(n),this.scrollInView(),this.selectOnFocus()&&this.onOptionSelect(e,this.visibleOptions()[n],!1))}show(e=!1){this.dirty=!0,this.overlayVisible=!0;let n=this.focusedOptionIndex()!==-1?this.focusedOptionIndex():this.autoOptionFocus()?this.findFirstFocusedOptionIndex():-1;this.focusedOptionIndex.set(n),e&&OH(this.inputEL()?.nativeElement),e&&OH(this.inputEL()?.nativeElement),this.onShow.emit(void 0),this.cd.markForCheck()}hide(e=!1){let n=()=>{this.dirty=e,this.overlayVisible=!1,this.focusedOptionIndex.set(-1),e&&OH(this.inputEL()?.nativeElement),this.onHide.emit(void 0),this.updateInputWithForceSelection(null),this.cd.markForCheck()};setTimeout(()=>{n()},0)}clear(){this.updateModel(null);let e=this.inputEL();e?.nativeElement&&(e.nativeElement.value=``),this.onClear.emit(void 0)}hasSelectedOption(){return V(this.modelValue())}getAriaPosInset(e){return(this.optionGroupLabel()?e-this.visibleOptions().slice(0,e).filter(n=>this.isOptionGroup(n)).length:e)+1}getOptionLabel(e){let n=this.optionLabel();return n?ba(e,n):e&&e.label!=null?e.label:e}getOptionValue(e){let n=this.optionValue();return n?ba(e,n):e&&e.value!=null?e.value:e}getOptionIndex(e,n){return this.virtualScrollerDisabled?e:n&&n.getItemOptions(e).index}getOptionGroupLabel(e){let n=this.optionGroupLabel();return n?ba(e,n):e&&e.label!=null?e.label:e}getOptionGroupChildren(e){let n=this.optionGroupChildren();return n?ba(e,n):e.items}getPTOptions(e,n,o,g){return this.ptm(g,{context:{option:e,index:this.getOptionIndex(o,n),selected:this.isSelected(e),focused:this.focusedOptionIndex()===this.getOptionIndex(o,n),disabled:this.isOptionDisabled(e)}})}onOverlayBeforeEnter(){this.itemsWrapper=xH(this.overlayViewChild().overlayViewChild()?.nativeElement,this.virtualScroll()?`[data-pc-name="virtualscroller"]`:`[data-pc-name="pcoverlay"]`);let e=this.scroller(),n=this.virtualScroll();if(n&&(e?.setContentEl(this.itemsViewChild()?.nativeElement),e?.viewInit()),this.visibleOptions()&&this.visibleOptions().length)if(n){let o=this.modelValue()?this.focusedOptionIndex():-1;o!==-1&&e?.scrollToIndex(o)}else{let o=xH(this.itemsWrapper,`[data-pc-section="option"][data-p-selected="true"]`);o&&o.scrollIntoView({block:`nearest`,inline:`center`})}}get containerDataP(){return this.cn({fluid:this.hasFluid})}get overlayDataP(){return this.cn({[`overlay-${this.$appendTo()}`]:!0})}get inputMultipleDataP(){return this.cn({invalid:this.invalid(),disabled:this.$disabled(),focus:this.focused,fluid:this.hasFluid,filled:this.$variant()===`filled`,empty:!this.$filled(),[this.size()]:this.size()})}writeControlValue(e,n){if(this.multiple()){let o=(e||[]).map(g=>this.visibleOptions().find(V=>fd(g,V,this.equalityKey()))??g);n(zo(e)?e:o)}else{let o=this.visibleOptions().find(g=>fd(e,g,this.equalityKey()));n(zo(o)?e:o)}this.value=e,this.updateInputValue(),this.cd.markForCheck()}onDestroy(){this.scrollHandler&&(this.scrollHandler.destroy(),this.scrollHandler=null)}static ɵfac=function(n){return new(n||u)};static ɵcmp=(function(){let e=[`item`],n=[`empty`],o=[`header`],g=[`footer`],_=[`selecteditem`],V=[`group`],B=[`dropdownicon`],me=[`loader`],bt=[`removeicon`],Ct=[`loadingicon`],vt=[`clearicon`],xt=[`focusInput`],It=[`multiIn`],Ot=[`multiContainer`],Tt=[`ddBtn`],wt=[`items`],St=[`scroller`],Mt=[`overlay`],Vt=i=>({i}),Te=i=>({$implicit:i}),Et=(i,p,t)=>({removeCallback:i,index:p,class:t}),ne=i=>({height:i}),we=(i,p)=>({$implicit:i,options:p}),Dt=i=>({options:i}),Lt=()=>({}),At=(i,p,t)=>({option:i,i:p,scrollerOptions:t}),kt=(i,p)=>({$implicit:i,index:p});function Bt(i,p){if(i&1){let t=DS();Zs(0,`input`,16,2),jm(`input`,function(a){Uf(t);let d=ES();return Wf(d.onInput(a))})(`keydown`,function(a){Uf(t);let d=ES();return Wf(d.onKeyDown(a))})(`change`,function(a){Uf(t);let d=ES();return Wf(d.onInputChange(a))})(`focus`,function(a){Uf(t);let d=ES();return Wf(d.onInputFocus(a))})(`blur`,function(a){Uf(t);let d=ES();return Wf(d.onInputBlur(a))})(`paste`,function(a){Uf(t);let d=ES();return Wf(d.onInputPaste(a))})(`keyup`,function(a){Uf(t);let d=ES();return Wf(d.onInputKeyUp(a))}),Fu()}if(i&2){let t=ES();$S(t.cn(t.cx(`pcInputText`),t.inputStyleClass())),Om(`pAutoFocus`,t.autofocus())(`pt`,t.ptm(`pcInputText`))(`ngStyle`,t.inputStyle())(`variant`,t.$variant())(`invalid`,t.invalid())(`pSize`,t.size())(`fluid`,t.hasFluid)(`pInputTextUnstyled`,t.unstyled()),xm(`type`,t.type())(`value`,t.inputValue())(`id`,t.inputId())(`autocomplete`,t.autocomplete())(`placeholder`,t.placeholder())(`name`,t.name())(`minlength`,t.minlength())(`min`,t.min())(`max`,t.max())(`pattern`,t.pattern())(`size`,t.inputSize())(`maxlength`,t.maxlength())(`tabindex`,t.$disabled()?-1:t.tabindex())(`required`,t.required()?``:void 0)(`readonly`,t.readonly()?``:void 0)(`disabled`,t.$disabled()?``:void 0)(`aria-label`,t.ariaLabel())(`aria-labelledby`,t.ariaLabelledBy())(`aria-required`,t.required())(`aria-expanded`,t.overlayVisible??!1)(`aria-controls`,t.overlayVisible?t.id()+`_list`:null)(`aria-activedescendant`,t.focused?t.focusedOptionId:void 0)}}function Ft(i,p){if(i&1){let t=DS();rp(),Zs(0,`svg`,19),jm(`click`,function(){Uf(t);let a=ES(2);return Wf(a.clear())}),Fu()}if(i&2){let t=ES(2);$S(t.cx(`clearIcon`)),Om(`pBind`,t.ptm(`clearIcon`)),xm(`aria-hidden`,!0)}}function Nt(i,p){}function $t(i,p){i&1&&Tm(0,Nt,0,0,`ng-template`)}function qt(i,p){if(i&1){let t=DS();Zs(0,`span`,20),jm(`click`,function(){Uf(t);let a=ES(2);return Wf(a.clear())}),Tm(1,$t,1,0,null,21),Fu()}if(i&2){let t=ES(2);$S(t.cx(`clearIcon`)),Om(`pBind`,t.ptm(`clearIcon`)),xm(`aria-hidden`,!0),tb(),Om(`ngTemplateOutlet`,t.clearIconTemplate||t._clearIconTemplate)}}function zt(i,p){if(i&1&&(Vu(0),aS(1,Ft,1,4,`svg`,17),aS(2,qt,2,5,`span`,18),Bu()),i&2){let t=ES();tb(),lS(!t.clearIconTemplate&&!t._clearIconTemplate?1:-1),tb(),lS(t.clearIconTemplate||t._clearIconTemplate?2:-1)}}function Kt(i,p){i&1&&Fm(0)}function Pt(i,p){if(i&1){let t=DS();Zs(0,`span`,20),jm(`click`,function(a){Uf(t);let d=ES(2).$index,h=ES(2);return Wf(!h.readonly()&&!h.$disabled()?h.removeOption(a,d):``)}),rp(),Rm(1,`svg`,29),Fu()}if(i&2){let t=ES(4);$S(t.cx(`chipIcon`)),Om(`pBind`,t.ptm(`chipIcon`)),tb(),$S(t.cx(`chipIcon`)),xm(`aria-hidden`,!0)}}function Ht(i,p){}function Gt(i,p){i&1&&Tm(0,Ht,0,0,`ng-template`)}function Rt(i,p){if(i&1&&(Zs(0,`span`,28),Tm(1,Gt,1,0,null,27),Fu()),i&2){let t=ES(2).$index,l=ES(2);Om(`pBind`,l.ptm(`chipIcon`)),xm(`aria-hidden`,!0),tb(),Om(`ngTemplateOutlet`,l.removeIconTemplate||l._removeIconTemplate)(`ngTemplateOutletContext`,cT(4,Et,l.removeOption.bind(l),t,l.cx(`chipIcon`)))}}function Ut(i,p){if(i&1&&(aS(0,Pt,2,6,`span`,18),aS(1,Rt,2,8,`span`,28)),i&2){let t=ES(3);lS(!t.removeIconTemplate&&!t._removeIconTemplate?0:-1),tb(),lS(t.removeIconTemplate||t._removeIconTemplate?1:-1)}}function Qt(i,p){if(i&1){let t=DS();Zs(0,`li`,24,5)(2,`p-chip`,26),jm(`onRemove`,function(a){let d=Uf(t).$index,h=ES(2);return Wf(h.readonly()?``:h.removeOption(a,d))}),Tm(3,Kt,1,0,`ng-container`,27)(4,Ut,2,2,`ng-template`,null,6,CT),Fu()()}if(i&2){let t=p.$implicit,l=p.$index,a=ES(2);$S(a.cx(`chipItem`,sT(17,Vt,l))),Om(`pBind`,a.ptm(`chipItem`)),xm(`id`,a.id()+`_multiple_option_`+l)(`aria-label`,a.getOptionLabel(t))(`aria-setsize`,a.modelValue().length)(`aria-posinset`,l+1)(`aria-selected`,!0),tb(2),$S(a.cx(`pcChip`)),Om(`pt`,a.ptm(`pcChip`))(`label`,!a.selectedItemTemplate()&&!a._selectedItemTemplate&&a.getOptionLabel(t))(`disabled`,a.$disabled())(`removable`,!0)(`unstyled`,a.unstyled()),tb(),Om(`ngTemplateOutlet`,a.selectedItemTemplate()||a._selectedItemTemplate)(`ngTemplateOutletContext`,sT(19,Te,t))}}function Wt(i,p){if(i&1){let t=DS();Zs(0,`ul`,22,3),jm(`focus`,function(a){Uf(t);let d=ES();return Wf(d.onMultipleContainerFocus(a))})(`blur`,function(a){Uf(t);let d=ES();return Wf(d.onMultipleContainerBlur(a))})(`keydown`,function(a){Uf(t);let d=ES();return Wf(d.onMultipleContainerKeyDown(a))}),fS(2,Qt,6,21,`li`,23,dS),Zs(4,`li`,24)(5,`input`,25,4),jm(`input`,function(a){Uf(t);let d=ES();return Wf(d.onInput(a))})(`keydown`,function(a){Uf(t);let d=ES();return Wf(d.onKeyDown(a))})(`change`,function(a){Uf(t);let d=ES();return Wf(d.onInputChange(a))})(`focus`,function(a){Uf(t);let d=ES();return Wf(d.onInputFocus(a))})(`blur`,function(a){Uf(t);let d=ES();return Wf(d.onInputBlur(a))})(`paste`,function(a){Uf(t);let d=ES();return Wf(d.onInputPaste(a))})(`keyup`,function(a){Uf(t);let d=ES();return Wf(d.onInputKeyUp(a))}),Fu()()()}if(i&2){let t=ES();$S(t.cx(`inputMultiple`)),Om(`pBind`,t.ptm(`inputMultiple`))(`tabindex`,-1),xm(`data-p`,t.inputMultipleDataP)(`aria-orientation`,`horizontal`)(`aria-activedescendant`,t.focused?t.focusedMultipleOptionId:void 0),tb(2),pS(t.modelValue()),tb(2),$S(t.cx(`inputChip`)),Om(`pBind`,t.ptm(`inputChip`)),tb(),$S(t.cx(`pcInputText`)),Om(`pAutoFocus`,t.autofocus())(`pBind`,t.ptm(`input`))(`ngStyle`,t.inputStyle()),xm(`type`,t.type())(`id`,t.inputId())(`autocomplete`,t.autocomplete())(`name`,t.name())(`minlength`,t.minlength())(`maxlength`,t.maxlength())(`size`,t.size())(`min`,t.min())(`max`,t.max())(`pattern`,t.pattern())(`placeholder`,t.$filled()?null:t.placeholder())(`tabindex`,t.$disabled()?-1:t.tabindex())(`required`,t.required()?``:void 0)(`readonly`,t.readonly()?``:void 0)(`disabled`,t.$disabled()?``:void 0)(`aria-label`,t.ariaLabel())(`aria-labelledby`,t.ariaLabelledBy())(`aria-required`,t.required())(`aria-expanded`,t.overlayVisible??!1)(`aria-controls`,t.overlayVisible?t.id()+`_list`:null)(`aria-activedescendant`,t.focused?t.focusedOptionId:void 0)}}function Zt(i,p){if(i&1&&(rp(),Rm(0,`svg`,31)),i&2){let t=ES(2);$S(t.cx(`loader`)),Om(`pBind`,t.ptm(`loader`))(`spin`,!0),xm(`aria-hidden`,!0)}}function jt(i,p){}function Jt(i,p){i&1&&Tm(0,jt,0,0,`ng-template`)}function Xt(i,p){if(i&1&&(Zs(0,`span`,28),Tm(1,Jt,1,0,null,21),Fu()),i&2){let t=ES(2);$S(t.cx(`loader`)),Om(`pBind`,t.ptm(`loader`)),xm(`aria-hidden`,!0),tb(),Om(`ngTemplateOutlet`,t.loadingIconTemplate||t._loadingIconTemplate)}}function Yt(i,p){if(i&1&&(Vu(0),aS(1,Zt,1,5,`svg`,30),aS(2,Xt,2,5,`span`,18),Bu()),i&2){let t=ES();tb(),lS(!t.loadingIconTemplate&&!t._loadingIconTemplate?1:-1),tb(),lS(t.loadingIconTemplate||t._loadingIconTemplate?2:-1)}}function en(i,p){if(i&1&&Rm(0,`span`,33),i&2){let t=ES(2);Om(`ngClass`,t.dropdownIcon()),xm(`aria-hidden`,!0)}}function tn(i,p){if(i&1&&(rp(),Rm(0,`svg`,34)),i&2){let t=ES(3);Om(`pBind`,t.ptm(`dropdown`))}}function nn(i,p){}function on(i,p){i&1&&Tm(0,nn,0,0,`ng-template`)}function an(i,p){if(i&1&&(Vu(0),aS(1,tn,1,1,`svg`,34),Tm(2,on,1,0,null,21),Bu()),i&2){let t=ES(2);tb(),lS(!t.dropdownIconTemplate()&&!t._dropdownIconTemplate?1:-1),tb(),Om(`ngTemplateOutlet`,t.dropdownIconTemplate()||t._dropdownIconTemplate)}}function ln(i,p){if(i&1){let t=DS();Zs(0,`button`,32,7),jm(`click`,function(a){Uf(t);let d=ES();return Wf(d.handleDropdownClick(a))}),aS(2,en,1,2,`span`,33),aS(3,an,3,2,`ng-container`),Fu()}if(i&2){let t=ES();$S(t.cx(`dropdown`)),Om(`pBind`,t.ptm(`dropdown`))(`disabled`,t.$disabled()),xm(`aria-label`,t.dropdownAriaLabel())(`tabindex`,t.tabindex()),tb(2),lS(t.dropdownIcon()?2:-1),tb(),lS(t.dropdownIcon()?-1:3)}}function pn(i,p){i&1&&Fm(0)}function rn(i,p){i&1&&Fm(0)}function sn(i,p){if(i&1&&Tm(0,rn,1,0,`ng-container`,27),i&2){let t=p.$implicit,l=p.options;ES(2);let a=TS(6);Om(`ngTemplateOutlet`,a)(`ngTemplateOutletContext`,aT(2,we,t,l))}}function dn(i,p){i&1&&Fm(0)}function un(i,p){if(i&1&&Tm(0,dn,1,0,`ng-container`,27),i&2){let t=p.options,l=ES(4);Om(`ngTemplateOutlet`,l.loaderTemplate||l._loaderTemplate)(`ngTemplateOutletContext`,sT(2,Dt,t))}}function cn(i,p){i&1&&Tm(0,un,1,4,`ng-template`,null,10,CT)}function mn(i,p){if(i&1){let t=DS();Zs(0,`p-scroller`,39,9),jm(`onLazyLoad`,function(a){Uf(t);let d=ES(2);return Wf(d.onLazyLoad.emit(a))}),Tm(2,sn,1,5,`ng-template`,null,1,CT),aS(4,cn,2,0),Fu()}if(i&2){let t=ES(2);VS(sT(10,ne,t.scrollHeight())),Om(`tabindex`,-1)(`pt`,t.ptm(`virtualScroller`))(`items`,t.visibleOptions())(`itemSize`,t.virtualScrollItemSize())(`autoSize`,!0)(`lazy`,t.lazy())(`options`,t.virtualScrollOptions()),tb(4),lS(t.loaderTemplate||t._loaderTemplate?4:-1)}}function gn(i,p){i&1&&Fm(0)}function hn(i,p){if(i&1&&Tm(0,gn,1,0,`ng-container`,27),i&2){ES();let t=TS(6),l=ES();Om(`ngTemplateOutlet`,t)(`ngTemplateOutletContext`,aT(3,we,l.visibleOptions(),iT(2,Lt)))}}function _n(i,p){if(i&1&&(Zs(0,`span`),QS(1),Fu()),i&2){let t=ES(2).$implicit,l=ES(3);tb(),ry(l.getOptionGroupLabel(t.optionGroup))}}function fn(i,p){i&1&&Fm(0)}function yn(i,p){if(i&1&&(Zs(0,`li`,43),aS(1,_n,2,1,`span`),Tm(2,fn,1,0,`ng-container`,27),Fu()),i&2){let t=ES(),l=t.$implicit,a=t.$index,d=ES().options,h=ES(2);$S(h.cx(`optionGroup`)),Om(`pBind`,h.ptm(`optionGroup`))(`ngStyle`,sT(8,ne,d.itemSize+`px`)),xm(`id`,h.id()+`_`+h.getOptionIndex(a,d)),tb(),lS(h.groupTemplate()?-1:1),tb(),Om(`ngTemplateOutlet`,h.groupTemplate())(`ngTemplateOutletContext`,sT(10,Te,l.optionGroup))}}function bn(i,p){if(i&1&&(Zs(0,`span`),QS(1),Fu()),i&2){let t=ES(2).$implicit,l=ES(3);tb(),ry(l.getOptionLabel(t))}}function Cn(i,p){i&1&&Fm(0)}function vn(i,p){if(i&1){let t=DS();Zs(0,`li`,44),jm(`click`,function(a){Uf(t);let d=ES().$implicit,h=ES(3);return Wf(h.onOptionSelect(a,d))})(`mouseenter`,function(a){Uf(t);let d=ES().$index,h=ES().options,Se=ES(2);return Wf(Se.onOptionMouseEnter(a,Se.getOptionIndex(d,h)))}),aS(1,bn,2,1,`span`),Tm(2,Cn,1,0,`ng-container`,27),Fu()}if(i&2){let t=ES(),l=t.$implicit,a=t.$index,d=ES().options,h=ES(2);$S(h.cx(`option`,cT(15,At,l,a,d))),Om(`pBind`,h.getPTOptions(l,d,a,`option`))(`ngStyle`,sT(19,ne,d.itemSize+`px`)),xm(`id`,h.id()+`_`+h.getOptionIndex(a,d))(`aria-label`,h.getOptionLabel(l))(`aria-selected`,h.isSelected(l))(`data-p-selected`,h.isSelected(l))(`aria-disabled`,h.isOptionDisabled(l))(`data-p-focused`,h.focusedOptionIndex()===h.getOptionIndex(a,d))(`aria-setsize`,h.ariaSetSize)(`aria-posinset`,h.getAriaPosInset(h.getOptionIndex(a,d))),tb(),lS(!h.itemTemplate()&&!h._itemTemplate?1:-1),tb(),Om(`ngTemplateOutlet`,h.itemTemplate()||h._itemTemplate)(`ngTemplateOutletContext`,aT(21,kt,l,d.getOptions?d.getOptions(a):a))}}function xn(i,p){if(i&1&&(aS(0,yn,3,12,`li`,41),aS(1,vn,3,24,`li`,42)),i&2){let t=p.$implicit,l=ES(3);lS(l.isOptionGroup(t)?0:-1),tb(),lS(l.isOptionGroup(t)?-1:1)}}function In(i,p){if(i&1&&QS(0),i&2){let t=ES(4);$u(` `,t.searchResultMessageText,` `)}}function On(i,p){i&1&&Fm(0)}function Tn(i,p){if(i&1&&Tm(0,On,1,0,`ng-container`,21),i&2){let t=ES(4);Om(`ngTemplateOutlet`,t.emptyTemplate()||t._emptyTemplate)}}function wn(i,p){if(i&1&&(Zs(0,`li`,43),aS(1,In,1,1)(2,Tn,1,1,`ng-container`),Fu()),i&2){let t=ES().options,l=ES(2);$S(l.cx(`emptyMessage`)),Om(`pBind`,l.ptm(`emptyMessage`))(`ngStyle`,sT(5,ne,t.itemSize+`px`)),tb(),lS(!l.emptyTemplate()&&!l._emptyTemplate?1:2)}}function Sn(i,p){if(i&1&&(Zs(0,`ul`,40,11),fS(2,xn,2,2,null,null,dS),aS(4,wn,3,7,`li`,41),Fu()),i&2){let t=p.$implicit,l=p.options,a=ES(2);VS(l.contentStyle),$S(a.cn(a.cx(`list`),l.contentStyleClass)),Om(`pBind`,a.ptm(`list`)),xm(`id`,a.id()+`_list`)(`aria-label`,a.listLabel),tb(2),pS(t),tb(2),lS(!t||t&&t.length===0&&a.showEmptyMessage()?4:-1)}}function Mn(i,p){i&1&&Fm(0)}function Vn(i,p){if(i&1&&(Zs(0,`div`,35),Tm(1,pn,1,0,`ng-container`,21),Zs(2,`div`,36),aS(3,mn,5,12,`p-scroller`,37),aS(4,hn,1,6,`ng-container`),Fu(),Tm(5,Sn,5,8,`ng-template`,null,8,CT)(7,Mn,1,0,`ng-container`,21),Fu(),Zs(8,`span`,38),QS(9),Fu()),i&2){let t=ES();$S(t.cn(t.cx(`overlay`),t.panelStyleClass())),Om(`pBind`,t.ptm(`overlay`))(`ngStyle`,t.panelStyle()),tb(),Om(`ngTemplateOutlet`,t.headerTemplate()||t._headerTemplate),tb(),$S(t.cx(`listContainer`)),Ym(`max-height`,t.virtualScroll()?`auto`:t.scrollHeight()),Om(`pBind`,t.ptm(`listContainer`))(`tabindex`,-1),tb(),lS(t.virtualScroll()?3:-1),tb(),lS(t.virtualScroll()?-1:4),tb(3),Om(`ngTemplateOutlet`,t.footerTemplate()||t._footerTemplate),tb(2),$u(` `,t.selectedMessageText,` `)}}return ca({type:u,selectors:[[`p-autoComplete`],[`p-autocomplete`],[`p-auto-complete`]],contentQueries:function(p,t,l){if(p&1&&(Hm(l,t.itemTemplate,e,5)(l,t.emptyTemplate,n,5)(l,t.headerTemplate,o,5)(l,t.footerTemplate,g,5)(l,t.selectedItemTemplate,_,5)(l,t.groupTemplate,V,5)(l,t.dropdownIconTemplate,B,5)(l,t.templates,A2,4),Bm(l,me,5)(l,bt,5)(l,Ct,5)(l,vt,5)),p&2){SS(8);let a;bS(a=wS())&&(t.loaderTemplate=a.first),bS(a=wS())&&(t.removeIconTemplate=a.first),bS(a=wS())&&(t.loadingIconTemplate=a.first),bS(a=wS())&&(t.clearIconTemplate=a.first)}},viewQuery:function(p,t){p&1&&Um(t.inputEL,xt,5)(t.multiInputEl,It,5)(t.multiContainerEL,Ot,5)(t.dropdownButton,Tt,5)(t.itemsViewChild,wt,5)(t.scroller,St,5)(t.overlayViewChild,Mt,5),p&2&&SS(7)},hostVars:5,hostBindings:function(p,t){p&1&&jm(`click`,function(a){return t.onHostClick(a)}),p&2&&(xm(`data-p`,t.containerDataP),VS(t.sx(`root`)),$S(t.cn(t.cx(`root`),t.styleClass())))},inputs:{minLength:[1,`minLength`],minQueryLength:[1,`minQueryLength`],delay:[1,`delay`],panelStyle:[1,`panelStyle`],styleClass:[1,`styleClass`],panelStyleClass:[1,`panelStyleClass`],inputStyle:[1,`inputStyle`],inputId:[1,`inputId`],inputStyleClass:[1,`inputStyleClass`],placeholder:[1,`placeholder`],readonly:[1,`readonly`],scrollHeight:[1,`scrollHeight`],lazy:[1,`lazy`],virtualScroll:[1,`virtualScroll`],virtualScrollItemSize:[1,`virtualScrollItemSize`],virtualScrollOptions:[1,`virtualScrollOptions`],autoHighlight:[1,`autoHighlight`],forceSelection:[1,`forceSelection`],type:[1,`type`],autoZIndex:[1,`autoZIndex`],baseZIndex:[1,`baseZIndex`],ariaLabel:[1,`ariaLabel`],dropdownAriaLabel:[1,`dropdownAriaLabel`],ariaLabelledBy:[1,`ariaLabelledBy`],dropdownIcon:[1,`dropdownIcon`],unique:[1,`unique`],group:[1,`group`],completeOnFocus:[1,`completeOnFocus`],showClear:[1,`showClear`],dropdown:[1,`dropdown`],showEmptyMessage:[1,`showEmptyMessage`],dropdownMode:[1,`dropdownMode`],multiple:[1,`multiple`],addOnTab:[1,`addOnTab`],tabindex:[1,`tabindex`],dataKey:[1,`dataKey`],emptyMessage:[1,`emptyMessage`],showTransitionOptions:[1,`showTransitionOptions`],hideTransitionOptions:[1,`hideTransitionOptions`],autofocus:[1,`autofocus`],autocomplete:[1,`autocomplete`],optionGroupChildren:[1,`optionGroupChildren`],optionGroupLabel:[1,`optionGroupLabel`],overlayOptions:[1,`overlayOptions`],suggestions:[1,`suggestions`],optionLabel:[1,`optionLabel`],optionValue:[1,`optionValue`],id:[1,`id`],searchMessage:[1,`searchMessage`],emptySelectionMessage:[1,`emptySelectionMessage`],selectionMessage:[1,`selectionMessage`],autoOptionFocus:[1,`autoOptionFocus`],selectOnFocus:[1,`selectOnFocus`],searchLocale:[1,`searchLocale`],optionDisabled:[1,`optionDisabled`],focusOnHover:[1,`focusOnHover`],typeahead:[1,`typeahead`],addOnBlur:[1,`addOnBlur`],separator:[1,`separator`],appendTo:[1,`appendTo`],motionOptions:[1,`motionOptions`]},outputs:{completeMethod:`completeMethod`,onSelect:`onSelect`,onUnselect:`onUnselect`,onAdd:`onAdd`,onFocus:`onFocus`,onBlur:`onBlur`,onDropdownClick:`onDropdownClick`,onClear:`onClear`,onInputKeydown:`onInputKeydown`,onKeyUp:`onKeyUp`,onShow:`onShow`,onHide:`onHide`,onLazyLoad:`onLazyLoad`},features:[Hu([kn,_t,{provide:ft,useExisting:u},{provide:hM,useExisting:u}]),Vw([q]),wm],decls:9,vars:14,consts:[[`overlay`,``],[`content`,``],[`focusInput`,``],[`multiContainer`,``],[`focusInput`,``,`multiIn`,``],[`token`,``],[`removeicon`,``],[`ddBtn`,``],[`buildInItems`,``],[`scroller`,``],[`loader`,``],[`items`,``],[`pInputText`,``,`aria-autocomplete`,`list`,`role`,`combobox`,3,`pAutoFocus`,`pt`,`class`,`ngStyle`,`variant`,`invalid`,`pSize`,`fluid`,`pInputTextUnstyled`],[`role`,`listbox`,3,`pBind`,`class`,`tabindex`],[`type`,`button`,`pRipple`,``,3,`pBind`,`class`,`disabled`],[3,`visibleChange`,`onBeforeEnter`,`onHide`,`hostAttrSelector`,`visible`,`options`,`target`,`appendTo`,`unstyled`,`pt`,`motionOptions`],[`pInputText`,``,`aria-autocomplete`,`list`,`role`,`combobox`,3,`input`,`keydown`,`change`,`focus`,`blur`,`paste`,`keyup`,`pAutoFocus`,`pt`,`ngStyle`,`variant`,`invalid`,`pSize`,`fluid`,`pInputTextUnstyled`],[`data-p-icon`,`times`,3,`pBind`,`class`],[3,`pBind`,`class`],[`data-p-icon`,`times`,3,`click`,`pBind`],[3,`click`,`pBind`],[4,`ngTemplateOutlet`],[`role`,`listbox`,3,`focus`,`blur`,`keydown`,`pBind`,`tabindex`],[`role`,`option`,3,`pBind`,`class`],[`role`,`option`,3,`pBind`],[`role`,`combobox`,`aria-autocomplete`,`list`,3,`input`,`keydown`,`change`,`focus`,`blur`,`paste`,`keyup`,`pAutoFocus`,`pBind`,`ngStyle`],[3,`onRemove`,`pt`,`label`,`disabled`,`removable`,`unstyled`],[4,`ngTemplateOutlet`,`ngTemplateOutletContext`],[3,`pBind`],[`data-p-icon`,`times-circle`],[`data-p-icon`,`spinner`,3,`pBind`,`class`,`spin`],[`data-p-icon`,`spinner`,3,`pBind`,`spin`],[`type`,`button`,`pRipple`,``,3,`click`,`pBind`,`disabled`],[3,`ngClass`],[`data-p-icon`,`chevron-down`,3,`pBind`],[3,`pBind`,`ngStyle`],[3,`pBind`,`tabindex`],[3,`tabindex`,`pt`,`items`,`style`,`itemSize`,`autoSize`,`lazy`,`options`],[`role`,`status`,`aria-live`,`polite`,1,`p-hidden-accessible`],[3,`onLazyLoad`,`tabindex`,`pt`,`items`,`itemSize`,`autoSize`,`lazy`,`options`],[`role`,`listbox`,3,`pBind`],[`role`,`option`,3,`pBind`,`class`,`ngStyle`],[`pRipple`,``,`role`,`option`,3,`pBind`,`ngStyle`,`class`],[`role`,`option`,3,`pBind`,`ngStyle`],[`pRipple`,``,`role`,`option`,3,`click`,`mouseenter`,`pBind`,`ngStyle`]],template:function(p,t){if(p&1){let l=DS();aS(0,Bt,2,32,`input`,12),aS(1,zt,3,2,`ng-container`),aS(2,Wt,8,36,`ul`,13),aS(3,Yt,3,2,`ng-container`),aS(4,ln,4,8,`button`,14),Zs(5,`p-overlay`,15,0),ay(`visibleChange`,function(d){return Uf(l),tT(t.overlayVisible,d)||(t.overlayVisible=d),Wf(d)}),jm(`onBeforeEnter`,function(){return t.onOverlayBeforeEnter()})(`onHide`,function(){return t.hide()}),Tm(7,Vn,10,15,`ng-template`,null,1,CT),Fu()}p&2&&(lS(t.multiple()?-1:0),tb(),lS(t.$filled()&&!t.$disabled()&&t.showClear()&&!t.loading?1:-1),tb(),lS(t.multiple()?2:-1),tb(),lS(t.loading?3:-1),tb(),lS(t.dropdown()?4:-1),tb(),Om(`hostAttrSelector`,t.$attrSelector),sy(`visible`,t.overlayVisible),Om(`options`,t.overlayOptions())(`target`,`@parent`)(`appendTo`,t.$appendTo())(`unstyled`,t.unstyled())(`pt`,t.ptm(`pcOverlay`))(`motionOptions`,t.motionOptions()),xm(`data-p`,t.overlayDataP))},dependencies:[nd,p_,y_,m_,Ve,L,X,ie,N,I,E,m,xe,x2,d,F,q],encapsulation:2})})()}return u})();var yt=(()=>{class u{static ɵfac=function(n){return new(n||u)};static ɵmod=$o({type:u});static ɵinj=Xn({imports:[ce,x2,x2]})}return u})();var vi=(()=>{class u{constructor(){this.countries=[`Australia`,`Brazil`,`China`,`Denmark`,`Egypt`,`France`,`Germany`,`India`,`Japan`,`Kenya`,`Norway`,`Portugal`],this.selectedCountry=se(void 0),this.selectedCountries=se([]),this.filtered=se([])}search(e){let n=e.query.toLowerCase();this.filtered.set(this.countries.filter(o=>o.toLowerCase().includes(n)))}static{this.ɵfac=function(n){return new(n||u)}}static{this.ɵcmp=ca({type:u,selectors:[[`uk-autocomplete-demo`]],decls:20,vars:14,consts:[[1,`demo-page__title`],[1,`demo-section`],[1,`demo-section__title`],[3,`ngModelChange`,`completeMethod`,`ngModel`,`suggestions`],[3,`ngModelChange`,`completeMethod`,`ngModel`,`suggestions`,`dropdown`],[3,`ngModelChange`,`completeMethod`,`ngModel`,`suggestions`,`multiple`],[1,`demo-section__row`],[`placeholder`,`Disabled`,3,`ngModel`,`suggestions`,`disabled`],[`placeholder`,`Invalid`,3,`ngModel`,`suggestions`,`invalid`]],template:function(n,o){n&1&&(Zs(0,`h1`,0),QS(1,`AutoComplete`),Fu(),Zs(2,`section`,1)(3,`h2`,2),QS(4,`Basic`),Fu(),Zs(5,`p-autoComplete`,3),Vb(),ay(`ngModelChange`,function(_){return tT(o.selectedCountry,_)||(o.selectedCountry=_),_}),jm(`completeMethod`,function(_){return o.search(_)}),Fu()(),Zs(6,`section`,1)(7,`h2`,2),QS(8,`Dropdown`),Fu(),Zs(9,`p-autoComplete`,4),Vb(),ay(`ngModelChange`,function(_){return tT(o.selectedCountry,_)||(o.selectedCountry=_),_}),jm(`completeMethod`,function(_){return o.search(_)}),Fu()(),Zs(10,`section`,1)(11,`h2`,2),QS(12,`Multiple`),Fu(),Zs(13,`p-autoComplete`,5),Vb(),ay(`ngModelChange`,function(_){return tT(o.selectedCountries,_)||(o.selectedCountries=_),_}),jm(`completeMethod`,function(_){return o.search(_)}),Fu()(),Zs(14,`section`,1)(15,`h2`,2),QS(16,`States`),Fu(),Zs(17,`div`,6)(18,`p-autoComplete`,7),Vb(),Fu(),Zs(19,`p-autoComplete`,8),Vb(),Fu()()()),n&2&&(tb(5),sy(`ngModel`,o.selectedCountry),Om(`suggestions`,o.filtered()),$b(),tb(4),sy(`ngModel`,o.selectedCountry),Om(`suggestions`,o.filtered())(`dropdown`,!0),$b(),tb(4),sy(`ngModel`,o.selectedCountries),Om(`suggestions`,o.filtered())(`multiple`,!0),$b(),tb(5),Om(`ngModel`,o.selectedCountry())(`suggestions`,o.filtered())(`disabled`,!0),$b(),tb(),Om(`ngModel`,o.selectedCountry())(`suggestions`,o.filtered())(`invalid`,!0),$b())},dependencies:[hn,ln,Tt,yt,ce],encapsulation:2})}}return u})();export{vi as AutoCompleteDemo};