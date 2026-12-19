import{n as ae}from"./chunk-CUDVgiYM.js";import{$i as pa,$r as aT,A as ln,Aa as xm,Bt as A2,Ca as wB,Da as x2,Dr as Vb,Ea as wm,En as Ki,Ft as $b,Ir as Xn,Kr as Zs,Lt as $o,Mi as jm,Nr as Wf,O as hn,Pt as $S,Qr as aS,Qt as CT,Si as g,T as Tt,Ta as wS,Un as Om,Ur as ZT,Vr as Yt,Vt as AB,Wn as P,Xi as pS,Yt as Bm,_i as fS,ai as bS,bi as fd,cr as Sh,ct as F,da as tb,gn as Hu,hn as Hm,in as ES,j as re,ja as y_,kr as Vw,li as ca,ln as Fm,lt as q,mr as Tm,nn as DS,nr as Rr,oi as ba,or as SS,qi as nd,rn as EB,un as Fu,ur as T,wi as hM,y as c,yr as Uf,zi as lS,zr as YT}from"./main-LIKQR2UW.js";var Oe=`
    
    .p-selectbutton {
        display: inline-flex;
        user-select: none;
        vertical-align: bottom;
        outline-color: transparent;
        border-radius: dt('selectbutton.border.radius');
    }

    .p-selectbutton .p-togglebutton {
        border-radius: 0;
        border-width: 1px 1px 1px 0;
    }

    .p-selectbutton .p-togglebutton:focus-visible {
        position: relative;
        z-index: 1;
    }

    .p-selectbutton .p-togglebutton:first-child {
        border-inline-start-width: 1px;
        border-start-start-radius: dt('selectbutton.border.radius');
        border-end-start-radius: dt('selectbutton.border.radius');
    }

    .p-selectbutton .p-togglebutton:last-child {
        border-start-end-radius: dt('selectbutton.border.radius');
        border-end-end-radius: dt('selectbutton.border.radius');
    }

    .p-selectbutton.p-invalid {
        outline: 1px solid dt('selectbutton.invalid.border.color');
        outline-offset: 0;
    }

    .p-selectbutton-fluid {
        width: 100%;
    }
    
    .p-selectbutton-fluid .p-togglebutton {
        flex: 1 1 0;
    }


    /* For ngx-prime */
    .p-selectbutton.ng-invalid.ng-dirty {
        outline: 1px solid dt('selectbutton.invalid.border.color');
        outline-offset: 0;
    }
`;var _e={root:({instance:i})=>[`p-selectbutton p-component`,{"p-invalid":i.invalid(),"p-disabled":i.$disabled(),"p-selectbutton-fluid":i.fluid()}]};var Be=(()=>{class i extends Rr{name=`selectbutton`;style=Oe;classes=_e;static ɵfac=(()=>{let e;return function(u){return(e||(e=Sh(i)))(u||i)}})();static ɵprov=P({token:i,factory:i.ɵfac})}return i})();var Se=new T(`SELECTBUTTON_INSTANCE`);var xe={provide:re,useExisting:Ki(()=>Ce),multi:!0};var Ce=(()=>{class i extends c{componentName=`SelectButton`;constructor(){super(),AB()&&console.warn("`<p-selectbutton>` is deprecated and will be removed in a future major version. Use the native `pSelectButton`/`pSelectButtonOption` directives instead.")}options=Yt();optionLabel=Yt();optionValue=Yt();optionDisabled=Yt();unselectable=Yt(!1,{transform:YT});tabindex=Yt(0,{transform:ZT});multiple=Yt(void 0,{transform:YT});allowEmpty=Yt(!0,{transform:YT});styleClass=Yt();ariaLabelledBy=Yt();ariaLabel=Yt();dataKey=Yt();autofocus=Yt(void 0,{transform:YT});size=Yt();fluid=Yt(void 0,{transform:YT});onOptionClick=EB();onChange=EB();itemTemplate;_itemTemplate;role=pa(()=>this.multiple()?`group`:`radiogroup`);get equalityKey(){return this.optionValue()?null:this.dataKey()}value;focusedIndex=0;_componentStyle=g(Be);$pcSelectButton=g(Se,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=g(q,{self:!0});onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms([`host`,`root`]))}getAllowEmpty(){return this.unselectable()?!1:this.multiple()?this.allowEmpty()||this.value?.length!==1:this.allowEmpty()}getOptionLabel(e){let t=this.optionLabel();return t?ba(e,t):e.label!=null?e.label:e}getOptionValue(e){let t=this.optionValue();return t?ba(e,t):this.optionLabel()||e.value===void 0?e:e.value}isOptionDisabled(e){let t=this.optionDisabled();return t?ba(e,t):e.disabled!==void 0?e.disabled:!1}onOptionSelect(e,t,u){if(this.$disabled()||this.isOptionDisabled(t))return;let s=this.isSelected(t);if(s&&this.unselectable())return;let d=this.getOptionValue(t),p;if(this.multiple())s?p=this.value.filter(D=>!fd(D,d,this.equalityKey||void 0)):p=this.value?[...this.value,d]:[d];else{if(s&&!this.allowEmpty())return;p=s?null:d}this.focusedIndex=u,this.value=p,this.writeModelValue(this.value),this.onModelChange(this.value),this.onChange.emit({originalEvent:e,value:this.value}),this.onOptionClick.emit({originalEvent:e,option:t,index:u})}changeTabIndexes(e,t){let u,s;for(let d=0;d<=this.el.nativeElement.children.length-1;d++)this.el.nativeElement.children[d].getAttribute(`tabindex`)===`0`&&(u={elem:this.el.nativeElement.children[d],index:d});t===`prev`?u.index===0?s=this.el.nativeElement.children.length-1:s=u.index-1:u.index===this.el.nativeElement.children.length-1?s=0:s=u.index+1,this.focusedIndex=s,this.el.nativeElement.children[s].focus()}onFocus(e,t){this.focusedIndex=t}onBlur(){this.onModelTouched()}removeOption(e){this.value=this.value.filter(t=>!fd(t,this.getOptionValue(e),this.dataKey()))}isSelected(e){let t=!1,u=this.getOptionValue(e);if(this.multiple()){if(this.value&&Array.isArray(this.value)){for(let s of this.value)if(fd(s,u,this.dataKey())){t=!0;break}}}else t=fd(this.getOptionValue(e),this.value,this.equalityKey||void 0);return t}templates=wB(A2);onAfterContentInit(){this.templates().forEach(e=>{e.getType()===`item`&&(this._itemTemplate=e.template)})}writeControlValue(e,t){this.value=e,t(this.value),this.cd.markForCheck()}get dataP(){return this.cn({invalid:this.invalid()})}static ɵfac=function(t){return new(t||i)};static ɵcmp=(function(){let e=[`item`],t=(r,l)=>({$implicit:r,index:l});function u(r,l){return this.getOptionLabel(l)}function s(r,l){r&1&&Fm(0)}function d(r,l){if(r&1&&Tm(0,s,1,0,`ng-container`,3),r&2){let a=ES(2),n=a.$implicit,c=a.$index,g=ES();Om(`ngTemplateOutlet`,g.itemTemplate||g._itemTemplate)(`ngTemplateOutletContext`,aT(2,t,n,c))}}function p(r,l){r&1&&Tm(0,d,1,5,`ng-template`,null,0,CT)}function D(r,l){if(r&1){let a=DS();Zs(0,`p-togglebutton`,2),Vb(),jm(`onChange`,function(c){let g=Uf(a),Le=g.$implicit,Me=g.$index,Ee=ES();return Wf(Ee.onOptionSelect(c,Le,Me))}),aS(1,p,2,0),Fu()}if(r&2){let a=l.$implicit,n=ES();Om(`autofocus`,n.autofocus())(`styleClass`,n.styleClass())(`ngModel`,n.isSelected(a))(`onLabel`,n.getOptionLabel(a))(`offLabel`,n.getOptionLabel(a))(`disabled`,n.$disabled()||n.isOptionDisabled(a))(`allowEmpty`,n.getAllowEmpty())(`size`,n.size())(`fluid`,n.fluid())(`pt`,n.ptm(`pcToggleButton`))(`unstyled`,n.unstyled()),$b(),tb(),lS(n.itemTemplate||n._itemTemplate?1:-1)}}return ca({type:i,selectors:[[`p-selectButton`],[`p-selectbutton`],[`p-select-button`]],contentQueries:function(l,a,n){if(l&1&&(Hm(n,a.templates,A2,4),Bm(n,e,4)),l&2){SS();let c;bS(c=wS())&&(a.itemTemplate=c.first)}},hostVars:6,hostBindings:function(l,a){l&2&&(xm(`role`,a.role())(`aria-label`,a.ariaLabel()||null)(`aria-labelledby`,a.ariaLabelledBy()||null)(`data-p`,a.dataP),$S(a.cx(`root`)))},inputs:{options:[1,`options`],optionLabel:[1,`optionLabel`],optionValue:[1,`optionValue`],optionDisabled:[1,`optionDisabled`],unselectable:[1,`unselectable`],tabindex:[1,`tabindex`],multiple:[1,`multiple`],allowEmpty:[1,`allowEmpty`],styleClass:[1,`styleClass`],ariaLabelledBy:[1,`ariaLabelledBy`],ariaLabel:[1,`ariaLabel`],dataKey:[1,`dataKey`],autofocus:[1,`autofocus`],size:[1,`size`],fluid:[1,`fluid`]},outputs:{onOptionClick:`onOptionClick`,onChange:`onChange`},features:[Hu([xe,Be,{provide:Se,useExisting:i},{provide:hM,useExisting:i}]),Vw([q]),wm],decls:2,vars:0,consts:[[`content`,``],[3,`autofocus`,`styleClass`,`ngModel`,`onLabel`,`offLabel`,`disabled`,`allowEmpty`,`size`,`fluid`,`pt`,`unstyled`],[3,`onChange`,`autofocus`,`styleClass`,`ngModel`,`onLabel`,`offLabel`,`disabled`,`allowEmpty`,`size`,`fluid`,`pt`,`unstyled`],[4,`ngTemplateOutlet`,`ngTemplateOutletContext`]],template:function(l,a){l&1&&fS(0,D,2,12,`p-togglebutton`,1,u,!0),l&2&&pS(a.options())},dependencies:[ae,hn,ln,Tt,nd,y_,x2,F],encapsulation:2})})()}return i})();var ut=(()=>{class i{static ɵfac=function(t){return new(t||i)};static ɵmod=$o({type:i});static ɵinj=Xn({imports:[Ce,x2,x2]})}return i})();export{ut as n,Ce as t};