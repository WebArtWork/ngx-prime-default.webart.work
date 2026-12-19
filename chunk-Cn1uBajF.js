import{Bt as A2,Ca as wB,Da as x2,Ea as wm,Ht as AU,In as N2,Ir as Xn,Kr as Zs,Lt as $o,Mn as M2,Pt as $S,Qr as aS,Si as g,Ta as wS,Tr as VS,Un as Om,Vr as Yt,Wn as P,Yn as QS,Yt as Bm,ai as bS,bi as fd,cr as Sh,ct as F,da as tb,gn as Hu,hn as Hm,ii as bB,in as ES,ja as y_,kr as Vw,li as ca,ln as Fm,lt as q,mi as da,mr as Tm,nr as Rr,or as SS,qi as nd,sa as se,un as Fu,ur as T,wi as hM,xr as Ut,yi as fa,zi as lS,zt as $u}from"./main-LIKQR2UW.js";var Ce=`
    
    .p-card {
        background: dt('card.background');
        color: dt('card.color');
        box-shadow: dt('card.shadow');
        border-radius: dt('card.border.radius');
        display: flex;
        flex-direction: column;
    }

    .p-card-caption {
        display: flex;
        flex-direction: column;
        gap: dt('card.caption.gap');
    }

    .p-card-body {
        padding: dt('card.body.padding');
        display: flex;
        flex-direction: column;
        gap: dt('card.body.gap');
    }

    .p-card-title {
        font-size: dt('card.title.font.size');
        font-weight: dt('card.title.font.weight');
    }

    .p-card-subtitle {
        color: dt('card.subtitle.color');
    }


    .p-card {
        display: block;
    }
`;var be={root:`p-card p-component`,header:`p-card-header`,body:`p-card-body`,caption:`p-card-caption`,title:`p-card-title`,subtitle:`p-card-subtitle`,content:`p-card-content`,footer:`p-card-footer`};var ae=(()=>{class a extends Rr{name=`card`;style=Ce;classes=be;static ɵfac=(()=>{let n;return function(D){return(n||(n=Sh(a)))(D||a)}})();static ɵprov=P({token:a,factory:a.ɵfac})}return a})();var ie=new T(`CARD_INSTANCE`);var ve=(()=>{class a extends AU{componentName=`Card`;$pcCard=g(ie,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=g(q,{self:!0});_componentStyle=g(ae);onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms([`host`,`root`]))}header=Yt();subheader=Yt();style=Yt();styleClass=Yt();headerFacet=bB(M2);footerFacet=bB(N2);headerTemplate;titleTemplate;subtitleTemplate;contentTemplate=bB(`content`,{descendants:!1});footerTemplate;_headerTemplate;_titleTemplate;_subtitleTemplate;_contentTemplate;_footerTemplate;_style=se(null);constructor(){super(),Ut(()=>{let n=this.style();fd(this._style(),n)||(this._style.set(n),this.el?.nativeElement&&n&&Object.keys(n).forEach(r=>{this.el.nativeElement.style[r]=n[r]}))})}getBlockableElement(){return this.el.nativeElement}templates=wB(A2);onAfterContentInit(){this.templates().forEach(n=>{switch(n.getType()){case`header`:this._headerTemplate=n.template;break;case`title`:this._titleTemplate=n.template;break;case`subtitle`:this._subtitleTemplate=n.template;break;case`content`:this._contentTemplate=n.template;break;case`footer`:this._footerTemplate=n.template;break;default:this._contentTemplate=n.template}})}static ɵfac=function(r){return new(r||a)};static ɵcmp=(function(){let n=[`content`],r=[`header`],D=[`title`],oe=[`subtitle`],le=[`footer`],re=[`*`,[[`p-header`]],[[`p-footer`]]],de=[`*`,`p-header`,`p-footer`];function se(t,i){t&1&&Fm(0)}function pe(t,i){if(t&1&&(Zs(0,`div`,1),fa(1,1),Tm(2,se,1,0,`ng-container`,2),Fu()),t&2){let e=ES();$S(e.cx(`header`)),Om(`pBind`,e.ptm(`header`)),tb(2),Om(`ngTemplateOutlet`,e.headerTemplate||e._headerTemplate)}}function ce(t,i){if(t&1&&QS(0),t&2){let e=ES(2);$u(` `,e.header(),` `)}}function me(t,i){t&1&&Fm(0)}function ue(t,i){if(t&1&&(Zs(0,`div`,1),aS(1,ce,1,1),Tm(2,me,1,0,`ng-container`,2),Fu()),t&2){let e=ES();$S(e.cx(`title`)),Om(`pBind`,e.ptm(`title`)),tb(),lS(e.header()&&!e._titleTemplate&&!e.titleTemplate?1:-1),tb(),Om(`ngTemplateOutlet`,e.titleTemplate||e._titleTemplate)}}function fe(t,i){if(t&1&&QS(0),t&2){let e=ES(2);$u(` `,e.subheader(),` `)}}function ge(t,i){t&1&&Fm(0)}function he(t,i){if(t&1&&(Zs(0,`div`,1),aS(1,fe,1,1),Tm(2,ge,1,0,`ng-container`,2),Fu()),t&2){let e=ES();$S(e.cx(`subtitle`)),Om(`pBind`,e.ptm(`subtitle`)),tb(),lS(e.subheader()&&!e._subtitleTemplate&&!e.subtitleTemplate?1:-1),tb(),Om(`ngTemplateOutlet`,e.subtitleTemplate||e._subtitleTemplate)}}function Te(t,i){t&1&&Fm(0)}function _e(t,i){t&1&&Fm(0)}function ye(t,i){if(t&1&&(Zs(0,`div`,1),fa(1,2),Tm(2,_e,1,0,`ng-container`,2),Fu()),t&2){let e=ES();$S(e.cx(`footer`)),Om(`pBind`,e.ptm(`footer`)),tb(2),Om(`ngTemplateOutlet`,e.footerTemplate||e._footerTemplate)}}return ca({type:a,selectors:[[`p-card`]],contentQueries:function(i,e,d){if(i&1&&(Hm(d,e.headerFacet,M2,5)(d,e.footerFacet,N2,5)(d,e.contentTemplate,n,4)(d,e.templates,A2,4),Bm(d,r,4)(d,D,4)(d,oe,4)(d,le,4)),i&2){SS(4);let s;bS(s=wS())&&(e.headerTemplate=s.first),bS(s=wS())&&(e.titleTemplate=s.first),bS(s=wS())&&(e.subtitleTemplate=s.first),bS(s=wS())&&(e.footerTemplate=s.first)}},hostVars:4,hostBindings:function(i,e){i&2&&(VS(e._style()),$S(e.cn(e.cx(`root`),e.styleClass())))},inputs:{header:[1,`header`],subheader:[1,`subheader`],style:[1,`style`],styleClass:[1,`styleClass`]},features:[Hu([ae,{provide:ie,useExisting:a},{provide:hM,useExisting:a}]),Vw([q]),wm],ngContentSelectors:de,decls:8,vars:11,consts:[[3,`pBind`,`class`],[3,`pBind`],[4,`ngTemplateOutlet`]],template:function(i,e){i&1&&(da(re),aS(0,pe,3,4,`div`,0),Zs(1,`div`,1),aS(2,ue,3,5,`div`,0),aS(3,he,3,5,`div`,0),Zs(4,`div`,1),fa(5),Tm(6,Te,1,0,`ng-container`,2),Fu(),aS(7,ye,3,4,`div`,0),Fu()),i&2&&(lS(e.headerFacet()||e.headerTemplate||e._headerTemplate?0:-1),tb(),$S(e.cx(`body`)),Om(`pBind`,e.ptm(`body`)),tb(),lS(e.header()||e.titleTemplate||e._titleTemplate?2:-1),tb(),lS(e.subheader()||e.subtitleTemplate||e._subtitleTemplate?3:-1),tb(),$S(e.cx(`content`)),Om(`pBind`,e.ptm(`content`)),tb(2),Om(`ngTemplateOutlet`,e.contentTemplate()||e._contentTemplate),tb(),lS(e.footerFacet()||e.footerTemplate||e._footerTemplate?7:-1))},dependencies:[nd,y_,x2,F,q],encapsulation:2})})()}return a})();var Je=(()=>{class a{static ɵfac=function(r){return new(r||a)};static ɵmod=$o({type:a});static ɵinj=Xn({imports:[ve,x2,F,x2,F]})}return a})();export{ve as n,Je as t};