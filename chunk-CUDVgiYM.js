import{Aa as xm,Bt as A2,Ca as wB,Da as x2,Ea as wm,En as Ki,Ir as Xn,K as X,Kr as Zs,Lt as $o,Mi as jm,Pt as $S,Qr as aS,Si as g,Un as Om,Ur as ZT,Vr as Yt,Vt as AB,Wn as P,Yn as QS,aa as ry,cr as Sh,ct as F,da as tb,gn as Hu,hn as Hm,ii as bB,in as ES,j as re,ja as y_,kr as Vw,li as ca,ln as Fm,lt as q,mr as Tm,nr as Rr,oa as sT,or as SS,qi as nd,rn as EB,tr as Rm,un as Fu,ur as T,wi as hM,y as c,zi as lS,zr as YT}from"./main-LIKQR2UW.js";var ce=`
    
    .p-togglebutton {
        display: inline-flex;
        cursor: pointer;
        user-select: none;
        overflow: hidden;
        position: relative;
        color: dt('togglebutton.color');
        background: dt('togglebutton.background');
        border: 1px solid dt('togglebutton.border.color');
        padding: dt('togglebutton.padding');
        font-size: 1rem;
        font-family: inherit;
        font-feature-settings: inherit;
        transition:
            background dt('togglebutton.transition.duration'),
            color dt('togglebutton.transition.duration'),
            border-color dt('togglebutton.transition.duration'),
            outline-color dt('togglebutton.transition.duration'),
            box-shadow dt('togglebutton.transition.duration');
        border-radius: dt('togglebutton.border.radius');
        outline-color: transparent;
        font-weight: dt('togglebutton.font.weight');
    }

    .p-togglebutton-content {
        display: inline-flex;
        flex: 1 1 auto;
        align-items: center;
        justify-content: center;
        gap: dt('togglebutton.gap');
        padding: dt('togglebutton.content.padding');
        background: transparent;
        border-radius: dt('togglebutton.content.border.radius');
        transition:
            background dt('togglebutton.transition.duration'),
            color dt('togglebutton.transition.duration'),
            border-color dt('togglebutton.transition.duration'),
            outline-color dt('togglebutton.transition.duration'),
            box-shadow dt('togglebutton.transition.duration');
    }

    .p-togglebutton:not(:disabled):not(.p-togglebutton-checked):hover {
        background: dt('togglebutton.hover.background');
        color: dt('togglebutton.hover.color');
    }

    .p-togglebutton.p-togglebutton-checked {
        background: dt('togglebutton.checked.background');
        border-color: dt('togglebutton.checked.border.color');
        color: dt('togglebutton.checked.color');
    }

    .p-togglebutton-checked .p-togglebutton-content {
        background: dt('togglebutton.content.checked.background');
        box-shadow: dt('togglebutton.content.checked.shadow');
    }

    .p-togglebutton:focus-visible {
        box-shadow: dt('togglebutton.focus.ring.shadow');
        outline: dt('togglebutton.focus.ring.width') dt('togglebutton.focus.ring.style') dt('togglebutton.focus.ring.color');
        outline-offset: dt('togglebutton.focus.ring.offset');
    }

    .p-togglebutton.p-invalid {
        border-color: dt('togglebutton.invalid.border.color');
    }

    .p-togglebutton:disabled {
        opacity: 1;
        cursor: default;
        background: dt('togglebutton.disabled.background');
        border-color: dt('togglebutton.disabled.border.color');
        color: dt('togglebutton.disabled.color');
    }

    .p-togglebutton-label,
    .p-togglebutton-icon {
        position: relative;
        transition: none;
    }

    .p-togglebutton-icon {
        color: dt('togglebutton.icon.color');
    }

    .p-togglebutton:not(:disabled):not(.p-togglebutton-checked):hover .p-togglebutton-icon {
        color: dt('togglebutton.icon.hover.color');
    }

    .p-togglebutton.p-togglebutton-checked .p-togglebutton-icon {
        color: dt('togglebutton.icon.checked.color');
    }

    .p-togglebutton:disabled .p-togglebutton-icon {
        color: dt('togglebutton.icon.disabled.color');
    }

    .p-togglebutton-sm {
        padding: dt('togglebutton.sm.padding');
        font-size: dt('togglebutton.sm.font.size');
    }

    .p-togglebutton-sm .p-togglebutton-content {
        padding: dt('togglebutton.content.sm.padding');
    }

    .p-togglebutton-lg {
        padding: dt('togglebutton.lg.padding');
        font-size: dt('togglebutton.lg.font.size');
    }

    .p-togglebutton-lg .p-togglebutton-content {
        padding: dt('togglebutton.content.lg.padding');
    }

    .p-togglebutton-fluid {
        width: 100%;
    }


    /* For ngx-prime (iconPos) */
    .p-togglebutton-icon-right {
        order: 1;
    }

    .p-togglebutton.ng-invalid.ng-dirty {
        border-color: dt('togglebutton.invalid.border.color');
    }
`;var pe=t=>typeof t.checked==`function`?t.checked():t.checked;var be={root:({instance:t})=>[`p-togglebutton p-component`,{"p-togglebutton-checked":pe(t),"p-invalid":t.invalid(),"p-disabled":t.$disabled(),"p-togglebutton-sm p-inputfield-sm":t.size()===`small`,"p-togglebutton-lg p-inputfield-lg":t.size()===`large`,"p-togglebutton-fluid":t.fluid()}],content:`p-togglebutton-content`,icon:`p-togglebutton-icon`,iconLeft:`p-togglebutton-icon-left`,iconRight:`p-togglebutton-icon-right`,label:`p-togglebutton-label`};var oe=(()=>{class t extends Rr{name=`togglebutton`;style=ce;classes=be;static ɵfac=(()=>{let n;return function(p){return(n||(n=Sh(t)))(p||t)}})();static ɵprov=P({token:t,factory:t.ɵfac})}return t})();var ie=new T(`TOGGLEBUTTON_INSTANCE`);var fe={provide:re,useExisting:Ki(()=>ae),multi:!0};var ae=(()=>{class t extends c{componentName=`ToggleButton`;nbsp=`\xA0`;$pcToggleButton=g(ie,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=g(q,{self:!0});onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms([`host`,`root`]))}constructor(){super(),AB()&&console.warn("`<p-togglebutton>` is deprecated and will be removed in a future major version. Use a native `<button pToggleButton>` instead.")}onKeyDown(n){switch(n.code){case`Enter`:this.toggle(n),n.preventDefault();break;case`Space`:this.toggle(n),n.preventDefault()}}toggle(n){!this.$disabled()&&!(this.allowEmpty()===!1&&this.checked)&&(this.checked=!this.checked,this.writeModelValue(this.checked),this.onModelChange(this.checked),this.onModelTouched(),this.onChange.emit({originalEvent:n,checked:this.checked}),this.cd.markForCheck())}onLabel=Yt(`Yes`);offLabel=Yt(`No`);onIcon=Yt();offIcon=Yt();ariaLabel=Yt();ariaLabelledBy=Yt();styleClass=Yt();inputId=Yt();tabindex=Yt(0,{transform:ZT});iconPos=Yt(`left`);autofocus=Yt(void 0,{transform:YT});size=Yt();allowEmpty=Yt();fluid=Yt(void 0,{transform:YT});onChange=EB();iconTemplate=bB(`icon`,{descendants:!1});contentTemplate=bB(`content`,{descendants:!1});templates=wB(A2);checked=!1;onInit(){(this.checked===null||this.checked===void 0)&&(this.checked=!1)}_componentStyle=g(oe);onBlur(){this.onModelTouched()}get hasOnLabel(){return this.onLabel()&&this.onLabel().length>0}get hasOffLabel(){return this.offLabel()&&this.offLabel().length>0}get active(){return this.checked===!0}_iconTemplate;_contentTemplate;onAfterContentInit(){this.templates().forEach(n=>{switch(n.getType()){case`icon`:this._iconTemplate=n.template;break;case`content`:this._contentTemplate=n.template;break;default:this._contentTemplate=n.template}})}writeControlValue(n,l){this.checked=n,l(n),this.cd.markForCheck()}get dataP(){return this.cn({checked:this.active,invalid:this.invalid(),[this.size()]:this.size()})}static ɵfac=function(l){return new(l||t)};static ɵcmp=(function(){let n=[`icon`],l=[`content`],p=o=>({$implicit:o});function le(o,a){o&1&&Fm(0)}function de(o,a){if(o&1&&Rm(0,`span`,0),o&2){let e=ES(3);$S(e.cn(e.cx(`icon`),e.checked?e.onIcon():e.offIcon(),e.iconPos()===`left`?e.cx(`iconLeft`):e.cx(`iconRight`))),Om(`pBind`,e.ptm(`icon`))}}function re(o,a){if(o&1&&aS(0,de,1,3,`span`,2),o&2){let e=ES(2);lS(e.onIcon()||e.offIcon()?0:-1)}}function se(o,a){o&1&&Fm(0)}function ue(o,a){if(o&1&&Tm(0,se,1,0,`ng-container`,1),o&2){let e=ES(2);Om(`ngTemplateOutlet`,e.iconTemplate()||e._iconTemplate)(`ngTemplateOutletContext`,sT(2,p,e.checked))}}function ge(o,a){if(o&1&&(aS(0,re,1,1)(1,ue,1,4,`ng-container`),Zs(2,`span`,0),QS(3),Fu()),o&2){let e=ES();lS(e.iconTemplate()?1:0),tb(2),$S(e.cx(`label`)),Om(`pBind`,e.ptm(`label`)),tb(),ry(e.checked?e.hasOnLabel?e.onLabel():e.nbsp:e.hasOffLabel?e.offLabel():e.nbsp)}}return ca({type:t,selectors:[[`p-toggleButton`],[`p-togglebutton`],[`p-toggle-button`]],contentQueries:function(a,e,r){a&1&&Hm(r,e.iconTemplate,n,4)(r,e.contentTemplate,l,4)(r,e.templates,A2,4),a&2&&SS(3)},hostVars:13,hostBindings:function(a,e){a&1&&jm(`keydown`,function(y){return e.onKeyDown(y)})(`click`,function(y){return e.toggle(y)}),a&2&&(xm(`aria-labelledby`,e.ariaLabelledBy())(`aria-label`,e.ariaLabel())(`aria-pressed`,e.checked?`true`:`false`)(`aria-disabled`,e.$disabled()||null)(`aria-invalid`,e.invalid()||null)(`role`,`button`)(`tabindex`,e.tabindex()!==void 0?e.tabindex():e.$disabled()?-1:0)(`data-pc-name`,`togglebutton`)(`data-p-checked`,e.active)(`data-p-disabled`,e.$disabled())(`data-p`,e.dataP),$S(e.cn(e.cx(`root`),e.styleClass())))},inputs:{onLabel:[1,`onLabel`],offLabel:[1,`offLabel`],onIcon:[1,`onIcon`],offIcon:[1,`offIcon`],ariaLabel:[1,`ariaLabel`],ariaLabelledBy:[1,`ariaLabelledBy`],styleClass:[1,`styleClass`],inputId:[1,`inputId`],tabindex:[1,`tabindex`],iconPos:[1,`iconPos`],autofocus:[1,`autofocus`],size:[1,`size`],allowEmpty:[1,`allowEmpty`],fluid:[1,`fluid`]},outputs:{onChange:`onChange`},features:[Hu([fe,oe,{provide:ie,useExisting:t},{provide:hM,useExisting:t}]),Vw([X,q]),wm],decls:3,vars:9,consts:[[3,`pBind`],[4,`ngTemplateOutlet`,`ngTemplateOutletContext`],[3,`class`,`pBind`]],template:function(a,e){a&1&&(Zs(0,`span`,0),Tm(1,le,1,0,`ng-container`,1),aS(2,ge,4,5),Fu()),a&2&&($S(e.cx(`content`)),Om(`pBind`,e.ptm(`content`)),xm(`data-p`,e.dataP),tb(),Om(`ngTemplateOutlet`,e.contentTemplate()||e._contentTemplate)(`ngTemplateOutletContext`,sT(7,p,e.checked)),tb(),lS(e.contentTemplate()?-1:2))},dependencies:[nd,y_,x2,F,q],encapsulation:2})})()}return t})();var Ve=(()=>{class t{static ɵfac=function(l){return new(l||t)};static ɵmod=$o({type:t});static ɵinj=Xn({imports:[ae,x2,x2]})}return t})();export{ae as n,Ve as t};