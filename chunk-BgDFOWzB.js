import{Aa as xm,Bt as A2,Ca as wB,Da as x2,Ea as wm,Ht as AU,Ir as Xn,Kr as Zs,Lt as $o,Pt as $S,Qi as p_,Qr as aS,Si as g,Ta as wS,Un as Om,Vr as Yt,Wn as P,Yn as QS,Yt as Bm,aa as ry,ai as bS,cr as Sh,da as tb,gn as Hu,hn as Hm,in as ES,ja as y_,kr as Vw,li as ca,lt as q,mi as da,mr as Tm,nr as Rr,or as SS,qi as nd,tr as Rm,un as Fu,ur as T,wi as hM,yi as fa,zi as lS,zr as YT}from"./main-LIKQR2UW.js";var X=`
    .p-tag {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        background: dt('tag.primary.background');
        color: dt('tag.primary.color');
        font-size: dt('tag.font.size');
        font-weight: dt('tag.font.weight');
        padding: dt('tag.padding');
        border-radius: dt('tag.border.radius');
        gap: dt('tag.gap');
    }

    .p-tag-icon {
        font-size: dt('tag.icon.size');
        width: dt('tag.icon.size');
        height: dt('tag.icon.size');
    }

    .p-tag-rounded {
        border-radius: dt('tag.rounded.border.radius');
    }

    .p-tag-success {
        background: dt('tag.success.background');
        color: dt('tag.success.color');
    }

    .p-tag-info {
        background: dt('tag.info.background');
        color: dt('tag.info.color');
    }

    .p-tag-warn {
        background: dt('tag.warn.background');
        color: dt('tag.warn.color');
    }

    .p-tag-danger {
        background: dt('tag.danger.background');
        color: dt('tag.danger.color');
    }

    .p-tag-secondary {
        background: dt('tag.secondary.background');
        color: dt('tag.secondary.color');
    }

    .p-tag-contrast {
        background: dt('tag.contrast.background');
        color: dt('tag.contrast.color');
    }
`;var ie={root:({instance:e})=>[`p-tag p-component`,{"p-tag-info":e.severity===`info`,"p-tag-success":e.severity===`success`,"p-tag-warn":e.severity===`warn`,"p-tag-danger":e.severity===`danger`,"p-tag-secondary":e.severity===`secondary`,"p-tag-contrast":e.severity===`contrast`,"p-tag-rounded":e.rounded}],icon:`p-tag-icon`,label:`p-tag-label`};var Y=(()=>{class e extends Rr{name=`tag`;style=X;classes=ie;static ɵfac=(()=>{let i;return function(d){return(i||(i=Sh(e)))(d||e)}})();static ɵprov=P({token:e,factory:e.ɵfac})}return e})();var Z=new T(`TAG_INSTANCE`);var oe=(()=>{class e extends AU{componentName=`Tag`;$pcTag=g(Z,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=g(q,{self:!0});onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms([`host`,`root`]))}styleClass=Yt();severity=Yt();value=Yt();icon=Yt();rounded=Yt(!1,{transform:YT});iconTemplate;templates=wB(A2);_iconTemplate;_componentStyle=g(Y);onAfterContentInit(){this.templates()?.forEach(i=>{i.getType()===`icon`&&(this._iconTemplate=i.template)})}get dataP(){return this.cn({rounded:this.rounded(),[this.severity()]:this.severity()})}static ɵfac=(()=>{let i;return function(d){return(i||(i=Sh(e)))(d||e)}})();static ɵcmp=(function(){let i=[`icon`],s=[`*`];function d(n,a){if(n&1&&Rm(0,`span`,3),n&2){let t=ES(2);$S(t.cx(`icon`)),Om(`ngClass`,t.icon())(`pBind`,t.ptm(`icon`))}}function ee(n,a){if(n&1&&aS(0,d,1,4,`span`,2),n&2){let t=ES();lS(t.icon()?0:-1)}}function te(n,a){}function ne(n,a){n&1&&Tm(0,te,0,0,`ng-template`)}function ae(n,a){if(n&1&&(Zs(0,`span`,4),Tm(1,ne,1,0,null,5),Fu()),n&2){let t=ES();$S(t.cx(`icon`)),Om(`pBind`,t.ptm(`icon`)),tb(),Om(`ngTemplateOutlet`,t.iconTemplate||t._iconTemplate)}}return ca({type:e,selectors:[[`p-tag`]],contentQueries:function(a,t,_){if(a&1&&(Hm(_,t.templates,A2,4),Bm(_,i,4)),a&2){SS();let M;bS(M=wS())&&(t.iconTemplate=M.first)}},hostVars:3,hostBindings:function(a,t){a&2&&(xm(`data-p`,t.dataP),$S(t.cn(t.cx(`root`),t.styleClass())))},inputs:{styleClass:[1,`styleClass`],severity:[1,`severity`],value:[1,`value`],icon:[1,`icon`],rounded:[1,`rounded`]},features:[Hu([Y,{provide:Z,useExisting:e},{provide:hM,useExisting:e}]),Vw([q]),wm],ngContentSelectors:s,decls:5,vars:6,consts:[[`aria-hidden`,`true`,3,`class`,`pBind`],[3,`pBind`],[`aria-hidden`,`true`,3,`class`,`ngClass`,`pBind`],[`aria-hidden`,`true`,3,`ngClass`,`pBind`],[`aria-hidden`,`true`,3,`pBind`],[4,`ngTemplateOutlet`]],template:function(a,t){a&1&&(da(),fa(0),aS(1,ee,1,1),aS(2,ae,2,4,`span`,0),Zs(3,`span`,1),QS(4),Fu()),a&2&&(tb(),lS(!t.iconTemplate&&!t._iconTemplate?1:-1),tb(),lS(t.iconTemplate||t._iconTemplate?2:-1),tb(),$S(t.cx(`label`)),Om(`pBind`,t.ptm(`label`)),tb(),ry(t.value()))},dependencies:[nd,p_,y_,x2,q],encapsulation:2})})()}return e})();var xe=(()=>{class e{static ɵfac=function(s){return new(s||e)};static ɵmod=$o({type:e});static ɵinj=Xn({imports:[oe,x2,x2]})}return e})();export{xe as n,oe as t};