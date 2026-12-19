import{t as I}from"./chunk-DKFnygQa.js";import{$i as pa,Aa as xm,Bn as O2,Bt as A2,Ca as wB,Da as x2,Ea as wm,Ht as AU,Ir as Xn,Kr as Zs,Lt as $o,Mi as jm,Nr as Wf,Pt as $S,Qi as p_,Qr as aS,Si as g,Ta as wS,Tr as VS,Un as Om,Vr as Yt,Wn as P,Yn as QS,Yt as Bm,aa as ry,ai as bS,cr as Sh,da as tb,gn as Hu,hn as Hm,ia as rp,in as ES,ja as y_,kr as Vw,li as ca,lt as q,mi as da,mr as Tm,nn as DS,nr as Rr,or as SS,qi as nd,rn as EB,tr as Rm,un as Fu,ur as T,wi as hM,yi as fa,yr as Uf,zi as lS,zr as YT}from"./main-LIKQR2UW.js";var se=`
    .p-chip {
        display: inline-flex;
        align-items: center;
        background: dt('chip.background');
        color: dt('chip.color');
        border-radius: dt('chip.border.radius');
        padding-block: dt('chip.padding.y');
        padding-inline: dt('chip.padding.x');
        gap: dt('chip.gap');
    }

    .p-chip-icon {
        color: dt('chip.icon.color');
        font-size: dt('chip.icon.size');
        width: dt('chip.icon.size');
        height: dt('chip.icon.size');
    }

    .p-chip-image {
        border-radius: 50%;
        width: dt('chip.image.width');
        height: dt('chip.image.height');
        margin-inline-start: calc(-1 * dt('chip.padding.y'));
    }

    .p-chip:has(.p-chip-remove-icon) {
        padding-inline-end: dt('chip.padding.y');
    }

    .p-chip:has(.p-chip-image) {
        padding-block-start: calc(dt('chip.padding.y') / 2);
        padding-block-end: calc(dt('chip.padding.y') / 2);
    }

    .p-chip-remove-icon {
        cursor: pointer;
        font-size: dt('chip.remove.icon.size');
        width: dt('chip.remove.icon.size');
        height: dt('chip.remove.icon.size');
        color: dt('chip.remove.icon.color');
        border-radius: 50%;
        transition:
            outline-color dt('chip.transition.duration'),
            box-shadow dt('chip.transition.duration');
        outline-color: transparent;
    }

    .p-chip-remove-icon:focus-visible {
        box-shadow: dt('chip.remove.icon.focus.ring.shadow');
        outline: dt('chip.remove.icon.focus.ring.width') dt('chip.remove.icon.focus.ring.style') dt('chip.remove.icon.focus.ring.color');
        outline-offset: dt('chip.remove.icon.focus.ring.offset');
    }
`;var ye={root:({instance:t})=>({display:!t.visible&&`none`})};var Ie={root:({instance:t})=>[`p-chip p-component`,{"p-disabled":t.disabled()}],image:`p-chip-image`,icon:`p-chip-icon`,label:`p-chip-label`,removeIcon:`p-chip-remove-icon`};var ce=(()=>{class t extends Rr{name=`chip`;style=se;classes=Ie;inlineStyles=ye;static ɵfac=(()=>{let n;return function(y){return(n||(n=Sh(t)))(y||t)}})();static ɵprov=P({token:t,factory:t.ɵfac})}return t})();var de=new T(`CHIP_INSTANCE`);var xe=(()=>{class t extends AU{componentName=`Chip`;$pcChip=g(de,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=g(q,{self:!0});onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms([`host`,`root`]))}label=Yt();icon=Yt();image=Yt();alt=Yt();styleClass=Yt();disabled=Yt(!1,{transform:YT});removable=Yt(!1,{transform:YT});removeIcon=Yt();onRemove=EB();onImageError=EB();visible=!0;get removeAriaLabel(){return this.config.getTranslation(O2.ARIA).removeLabel}chipProps=Yt();resolvedLabel=pa(()=>this.chipProps()?.label??this.label());resolvedIcon=pa(()=>this.chipProps()?.icon??this.icon());resolvedImage=pa(()=>this.chipProps()?.image??this.image());resolvedAlt=pa(()=>this.chipProps()?.alt??this.alt());resolvedStyleClass=pa(()=>this.chipProps()?.styleClass??this.styleClass());resolvedRemovable=pa(()=>this.chipProps()?.removable??this.removable());resolvedRemoveIcon=pa(()=>this.chipProps()?.removeIcon??this.removeIcon());_componentStyle=g(ce);removeIconTemplate;templates=wB(A2);_removeIconTemplate;onAfterContentInit(){this.templates().forEach(n=>{n.getType()===`removeicon`?this._removeIconTemplate=n.template:this._removeIconTemplate=n.template})}close(n){this.visible=!1,this.onRemove.emit(n)}onKeydown(n){n.key===`Enter`||n.key===`Backspace`?this.close(n):(n.key===` `||n.key===`Spacebar`)&&(n.preventDefault(),this.close(n))}imageError(n){this.onImageError.emit(n)}get dataP(){return this.cn({removable:this.resolvedRemovable()})}static ɵfac=(()=>{let n;return function(y){return(n||(n=Sh(t)))(y||t)}})();static ɵcmp=(function(){let n=[`removeicon`],b=[`*`];function y(i,o){if(i&1){let e=DS();Zs(0,`img`,2),jm(`error`,function(r){Uf(e);let l=ES();return Wf(l.imageError(r))}),Fu()}if(i&2){let e=ES();$S(e.cx(`image`)),Om(`pBind`,e.ptm(`image`))(`src`,e.resolvedImage())(`alt`,e.resolvedAlt())}}function pe(i,o){if(i&1&&Rm(0,`span`,4),i&2){let e=ES(2);$S(e.resolvedIcon()),Om(`pBind`,e.ptm(`icon`))(`ngClass`,e.cx(`icon`))}}function me(i,o){if(i&1&&aS(0,pe,1,4,`span`,3),i&2){let e=ES();lS(e.resolvedIcon()?0:-1)}}function ue(i,o){if(i&1&&(Zs(0,`div`,5),QS(1),Fu()),i&2){let e=ES();$S(e.cx(`label`)),Om(`pBind`,e.ptm(`label`)),tb(),ry(e.resolvedLabel())}}function ve(i,o){if(i&1){let e=DS();Zs(0,`span`,9),jm(`click`,function(r){Uf(e);let l=ES(3);return Wf(l.close(r))})(`keydown`,function(r){Uf(e);let l=ES(3);return Wf(l.onKeydown(r))}),Fu()}if(i&2){let e=ES(3);$S(e.resolvedRemoveIcon()),Om(`pBind`,e.ptm(`removeIcon`))(`ngClass`,e.cx(`removeIcon`)),xm(`tabindex`,e.disabled()?-1:0)(`aria-label`,e.removeAriaLabel)}}function ge(i,o){if(i&1){let e=DS();rp(),Zs(0,`svg`,10),jm(`click`,function(r){Uf(e);let l=ES(3);return Wf(l.close(r))})(`keydown`,function(r){Uf(e);let l=ES(3);return Wf(l.onKeydown(r))}),Fu()}if(i&2){let e=ES(3);$S(e.cx(`removeIcon`)),Om(`pBind`,e.ptm(`removeIcon`)),xm(`tabindex`,e.disabled()?-1:0)(`aria-label`,e.removeAriaLabel)}}function _e(i,o){if(i&1&&(aS(0,ve,1,6,`span`,7),aS(1,ge,1,5,`svg`,8)),i&2){let e=ES(2);lS(e.resolvedRemoveIcon()?0:-1),tb(),lS(e.resolvedRemoveIcon()?-1:1)}}function he(i,o){}function Ce(i,o){i&1&&Tm(0,he,0,0,`ng-template`)}function fe(i,o){if(i&1){let e=DS();Zs(0,`span`,11),jm(`click`,function(r){Uf(e);let l=ES(2);return Wf(l.close(r))})(`keydown`,function(r){Uf(e);let l=ES(2);return Wf(l.onKeydown(r))}),Tm(1,Ce,1,0,null,12),Fu()}if(i&2){let e=ES(2);$S(e.cx(`removeIcon`)),Om(`pBind`,e.ptm(`removeIcon`)),xm(`tabindex`,e.disabled()?-1:0)(`aria-label`,e.removeAriaLabel),tb(),Om(`ngTemplateOutlet`,e.removeIconTemplate||e._removeIconTemplate)}}function be(i,o){if(i&1&&(aS(0,_e,2,2),aS(1,fe,2,6,`span`,6)),i&2){let e=ES();lS(!e.removeIconTemplate&&!e._removeIconTemplate?0:-1),tb(),lS(e.removeIconTemplate||e._removeIconTemplate?1:-1)}}return ca({type:t,selectors:[[`p-chip`]],contentQueries:function(o,e,c){if(o&1&&(Hm(c,e.templates,A2,4),Bm(c,n,4)),o&2){SS();let r;bS(r=wS())&&(e.removeIconTemplate=r.first)}},hostVars:6,hostBindings:function(o,e){o&2&&(xm(`aria-label`,e.resolvedLabel())(`data-p`,e.dataP),VS(e.sx(`root`)),$S(e.cn(e.cx(`root`),e.resolvedStyleClass())))},inputs:{label:[1,`label`],icon:[1,`icon`],image:[1,`image`],alt:[1,`alt`],styleClass:[1,`styleClass`],disabled:[1,`disabled`],removable:[1,`removable`],removeIcon:[1,`removeIcon`],chipProps:[1,`chipProps`]},outputs:{onRemove:`onRemove`,onImageError:`onImageError`},features:[Hu([ce,{provide:de,useExisting:t},{provide:hM,useExisting:t}]),Vw([q]),wm],ngContentSelectors:b,decls:5,vars:3,consts:[[3,`pBind`,`class`,`src`,`alt`],[3,`pBind`,`class`],[3,`error`,`pBind`,`src`,`alt`],[3,`pBind`,`class`,`ngClass`],[3,`pBind`,`ngClass`],[3,`pBind`],[`role`,`button`,3,`pBind`,`class`],[`role`,`button`,3,`pBind`,`class`,`ngClass`],[`data-p-icon`,`times-circle`,`role`,`button`,3,`pBind`,`class`],[`role`,`button`,3,`click`,`keydown`,`pBind`,`ngClass`],[`data-p-icon`,`times-circle`,`role`,`button`,3,`click`,`keydown`,`pBind`],[`role`,`button`,3,`click`,`keydown`,`pBind`],[4,`ngTemplateOutlet`]],template:function(o,e){o&1&&(da(),fa(0),aS(1,y,1,5,`img`,0)(2,me,1,1),aS(3,ue,2,4,`div`,1),aS(4,be,2,2)),o&2&&(tb(),lS(e.resolvedImage()?1:2),tb(2),lS(e.resolvedLabel()?3:-1),tb(),lS(e.resolvedRemovable()?4:-1))},dependencies:[nd,p_,y_,I,x2,q],encapsulation:2})})()}return t})();var Qe=(()=>{class t{static ɵfac=function(b){return new(b||t)};static ɵmod=$o({type:t});static ɵinj=Xn({imports:[xe,x2,x2]})}return t})();export{xe as n,Qe as t};