import{$i as pa,Aa as xm,B as Ht,Bt as A2,Ca as wB,Da as x2,Di as i2,Ea as wm,En as Ki,Ht as AU,Ii as k_,Ir as Xn,Kr as Zs,Lt as $o,Mi as jm,Nr as Wf,Oi as iT,Pt as $S,Qr as aS,Qt as CT,Si as g,Tr as VS,Un as Om,Vr as Yt,Wn as P,Yn as QS,aa as ry,ci as cT,cr as Sh,ct as F,da as tb,en as D,gn as Hu,hn as Hm,ii as bB,in as ES,ja as y_,kr as Vw,li as ca,ln as Fm,lt as q,mi as da,mr as Tm,mt as I,nn as DS,nr as Rr,nt as Re$1,or as SS,rt as at,sa as se,ti as av,tr as Rm,un as Fu,ur as T,vn as IB,wi as hM,xr as Ut,yi as fa,yr as Uf,z as Bn,zi as lS}from"./main-LIKQR2UW.js";var Ie=`
    .p-steplist {
        position: relative;
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin: 0;
        padding: 0;
        list-style-type: none;
        overflow-x: auto;
    }

    .p-step {
        position: relative;
        display: flex;
        flex: 1 1 auto;
        align-items: center;
        gap: dt('stepper.step.gap');
        padding: dt('stepper.step.padding');
    }

    .p-step:last-of-type {
        flex: initial;
    }

    .p-step-header {
        border: 0 none;
        display: inline-flex;
        align-items: center;
        text-decoration: none;
        cursor: pointer;
        transition:
            background dt('stepper.transition.duration'),
            color dt('stepper.transition.duration'),
            border-color dt('stepper.transition.duration'),
            outline-color dt('stepper.transition.duration'),
            box-shadow dt('stepper.transition.duration');
        border-radius: dt('stepper.step.header.border.radius');
        outline-color: transparent;
        background: transparent;
        padding: dt('stepper.step.header.padding');
        gap: dt('stepper.step.header.gap');
    }

    .p-step-header:focus-visible {
        box-shadow: dt('stepper.step.header.focus.ring.shadow');
        outline: dt('stepper.step.header.focus.ring.width') dt('stepper.step.header.focus.ring.style') dt('stepper.step.header.focus.ring.color');
        outline-offset: dt('stepper.step.header.focus.ring.offset');
    }

    .p-stepper.p-stepper-readonly .p-step {
        cursor: auto;
    }

    .p-step-title {
        display: block;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        max-width: 100%;
        color: dt('stepper.step.title.color');
        font-weight: dt('stepper.step.title.font.weight');
        transition:
            background dt('stepper.transition.duration'),
            color dt('stepper.transition.duration'),
            border-color dt('stepper.transition.duration'),
            box-shadow dt('stepper.transition.duration'),
            outline-color dt('stepper.transition.duration');
    }

    .p-step-number {
        display: flex;
        align-items: center;
        justify-content: center;
        color: dt('stepper.step.number.color');
        border: 2px solid dt('stepper.step.number.border.color');
        background: dt('stepper.step.number.background');
        min-width: dt('stepper.step.number.size');
        height: dt('stepper.step.number.size');
        line-height: dt('stepper.step.number.size');
        font-size: dt('stepper.step.number.font.size');
        z-index: 1;
        border-radius: dt('stepper.step.number.border.radius');
        position: relative;
        font-weight: dt('stepper.step.number.font.weight');
    }

    .p-step-number::after {
        content: ' ';
        position: absolute;
        width: 100%;
        height: 100%;
        border-radius: dt('stepper.step.number.border.radius');
        box-shadow: dt('stepper.step.number.shadow');
    }

    .p-step-active .p-step-header {
        cursor: default;
    }

    .p-step-active .p-step-number {
        background: dt('stepper.step.number.active.background');
        border-color: dt('stepper.step.number.active.border.color');
        color: dt('stepper.step.number.active.color');
    }

    .p-step-active .p-step-title {
        color: dt('stepper.step.title.active.color');
    }

    .p-step:not(.p-disabled):focus-visible {
        outline: dt('focus.ring.width') dt('focus.ring.style') dt('focus.ring.color');
        outline-offset: dt('focus.ring.offset');
    }

    .p-step:has(~ .p-step-active) .p-stepper-separator {
        background: dt('stepper.separator.active.background');
    }

    .p-stepper-separator {
        flex: 1 1 0;
        background: dt('stepper.separator.background');
        width: 100%;
        height: dt('stepper.separator.size');
        transition:
            background dt('stepper.transition.duration'),
            color dt('stepper.transition.duration'),
            border-color dt('stepper.transition.duration'),
            box-shadow dt('stepper.transition.duration'),
            outline-color dt('stepper.transition.duration');
    }

    .p-steppanels {
        padding: dt('stepper.steppanels.padding');
    }

    .p-steppanel {
        background: dt('stepper.steppanel.background');
        color: dt('stepper.steppanel.color');
    }

    .p-stepper:has(.p-stepitem) {
        display: flex;
        flex-direction: column;
    }

    .p-stepitem {
        display: flex;
        flex-direction: column;
        flex: initial;
    }

    .p-stepitem.p-stepitem-active {
        flex: 1 1 auto;
    }

    .p-stepitem .p-step {
        flex: initial;
    }
    
    .p-stepitem .p-steppanel {
        display: grid;
        grid-template-rows: 1fr;
    }

    .p-stepitem .p-steppanel-content-wrapper {
        display: flex;
        flex: 1 1 auto;
        min-height: 0;
    }
    .p-stepitem .p-steppanel-content {
        width: 100%;
        padding: dt('stepper.steppanel.padding');
        margin-inline-start: 1rem;
    }

    .p-stepitem .p-stepper-separator {
        flex: 0 0 auto;
        width: dt('stepper.separator.size');
        height: auto;
        margin: dt('stepper.separator.margin');
        position: relative;
        left: calc(-1 * dt('stepper.separator.size'));
    }

    .p-stepitem .p-stepper-separator:dir(rtl) {
        left: calc(-9 * dt('stepper.separator.size'));
    }

    .p-stepitem:has(~ .p-stepitem-active) .p-stepper-separator {
        background: dt('stepper.separator.active.background');
    }

    .p-stepitem:last-of-type .p-steppanel {
        padding-inline-start: dt('stepper.step.number.size');
    }
`;var ze={root:({instance:e})=>[`p-stepitem`,{"p-stepitem-active":e.isActive()}]};var Pe=(()=>{class e extends Rr{name=`stepitem`;classes=ze;static ɵfac=(()=>{let t;return function(n){return(t||(t=Sh(e)))(n||e)}})();static ɵprov=P({token:e,factory:e.ɵfac})}return e})();var We={root:`p-steplist`};var we=(()=>{class e extends Rr{name=`steplist`;classes=We;static ɵfac=(()=>{let t;return function(n){return(t||(t=Sh(e)))(n||e)}})();static ɵprov=P({token:e,factory:e.ɵfac})}return e})();var Ge={root:`p-steppanels`};var Ae=(()=>{class e extends Rr{name=`steppanel`;classes=Ge;static ɵfac=(()=>{let t;return function(n){return(t||(t=Sh(e)))(n||e)}})();static ɵprov=P({token:e,factory:e.ɵfac})}return e})();var Je={root:({instance:e})=>[`p-steppanel`,{"p-steppanel-active":e.isVertical()&&e.active()}],contentWrapper:`p-steppanel-content-wrapper`,content:`p-steppanel-content`};var ke=(()=>{class e extends Rr{name=`steppanel`;classes=Je;static ɵfac=(()=>{let t;return function(n){return(t||(t=Sh(e)))(n||e)}})();static ɵprov=P({token:e,factory:e.ɵfac})}return e})();var Ke=`
${Ie}

.p-steppanel .p-motion {
    display: grid;
    grid-template-rows: 1fr;
}
`;var Ue={root:({instance:e})=>[`p-stepper p-component`,{"p-readonly":e.linear()}],separator:`p-stepper-separator`};var pe=(()=>{class e extends Rr{name=`stepper`;style=Ke;classes=Ue;static ɵfac=(()=>{let t;return function(n){return(t||(t=Sh(e)))(n||e)}})();static ɵprov=P({token:e,factory:e.ɵfac})}return e})();var Xe={root:({instance:e})=>[`p-step`,{"p-step-active":e.active(),"p-disabled":e.isStepDisabled()}],header:`p-step-header`,number:`p-step-number`,title:`p-step-title`};var Be=(()=>{class e extends Rr{name=`step`;classes=Xe;static ɵfac=(()=>{let t;return function(n){return(t||(t=Sh(e)))(n||e)}})();static ɵprov=P({token:e,factory:e.ɵfac})}return e})();var Fe=new T(`STEPPER_INSTANCE`);var Ve=new T(`STEPLIST_INSTANCE`);var Oe=new T(`STEPITEM_INSTANCE`);var Re=new T(`STEP_INSTANCE`);var je=new T(`STEPPANEL_INSTANCE`);var Le=new T(`STEPPANELS_INSTANCE`);var $e=new T(`STEPPERSEPARATOR_INSTANCE`);var Z=(()=>{class e extends AU{$pcStepList=g(Ve,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=g(q,{self:!0});componentName=`StepList`;steps=wB(Ki(()=>E));_componentStyle=g(we);onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms([`host`,`root`]))}static ɵfac=(()=>{let t;return function(n){return(t||(t=Sh(e)))(n||e)}})();static ɵcmp=(function(){return ca({type:e,selectors:[[`p-step-list`]],contentQueries:function(n,s,c){n&1&&Hm(c,s.steps,E,4),n&2&&SS()},hostVars:2,hostBindings:function(n,s){n&2&&$S(s.cx(`root`))},features:[Hu([we,{provide:Ve,useExisting:e},{provide:hM,useExisting:e}]),Vw([q]),wm],ngContentSelectors:[`*`],decls:1,vars:0,template:function(n,s){n&1&&(da(),fa(0))},dependencies:[F],encapsulation:2})})()}return e})();var me=(()=>{class e extends AU{$pcStepperSeparator=g($e,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=g(q,{self:!0});componentName=`StepperSeparator`;onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms([`host`,`root`]))}_componentStyle=g(pe);static ɵfac=(()=>{let t;return function(n){return(t||(t=Sh(e)))(n||e)}})();static ɵcmp=(function(){return ca({type:e,selectors:[[`p-stepper-separator`]],hostVars:2,hostBindings:function(n,s){n&2&&$S(s.cx(`separator`))},features:[Hu([pe,{provide:$e,useExisting:e},{provide:hM,useExisting:e}]),Vw([q]),wm],ngContentSelectors:[`*`],decls:1,vars:0,template:function(n,s){n&1&&(da(),fa(0))},dependencies:[F],encapsulation:2})})()}return e})();var ee=(()=>{class e extends AU{$pcStepItem=g(Oe,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=g(q,{self:!0});componentName=`StepItem`;_componentStyle=g(Pe);onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms([`host`,`root`]))}pcStepper=g(Ki(()=>W));value=IB();isActive=pa(()=>this.pcStepper.value()===this.value());step=bB(Ki(()=>E));stepPanel=bB(Ki(()=>te));constructor(){super(),Ut(()=>{this.step()?.value.set(this.value())}),Ut(()=>{this.stepPanel()?.value.set(this.value())})}static ɵfac=function(i){return new(i||e)};static ɵcmp=(function(){return ca({type:e,selectors:[[`p-step-item`]],contentQueries:function(n,s,c){n&1&&Hm(c,s.step,E,5)(c,s.stepPanel,te,5),n&2&&SS(2)},hostVars:3,hostBindings:function(n,s){n&2&&(xm(`data-p-active`,s.isActive()),$S(s.cx(`root`)))},inputs:{value:[1,`value`]},outputs:{value:`valueChange`},features:[Hu([Pe,{provide:Oe,useExisting:e},{provide:hM,useExisting:e}]),Vw([q]),wm],ngContentSelectors:[`*`],decls:1,vars:0,template:function(n,s){n&1&&(da(),fa(0))},dependencies:[F],encapsulation:2})})()}return e})();var E=(()=>{class e extends AU{$pcStep=g(Re,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=g(q,{self:!0});componentName=`Step`;pcStepper=g(Ki(()=>W));onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms([`host`,`root`]))}value=IB();disabled=Yt(!1,{transform:t=>I(t)});active=pa(()=>this.pcStepper.isStepActive(this.value()));isStepDisabled=pa(()=>!this.active()&&(this.pcStepper.linear()||this.disabled()));id=pa(()=>`${this.pcStepper.id()}_step_${this.value()}`);ariaControls=pa(()=>`${this.pcStepper.id()}_steppanel_${this.value()}`);isSeparatorVisible=pa(()=>{if(this.pcStepper.stepList()){let t=this.pcStepper.stepList().steps();return t.indexOf(this)!==t.length-1}else return!1});content=bB(`content`,{descendants:!1});templates=wB(A2);_contentTemplate;_componentStyle=g(Be);onAfterContentInit(){this.templates()?.forEach(t=>{t.getType()===`content`&&(this._contentTemplate=t.template)})}onStepClick(){this.pcStepper.updateValue(this.value())}static ɵfac=(()=>{let t;return function(n){return(t||(t=Sh(e)))(n||e)}})();static ɵcmp=(function(){let t=[`content`],i=[`*`],n=(f,g,a)=>({activateCallback:f,value:g,active:a});function s(f,g){f&1&&Rm(0,`p-stepper-separator`)}function c(f,g){if(f&1){let a=DS();Zs(0,`button`,0),jm(`click`,function(){Uf(a);let He=ES();return Wf(He.onStepClick())}),Zs(1,`span`,1),QS(2),Fu(),Zs(3,`span`,1),fa(4),Fu()(),aS(5,s,1,0,`p-stepper-separator`)}if(f&2){let a=ES();$S(a.cx(`header`)),Om(`pBind`,a.ptm(`header`))(`tabindex`,a.isStepDisabled()?-1:void 0)(`disabled`,a.isStepDisabled()),xm(`id`,a.id())(`role`,`tab`)(`aria-selected`,a.active())(`aria-controls`,a.ariaControls()),tb(),$S(a.cx(`number`)),Om(`pBind`,a.ptm(`number`)),tb(),ry(a.value()),tb(),$S(a.cx(`title`)),Om(`pBind`,a.ptm(`title`)),tb(2),lS(a.isSeparatorVisible()?5:-1)}}function S(f,g){f&1&&Fm(0)}function p(f,g){f&1&&Rm(0,`p-stepper-separator`)}function ne(f,g){if(f&1&&(Tm(0,S,1,0,`ng-container`,2),aS(1,p,1,0,`p-stepper-separator`)),f&2){let a=ES();Om(`ngTemplateOutlet`,a.content()||a._contentTemplate)(`ngTemplateOutletContext`,cT(3,n,a.onStepClick.bind(a),a.value(),a.active())),tb(),lS(a.isSeparatorVisible()?1:-1)}}return ca({type:e,selectors:[[`p-step`]],contentQueries:function(g,a,oe){g&1&&Hm(oe,a.content,t,4)(oe,a.templates,A2,4),g&2&&SS(2)},hostVars:6,hostBindings:function(g,a){g&2&&(xm(`aria-current`,a.active()?`step`:void 0)(`role`,`presentation`)(`data-p-active`,a.active())(`data-p-disabled`,a.isStepDisabled()),$S(a.cx(`root`)))},inputs:{value:[1,`value`],disabled:[1,`disabled`]},outputs:{value:`valueChange`},features:[Hu([Be,{provide:Re,useExisting:e},{provide:hM,useExisting:e}]),Vw([q]),wm],ngContentSelectors:i,decls:2,vars:1,consts:[[`type`,`button`,3,`click`,`pBind`,`tabindex`,`disabled`],[3,`pBind`],[4,`ngTemplateOutlet`,`ngTemplateOutletContext`]],template:function(g,a){g&1&&(da(),aS(0,c,6,17)(1,ne,2,7)),g&2&&lS(!a.content()&&!a._contentTemplate?0:1)},dependencies:[y_,me,x2,F,q],encapsulation:2})})()}return e})();var te=(()=>{class e extends AU{$pcStepPanel=g(je,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=g(q,{self:!0});componentName=`StepPanel`;pcStepper=g(Ki(()=>W));onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms([`host`,`root`]))}value=IB(void 0);active=pa(()=>this.pcStepper.value()===this.value());ariaControls=pa(()=>`${this.pcStepper.id()}_step_${this.value()}`);id=pa(()=>`${this.pcStepper.id()}_steppanel_${this.value()}`);isVertical=pa(()=>this.pcStepper.stepItems().length>0);isSeparatorVisible=pa(()=>{if(this.pcStepper.stepItems()){let t=this.pcStepper.stepItems().length,i=k_(this.pcStepper.el.nativeElement,`[data-pc-name="steppanel"]`);return i2(this.el.nativeElement,i)!==t-1}});computedMotionOptions=pa(()=>D(D({},this.ptm(`motion`)),this.pcStepper.computedMotionOptions()));contentTemplate=bB(`content`);templates=wB(A2);_contentTemplate;_componentStyle=g(ke);onAfterContentInit(){this.templates()?.forEach(t=>{t.getType()===`content`&&(this._contentTemplate=t.template)})}updateValue(t){this.pcStepper.updateValue(t)}static ɵfac=(()=>{let t;return function(n){return(t||(t=Sh(e)))(n||e)}})();static ɵcmp=(function(){let t=[`content`],i=(c,S,p)=>({activateCallback:c,value:S,active:p});function n(c,S){c&1&&Rm(0,`p-stepper-separator`)}function s(c,S){c&1&&Fm(0)}return ca({type:e,selectors:[[`p-step-panel`]],contentQueries:function(S,p,ne){S&1&&Hm(ne,p.contentTemplate,t,5)(ne,p.templates,A2,4),S&2&&SS(2)},hostVars:7,hostBindings:function(S,p){S&2&&(xm(`role`,`tabpanel`)(`aria-controls`,p.ariaControls())(`id`,p.id())(`data-p-active`,p.active())(`data-pc-name`,`steppanel`),$S(p.cx(`root`)))},inputs:{value:[1,`value`]},outputs:{value:`valueChange`},features:[Hu([ke,{provide:je,useExisting:e},{provide:hM,useExisting:e}]),Vw([q]),wm],decls:5,vars:16,consts:[[`name`,`p-collapsible`,3,`visible`,`disabled`,`options`],[3,`pBind`],[4,`ngTemplateOutlet`,`ngTemplateOutletContext`]],template:function(S,p){S&1&&(Zs(0,`p-motion`,0)(1,`div`,1),aS(2,n,1,0,`p-stepper-separator`),Zs(3,`div`,1),Tm(4,s,1,0,`ng-container`,2),Fu()()()),S&2&&(Om(`visible`,p.active())(`disabled`,!p.isVertical())(`options`,p.computedMotionOptions()),tb(),$S(p.cx(`contentWrapper`)),Om(`pBind`,p.ptm(`contentWrapper`)),tb(),lS(p.isSeparatorVisible()?2:-1),tb(),$S(p.cx(`content`)),Om(`pBind`,p.ptm(`content`)),tb(),Om(`ngTemplateOutlet`,p.contentTemplate()||p._contentTemplate)(`ngTemplateOutletContext`,cT(12,i,p.updateValue.bind(p),p.value(),p.active())))},dependencies:[y_,me,x2,F,q,at,Re$1],encapsulation:2})})()}return e})();var fe=(()=>{class e extends AU{$pcStepPanels=g(Le,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=g(q,{self:!0});componentName=`StepPanels`;_componentStyle=g(Ae);onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms([`host`,`root`]))}static ɵfac=(()=>{let t;return function(n){return(t||(t=Sh(e)))(n||e)}})();static ɵcmp=(function(){return ca({type:e,selectors:[[`p-step-panels`]],hostVars:2,hostBindings:function(n,s){n&2&&$S(s.cx(`root`))},features:[Hu([Ae,{provide:Le,useExisting:e},{provide:hM,useExisting:e}]),Vw([q]),wm],ngContentSelectors:[`*`],decls:1,vars:0,template:function(n,s){n&1&&(da(),fa(0))},dependencies:[x2,F],encapsulation:2})})()}return e})();var W=(()=>{class e extends AU{componentName=`Stepper`;$pcStepper=g(Fe,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=g(q,{self:!0});_componentStyle=g(pe);onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms([`host`,`root`]))}value=IB(void 0);linear=Yt(!1,{transform:t=>I(t)});transitionOptions=Yt(`400ms cubic-bezier(0.86, 0, 0.07, 1)`);motionOptions=Yt(void 0);computedMotionOptions=pa(()=>D(D({},this.ptm(`motion`)),this.motionOptions()));id=se(av(`pn_id_`));stepItems=wB(ee);steps=wB(E);stepList=bB(Z);updateValue(t){this.value.set(t)}isStepActive(t){return this.value()===t}static ɵfac=(()=>{let t;return function(n){return(t||(t=Sh(e)))(n||e)}})();static ɵcmp=(function(){return ca({type:e,selectors:[[`p-stepper`]],contentQueries:function(n,s,c){n&1&&Hm(c,s.stepItems,ee,4)(c,s.steps,E,4)(c,s.stepList,Z,5),n&2&&SS(3)},hostVars:4,hostBindings:function(n,s){n&2&&(xm(`role`,`tablist`)(`id`,s.id()),$S(s.cx(`root`)))},inputs:{value:[1,`value`],linear:[1,`linear`],transitionOptions:[1,`transitionOptions`],motionOptions:[1,`motionOptions`]},outputs:{value:`valueChange`},features:[Hu([pe,{provide:Fe,useExisting:e},{provide:hM,useExisting:e}]),Vw([q]),wm],ngContentSelectors:[`*`],decls:1,vars:0,template:function(n,s){n&1&&(da(),fa(0))},dependencies:[x2,F],encapsulation:2})})()}return e})();var Qe=(()=>{class e{static ɵfac=function(i){return new(i||e)};static ɵmod=$o({type:e});static ɵinj=Xn({imports:[W,Z,fe,te,ee,E,me,x2,F,x2,F]})}return e})();var Ze=()=>({"max-width":`30rem`});function et(e,ge){if(e&1){let t=DS();Zs(0,`div`,5),QS(1,`Personal details step content.`),Fu(),Zs(2,`p-button`,6),jm(`onClick`,function(){let n=Uf(t).activateCallback;return Wf(n(2))}),Fu()}}function tt(e,ge){if(e&1){let t=DS();Zs(0,`div`,5),QS(1,`Payment details step content.`),Fu(),Zs(2,`p-button`,7),jm(`onClick`,function(){let n=Uf(t).activateCallback;return Wf(n(1))}),Fu(),Zs(3,`p-button`,6),jm(`onClick`,function(){let n=Uf(t).activateCallback;return Wf(n(3))}),Fu()}}function nt(e,ge){if(e&1){let t=DS();Zs(0,`div`,5),QS(1,`Confirmation step content.`),Fu(),Zs(2,`p-button`,7),jm(`onClick`,function(){let n=Uf(t).activateCallback;return Wf(n(2))}),Fu()}}var Pt=(()=>{class e{static{this.ɵfac=function(i){return new(i||e)}}static{this.ɵcmp=ca({type:e,selectors:[[`uk-stepper-demo`]],decls:26,vars:10,consts:[[`content`,``],[1,`demo-page__title`],[1,`demo-section`],[1,`demo-section__title`],[3,`value`],[2,`padding`,`1rem 0`],[`label`,`Next`,3,`onClick`],[`label`,`Back`,`severity`,`secondary`,3,`onClick`]],template:function(i,n){i&1&&(Zs(0,`h1`,1),QS(1,`Stepper`),Fu(),Zs(2,`section`,2)(3,`h2`,3),QS(4,`Basic`),Fu(),Zs(5,`p-stepper`,4)(6,`p-step-list`)(7,`p-step-item`,4)(8,`p-step`),QS(9,`Personal`),Fu()(),Zs(10,`p-step-item`,4)(11,`p-step`),QS(12,`Payment`),Fu()(),Zs(13,`p-step-item`,4)(14,`p-step`),QS(15,`Confirmation`),Fu()()(),Zs(16,`p-step-panels`)(17,`p-step-panel`,4),Tm(18,et,3,0,`ng-template`,null,0,CT),Fu(),Zs(20,`p-step-panel`,4),Tm(21,tt,4,0,`ng-template`,null,0,CT),Fu(),Zs(23,`p-step-panel`,4),Tm(24,nt,3,0,`ng-template`,null,0,CT),Fu()()()()),i&2&&(tb(5),VS(iT(9,Ze)),Om(`value`,1),tb(2),Om(`value`,1),tb(3),Om(`value`,2),tb(3),Om(`value`,3),tb(4),Om(`value`,1),tb(3),Om(`value`,2),tb(3),Om(`value`,3))},dependencies:[Bn,Ht,Qe,W,Z,fe,te,ee,E],encapsulation:2})}}return e})();export{Pt as StepperDemo};