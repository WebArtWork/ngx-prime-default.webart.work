import{A as ln,Da as x2,Dr as Vb,Ea as wm,F as xe,Ft as $b,Ht as AU,Ir as Xn,Kr as Zs,Lt as $o,O as hn,Pt as $S,Si as g,T as Tt,Vr as Yt,Wn as P,Yn as QS,a as O,cr as Sh,ct as F,da as tb,gn as Hu,i as L,kr as Vw,la as sy,li as ca,lt as q$1,mi as da,ni as ay,nr as Rr,sa as se,ua as tT,un as Fu,ur as T,wi as hM,yi as fa}from"./main-LIKQR2UW.js";var J=`
    
    .p-floatlabel {
        display: block;
        position: relative;
    }

    .p-floatlabel label {
        position: absolute;
        pointer-events: none;
        top: 50%;
        transform: translateY(-50%);
        transition-property: all;
        transition-timing-function: ease;
        line-height: 1;
        font-weight: dt('floatlabel.font.weight');
        inset-inline-start: dt('floatlabel.position.x');
        color: dt('floatlabel.color');
        transition-duration: dt('floatlabel.transition.duration');
    }

    .p-floatlabel:has(.p-textarea) label {
        top: dt('floatlabel.position.y');
        transform: translateY(0);
    }

    .p-floatlabel:has(.p-inputicon:first-child) label {
        inset-inline-start: calc((dt('form.field.padding.x') * 2) + dt('icon.size'));
    }

    .p-floatlabel:has(input:focus) label,
    .p-floatlabel:has(input.p-filled) label,
    .p-floatlabel:has(input:-webkit-autofill) label,
    .p-floatlabel:has(textarea:focus) label,
    .p-floatlabel:has(textarea.p-filled) label,
    .p-floatlabel:has(.p-inputwrapper-focus) label,
    .p-floatlabel:has(.p-inputwrapper-filled) label,
    .p-floatlabel:has(input[placeholder]) label,
    .p-floatlabel:has(textarea[placeholder]) label {
        top: dt('floatlabel.over.active.top');
        transform: translateY(0);
        font-size: dt('floatlabel.active.font.size');
        font-weight: dt('floatlabel.active.font.weight');
    }

    .p-floatlabel:has(input.p-filled) label,
    .p-floatlabel:has(textarea.p-filled) label,
    .p-floatlabel:has(.p-inputwrapper-filled) label {
        color: dt('floatlabel.active.color');
    }

    .p-floatlabel:has(input:focus) label,
    .p-floatlabel:has(input:-webkit-autofill) label,
    .p-floatlabel:has(textarea:focus) label,
    .p-floatlabel:has(.p-inputwrapper-focus) label {
        color: dt('floatlabel.focus.color');
    }

    .p-floatlabel-in .p-inputtext,
    .p-floatlabel-in .p-textarea,
    .p-floatlabel-in .p-select-label,
    .p-floatlabel-in .p-multiselect-label,
    .p-floatlabel-in .p-multiselect-label:has(.p-chip),
    .p-floatlabel-in .p-autocomplete-input-multiple,
    .p-floatlabel-in .p-cascadeselect-label,
    .p-floatlabel-in .p-treeselect-label {
        padding-block-start: dt('floatlabel.in.input.padding.top');
        padding-block-end: dt('floatlabel.in.input.padding.bottom');
    }

    .p-floatlabel-in:has(input:focus) label,
    .p-floatlabel-in:has(input.p-filled) label,
    .p-floatlabel-in:has(input:-webkit-autofill) label,
    .p-floatlabel-in:has(textarea:focus) label,
    .p-floatlabel-in:has(textarea.p-filled) label,
    .p-floatlabel-in:has(.p-inputwrapper-focus) label,
    .p-floatlabel-in:has(.p-inputwrapper-filled) label,
    .p-floatlabel-in:has(input[placeholder]) label,
    .p-floatlabel-in:has(textarea[placeholder]) label {
        top: dt('floatlabel.in.active.top');
    }

    .p-floatlabel-on:has(input:focus) label,
    .p-floatlabel-on:has(input.p-filled) label,
    .p-floatlabel-on:has(input:-webkit-autofill) label,
    .p-floatlabel-on:has(textarea:focus) label,
    .p-floatlabel-on:has(textarea.p-filled) label,
    .p-floatlabel-on:has(.p-inputwrapper-focus) label,
    .p-floatlabel-on:has(.p-inputwrapper-filled) label,
    .p-floatlabel-on:has(input[placeholder]) label,
    .p-floatlabel-on:has(textarea[placeholder]) label {
        top: 0;
        transform: translateY(-50%);
        border-radius: dt('floatlabel.on.border.radius');
        background: dt('floatlabel.on.active.background');
        padding: dt('floatlabel.on.active.padding');
    }

    .p-floatlabel:has([class^='p-'][class$='-fluid']) {
        width: 100%;
    }

    .p-floatlabel:has(.p-invalid) label {
        color: dt('floatlabel.invalid.color');
    }


    /* For ngx-prime */
    .p-floatlabel:has(.ng-invalid.ng-dirty) label {
        color: dt('floatlabel.invalid.color');
    }
`;var K={root:({instance:e})=>[`p-floatlabel`,{"p-floatlabel-over":e.variant()===`over`,"p-floatlabel-on":e.variant()===`on`,"p-floatlabel-in":e.variant()===`in`}]};var H=(()=>{class e extends Rr{name=`floatlabel`;style=J;classes=K;static ɵfac=(()=>{let o;return function(l){return(o||(o=Sh(e)))(l||e)}})();static ɵprov=P({token:e,factory:e.ɵfac})}return e})();var R=new T(`FLOATLABEL_INSTANCE`);var M=(()=>{class e extends AU{componentName=`FloatLabel`;_componentStyle=g(H);$pcFloatLabel=g(R,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=g(q$1,{self:!0});onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms([`host`,`root`]))}variant=Yt(`over`);static ɵfac=(()=>{let o;return function(l){return(o||(o=Sh(e)))(l||e)}})();static ɵcmp=(function(){return ca({type:e,selectors:[[`p-floatlabel`],[`p-floatLabel`],[`p-float-label`]],hostVars:2,hostBindings:function(l,p){l&2&&$S(p.cx(`root`))},inputs:{variant:[1,`variant`]},features:[Hu([H,{provide:R,useExisting:e},{provide:hM,useExisting:e}]),Vw([q$1]),wm],ngContentSelectors:[`*`],decls:1,vars:0,template:function(l,p){l&1&&(da(),fa(0))},dependencies:[x2,F],encapsulation:2})})()}return e})();var q=(()=>{class e{static ɵfac=function(i){return new(i||e)};static ɵmod=$o({type:e});static ɵinj=Xn({imports:[M,x2,x2]})}return e})();var ye=(()=>{class e{constructor(){this.value=se(``)}static{this.ɵfac=function(i){return new(i||e)}}static{this.ɵcmp=ca({type:e,selectors:[[`uk-floatlabel-demo`]],decls:23,vars:3,consts:[[1,`demo-page__title`],[1,`demo-section`],[1,`demo-section__title`],[`pInputText`,``,`id`,`fl-basic`,3,`ngModelChange`,`ngModel`],[`for`,`fl-basic`],[`variant`,`in`],[`pInputText`,``,`id`,`fl-in`,3,`ngModelChange`,`ngModel`],[`for`,`fl-in`],[`variant`,`on`],[`pInputText`,``,`id`,`fl-on`,3,`ngModelChange`,`ngModel`],[`for`,`fl-on`]],template:function(i,l){i&1&&(Zs(0,`h1`,0),QS(1,`FloatLabel`),Fu(),Zs(2,`section`,1)(3,`h2`,2),QS(4,`Basic (over)`),Fu(),Zs(5,`p-floatlabel`)(6,`input`,3),Vb(),ay(`ngModelChange`,function(t){return tT(l.value,t)||(l.value=t),t}),Fu(),Zs(7,`label`,4),QS(8,`Username`),Fu()()(),Zs(9,`section`,1)(10,`h2`,2),QS(11,`In`),Fu(),Zs(12,`p-floatlabel`,5)(13,`input`,6),Vb(),ay(`ngModelChange`,function(t){return tT(l.value,t)||(l.value=t),t}),Fu(),Zs(14,`label`,7),QS(15,`Username`),Fu()()(),Zs(16,`section`,1)(17,`h2`,2),QS(18,`On`),Fu(),Zs(19,`p-floatlabel`,8)(20,`input`,9),Vb(),ay(`ngModelChange`,function(t){return tT(l.value,t)||(l.value=t),t}),Fu(),Zs(21,`label`,10),QS(22,`Username`),Fu()()()),i&2&&(tb(6),sy(`ngModel`,l.value),$b(),tb(7),sy(`ngModel`,l.value),$b(),tb(7),sy(`ngModel`,l.value),$b())},dependencies:[hn,xe,ln,Tt,q,M,O,L],encapsulation:2})}}return e})();export{ye as FloatLabelDemo};