import{Aa as xm,Bt as A2,Ca as wB,Da as x2,Ea as wm,En as Ki,Ir as Xn,It as $m,Kr as Zs,Lt as $o,Mi as jm,Pt as $S,Qr as aS,Si as g,Ta as wS,Tr as VS,U as N,Un as Om,Ur as ZT,Vr as Yt,Vt as AB,Wn as P,Yt as Bm,ai as bS,cr as Sh,ct as F,da as tb,gn as Hu,hn as Hm,in as ES,j as re,ja as y_,kr as Vw,li as ca,ln as Fm,lt as q,mr as Tm,nr as Rr,oa as sT,or as SS,qi as nd,rn as EB,un as Fu,ur as T,wi as hM,y as c,zi as lS,zr as YT}from"./main-LIKQR2UW.js";var de=`
    
    .p-toggleswitch {
        display: inline-block;
        width: dt('toggleswitch.width');
        height: dt('toggleswitch.height');
    }

    .p-toggleswitch-input {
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
        border-radius: dt('toggleswitch.border.radius');
    }

    .p-toggleswitch-slider {
        cursor: pointer;
        width: 100%;
        height: 100%;
        border-width: dt('toggleswitch.border.width');
        border-style: solid;
        border-color: dt('toggleswitch.border.color');
        background: dt('toggleswitch.background');
        transition:
            background dt('toggleswitch.transition.duration'),
            color dt('toggleswitch.transition.duration'),
            border-color dt('toggleswitch.transition.duration'),
            outline-color dt('toggleswitch.transition.duration'),
            box-shadow dt('toggleswitch.transition.duration');
        border-radius: dt('toggleswitch.border.radius');
        outline-color: transparent;
        box-shadow: dt('toggleswitch.shadow');
    }

    .p-toggleswitch-handle {
        position: absolute;
        top: 50%;
        display: flex;
        justify-content: center;
        align-items: center;
        background: dt('toggleswitch.handle.background');
        color: dt('toggleswitch.handle.color');
        width: dt('toggleswitch.handle.size');
        height: dt('toggleswitch.handle.size');
        inset-inline-start: dt('toggleswitch.gap');
        margin-block-start: calc(-1 * calc(dt('toggleswitch.handle.size') / 2));
        border-radius: dt('toggleswitch.handle.border.radius');
        transition:
            background dt('toggleswitch.transition.duration'),
            color dt('toggleswitch.transition.duration'),
            inset-inline-start dt('toggleswitch.slide.duration'),
            box-shadow dt('toggleswitch.slide.duration');
    }

    .p-toggleswitch.p-toggleswitch-checked .p-toggleswitch-slider {
        background: dt('toggleswitch.checked.background');
        border-color: dt('toggleswitch.checked.border.color');
    }

    .p-toggleswitch.p-toggleswitch-checked .p-toggleswitch-handle {
        background: dt('toggleswitch.handle.checked.background');
        color: dt('toggleswitch.handle.checked.color');
        inset-inline-start: calc(dt('toggleswitch.width') - calc(dt('toggleswitch.handle.size') + dt('toggleswitch.gap')));
    }

    .p-toggleswitch:not(.p-disabled):has(.p-toggleswitch-input:hover) .p-toggleswitch-slider {
        background: dt('toggleswitch.hover.background');
        border-color: dt('toggleswitch.hover.border.color');
    }

    .p-toggleswitch:not(.p-disabled):has(.p-toggleswitch-input:hover) .p-toggleswitch-handle {
        background: dt('toggleswitch.handle.hover.background');
        color: dt('toggleswitch.handle.hover.color');
    }

    .p-toggleswitch:not(.p-disabled):has(.p-toggleswitch-input:hover).p-toggleswitch-checked .p-toggleswitch-slider {
        background: dt('toggleswitch.checked.hover.background');
        border-color: dt('toggleswitch.checked.hover.border.color');
    }

    .p-toggleswitch:not(.p-disabled):has(.p-toggleswitch-input:hover).p-toggleswitch-checked .p-toggleswitch-handle {
        background: dt('toggleswitch.handle.checked.hover.background');
        color: dt('toggleswitch.handle.checked.hover.color');
    }

    .p-toggleswitch:not(.p-disabled):has(.p-toggleswitch-input:focus-visible) .p-toggleswitch-slider {
        box-shadow: dt('toggleswitch.focus.ring.shadow');
        outline: dt('toggleswitch.focus.ring.width') dt('toggleswitch.focus.ring.style') dt('toggleswitch.focus.ring.color');
        outline-offset: dt('toggleswitch.focus.ring.offset');
    }

    .p-toggleswitch.p-invalid > .p-toggleswitch-slider {
        border-color: dt('toggleswitch.invalid.border.color');
    }

    .p-toggleswitch.p-disabled {
        opacity: 1;
    }

    .p-toggleswitch.p-disabled .p-toggleswitch-slider {
        background: dt('toggleswitch.disabled.background');
    }

    .p-toggleswitch.p-disabled .p-toggleswitch-handle {
        background: dt('toggleswitch.handle.disabled.background');
    }


    /* Native toggle-switch directive: preserve the checkbox while applying the active theme color. */
    input.p-toggleswitch.p-component {
        accent-color: dt('toggleswitch.checked.background');
        cursor: pointer;
    }

    input.p-toggleswitch.p-component.p-disabled,
    input.p-toggleswitch.p-component[readonly] {
        cursor: default;
    }

    p-toggleswitch.ng-invalid.ng-dirty > .p-toggleswitch-slider {
        border-color: dt('toggleswitch.invalid.border.color');
    }
`;var ce={root:{position:`relative`}};var ue={root:({instance:t})=>[`p-toggleswitch p-component`,{"p-toggleswitch p-component":!0,"p-toggleswitch-checked":t.checked(),"p-disabled":t.$disabled(),"p-invalid":t.invalid()}],input:`p-toggleswitch-input`,slider:`p-toggleswitch-slider`,handle:`p-toggleswitch-handle`};var ae=(()=>{class t extends Rr{name=`toggleswitch`;style=de;classes=ue;inlineStyles=ce;static ɵfac=(()=>{let i;return function(f){return(i||(i=Sh(t)))(f||t)}})();static ɵprov=P({token:t,factory:t.ɵfac})}return t})();var le=new T(`TOGGLESWITCH_INSTANCE`);var ge={provide:re,useExisting:Ki(()=>oe),multi:!0};var oe=(()=>{class t extends c{componentName=`ToggleSwitch`;$pcToggleSwitch=g(le,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=g(q,{self:!0});onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms([`host`,`root`]))}constructor(){super(),AB()&&console.warn('`<p-toggleswitch>` is deprecated and will be removed in a future major version. Use a native `<input type="checkbox" pToggleSwitch>` instead.')}styleClass=Yt();tabindex=Yt(void 0,{transform:ZT});inputId=Yt();readonly=Yt(void 0,{transform:YT});trueValue=Yt(!0);falseValue=Yt(!1);ariaLabel=Yt();size=Yt();ariaLabelledBy=Yt();ariaDescribedBy=Yt();autofocus=Yt(void 0,{transform:YT});onChange=EB();input;handleTemplate;_handleTemplate;focused=!1;_componentStyle=g(ae);templates=wB(A2);onHostClick(i){this.onClick(i)}onAfterContentInit(){this.templates().forEach(i=>{i.getType()===`handle`?this._handleTemplate=i.template:this._handleTemplate=i.template})}onClick(i){!this.$disabled()&&!this.readonly()&&(this.writeModelValue(this.checked()?this.falseValue():this.trueValue()),this.onModelChange(this.modelValue()),this.onChange.emit({originalEvent:i,checked:this.modelValue()}),this.input.nativeElement.focus())}onFocus(){this.focused=!0}onBlur(){this.focused=!1,this.onModelTouched()}checked(){return this.modelValue()===this.trueValue()}writeControlValue(i,o){o(i),this.cd.markForCheck()}get dataP(){return this.cn({checked:this.checked(),disabled:this.$disabled(),invalid:this.invalid()})}static ɵfac=function(o){return new(o||t)};static ɵcmp=(function(){let i=[`handle`],o=[`input`],f=l=>({checked:l});function re(l,n){l&1&&Fm(0)}function se(l,n){if(l&1&&Tm(0,re,1,0,`ng-container`,3),l&2){let e=ES();Om(`ngTemplateOutlet`,e.handleTemplate||e._handleTemplate)(`ngTemplateOutletContext`,sT(2,f,e.checked()))}}return ca({type:t,selectors:[[`p-toggleswitch`],[`p-toggleSwitch`],[`p-toggle-switch`]],contentQueries:function(n,e,r){if(n&1&&(Hm(r,e.templates,A2,4),Bm(r,i,4)),n&2){SS();let g;bS(g=wS())&&(e.handleTemplate=g.first)}},viewQuery:function(n,e){if(n&1&&$m(o,5),n&2){let r;bS(r=wS())&&(e.input=r.first)}},hostVars:7,hostBindings:function(n,e){n&1&&jm(`click`,function(g){return e.onHostClick(g)}),n&2&&(xm(`data-p-checked`,e.checked())(`data-p-disabled`,e.$disabled())(`data-p`,e.dataP),VS(e.sx(`root`)),$S(e.cn(e.cx(`root`),e.styleClass())))},inputs:{styleClass:[1,`styleClass`],tabindex:[1,`tabindex`],inputId:[1,`inputId`],readonly:[1,`readonly`],trueValue:[1,`trueValue`],falseValue:[1,`falseValue`],ariaLabel:[1,`ariaLabel`],size:[1,`size`],ariaLabelledBy:[1,`ariaLabelledBy`],ariaDescribedBy:[1,`ariaDescribedBy`],autofocus:[1,`autofocus`]},outputs:{onChange:`onChange`},features:[Hu([ge,ae,{provide:le,useExisting:t},{provide:hM,useExisting:t}]),Vw([q]),wm],decls:5,vars:24,consts:[[`input`,``],[`type`,`checkbox`,`role`,`switch`,3,`focus`,`blur`,`checked`,`pAutoFocus`,`pBind`],[3,`pBind`],[4,`ngTemplateOutlet`,`ngTemplateOutletContext`]],template:function(n,e){n&1&&(Zs(0,`input`,1,0),jm(`focus`,function(){return e.onFocus()})(`blur`,function(){return e.onBlur()}),Fu(),Zs(2,`div`,2)(3,`div`,2),aS(4,se,1,4,`ng-container`),Fu()()),n&2&&($S(e.cx(`input`)),Om(`checked`,e.checked())(`pAutoFocus`,e.autofocus())(`pBind`,e.ptm(`input`)),xm(`id`,e.inputId())(`required`,e.required()?``:void 0)(`disabled`,e.$disabled()?``:void 0)(`aria-checked`,e.checked())(`aria-labelledby`,e.ariaLabelledBy())(`aria-label`,e.ariaLabel())(`aria-describedby`,e.ariaDescribedBy())(`aria-invalid`,e.invalid()||void 0)(`name`,e.name())(`tabindex`,e.tabindex()),tb(2),$S(e.cx(`slider`)),Om(`pBind`,e.ptm(`slider`)),xm(`data-p`,e.dataP),tb(),$S(e.cx(`handle`)),Om(`pBind`,e.ptm(`handle`)),xm(`data-p`,e.dataP),tb(),lS(e.handleTemplate||e._handleTemplate?4:-1))},dependencies:[nd,y_,N,x2,F,q],encapsulation:2})})()}return t})();var Ue=(()=>{class t{static ɵfac=function(o){return new(o||t)};static ɵmod=$o({type:t});static ɵinj=Xn({imports:[oe,x2,x2]})}return t})();export{oe as n,Ue as t};