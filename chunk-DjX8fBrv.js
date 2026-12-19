import{$i as pa,Aa as xm,Da as x2,Ea as wm,En as Ki,Ir as Xn,Kr as Zs,Lt as $o,Mi as jm,Pt as $S,Si as g,U as N,Un as Om,Ur as ZT,Vr as Yt,Vt as AB,Wn as P,Zt as CB,br as Um,cr as Sh,ct as F,da as tb,fa as te,gn as Hu,j as re,kr as Vw,li as ca,lt as q,nr as Rr,or as SS,rn as EB,tr as Rm,un as Fu,ur as T,w as A,wi as hM,y as c,zr as YT}from"./main-LIKQR2UW.js";var J=`
    
    .p-radiobutton {
        position: relative;
        display: inline-flex;
        user-select: none;
        vertical-align: bottom;
        width: dt('radiobutton.width');
        height: dt('radiobutton.height');
    }

    .p-radiobutton-input {
        cursor: pointer;
        appearance: none;
        position: absolute;
        top: 0;
        inset-inline-start: 0;
        width: 100%;
        height: 100%;
        padding: 0;
        margin: 0;
        opacity: 0;
        z-index: 1;
        outline: 0 none;
        border: 1px solid transparent;
        border-radius: 50%;
    }

    .p-radiobutton-box {
        display: flex;
        justify-content: center;
        align-items: center;
        border-radius: 50%;
        border: 1px solid dt('radiobutton.border.color');
        background: dt('radiobutton.background');
        width: dt('radiobutton.width');
        height: dt('radiobutton.height');
        transition:
            background dt('radiobutton.transition.duration'),
            color dt('radiobutton.transition.duration'),
            border-color dt('radiobutton.transition.duration'),
            box-shadow dt('radiobutton.transition.duration'),
            outline-color dt('radiobutton.transition.duration');
        outline-color: transparent;
        box-shadow: dt('radiobutton.shadow');
    }

    .p-radiobutton-icon {
        transition-duration: dt('radiobutton.transition.duration');
        background: transparent;
        font-size: dt('radiobutton.icon.size');
        width: dt('radiobutton.icon.size');
        height: dt('radiobutton.icon.size');
        border-radius: 50%;
        backface-visibility: hidden;
        transform: translateZ(0) scale(0.1);
    }

    .p-radiobutton:not(.p-disabled):has(.p-radiobutton-input:hover) .p-radiobutton-box {
        border-color: dt('radiobutton.hover.border.color');
    }

    .p-radiobutton-checked .p-radiobutton-box {
        border-color: dt('radiobutton.checked.border.color');
        background: dt('radiobutton.checked.background');
    }

    .p-radiobutton-checked .p-radiobutton-box .p-radiobutton-icon {
        background: dt('radiobutton.icon.checked.color');
        transform: translateZ(0) scale(1, 1);
        visibility: visible;
    }

    .p-radiobutton-checked:not(.p-disabled):has(.p-radiobutton-input:hover) .p-radiobutton-box {
        border-color: dt('radiobutton.checked.hover.border.color');
        background: dt('radiobutton.checked.hover.background');
    }

    .p-radiobutton:not(.p-disabled):has(.p-radiobutton-input:hover).p-radiobutton-checked .p-radiobutton-box .p-radiobutton-icon {
        background: dt('radiobutton.icon.checked.hover.color');
    }

    .p-radiobutton:not(.p-disabled):has(.p-radiobutton-input:focus-visible) .p-radiobutton-box {
        border-color: dt('radiobutton.focus.border.color');
        box-shadow: dt('radiobutton.focus.ring.shadow');
        outline: dt('radiobutton.focus.ring.width') dt('radiobutton.focus.ring.style') dt('radiobutton.focus.ring.color');
        outline-offset: dt('radiobutton.focus.ring.offset');
    }

    .p-radiobutton-checked:not(.p-disabled):has(.p-radiobutton-input:focus-visible) .p-radiobutton-box {
        border-color: dt('radiobutton.checked.focus.border.color');
    }

    .p-radiobutton.p-invalid > .p-radiobutton-box {
        border-color: dt('radiobutton.invalid.border.color');
    }

    .p-radiobutton.p-variant-filled .p-radiobutton-box {
        background: dt('radiobutton.filled.background');
    }

    .p-radiobutton.p-variant-filled.p-radiobutton-checked .p-radiobutton-box {
        background: dt('radiobutton.checked.background');
    }

    .p-radiobutton.p-variant-filled:not(.p-disabled):has(.p-radiobutton-input:hover).p-radiobutton-checked .p-radiobutton-box {
        background: dt('radiobutton.checked.hover.background');
    }

    .p-radiobutton.p-disabled {
        opacity: 1;
    }

    .p-radiobutton.p-disabled .p-radiobutton-box {
        background: dt('radiobutton.disabled.background');
        border-color: dt('radiobutton.checked.disabled.border.color');
    }

    .p-radiobutton-checked.p-disabled .p-radiobutton-box .p-radiobutton-icon {
        background: dt('radiobutton.icon.disabled.color');
    }

    .p-radiobutton-sm,
    .p-radiobutton-sm .p-radiobutton-box {
        width: dt('radiobutton.sm.width');
        height: dt('radiobutton.sm.height');
    }

    .p-radiobutton-sm .p-radiobutton-icon {
        font-size: dt('radiobutton.icon.sm.size');
        width: dt('radiobutton.icon.sm.size');
        height: dt('radiobutton.icon.sm.size');
    }

    .p-radiobutton-lg,
    .p-radiobutton-lg .p-radiobutton-box {
        width: dt('radiobutton.lg.width');
        height: dt('radiobutton.lg.height');
    }

    .p-radiobutton-lg .p-radiobutton-icon {
        font-size: dt('radiobutton.icon.lg.size');
        width: dt('radiobutton.icon.lg.size');
        height: dt('radiobutton.icon.lg.size');
    }


    /* Native radio directive: preserve browser grouping and accessibility while using the active theme color. */
    input.p-radiobutton.p-component {
        accent-color: dt('radiobutton.checked.background');
        cursor: pointer;
    }

    input.p-radiobutton.p-component.p-disabled {
        cursor: default;
    }

    /* For ngx-prime */
    p-radioButton.ng-invalid.ng-dirty .p-radiobutton-box,
    p-radio-button.ng-invalid.ng-dirty .p-radiobutton-box,
    p-radiobutton.ng-invalid.ng-dirty .p-radiobutton-box {
        border-color: dt('radiobutton.invalid.border.color');
    }
`;var K={root:({instance:t})=>[`p-radiobutton p-component`,{"p-radiobutton-checked":t.checked,"p-disabled":t.$disabled(),"p-invalid":t.invalid(),"p-variant-filled":t.$variant()===`filled`,"p-radiobutton-sm p-inputfield-sm":t.size()===`small`,"p-radiobutton-lg p-inputfield-lg":t.size()===`large`}],box:`p-radiobutton-box`,input:`p-radiobutton-input`,icon:`p-radiobutton-icon`};var G=(()=>{class t extends Rr{name=`radiobutton`;style=J;classes=K;static ɵfac=(()=>{let e;return function(a){return(e||(e=Sh(t)))(a||t)}})();static ɵprov=P({token:t,factory:t.ɵfac})}return t})();var Q=new T(`RADIOBUTTON_INSTANCE`);var W={provide:re,useExisting:Ki(()=>Z),multi:!0};var X=(()=>{class t{accessors=[];add(e,n){this.accessors.push([e,n])}remove(e){this.accessors=this.accessors.filter(n=>n[1]!==e)}select(e){this.accessors.forEach(n=>{this.isSameGroup(n,e)&&n[1]!==e&&n[1].writeValue(e.value())})}isSameGroup(e,n){return e[0].control?e[0].control.root===n.control.control.root&&e[1].name()===n.name():!1}static ɵfac=function(n){return new(n||t)};static ɵprov=P({token:t,factory:t.ɵfac,providedIn:`root`})}return t})();var Z=(()=>{class t extends c{componentName=`RadioButton`;$pcRadioButton=g(Q,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=g(q,{self:!0});onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms([`host`,`root`]))}constructor(){super(),AB()&&console.warn('`<p-radioButton>` is deprecated and will be removed in a future major version. Use a native `<input type="radio" pRadioButton>` instead.')}value=Yt();tabindex=Yt(void 0,{transform:ZT});inputId=Yt();ariaLabelledBy=Yt();ariaLabel=Yt();styleClass=Yt();autofocus=Yt(void 0,{transform:YT});binary=Yt(void 0,{transform:YT});variant=Yt();size=Yt();onClick=EB();onFocus=EB();onBlur=EB();inputViewChild=CB.required(`input`);$variant=pa(()=>this.variant()||this.config.inputStyle()||this.config.inputVariant());checked;focused;control;_componentStyle=g(G);injector=g(te);registry=g(X);onInit(){this.control=this.injector.get(A),this.registry.add(this.control,this)}onChange(e){this.$disabled()||this.select(e)}select(e){this.$disabled()||(this.checked=!0,this.writeModelValue(this.checked),this.onModelChange(this.value()),this.registry.select(this),this.onClick.emit({originalEvent:e,value:this.value()}))}onInputFocus(e){this.focused=!0,this.onFocus.emit(e)}onInputBlur(e){this.focused=!1,this.onModelTouched(),this.onBlur.emit(e)}focus(){this.inputViewChild().nativeElement.focus()}writeControlValue(e,n){this.checked=this.binary()?!!e:e==this.value(),n(this.checked),this.cd.markForCheck()}onDestroy(){this.registry.remove(this)}get dataP(){return this.cn({invalid:this.invalid(),checked:this.checked,disabled:this.$disabled(),filled:this.$variant()===`filled`,[this.size()]:this.size()})}static ɵfac=function(n){return new(n||t)};static ɵcmp=(function(){let e=[`input`];return ca({type:t,selectors:[[`p-radioButton`],[`p-radiobutton`],[`p-radio-button`]],viewQuery:function(a,i){a&1&&Um(i.inputViewChild,e,5),a&2&&SS()},hostVars:5,hostBindings:function(a,i){a&2&&(xm(`data-p-disabled`,i.$disabled())(`data-p-checked`,i.checked)(`data-p`,i.dataP),$S(i.cx(`root`)))},inputs:{value:[1,`value`],tabindex:[1,`tabindex`],inputId:[1,`inputId`],ariaLabelledBy:[1,`ariaLabelledBy`],ariaLabel:[1,`ariaLabel`],styleClass:[1,`styleClass`],autofocus:[1,`autofocus`],binary:[1,`binary`],variant:[1,`variant`],size:[1,`size`]},outputs:{onClick:`onClick`,onFocus:`onFocus`,onBlur:`onBlur`},features:[Hu([W,G,{provide:Q,useExisting:t},{provide:hM,useExisting:t}]),Vw([q]),wm],decls:4,vars:20,consts:[[`input`,``],[`type`,`radio`,3,`focus`,`blur`,`change`,`checked`,`pAutoFocus`,`pBind`],[3,`pBind`]],template:function(a,i){a&1&&(Zs(0,`input`,1,0),jm(`focus`,function(r){return i.onInputFocus(r)})(`blur`,function(r){return i.onInputBlur(r)})(`change`,function(r){return i.onChange(r)}),Fu(),Zs(2,`div`,2),Rm(3,`div`,2),Fu()),a&2&&($S(i.cx(`input`)),Om(`checked`,i.checked)(`pAutoFocus`,i.autofocus())(`pBind`,i.ptm(`input`)),xm(`id`,i.inputId())(`name`,i.name())(`required`,i.required()?``:void 0)(`disabled`,i.$disabled()?``:void 0)(`value`,i.modelValue())(`aria-labelledby`,i.ariaLabelledBy())(`aria-label`,i.ariaLabel())(`aria-checked`,i.checked)(`tabindex`,i.tabindex()),tb(2),$S(i.cx(`box`)),Om(`pBind`,i.ptm(`box`)),tb(),$S(i.cx(`icon`)),Om(`pBind`,i.ptm(`icon`)))},dependencies:[N,x2,F,q],encapsulation:2})})()}return t})();var Dt=(()=>{class t{static ɵfac=function(n){return new(n||t)};static ɵmod=$o({type:t});static ɵinj=Xn({imports:[Z,x2,x2]})}return t})();export{Z as n,Dt as t};