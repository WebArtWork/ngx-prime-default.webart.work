import{t as u}from"./chunk-Bkvabiwy.js";import{t as m}from"./chunk-DFRFjxA2.js";import{Aa as xm,Ai as jH,Bt as A2,Ca as wB,Da as x2,Ea as wm,En as Ki,Ir as Xn,Kr as Zs,Lt as $o,Mi as jm,Nr as Wf,Pt as $S,Qi as p_,Qr as aS,Si as g,Ta as wS,U as N,Un as Om,Ur as ZT,Vr as Yt,Vt as AB,Wi as m_,Wn as P,Yt as Bm,Z as d,Zt as CB,ai as bS,br as Um,cr as Sh,ct as F,da as tb,en as D$1,fa as te,gn as Hu,hn as Hm,hr as U,i as L,ia as rp,ii as bB,in as ES,j as re,ja as y_,kr as Vw,li as ca,lt as q,mr as Tm,nn as DS,nr as Rr,o as D,or as SS,qi as nd,rn as EB,tr as Rm,un as Fu,ur as T,w as A,wi as hM,xr as Ut,yr as Uf,zi as lS,zr as YT}from"./main-LIKQR2UW.js";var Ze=`
    
    .p-inputnumber {
        display: inline-flex;
        position: relative;
    }

    .p-inputnumber-button {
        display: flex;
        align-items: center;
        justify-content: center;
        flex: 0 0 auto;
        cursor: pointer;
        background: dt('inputnumber.button.background');
        color: dt('inputnumber.button.color');
        width: dt('inputnumber.button.width');
        transition:
            background dt('inputnumber.transition.duration'),
            color dt('inputnumber.transition.duration'),
            border-color dt('inputnumber.transition.duration'),
            outline-color dt('inputnumber.transition.duration');
    }

    .p-inputnumber-button:disabled {
        cursor: auto;
    }

    .p-inputnumber-button:not(:disabled):hover {
        background: dt('inputnumber.button.hover.background');
        color: dt('inputnumber.button.hover.color');
    }

    .p-inputnumber-button:not(:disabled):active {
        background: dt('inputnumber.button.active.background');
        color: dt('inputnumber.button.active.color');
    }

    .p-inputnumber-stacked .p-inputnumber-button {
        position: relative;
        flex: 1 1 auto;
        border: 0 none;
    }

    .p-inputnumber-stacked .p-inputnumber-button-group {
        display: flex;
        flex-direction: column;
        position: absolute;
        inset-block-start: 1px;
        inset-inline-end: 1px;
        height: calc(100% - 2px);
        z-index: 1;
    }

    .p-inputnumber-stacked .p-inputnumber-increment-button {
        padding: 0;
        border-start-end-radius: calc(dt('inputnumber.button.border.radius') - 1px);
    }

    .p-inputnumber-stacked .p-inputnumber-decrement-button {
        padding: 0;
        border-end-end-radius: calc(dt('inputnumber.button.border.radius') - 1px);
    }

    .p-inputnumber-stacked .p-inputnumber-input {
        padding-inline-end: calc(dt('inputnumber.button.width') + dt('form.field.padding.x'));
    }

    .p-inputnumber-horizontal .p-inputnumber-button {
        border: 1px solid dt('inputnumber.button.border.color');
    }

    .p-inputnumber-horizontal .p-inputnumber-button:hover {
        border-color: dt('inputnumber.button.hover.border.color');
    }

    .p-inputnumber-horizontal .p-inputnumber-button:active {
        border-color: dt('inputnumber.button.active.border.color');
    }

    .p-inputnumber-horizontal .p-inputnumber-increment-button {
        order: 3;
        border-start-end-radius: dt('inputnumber.button.border.radius');
        border-end-end-radius: dt('inputnumber.button.border.radius');
        border-inline-start: 0 none;
    }

    .p-inputnumber-horizontal .p-inputnumber-input {
        order: 2;
        border-radius: 0;
    }

    .p-inputnumber-horizontal .p-inputnumber-decrement-button {
        order: 1;
        border-start-start-radius: dt('inputnumber.button.border.radius');
        border-end-start-radius: dt('inputnumber.button.border.radius');
        border-inline-end: 0 none;
    }

    .p-floatlabel:has(.p-inputnumber-horizontal) label {
        margin-inline-start: dt('inputnumber.button.width');
    }

    .p-inputnumber-vertical {
        flex-direction: column;
    }

    .p-inputnumber-vertical .p-inputnumber-button {
        border: 1px solid dt('inputnumber.button.border.color');
        padding: dt('inputnumber.button.vertical.padding');
    }

    .p-inputnumber-vertical .p-inputnumber-button:hover {
        border-color: dt('inputnumber.button.hover.border.color');
    }

    .p-inputnumber-vertical .p-inputnumber-button:active {
        border-color: dt('inputnumber.button.active.border.color');
    }

    .p-inputnumber-vertical .p-inputnumber-increment-button {
        order: 1;
        border-start-start-radius: dt('inputnumber.button.border.radius');
        border-start-end-radius: dt('inputnumber.button.border.radius');
        width: 100%;
        border-block-end: 0 none;
    }

    .p-inputnumber-vertical .p-inputnumber-input {
        order: 2;
        border-radius: 0;
        text-align: center;
    }

    .p-inputnumber-vertical .p-inputnumber-decrement-button {
        order: 3;
        border-end-start-radius: dt('inputnumber.button.border.radius');
        border-end-end-radius: dt('inputnumber.button.border.radius');
        width: 100%;
        border-block-start: 0 none;
    }

    .p-inputnumber-input {
        flex: 1 1 auto;
    }

    .p-inputnumber-fluid {
        width: 100%;
    }

    .p-inputnumber-fluid .p-inputnumber-input {
        width: 1%;
    }

    .p-inputnumber-fluid.p-inputnumber-vertical .p-inputnumber-input {
        width: 100%;
    }

    .p-inputnumber:has(.p-inputtext-sm) .p-inputnumber-button .p-icon {
        font-size: dt('form.field.sm.font.size');
        width: dt('form.field.sm.font.size');
        height: dt('form.field.sm.font.size');
    }

    .p-inputnumber:has(.p-inputtext-lg) .p-inputnumber-button .p-icon {
        font-size: dt('form.field.lg.font.size');
        width: dt('form.field.lg.font.size');
        height: dt('form.field.lg.font.size');
    }

    .p-inputnumber-clear-icon {
        position: absolute;
        top: 50%;
        margin-top: -0.5rem;
        cursor: pointer;
        inset-inline-end: dt('form.field.padding.x');
        color: dt('form.field.icon.color');
    }

    .p-inputnumber:has(.p-inputnumber-clear-icon) .p-inputnumber-input {
        padding-inline-end: calc((dt('form.field.padding.x') * 2) + dt('icon.size'));
    }

    .p-inputnumber-stacked .p-inputnumber-clear-icon {
        inset-inline-end: calc(dt('inputnumber.button.width') + dt('form.field.padding.x'));
    }

    .p-inputnumber-stacked:has(.p-inputnumber-clear-icon) .p-inputnumber-input {
        padding-inline-end: calc(dt('inputnumber.button.width') + (dt('form.field.padding.x') * 2) + dt('icon.size'));
    }

    .p-inputnumber-horizontal .p-inputnumber-clear-icon {
        inset-inline-end: calc(dt('inputnumber.button.width') + dt('form.field.padding.x'));
    }


    /* For ngx-prime */
    p-inputNumber.ng-invalid.ng-dirty > .p-inputtext,
    p-input-number.ng-invalid.ng-dirty > .p-inputtext,
    p-inputnumber.ng-invalid.ng-dirty > .p-inputtext {
        border-color: dt('inputtext.invalid.border.color');
    }

    p-inputNumber.ng-invalid.ng-dirty > .p-inputtext:enabled:focus,
    p-input-number.ng-invalid.ng-dirty > .p-inputtext:enabled:focus,
    p-inputnumber.ng-invalid.ng-dirty > .p-inputtext:enabled:focus {
        border-color: dt('inputtext.focus.border.color');
    }

    p-inputNumber.ng-invalid.ng-dirty > .p-inputtext::placeholder,
    p-input-number.ng-invalid.ng-dirty > .p-inputtext::placeholder,
    p-inputnumber.ng-invalid.ng-dirty > .p-inputtext::placeholder {
        color: dt('inputtext.invalid.placeholder.color');
    }
`;var et={root:({instance:p})=>[`p-inputnumber p-component p-inputwrapper`,{"p-inputwrapper-filled":p.$filled()||p.allowEmpty()===!1,"p-inputwrapper-focus":p.focused,"p-inputnumber-stacked":p.showButtons()&&p.buttonLayout()===`stacked`,"p-inputnumber-horizontal":p.showButtons()&&p.buttonLayout()===`horizontal`,"p-inputnumber-vertical":p.showButtons()&&p.buttonLayout()===`vertical`,"p-inputnumber-fluid":p.hasFluid,"p-invalid":p.invalid()}],pcInputText:`p-inputnumber-input`,buttonGroup:`p-inputnumber-button-group`,incrementButton:({instance:p})=>[`p-inputnumber-button p-inputnumber-increment-button`,{"p-disabled":p.showButtons()&&p.max()!=null&&p.maxlength()}],decrementButton:({instance:p})=>[`p-inputnumber-button p-inputnumber-decrement-button`,{"p-disabled":p.showButtons()&&p.min()!=null&&p.minlength()}],clearIcon:`p-inputnumber-clear-icon`};var Le=(()=>{class p extends Rr{name=`inputnumber`;style=Ze;classes=et;static ɵfac=(()=>{let e;return function(i){return(e||(e=Sh(p)))(i||p)}})();static ɵprov=P({token:p,factory:p.ɵfac})}return p})();var Ue=new T(`INPUTNUMBER_INSTANCE`);var tt={provide:re,useExisting:Ki(()=>Re),multi:!0};var Re=(()=>{class p extends D{injector=g(te);componentName=`InputNumber`;$pcInputNumber=g(Ue,{optional:!0,skipSelf:!0})??void 0;_componentStyle=g(Le);bindDirectiveInstance=g(q,{self:!0});onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms([`host`,`root`]))}showButtons=Yt(!1,{transform:YT});format=Yt(!0,{transform:YT});buttonLayout=Yt(`stacked`);inputId=Yt();styleClass=Yt();placeholder=Yt();tabindex=Yt(void 0,{transform:ZT});title=Yt();ariaLabelledBy=Yt();ariaDescribedBy=Yt();ariaLabel=Yt();ariaRequired=Yt(void 0,{transform:YT});autocomplete=Yt();incrementButtonClass=Yt();decrementButtonClass=Yt();incrementButtonIcon=Yt();decrementButtonIcon=Yt();readonly=Yt(void 0,{transform:YT});allowEmpty=Yt(!0,{transform:YT});locale=Yt();localeMatcher=Yt();mode=Yt(`decimal`);currency=Yt();currencyDisplay=Yt();useGrouping=Yt(!0,{transform:YT});minFractionDigits=Yt(void 0,{transform:e=>ZT(e,void 0)});maxFractionDigits=Yt(void 0,{transform:e=>ZT(e,void 0)});prefix=Yt();suffix=Yt();inputStyle=Yt();inputStyleClass=Yt();showClear=Yt(!1,{transform:YT});autofocus=Yt(void 0,{transform:YT});onInput=EB();onFocus=EB();onBlur=EB();onKeyDown=EB();onClear=EB();clearIconTemplate;incrementButtonIconTemplate=bB(`incrementbuttonicon`,{descendants:!1});decrementButtonIconTemplate=bB(`decrementbuttonicon`,{descendants:!1});templates=wB(A2);input=CB.required(`input`);_clearIconTemplate;_incrementButtonIconTemplate;_decrementButtonIconTemplate;value;focused;initialized;groupChar=``;prefixChar=``;suffixChar=``;isSpecialChar;timer;lastValue;_numeral;numberFormat;_decimal;_decimalChar=``;_group;_minusSign;_currency;_prefix;_suffix;_index;ngControl=null;constructor(){super(),AB()&&console.warn('`<p-inputnumber>` is deprecated and will be removed in a future major version. Use a native `<input type="number" pInputNumber>` instead.'),Ut(()=>{this.locale(),this.localeMatcher(),this.mode(),this.currency(),this.currencyDisplay(),this.useGrouping(),this.minFractionDigits(),this.maxFractionDigits(),this.prefix(),this.suffix(),this.updateConstructParser()})}onInit(){this.ngControl=this.injector.get(A,null,{optional:!0}),this.constructParser(),this.initialized=!0}onAfterContentInit(){this.templates().forEach(e=>{switch(e.getType()){case`clearicon`:this._clearIconTemplate=e.template;break;case`incrementbuttonicon`:this._incrementButtonIconTemplate=e.template;break;case`decrementbuttonicon`:this._decrementButtonIconTemplate=e.template}})}getOptions(){let e=(r,l,s)=>{if(!(r==null||isNaN(r)||!isFinite(r)))return Math.max(l,Math.min(s,Math.floor(r)))},n=e(this.minFractionDigits(),0,20),i=e(this.maxFractionDigits(),0,100),a=n!=null&&i!=null&&n>i?i:n;return{localeMatcher:this.localeMatcher(),style:this.mode(),currency:this.currency(),currencyDisplay:this.currencyDisplay(),useGrouping:this.useGrouping(),minimumFractionDigits:a,maximumFractionDigits:i}}constructParser(){let e=this.getOptions(),n=Object.fromEntries(Object.entries(e).filter(([,r])=>r!==void 0));this.numberFormat=new Intl.NumberFormat(this.locale(),n);let i=[...new Intl.NumberFormat(this.locale(),{useGrouping:!1}).format(9876543210)].reverse(),a=new Map(i.map((r,l)=>[r,l]));this._numeral=new RegExp(`[${i.join(``)}]`,`g`),this._group=this.getGroupingExpression(),this._minusSign=this.getMinusSignExpression(),this._currency=this.getCurrencyExpression(),this._decimal=this.getDecimalExpression(),this._decimalChar=this.getDecimalChar(),this._suffix=this.getSuffixExpression(),this._prefix=this.getPrefixExpression(),this._index=r=>a.get(r)}updateConstructParser(){this.initialized&&this.constructParser()}escapeRegExp(e){return e.replace(/[-[\]{}()*+?.,\\^$|#\s]/g,`\\$&`)}getDecimalExpression(){let e=this.getDecimalChar();return new RegExp(`[${e}]`,`g`)}getDecimalChar(){return new Intl.NumberFormat(this.locale(),U(D$1({},this.getOptions()),{useGrouping:!1})).format(1.1).replace(this._currency,``).trim().replace(this._numeral,``)}getGroupingExpression(){let e=new Intl.NumberFormat(this.locale(),{useGrouping:!0});return this.groupChar=e.format(1e6).trim().replace(this._numeral,``).charAt(0),new RegExp(`[${this.groupChar}]`,`g`)}getMinusSignExpression(){let e=new Intl.NumberFormat(this.locale(),{useGrouping:!1});return new RegExp(`[${e.format(-1).trim().replace(this._numeral,``)}]`,`g`)}getCurrencyExpression(){if(this.currency()){let e=new Intl.NumberFormat(this.locale(),{style:`currency`,currency:this.currency(),currencyDisplay:this.currencyDisplay(),minimumFractionDigits:0,maximumFractionDigits:0});return new RegExp(`[${e.format(1).replace(/\s/g,``).replace(this._numeral,``).replace(this._group,``)}]`,`g`)}return/* @__PURE__ */ new RegExp(`[]`,`g`)}getPrefixExpression(){if(this.prefix())this.prefixChar=this.prefix();else{let e=new Intl.NumberFormat(this.locale(),{style:this.mode(),currency:this.currency(),currencyDisplay:this.currencyDisplay()});this.prefixChar=e.format(1).split(`1`)[0]}return new RegExp(`${this.escapeRegExp(this.prefixChar||``)}`,`g`)}getSuffixExpression(){if(this.suffix())this.suffixChar=this.suffix();else{let e=new Intl.NumberFormat(this.locale(),{style:this.mode(),currency:this.currency(),currencyDisplay:this.currencyDisplay(),minimumFractionDigits:0,maximumFractionDigits:0});this.suffixChar=e.format(1).split(`1`)[1]}return new RegExp(`${this.escapeRegExp(this.suffixChar||``)}`,`g`)}formatValue(e){if(e!=null){if(e===`-`)return e;if(this.format()){let i=new Intl.NumberFormat(this.locale(),this.getOptions()).format(e);return this.prefix()&&e!=this.prefix()&&(i=this.prefix()+i),this.suffix()&&e!=this.suffix()&&(i=i+this.suffix()),i}return e.toString()}return``}parseValue(e){let n=this._suffix?new RegExp(this._suffix,``):/(?:)/,i=this._prefix?new RegExp(this._prefix,``):/(?:)/,a=this._currency?new RegExp(this._currency,``):/(?:)/,r=e.replace(n,``).replace(i,``).trim().replace(/\s/g,``).replace(a,``).replace(this._group,``).replace(this._minusSign,`-`).replace(this._decimal,`.`).replace(this._numeral,this._index);if(r){if(r===`-`)return r;let l=+r;return isNaN(l)?null:l}return null}repeat(e,n,i){if(this.readonly())return;let a=n||500;this.clearTimer(),this.timer=setTimeout(()=>{this.repeat(e,40,i)},a),this.spin(e,i)}spin(e,n){let i=(this.step()??1)*n,a=this.parseValue(this.input()?.nativeElement.value)||0,r=this.validateValue(a+i),l=this.maxlength();l&&l<this.formatValue(r).length||(this.updateInput(r,null,`spin`,null),this.updateModel(e,r),this.handleOnInput(e,a,r))}clear(){this.value=null,this.onModelChange(this.value),this.onClear.emit()}onUpButtonMouseDown(e){if(e.button===2){this.clearTimer();return}this.$disabled()||(this.input()?.nativeElement.focus(),this.repeat(e,null,1),e.preventDefault())}onUpButtonMouseUp(){this.$disabled()||this.clearTimer()}onUpButtonMouseLeave(){this.$disabled()||this.clearTimer()}onUpButtonKeyDown(e){(e.keyCode===32||e.keyCode===13)&&this.repeat(e,null,1)}onUpButtonKeyUp(){this.$disabled()||this.clearTimer()}onDownButtonMouseDown(e){if(e.button===2){this.clearTimer();return}this.$disabled()||(this.input()?.nativeElement.focus(),this.repeat(e,null,-1),e.preventDefault())}onDownButtonMouseUp(){this.$disabled()||this.clearTimer()}onDownButtonMouseLeave(){this.$disabled()||this.clearTimer()}onDownButtonKeyUp(){this.$disabled()||this.clearTimer()}onDownButtonKeyDown(e){(e.keyCode===32||e.keyCode===13)&&this.repeat(e,null,-1)}onUserInput(e){this.readonly()||(this.isSpecialChar&&(e.target.value=this.lastValue),this.isSpecialChar=!1)}onInputKeyDown(e){if(this.readonly())return;if(this.lastValue=e.target.value,e.shiftKey||e.altKey){this.isSpecialChar=!0;return}let n=e.target.selectionStart,i=e.target.selectionEnd,a=e.target.value,r=null;e.altKey&&e.preventDefault();let l=this.input();switch(e.key){case`ArrowUp`:this.spin(e,1),e.preventDefault();break;case`ArrowDown`:this.spin(e,-1),e.preventDefault();break;case`ArrowLeft`:for(let s=n;s<=a.length;s++){let f=s===0?0:s-1;if(this.isNumeralChar(a.charAt(f))){this.input().nativeElement.setSelectionRange(s,s);break}}break;case`ArrowRight`:for(let s=i;s>=0;s--)if(this.isNumeralChar(a.charAt(s))){this.input().nativeElement.setSelectionRange(s,s);break}break;case`Tab`:case`Enter`:r=this.validateValue(this.parseValue(this.input().nativeElement.value)),l.nativeElement.value=this.formatValue(r),l.nativeElement.setAttribute(`aria-valuenow`,r),this.updateModel(e,r);break;case`Backspace`:if(e.preventDefault(),n===i){if(n==1&&this.prefix()||n==a.length&&this.suffix())break;let s=a.charAt(n-1),{decimalCharIndex:f,decimalCharIndexWithoutPrefix:g}=this.getDecimalCharIndexes(a);if(this.isNumeralChar(s)){let m=this.getDecimalLength(a);if(this._group.test(s))this._group.lastIndex=0,r=a.slice(0,n-2)+a.slice(n-1);else if(this._decimal.test(s))this._decimal.lastIndex=0,m?this.input()?.nativeElement.setSelectionRange(n-1,n-1):r=a.slice(0,n-1)+a.slice(n);else if(f>0&&n>f){let w=this.isDecimalMode()&&(this.minFractionDigits()||0)<m?``:`0`;r=a.slice(0,n-1)+w+a.slice(n)}else g===1?(r=a.slice(0,n-1)+`0`+a.slice(n),r=this.parseValue(r)>0?r:``):r=a.slice(0,n-1)+a.slice(n)}else this.mode()===`currency`&&this._currency&&s.search(this._currency)!=-1&&(r=a.slice(1));this.updateValue(e,r,null,`delete-single`)}else r=this.deleteRange(a,n,i),this.updateValue(e,r,null,`delete-range`);break;case`Delete`:if(e.preventDefault(),n===i){if(n==0&&this.prefix()||n==a.length-1&&this.suffix())break;let s=a.charAt(n),{decimalCharIndex:f,decimalCharIndexWithoutPrefix:g}=this.getDecimalCharIndexes(a);if(this.isNumeralChar(s)){let m=this.getDecimalLength(a);if(this._group.test(s))this._group.lastIndex=0,r=a.slice(0,n)+a.slice(n+2);else if(this._decimal.test(s))this._decimal.lastIndex=0,m?this.input()?.nativeElement.setSelectionRange(n+1,n+1):r=a.slice(0,n)+a.slice(n+1);else if(f>0&&n>f){let w=this.isDecimalMode()&&(this.minFractionDigits()||0)<m?``:`0`;r=a.slice(0,n)+w+a.slice(n+1)}else g===1?(r=a.slice(0,n)+`0`+a.slice(n+1),r=this.parseValue(r)>0?r:``):r=a.slice(0,n)+a.slice(n+1)}this.updateValue(e,r,null,`delete-back-single`)}else r=this.deleteRange(a,n,i),this.updateValue(e,r,null,`delete-range`);break;case`Home`:this.min()&&(this.updateModel(e,this.min()),e.preventDefault());break;case`End`:this.max()&&(this.updateModel(e,this.max()),e.preventDefault())}this.onKeyDown.emit(e)}onInputKeyPress(e){if(this.readonly())return;let n=e.which||e.keyCode,i=String.fromCharCode(n),a=this.isDecimalSign(i),r=this.isMinusSign(i);n!=13&&e.preventDefault(),!a&&e.code===`NumpadDecimal`&&(a=!0,i=this._decimalChar,n=i.charCodeAt(0));let{value:l,selectionStart:s,selectionEnd:f}=this.input().nativeElement,g=this.parseValue(l+i),m=g!=null?g.toString():``,w=l.substring(s,f),S=this.parseValue(w),x=S!=null?S.toString():``;if(s!==f&&x.length>0){this.insert(e,i,{isDecimalSign:a,isMinusSign:r});return}let N=this.maxlength();N&&m.length>N||(48<=n&&n<=57||r||a)&&this.insert(e,i,{isDecimalSign:a,isMinusSign:r})}onPaste(e){if(!this.$disabled()&&!this.readonly()){e.preventDefault();let n=(e.clipboardData||this.document.defaultView.clipboardData).getData(`Text`);if(this.inputId()===`integeronly`&&/[^\d-]/.test(n))return;if(n){this.maxlength()&&(n=n.toString().substring(0,this.maxlength()));let i=this.parseValue(n);i!=null&&this.insert(e,i.toString())}}}allowMinusSign(){let e=this.min();return e==null||e<0}isMinusSign(e){return this._minusSign.test(e)||e===`-`?(this._minusSign.lastIndex=0,!0):!1}isDecimalSign(e){return this._decimal.test(e)?(this._decimal.lastIndex=0,!0):!1}isDecimalMode(){return this.mode()===`decimal`}getDecimalCharIndexes(e){let n=e.search(this._decimal);this._decimal.lastIndex=0;let a=e.replace(this._prefix,``).trim().replace(/\s/g,``).replace(this._currency,``).search(this._decimal);return this._decimal.lastIndex=0,{decimalCharIndex:n,decimalCharIndexWithoutPrefix:a}}getCharIndexes(e){let n=e.search(this._decimal);this._decimal.lastIndex=0;let i=e.search(this._minusSign);this._minusSign.lastIndex=0;let a=e.search(this._suffix);this._suffix.lastIndex=0;let r=e.search(this._currency);return this._currency.lastIndex=0,{decimalCharIndex:n,minusCharIndex:i,suffixCharIndex:a,currencyCharIndex:r}}insert(e,n,i={isDecimalSign:!1,isMinusSign:!1}){let a=n.search(this._minusSign);if(this._minusSign.lastIndex=0,!this.allowMinusSign()&&a!==-1)return;let r=this.input(),l=r?.nativeElement.selectionStart,s=r?.nativeElement.selectionEnd,f=r?.nativeElement.value.trim(),{decimalCharIndex:g,minusCharIndex:m,suffixCharIndex:w,currencyCharIndex:S}=this.getCharIndexes(f),x;if(i.isMinusSign)l===0&&(x=f,(m===-1||s!==0)&&(x=this.insertText(f,n,0,s)),this.updateValue(e,x,n,`insert`));else if(i.isDecimalSign)g>0&&l===g?this.updateValue(e,f,n,`insert`):g>l&&g<s?(x=this.insertText(f,n,l,s),this.updateValue(e,x,n,`insert`)):g===-1&&this.maxFractionDigits()&&(x=this.insertText(f,n,l,s),this.updateValue(e,x,n,`insert`));else{let N=this.numberFormat.resolvedOptions().maximumFractionDigits,V=l!==s?`range-insert`:`insert`;if(g>0&&l>g){if(l+n.length-(g+1)<=N){let T=S>=l?S-1:w>=l?w:f.length;x=f.slice(0,l)+n+f.slice(l+n.length,T)+f.slice(T),this.updateValue(e,x,n,V)}}else x=this.insertText(f,n,l,s),this.updateValue(e,x,n,V)}}insertText(e,n,i,a){if((n===`.`?n:n.split(`.`)).length===2){let l=e.slice(i,a).search(this._decimal);return this._decimal.lastIndex=0,l>0?e.slice(0,i)+this.formatValue(n)+e.slice(a):e||this.formatValue(n)}else return a-i===e.length?this.formatValue(n):i===0?n+e.slice(a):a===e.length?e.slice(0,i)+n:e.slice(0,i)+n+e.slice(a)}deleteRange(e,n,i){let a;return i-n===e.length?a=``:n===0?a=e.slice(i):i===e.length?a=e.slice(0,n):a=e.slice(0,n)+e.slice(i),a}initCursor(){let e=this.input(),n=e?.nativeElement.selectionStart,i=e?.nativeElement.selectionEnd,a=e?.nativeElement.value,r=a.length,l=null,s=(this.prefixChar||``).length;a=a.replace(this._prefix,``),(n===i||n!==0||i<s)&&(n-=s);let f=a.charAt(n);if(this.isNumeralChar(f))return n+s;let g=n-1;for(;g>=0;)if(f=a.charAt(g),this.isNumeralChar(f)){l=g+s;break}else g--;if(l!==null)e?.nativeElement.setSelectionRange(l+1,l+1);else{for(g=n;g<r;)if(f=a.charAt(g),this.isNumeralChar(f)){l=g+s;break}else g++;l!==null&&e?.nativeElement.setSelectionRange(l,l)}return l||0}onInputClick(){let e=this.input()?.nativeElement.value;!this.readonly()&&e!==jH()&&this.initCursor()}isNumeralChar(e){return e.length===1&&(this._numeral.test(e)||this._decimal.test(e)||this._group.test(e)||this._minusSign.test(e))?(this.resetRegex(),!0):!1}resetRegex(){this._numeral.lastIndex=0,this._decimal.lastIndex=0,this._group.lastIndex=0,this._minusSign.lastIndex=0}updateValue(e,n,i,a){let r=this.input()?.nativeElement.value,l=null;n!=null&&(l=this.parseValue(n),l=!l&&!this.allowEmpty()?0:l,this.updateInput(l,i,a,n),this.handleOnInput(e,r,l))}handleOnInput(e,n,i){this.isValueChanged(n,i)&&(this.input().nativeElement.value=this.formatValue(i),this.input()?.nativeElement.setAttribute(`aria-valuenow`,i),this.updateModel(e,i),this.onInput.emit({originalEvent:e,value:i,formattedValue:n}))}isValueChanged(e,n){if(n===null&&e!==null)return!0;if(n!=null)return n!==(typeof e==`string`?this.parseValue(e):e);return!1}validateValue(e){if(e===`-`||e==null)return null;let n=this.min(),i=this.max();return n!=null&&e<n?this.min():i!=null&&e>i?i:e}updateInput(e,n,i,a){n=n||``;let r=this.input(),l=r?.nativeElement.value,s=this.formatValue(e),f=l.length;if(s!==a&&(s=this.concatValues(s,a)),f===0){r.nativeElement.value=s,r.nativeElement.setSelectionRange(0,0);let m=this.initCursor()+n.length;r.nativeElement.setSelectionRange(m,m)}else{let g=r.nativeElement.selectionStart,m=r.nativeElement.selectionEnd,w=this.maxlength();if(w&&s.length>w&&(s=s.slice(0,w),g=Math.min(g,w),m=Math.min(m,w)),w&&w<s.length)return;r.nativeElement.value=s;let S=s.length;if(i===`range-insert`){let x=this.parseValue((l||``).slice(0,g)),V=(x!==null?x.toString():``).split(``).join(`(${this.groupChar})?`),T=new RegExp(V,`g`);T.test(s);let H=n.split(``).join(`(${this.groupChar})?`),z=new RegExp(H,`g`);z.test(s.slice(T.lastIndex)),m=T.lastIndex+z.lastIndex,r.nativeElement.setSelectionRange(m,m)}else if(S===f)i===`insert`||i===`delete-back-single`?r.nativeElement.setSelectionRange(m+1,m+1):i===`delete-single`?r.nativeElement.setSelectionRange(m-1,m-1):(i===`delete-range`||i===`spin`)&&r.nativeElement.setSelectionRange(m,m);else if(i===`delete-back-single`){let x=l.charAt(m-1),N=l.charAt(m),V=f-S,T=this._group.test(N);T&&V===1?m+=1:!T&&this.isNumeralChar(x)&&(m+=-1*V+1),this._group.lastIndex=0,r.nativeElement.setSelectionRange(m,m)}else if(l===`-`&&i===`insert`){r.nativeElement.setSelectionRange(0,0);let N=this.initCursor()+n.length+1;r.nativeElement.setSelectionRange(N,N)}else m=m+(S-f),r.nativeElement.setSelectionRange(m,m)}r.nativeElement.setAttribute(`aria-valuenow`,e)}concatValues(e,n){if(e&&n){let i=n.search(this._decimal);return this._decimal.lastIndex=0,this.suffixChar?i!==-1?e.replace(this.suffixChar,``).split(this._decimal)[0]+n.replace(this.suffixChar,``).slice(i)+this.suffixChar:e:i!==-1?e.split(this._decimal)[0]+n.slice(i):e}return e}getDecimalLength(e){if(e){let n=e.split(this._decimal);if(n.length===2)return n[1].replace(this._suffix,``).trim().replace(/\s/g,``).replace(this._currency,``).length}return 0}onInputFocus(e){this.focused=!0,this.onFocus.emit(e)}onInputBlur(e){this.focused=!1;let n=this.validateValue(this.parseValue(this.input().nativeElement.value)),i=n?.toString();this.input().nativeElement.value=this.formatValue(i),this.input().nativeElement.setAttribute(`aria-valuenow`,i),this.updateModel(e,n),this.onModelTouched(),this.onBlur.emit(e)}formattedValue(){let e=!this.value&&!this.allowEmpty()?0:this.value;return this.formatValue(e)}updateModel(e,n){let i=this.ngControl?.control?.updateOn===`blur`;this.value!==n?(this.value=n,i&&this.focused||this.onModelChange(n)):i&&this.onModelChange(n)}writeControlValue(e,n){this.value=e&&Number(e),n(e),this.cd.markForCheck()}clearTimer(){this.timer&&clearInterval(this.timer)}get dataP(){return this.cn({invalid:this.invalid(),disabled:this.$disabled(),focus:this.focused,fluid:this.hasFluid,filled:this.$variant()===`filled`,empty:!this.$filled(),[this.size()]:this.size(),[this.buttonLayout()]:this.showButtons()&&this.buttonLayout()})}static ɵfac=function(n){return new(n||p)};static ɵcmp=(function(){let e=[`incrementbuttonicon`],n=[`decrementbuttonicon`],i=[`clearicon`],a=[`input`];function r(o,c){if(o&1){let t=DS();rp(),Zs(0,`svg`,5),jm(`click`,function(){Uf(t);let u=ES(2);return Wf(u.clear())}),Fu()}if(o&2){let t=ES(2);$S(t.cx(`clearIcon`)),Om(`pBind`,t.ptm(`clearIcon`))}}function l(o,c){}function s(o,c){o&1&&Tm(0,l,0,0,`ng-template`)}function f(o,c){if(o&1){let t=DS();Zs(0,`span`,6),jm(`click`,function(){Uf(t);let u=ES(2);return Wf(u.clear())}),Tm(1,s,1,0,null,7),Fu()}if(o&2){let t=ES(2);$S(t.cx(`clearIcon`)),Om(`pBind`,t.ptm(`clearIcon`)),tb(),Om(`ngTemplateOutlet`,t.clearIconTemplate||t._clearIconTemplate)}}function g(o,c){if(o&1&&(aS(0,r,1,3,`svg`,4),aS(1,f,2,4,`span`,2)),o&2){let t=ES();lS(!t.clearIconTemplate&&!t._clearIconTemplate?0:-1),tb(),lS(t.clearIconTemplate||t._clearIconTemplate?1:-1)}}function m$1(o,c){if(o&1&&Rm(0,`span`,10),o&2){let t=ES(2);Om(`pBind`,t.ptm(`incrementButtonIcon`))(`ngClass`,t.incrementButtonIcon())}}function w(o,c){if(o&1&&(rp(),Rm(0,`svg`,11)),o&2){let t=ES(3);Om(`pBind`,t.ptm(`incrementButtonIcon`))}}function S(o,c){}function x(o,c){o&1&&Tm(0,S,0,0,`ng-template`)}function N$1(o,c){if(o&1&&(aS(0,w,1,1,`svg`,11),Tm(1,x,1,0,null,7)),o&2){let t=ES(2);lS(!t.incrementButtonIconTemplate()&&!t._incrementButtonIconTemplate?0:-1),tb(),Om(`ngTemplateOutlet`,t.incrementButtonIconTemplate()||t._incrementButtonIconTemplate)}}function V(o,c){if(o&1&&Rm(0,`span`,10),o&2){let t=ES(2);Om(`pBind`,t.ptm(`decrementButtonIcon`))(`ngClass`,t.decrementButtonIcon())}}function T(o,c){if(o&1&&(rp(),Rm(0,`svg`,12)),o&2){let t=ES(3);Om(`pBind`,t.ptm(`decrementButtonIcon`))}}function H(o,c){}function z(o,c){o&1&&Tm(0,H,0,0,`ng-template`)}function $e(o,c){if(o&1&&(aS(0,T,1,1,`svg`,12),Tm(1,z,1,0,null,7)),o&2){let t=ES(2);lS(!t.decrementButtonIconTemplate()&&!t._decrementButtonIconTemplate?0:-1),tb(),Om(`ngTemplateOutlet`,t.decrementButtonIconTemplate()||t._decrementButtonIconTemplate)}}function Ae(o,c){if(o&1){let t=DS();Zs(0,`span`,8)(1,`button`,9),jm(`mousedown`,function(u){Uf(t);let D=ES();return Wf(D.onUpButtonMouseDown(u))})(`mouseup`,function(){Uf(t);let u=ES();return Wf(u.onUpButtonMouseUp())})(`mouseleave`,function(){Uf(t);let u=ES();return Wf(u.onUpButtonMouseLeave())})(`keydown`,function(u){Uf(t);let D=ES();return Wf(D.onUpButtonKeyDown(u))})(`keyup`,function(){Uf(t);let u=ES();return Wf(u.onUpButtonKeyUp())}),aS(2,m$1,1,2,`span`,10),aS(3,N$1,2,2),Fu(),Zs(4,`button`,9),jm(`mousedown`,function(u){Uf(t);let D=ES();return Wf(D.onDownButtonMouseDown(u))})(`mouseup`,function(){Uf(t);let u=ES();return Wf(u.onDownButtonMouseUp())})(`mouseleave`,function(){Uf(t);let u=ES();return Wf(u.onDownButtonMouseLeave())})(`keydown`,function(u){Uf(t);let D=ES();return Wf(D.onDownButtonKeyDown(u))})(`keyup`,function(){Uf(t);let u=ES();return Wf(u.onDownButtonKeyUp())}),aS(5,V,1,2,`span`,10),aS(6,$e,2,2),Fu()()}if(o&2){let t=ES();$S(t.cx(`buttonGroup`)),Om(`pBind`,t.ptm(`buttonGroup`)),xm(`data-p`,t.dataP),tb(),$S(t.cn(t.cx(`incrementButton`),t.incrementButtonClass())),Om(`pBind`,t.ptm(`incrementButton`)),xm(`disabled`,t.$disabled()?``:void 0)(`aria-hidden`,!0)(`data-p`,t.dataP),tb(),lS(t.incrementButtonIcon()?2:-1),tb(),lS(t.incrementButtonIcon()?-1:3),tb(),$S(t.cn(t.cx(`decrementButton`),t.decrementButtonClass())),Om(`pBind`,t.ptm(`decrementButton`)),xm(`disabled`,t.$disabled()?``:void 0)(`aria-hidden`,!0)(`data-p`,t.dataP),tb(),lS(t.decrementButtonIcon()?5:-1),tb(),lS(t.decrementButtonIcon()?-1:6)}}function Pe(o,c){if(o&1&&Rm(0,`span`,10),o&2){let t=ES(2);Om(`pBind`,t.ptm(`incrementButtonIcon`))(`ngClass`,t.incrementButtonIcon())}}function Ke(o,c){if(o&1&&(rp(),Rm(0,`svg`,11)),o&2){let t=ES(3);Om(`pBind`,t.ptm(`incrementButtonIcon`))}}function Oe(o,c){}function ze(o,c){o&1&&Tm(0,Oe,0,0,`ng-template`)}function Ge(o,c){if(o&1&&(aS(0,Ke,1,1,`svg`,11),Tm(1,ze,1,0,null,7)),o&2){let t=ES(2);lS(!t.incrementButtonIconTemplate()&&!t._incrementButtonIconTemplate?0:-1),tb(),Om(`ngTemplateOutlet`,t.incrementButtonIconTemplate()||t._incrementButtonIconTemplate)}}function je(o,c){if(o&1){let t=DS();Zs(0,`button`,9),jm(`mousedown`,function(u){Uf(t);let D=ES();return Wf(D.onUpButtonMouseDown(u))})(`mouseup`,function(){Uf(t);let u=ES();return Wf(u.onUpButtonMouseUp())})(`mouseleave`,function(){Uf(t);let u=ES();return Wf(u.onUpButtonMouseLeave())})(`keydown`,function(u){Uf(t);let D=ES();return Wf(D.onUpButtonKeyDown(u))})(`keyup`,function(){Uf(t);let u=ES();return Wf(u.onUpButtonKeyUp())}),aS(1,Pe,1,2,`span`,10),aS(2,Ge,2,2),Fu()}if(o&2){let t=ES();$S(t.cn(t.cx(`incrementButton`),t.incrementButtonClass())),Om(`pBind`,t.ptm(`incrementButton`)),xm(`disabled`,t.$disabled()?``:void 0)(`aria-hidden`,!0)(`data-p`,t.dataP),tb(),lS(t.incrementButtonIcon()?1:-1),tb(),lS(t.incrementButtonIcon()?-1:2)}}function He(o,c){if(o&1&&Rm(0,`span`,10),o&2){let t=ES(2);Om(`pBind`,t.ptm(`decrementButtonIcon`))(`ngClass`,t.decrementButtonIcon())}}function Qe(o,c){if(o&1&&(rp(),Rm(0,`svg`,12)),o&2){let t=ES(3);Om(`pBind`,t.ptm(`decrementButtonIcon`))}}function We(o,c){}function Je(o,c){o&1&&Tm(0,We,0,0,`ng-template`)}function Xe(o,c){if(o&1&&(aS(0,Qe,1,1,`svg`,12),Tm(1,Je,1,0,null,7)),o&2){let t=ES(2);lS(!t.decrementButtonIconTemplate()&&!t._decrementButtonIconTemplate?0:-1),tb(),Om(`ngTemplateOutlet`,t.decrementButtonIconTemplate()||t._decrementButtonIconTemplate)}}function Ye(o,c){if(o&1){let t=DS();Zs(0,`button`,9),jm(`mousedown`,function(u){Uf(t);let D=ES();return Wf(D.onDownButtonMouseDown(u))})(`mouseup`,function(){Uf(t);let u=ES();return Wf(u.onDownButtonMouseUp())})(`mouseleave`,function(){Uf(t);let u=ES();return Wf(u.onDownButtonMouseLeave())})(`keydown`,function(u){Uf(t);let D=ES();return Wf(D.onDownButtonKeyDown(u))})(`keyup`,function(){Uf(t);let u=ES();return Wf(u.onDownButtonKeyUp())}),aS(1,He,1,2,`span`,10),aS(2,Xe,2,2),Fu()}if(o&2){let t=ES();$S(t.cn(t.cx(`decrementButton`),t.decrementButtonClass())),Om(`pBind`,t.ptm(`decrementButton`)),xm(`disabled`,t.$disabled()?``:void 0)(`aria-hidden`,!0)(`data-p`,t.dataP),tb(),lS(t.decrementButtonIcon()?1:-1),tb(),lS(t.decrementButtonIcon()?-1:2)}}return ca({type:p,selectors:[[`p-inputNumber`],[`p-inputnumber`],[`p-input-number`]],contentQueries:function(c,t,h){if(c&1&&(Hm(h,t.incrementButtonIconTemplate,e,4)(h,t.decrementButtonIconTemplate,n,4)(h,t.templates,A2,4),Bm(h,i,4)),c&2){SS(3);let u;bS(u=wS())&&(t.clearIconTemplate=u.first)}},viewQuery:function(c,t){c&1&&Um(t.input,a,5),c&2&&SS()},hostVars:3,hostBindings:function(c,t){c&2&&(xm(`data-p`,t.dataP),$S(t.cn(t.cx(`root`),t.styleClass())))},inputs:{showButtons:[1,`showButtons`],format:[1,`format`],buttonLayout:[1,`buttonLayout`],inputId:[1,`inputId`],styleClass:[1,`styleClass`],placeholder:[1,`placeholder`],tabindex:[1,`tabindex`],title:[1,`title`],ariaLabelledBy:[1,`ariaLabelledBy`],ariaDescribedBy:[1,`ariaDescribedBy`],ariaLabel:[1,`ariaLabel`],ariaRequired:[1,`ariaRequired`],autocomplete:[1,`autocomplete`],incrementButtonClass:[1,`incrementButtonClass`],decrementButtonClass:[1,`decrementButtonClass`],incrementButtonIcon:[1,`incrementButtonIcon`],decrementButtonIcon:[1,`decrementButtonIcon`],readonly:[1,`readonly`],allowEmpty:[1,`allowEmpty`],locale:[1,`locale`],localeMatcher:[1,`localeMatcher`],mode:[1,`mode`],currency:[1,`currency`],currencyDisplay:[1,`currencyDisplay`],useGrouping:[1,`useGrouping`],minFractionDigits:[1,`minFractionDigits`],maxFractionDigits:[1,`maxFractionDigits`],prefix:[1,`prefix`],suffix:[1,`suffix`],inputStyle:[1,`inputStyle`],inputStyleClass:[1,`inputStyleClass`],showClear:[1,`showClear`],autofocus:[1,`autofocus`]},outputs:{onInput:`onInput`,onFocus:`onFocus`,onBlur:`onBlur`,onKeyDown:`onKeyDown`,onClear:`onClear`},features:[Hu([tt,Le,{provide:Ue,useExisting:p},{provide:hM,useExisting:p}]),Vw([q]),wm],decls:6,vars:39,consts:[[`input`,``],[`pInputText`,``,`role`,`spinbutton`,`inputmode`,`decimal`,3,`input`,`keydown`,`keypress`,`paste`,`click`,`focus`,`blur`,`value`,`ngStyle`,`variant`,`invalid`,`pSize`,`pt`,`unstyled`,`pAutoFocus`,`fluid`],[3,`pBind`,`class`],[`type`,`button`,`tabindex`,`-1`,3,`pBind`,`class`],[`data-p-icon`,`times`,3,`pBind`,`class`],[`data-p-icon`,`times`,3,`click`,`pBind`],[3,`click`,`pBind`],[4,`ngTemplateOutlet`],[3,`pBind`],[`type`,`button`,`tabindex`,`-1`,3,`mousedown`,`mouseup`,`mouseleave`,`keydown`,`keyup`,`pBind`],[3,`pBind`,`ngClass`],[`data-p-icon`,`angle-up`,3,`pBind`],[`data-p-icon`,`angle-down`,3,`pBind`]],template:function(c,t){c&1&&(Zs(0,`input`,1,0),jm(`input`,function(u){return t.onUserInput(u)})(`keydown`,function(u){return t.onInputKeyDown(u)})(`keypress`,function(u){return t.onInputKeyPress(u)})(`paste`,function(u){return t.onPaste(u)})(`click`,function(){return t.onInputClick()})(`focus`,function(u){return t.onInputFocus(u)})(`blur`,function(u){return t.onInputBlur(u)}),Fu(),aS(2,g,2,2),aS(3,Ae,7,20,`span`,2),aS(4,je,3,8,`button`,3),aS(5,Ye,3,8,`button`,3)),c&2&&($S(t.cn(t.cx(`pcInputText`),t.inputStyleClass())),Om(`value`,t.formattedValue())(`ngStyle`,t.inputStyle())(`variant`,t.$variant())(`invalid`,t.invalid())(`pSize`,t.size())(`pt`,t.ptm(`pcInputText`))(`unstyled`,t.unstyled())(`pAutoFocus`,t.autofocus())(`fluid`,t.hasFluid),xm(`id`,t.inputId())(`aria-valuemin`,t.min())(`aria-valuemax`,t.max())(`aria-valuenow`,t.value)(`placeholder`,t.placeholder())(`aria-label`,t.ariaLabel())(`aria-labelledby`,t.ariaLabelledBy())(`aria-describedby`,t.ariaDescribedBy())(`aria-invalid`,t.invalid()||null)(`title`,t.title())(`size`,t.inputSize())(`name`,t.name())(`autocomplete`,t.autocomplete())(`maxlength`,t.maxlength())(`minlength`,t.minlength())(`tabindex`,t.tabindex())(`aria-required`,t.ariaRequired())(`min`,t.min())(`max`,t.max())(`step`,t.step()??1)(`required`,t.required()?``:void 0)(`readonly`,t.readonly()?``:void 0)(`disabled`,t.$disabled()?``:void 0)(`data-p`,t.dataP),tb(2),lS(t.buttonLayout()!==`vertical`&&t.showClear()&&t.value?2:-1),tb(),lS(t.showButtons()&&t.buttonLayout()===`stacked`?3:-1),tb(),lS(t.showButtons()&&t.buttonLayout()!==`stacked`?4:-1),tb(),lS(t.showButtons()&&t.buttonLayout()!==`stacked`?5:-1))},dependencies:[nd,p_,y_,m_,L,N,d,u,m,x2,F,q],encapsulation:2})})()}return p})();var Lt=(()=>{class p{static ɵfac=function(n){return new(n||p)};static ɵmod=$o({type:p});static ɵinj=Xn({imports:[Re,x2,x2]})}return p})();export{Re as n,Lt as t};