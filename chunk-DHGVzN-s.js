import{$i as pa,Aa as xm,Bt as A2,Ca as wB,Da as x2,Ea as wm,Ht as AU,Ir as Xn,Kr as Zs,Lt as $o,Mi as jm,Nr as Wf,Pt as $S,Qr as aS,Qt as CT,Si as g,Ta as wS,Un as Om,Vr as Yt,Wi as m_,Wn as P,Yn as QS,Yt as Bm,Zt as CB,aa as ry,ai as bS,br as Um,cr as Sh,ct as F,da as tb,en as D,gn as Hu,hn as Hm,ia as rp,ii as bB,in as ES,it,ja as y_,kr as Vw,li as ca,ln as Fm,lt as q,mi as da,mr as Tm,nn as DS,nr as Rr,or as SS,pr as TS,qi as nd,rn as EB,rt as at,ti as av,tr as Rm,un as Fu,ur as T,vn as IB,wi as hM,x as m,yi as fa,yr as Uf,zi as lS,zr as YT}from"./main-LIKQR2UW.js";import{t as V}from"./chunk-DoNqivF7.js";var Ce=`
    .p-fieldset {
        background: dt('fieldset.background');
        border: 1px solid dt('fieldset.border.color');
        border-radius: dt('fieldset.border.radius');
        color: dt('fieldset.color');
        padding: dt('fieldset.padding');
        margin: 0;
    }

    .p-fieldset-legend {
        background: dt('fieldset.legend.background');
        border-radius: dt('fieldset.legend.border.radius');
        border-width: dt('fieldset.legend.border.width');
        border-style: solid;
        border-color: dt('fieldset.legend.border.color');
        color: dt('fieldset.legend.color');
        padding: dt('fieldset.legend.padding');
        transition:
            background dt('fieldset.transition.duration'),
            color dt('fieldset.transition.duration'),
            outline-color dt('fieldset.transition.duration'),
            box-shadow dt('fieldset.transition.duration');
    }

    .p-fieldset-toggleable > .p-fieldset-legend {
        padding: 0;
    }

    .p-fieldset-toggle-button {
        cursor: pointer;
        user-select: none;
        overflow: hidden;
        position: relative;
        text-decoration: none;
        display: flex;
        gap: dt('fieldset.legend.gap');
        align-items: center;
        justify-content: center;
        padding: dt('fieldset.legend.padding');
        background: transparent;
        border: 0 none;
        border-radius: dt('fieldset.legend.border.radius');
        transition:
            background dt('fieldset.transition.duration'),
            color dt('fieldset.transition.duration'),
            outline-color dt('fieldset.transition.duration'),
            box-shadow dt('fieldset.transition.duration');
        outline-color: transparent;
    }

    .p-fieldset-legend-label {
        font-weight: dt('fieldset.legend.font.weight');
    }

    .p-fieldset-toggle-button:focus-visible {
        box-shadow: dt('fieldset.legend.focus.ring.shadow');
        outline: dt('fieldset.legend.focus.ring.width') dt('fieldset.legend.focus.ring.style') dt('fieldset.legend.focus.ring.color');
        outline-offset: dt('fieldset.legend.focus.ring.offset');
    }

    .p-fieldset-toggleable > .p-fieldset-legend:hover {
        color: dt('fieldset.legend.hover.color');
        background: dt('fieldset.legend.hover.background');
    }

    .p-fieldset-toggle-icon {
        color: dt('fieldset.toggle.icon.color');
        transition: color dt('fieldset.transition.duration');
    }

    .p-fieldset-toggleable > .p-fieldset-legend:hover .p-fieldset-toggle-icon {
        color: dt('fieldset.toggle.icon.hover.color');
    }

    .p-fieldset-content-container {
        display: grid;
        grid-template-rows: 1fr;
    }

    .p-fieldset-content-wrapper {
        min-height: 0;
    }

    .p-fieldset-content {
        padding: dt('fieldset.content.padding');
    }
`;var $e={root:({instance:i})=>[`p-fieldset p-component`,{"p-fieldset-toggleable":i.toggleable(),"p-fieldset-collapsed":i.collapsed()&&i.toggleable()}],legend:`p-fieldset-legend`,legendLabel:`p-fieldset-legend-label`,toggleButton:`p-fieldset-toggle-button`,toggleIcon:`p-fieldset-toggle-icon`,contentContainer:`p-fieldset-content-container`,contentWrapper:`p-fieldset-content-wrapper`,content:`p-fieldset-content`};var ye=(()=>{class i extends Rr{name=`fieldset`;style=Ce;classes=$e;static ɵfac=(()=>{let n;return function(f){return(n||(n=Sh(i)))(f||i)}})();static ɵprov=P({token:i,factory:i.ɵfac})}return i})();var xe=new T(`FIELDSET_INSTANCE`);var R=(()=>{class i extends AU{componentName=`Fieldset`;$pcFieldset=g(xe,{optional:!0,skipSelf:!0})??void 0;_componentStyle=g(ye);bindDirectiveInstance=g(q,{self:!0});onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptm(`host`))}get dataP(){return this.cn({toggleable:this.toggleable()})}legend=Yt();toggleable=Yt(!1,{transform:YT});style=Yt();styleClass=Yt();transitionOptions=Yt(`400ms cubic-bezier(0.86, 0, 0.07, 1)`);motionOptions=Yt(void 0);computedMotionOptions=pa(()=>D(D({},this.ptm(`motion`)),this.motionOptions()));onBeforeToggle=EB();onAfterToggle=EB();contentWrapperViewChild=CB.required(`contentWrapper`);_id=av(`pn_id_`);get id(){return this._id}get buttonAriaLabel(){return this.legend()}collapsed=IB(void 0);headerTemplate=bB(`header`,{descendants:!1});expandIconTemplate;collapseIconTemplate;contentTemplate=bB(`content`,{descendants:!1});toggle(n){this.onBeforeToggle.emit({originalEvent:n,collapsed:this.collapsed()}),this.collapsed()?this.expand():this.collapse(),n.preventDefault()}onKeyDown(n){(n.code===`Enter`||n.code===`Space`)&&(this.toggle(n),n.preventDefault())}expand(){this.collapsed.set(!1),this.updateTabIndex()}collapse(){this.collapsed.set(!0),this.updateTabIndex()}getBlockableElement(){return this.el.nativeElement.children[0]}updateTabIndex(){let n=this.contentWrapperViewChild();n&&n.nativeElement.querySelectorAll(`input, button, select, a, textarea, [tabindex]`).forEach(f=>{this.collapsed()?f.setAttribute(`tabindex`,`-1`):f.removeAttribute(`tabindex`)})}onToggleDone(n){this.onAfterToggle.emit({originalEvent:n,collapsed:this.collapsed()})}_headerTemplate;_expandIconTemplate;_collapseIconTemplate;_contentTemplate;templates=wB(A2);onAfterContentInit(){this.templates().forEach(n=>{switch(n.getType()){case`header`:this._headerTemplate=n.template;break;case`expandicon`:this._expandIconTemplate=n.template;break;case`collapseicon`:this._collapseIconTemplate=n.template;break;case`content`:this._contentTemplate=n.template}})}static ɵfac=(()=>{let n;return function(f){return(n||(n=Sh(i)))(f||i)}})();static ɵcmp=(function(){let n=[`header`],g=[`content`],f=[`expandicon`],Ie=[`collapseicon`],Me=[`contentWrapper`],Be=[`*`,[[`p-header`]],[[`p-header`]]],Se=[`*`,`p-header`,`p-header`];function Ee(t,o){if(t&1&&(rp(),Rm(0,`svg`,10)),t&2){let e=ES(3);$S(e.cx(`toggleIcon`)),Om(`pBind`,e.ptm(`toggleIcon`)),xm(`aria-hidden`,!0)}}function De(t,o){t&1&&Fm(0)}function Oe(t,o){if(t&1&&(Zs(0,`span`,3),Tm(1,De,1,0,`ng-container`,6),Fu()),t&2){let e=ES(3);$S(e.cx(`toggleIcon`)),Om(`pBind`,e.ptm(`toggleIcon`)),tb(),Om(`ngTemplateOutlet`,e.expandIconTemplate||e._expandIconTemplate)}}function we(t,o){if(t&1&&(aS(0,Ee,1,4,`svg`,8),aS(1,Oe,2,4,`span`,9)),t&2){let e=ES(2);lS(!e.expandIconTemplate&&!e._expandIconTemplate?0:-1),tb(),lS(e.expandIconTemplate||e._expandIconTemplate?1:-1)}}function Fe(t,o){if(t&1&&(rp(),Rm(0,`svg`,12)),t&2){let e=ES(3);$S(e.cx(`toggleIcon`)),Om(`pBind`,e.ptm(`toggleIcon`)),xm(`aria-hidden`,!0)}}function Ae(t,o){t&1&&Fm(0)}function Ne(t,o){if(t&1&&(Zs(0,`span`,3),Tm(1,Ae,1,0,`ng-container`,6),Fu()),t&2){let e=ES(3);$S(e.cx(`toggleIcon`)),Om(`pBind`,e.ptm(`toggleIcon`)),tb(),Om(`ngTemplateOutlet`,e.collapseIconTemplate||e._collapseIconTemplate)}}function ke(t,o){if(t&1&&(aS(0,Fe,1,4,`svg`,11),aS(1,Ne,2,4,`span`,9)),t&2){let e=ES(2);lS(!e.collapseIconTemplate&&!e._collapseIconTemplate?0:-1),tb(),lS(e.collapseIconTemplate||e._collapseIconTemplate?1:-1)}}function Le(t,o){t&1&&Fm(0)}function Ve(t,o){if(t&1){let e=DS();Zs(0,`button`,7),jm(`click`,function(p){Uf(e);let E=ES();return Wf(E.toggle(p))})(`keydown`,function(p){Uf(e);let E=ES();return Wf(E.onKeyDown(p))}),aS(1,we,2,2),aS(2,ke,2,2),Tm(3,Le,1,0,`ng-container`,6),Fu()}if(t&2){let e=ES(),m=TS(5);$S(e.cx(`toggleButton`)),Om(`pBind`,e.ptm(`toggleButton`)),xm(`id`,e.id+`_header`)(`aria-controls`,e.id+`_content`)(`aria-expanded`,!e.collapsed())(`aria-label`,e.buttonAriaLabel),tb(),lS(e.collapsed()?1:-1),tb(),lS(e.collapsed()?-1:2),tb(),Om(`ngTemplateOutlet`,m)}}function We(t,o){t&1&&Fm(0)}function qe(t,o){if(t&1&&(Zs(0,`span`,3),QS(1),Fu(),fa(2,1),Tm(3,We,1,0,`ng-container`,6)),t&2){let e=ES();$S(e.cx(`legendLabel`)),Om(`pBind`,e.ptm(`legendLabel`)),tb(),ry(e.legend()),tb(2),Om(`ngTemplateOutlet`,e.headerTemplate()||e._headerTemplate)}}function Pe(t,o){t&1&&Fm(0)}function je(t,o){if(t&1&&(Zs(0,`span`,3),QS(1),Fu(),fa(2,2),Tm(3,Pe,1,0,`ng-container`,6)),t&2){let e=ES();$S(e.cx(`legendLabel`)),Om(`pBind`,e.ptm(`legendLabel`)),tb(),ry(e.legend()),tb(2),Om(`ngTemplateOutlet`,e.headerTemplate()||e._headerTemplate)}}function Qe(t,o){t&1&&Fm(0)}return ca({type:i,selectors:[[`p-fieldset`]],contentQueries:function(o,e,m){if(o&1&&(Hm(m,e.headerTemplate,n,4)(m,e.contentTemplate,g,4)(m,e.templates,A2,4),Bm(m,f,4)(m,Ie,4)),o&2){SS(3);let p;bS(p=wS())&&(e.expandIconTemplate=p.first),bS(p=wS())&&(e.collapseIconTemplate=p.first)}},viewQuery:function(o,e){o&1&&Um(e.contentWrapperViewChild,Me,5),o&2&&SS()},inputs:{legend:[1,`legend`],toggleable:[1,`toggleable`],style:[1,`style`],styleClass:[1,`styleClass`],transitionOptions:[1,`transitionOptions`],motionOptions:[1,`motionOptions`],collapsed:[1,`collapsed`]},outputs:{onBeforeToggle:`onBeforeToggle`,onAfterToggle:`onAfterToggle`,collapsed:`collapsedChange`},features:[Hu([ye,{provide:xe,useExisting:i},{provide:hM,useExisting:i}]),Vw([q]),wm],ngContentSelectors:Se,decls:12,vars:27,consts:[[`legendContent`,``],[`contentWrapper`,``],[3,`ngStyle`,`pBind`],[3,`pBind`],[`tabindex`,`0`,`role`,`button`,3,`class`,`pBind`],[`pMotionName`,`p-collapsible`,`role`,`region`,3,`pMotionOnAfterEnter`,`pMotionOnAfterLeave`,`pBind`,`pMotion`,`pMotionOptions`,`id`],[4,`ngTemplateOutlet`],[`tabindex`,`0`,`role`,`button`,3,`click`,`keydown`,`pBind`],[`data-p-icon`,`plus`,3,`class`,`pBind`],[3,`class`,`pBind`],[`data-p-icon`,`plus`,3,`pBind`],[`data-p-icon`,`minus`,3,`class`,`pBind`],[`data-p-icon`,`minus`,3,`pBind`]],template:function(o,e){o&1&&(da(Be),Zs(0,`fieldset`,2)(1,`legend`,3),aS(2,Ve,4,10,`button`,4)(3,qe,4,5),Tm(4,je,4,5,`ng-template`,null,0,CT),Fu(),Zs(6,`div`,5),jm(`pMotionOnAfterEnter`,function(p){return e.onToggleDone(p)})(`pMotionOnAfterLeave`,function(p){return e.onToggleDone(p)}),Zs(7,`div`,3)(8,`div`,3,1),fa(10),Tm(11,Qe,1,0,`ng-container`,6),Fu()()()()),o&2&&($S(e.cn(e.cx(`root`),e.styleClass())),Om(`ngStyle`,e.style())(`pBind`,e.ptm(`root`)),xm(`id`,e.id)(`data-p`,e.dataP),tb(),$S(e.cx(`legend`)),Om(`pBind`,e.ptm(`legend`)),xm(`data-p`,e.dataP),tb(),lS(e.toggleable()?2:3),tb(4),$S(e.cx(`contentContainer`)),Om(`pBind`,e.ptm(`contentContainer`))(`pMotion`,!e.toggleable()||e.toggleable()&&!e.collapsed())(`pMotionOptions`,e.computedMotionOptions())(`id`,e.id+`_content`),xm(`aria-labelledby`,e.id+`_header`)(`aria-hidden`,e.collapsed())(`tabindex`,e.collapsed()?`-1`:void 0),tb(),$S(e.cx(`contentWrapper`)),Om(`pBind`,e.ptm(`contentWrapper`)),tb(),$S(e.cx(`content`)),Om(`pBind`,e.ptm(`content`)),tb(3),Om(`ngTemplateOutlet`,e.contentTemplate()||e._contentTemplate))},dependencies:[nd,y_,m_,m,V,x2,F,q,at,it],encapsulation:2})})()}return i})();var ve=(()=>{class i{static ɵfac=function(g){return new(g||i)};static ɵmod=$o({type:i});static ɵinj=Xn({imports:[R,x2,F,x2,F]})}return i})();var xt=(()=>{class i{static{this.ɵfac=function(g){return new(g||i)}}static{this.ɵcmp=ca({type:i,selectors:[[`uk-fieldset-demo`]],decls:20,vars:3,consts:[[1,`demo-page__title`],[1,`demo-section`],[1,`demo-section__title`],[`legend`,`Header`],[2,`margin`,`0`],[`legend`,`Toggleable`,3,`toggleable`],[`legend`,`Collapsed`,3,`toggleable`,`collapsed`]],template:function(g,f){g&1&&(Zs(0,`h1`,0),QS(1,`Fieldset`),Fu(),Zs(2,`section`,1)(3,`h2`,2),QS(4,`Basic`),Fu(),Zs(5,`p-fieldset`,3)(6,`p`,4),QS(7,` Content of the fieldset, can be any content such as text or other components. `),Fu()()(),Zs(8,`section`,1)(9,`h2`,2),QS(10,`Toggleable`),Fu(),Zs(11,`p-fieldset`,5)(12,`p`,4),QS(13,`Click the legend to collapse and expand the content.`),Fu()()(),Zs(14,`section`,1)(15,`h2`,2),QS(16,`Collapsed by default`),Fu(),Zs(17,`p-fieldset`,6)(18,`p`,4),QS(19,`Hidden content shown once expanded.`),Fu()()()),g&2&&(tb(11),Om(`toggleable`,!0),tb(6),Om(`toggleable`,!0)(`collapsed`,!0))},dependencies:[ve,R],encapsulation:2})}}return i})();export{xt as FieldsetDemo};