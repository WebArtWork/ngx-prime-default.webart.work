import{Aa as xm,Da as x2,Ea as wm,Ht as AU,Ir as Xn,Kr as Zs,Lt as $o,Mi as jm,Nr as Wf,Pt as $S,Qi as p_,Qr as aS,Si as g,Un as Om,Vr as Yt,Wn as P,Yn as QS,aa as ry,cr as Sh,da as tb,gn as Hu,in as ES,kr as Vw,li as ca,lt as q,mi as da,nn as DS,nr as Rr,qi as nd,rn as EB,tr as Rm,un as Fu,ur as T,wi as hM,yi as fa,yr as Uf,zi as lS}from"./main-LIKQR2UW.js";var $=`
    .p-avatar {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: dt('avatar.width');
        height: dt('avatar.height');
        font-size: dt('avatar.font.size');
        background: dt('avatar.background');
        color: dt('avatar.color');
        border-radius: dt('avatar.border.radius');
    }

    .p-avatar-image {
        background: transparent;
    }

    .p-avatar-circle {
        border-radius: 50%;
    }

    .p-avatar-circle img {
        border-radius: 50%;
    }

    .p-avatar-icon {
        font-size: dt('avatar.icon.size');
        width: dt('avatar.icon.size');
        height: dt('avatar.icon.size');
    }

    .p-avatar img {
        width: 100%;
        height: 100%;
    }

    .p-avatar-lg {
        width: dt('avatar.lg.width');
        height: dt('avatar.lg.width');
        font-size: dt('avatar.lg.font.size');
    }

    .p-avatar-lg .p-avatar-icon {
        font-size: dt('avatar.lg.icon.size');
        width: dt('avatar.lg.icon.size');
        height: dt('avatar.lg.icon.size');
    }

    .p-avatar-xl {
        width: dt('avatar.xl.width');
        height: dt('avatar.xl.width');
        font-size: dt('avatar.xl.font.size');
    }

    .p-avatar-xl .p-avatar-icon {
        font-size: dt('avatar.xl.icon.size');
        width: dt('avatar.xl.icon.size');
        height: dt('avatar.xl.icon.size');
    }

    .p-avatar-group {
        display: flex;
        align-items: center;
    }

    .p-avatar-group .p-avatar + .p-avatar {
        margin-inline-start: dt('avatar.group.offset');
    }

    .p-avatar-group .p-avatar {
        border: 2px solid dt('avatar.group.border.color');
    }

    .p-avatar-group .p-avatar-lg + .p-avatar-lg {
        margin-inline-start: dt('avatar.lg.group.offset');
    }

    .p-avatar-group .p-avatar-xl + .p-avatar-xl {
        margin-inline-start: dt('avatar.xl.group.offset');
    }
`;var Y={root:({instance:e})=>[`p-avatar p-component`,{"p-avatar-image":e.image()!=null,"p-avatar-circle":e.shape()===`circle`,"p-avatar-lg":e.size()===`large`,"p-avatar-xl":e.size()===`xlarge`}],label:`p-avatar-label`,icon:`p-avatar-icon`};var G=(()=>{class e extends Rr{name=`avatar`;style=$;classes=Y;static ɵfac=(()=>{let i;return function(s){return(i||(i=Sh(e)))(s||e)}})();static ɵprov=P({token:e,factory:e.ɵfac})}return e})();var J=new T(`AVATAR_INSTANCE`);var Z=(()=>{class e extends AU{componentName=`Avatar`;$pcAvatar=g(J,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=g(q,{self:!0});onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms([`host`,`root`]))}label=Yt();icon=Yt();image=Yt();size=Yt(`normal`);shape=Yt(`square`);styleClass=Yt();ariaLabel=Yt();ariaLabelledBy=Yt();onImageError=EB();_componentStyle=g(G);imageError(i){this.onImageError.emit(i)}get dataP(){return this.cn({[this.shape()]:this.shape(),[this.size()]:this.size()})}static ɵfac=(()=>{let i;return function(s){return(i||(i=Sh(e)))(s||e)}})();static ɵcmp=(function(){let i=[`*`];function l(t,n){if(t&1&&(Zs(0,`span`,1),QS(1),Fu()),t&2){let a=ES();$S(a.cx(`label`)),Om(`pBind`,a.ptm(`label`)),xm(`data-p`,a.dataP),tb(),ry(a.label())}}function s(t,n){if(t&1&&Rm(0,`span`,3),t&2){let a=ES(2);$S(a.icon()),Om(`pBind`,a.ptm(`icon`))(`ngClass`,a.cx(`icon`)),xm(`data-p`,a.dataP)(`aria-hidden`,!0)}}function K(t,n){if(t&1){let a=DS();Zs(0,`img`,5),jm(`error`,function(W){Uf(a);let X=ES(3);return Wf(X.imageError(W))}),Fu()}if(t&2){let a=ES(3);Om(`pBind`,a.ptm(`image`))(`src`,a.image()),xm(`alt`,a.ariaLabel()??``)(`data-p`,a.dataP)}}function Q(t,n){if(t&1&&aS(0,K,1,4,`img`,4),t&2){let a=ES(2);lS(a.image()?0:-1)}}function U(t,n){if(t&1&&aS(0,s,1,6,`span`,2)(1,Q,1,1),t&2){let a=ES();lS(a.icon()?0:1)}}return ca({type:e,selectors:[[`p-avatar`]],hostVars:5,hostBindings:function(n,a){n&2&&(xm(`aria-label`,a.ariaLabel())(`aria-labelledby`,a.ariaLabelledBy())(`data-p`,a.dataP),$S(a.cn(a.cx(`root`),a.styleClass())))},inputs:{label:[1,`label`],icon:[1,`icon`],image:[1,`image`],size:[1,`size`],shape:[1,`shape`],styleClass:[1,`styleClass`],ariaLabel:[1,`ariaLabel`],ariaLabelledBy:[1,`ariaLabelledBy`]},outputs:{onImageError:`onImageError`},features:[Hu([G,{provide:J,useExisting:e},{provide:hM,useExisting:e}]),Vw([q]),wm],ngContentSelectors:i,decls:3,vars:1,consts:[[3,`pBind`,`class`],[3,`pBind`],[3,`pBind`,`class`,`ngClass`],[3,`pBind`,`ngClass`],[3,`pBind`,`src`],[3,`error`,`pBind`,`src`]],template:function(n,a){n&1&&(da(),fa(0),aS(1,l,2,5,`span`,0)(2,U,2,1)),n&2&&(tb(),lS(a.label()?1:2))},dependencies:[nd,p_,x2,q],encapsulation:2})})()}return e})();var ya=(()=>{class e{static ɵfac=function(l){return new(l||e)};static ɵmod=$o({type:e});static ɵinj=Xn({imports:[Z,x2,x2]})}return e})();export{ya as n,Z as t};