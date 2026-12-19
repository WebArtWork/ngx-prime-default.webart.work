import{Aa as xm,Br as Ym,Bt as A2,Ca as wB,Da as x2,Ea as wm,Ht as AU,Ir as Xn,Kr as Zs,Lt as $o,Pt as $S,Qr as aS,Si as g,Un as Om,Ur as ZT,Vr as Yt,Wn as P,Yi as oy,Yn as QS,cr as Sh,da as tb,gn as Hu,hn as Hm,ii as bB,in as ES,ja as y_,kr as Vw,li as ca,ln as Fm,lt as q,mr as Tm,nr as Rr,oa as sT,or as SS,qi as nd,tr as Rm,un as Fu,ur as T,wi as hM,zi as lS,zr as YT}from"./main-LIKQR2UW.js";var U=`
    .p-progressbar {
        display: block;
        position: relative;
        overflow: hidden;
        height: dt('progressbar.height');
        background: dt('progressbar.background');
        border-radius: dt('progressbar.border.radius');
    }

    .p-progressbar-value {
        margin: 0;
        background: dt('progressbar.value.background');
    }

    .p-progressbar-label {
        color: dt('progressbar.label.color');
        font-size: dt('progressbar.label.font.size');
        font-weight: dt('progressbar.label.font.weight');
    }

    .p-progressbar-determinate .p-progressbar-value {
        height: 100%;
        width: 0%;
        position: absolute;
        display: none;
        display: flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
        transition: width 1s ease-in-out;
    }

    .p-progressbar-determinate .p-progressbar-label {
        display: inline-flex;
    }

    .p-progressbar-indeterminate .p-progressbar-value::before {
        content: '';
        position: absolute;
        background: inherit;
        inset-block-start: 0;
        inset-inline-start: 0;
        inset-block-end: 0;
        will-change: inset-inline-start, inset-inline-end;
        animation: p-progressbar-indeterminate-anim 2.1s cubic-bezier(0.65, 0.815, 0.735, 0.395) infinite;
    }

    .p-progressbar-indeterminate .p-progressbar-value::after {
        content: '';
        position: absolute;
        background: inherit;
        inset-block-start: 0;
        inset-inline-start: 0;
        inset-block-end: 0;
        will-change: inset-inline-start, inset-inline-end;
        animation: p-progressbar-indeterminate-anim-short 2.1s cubic-bezier(0.165, 0.84, 0.44, 1) infinite;
        animation-delay: 1.15s;
    }

    @keyframes p-progressbar-indeterminate-anim {
        0% {
            inset-inline-start: -35%;
            inset-inline-end: 100%;
        }
        60% {
            inset-inline-start: 100%;
            inset-inline-end: -90%;
        }
        100% {
            inset-inline-start: 100%;
            inset-inline-end: -90%;
        }
    }
    @-webkit-keyframes p-progressbar-indeterminate-anim {
        0% {
            inset-inline-start: -35%;
            inset-inline-end: 100%;
        }
        60% {
            inset-inline-start: 100%;
            inset-inline-end: -90%;
        }
        100% {
            inset-inline-start: 100%;
            inset-inline-end: -90%;
        }
    }

    @keyframes p-progressbar-indeterminate-anim-short {
        0% {
            inset-inline-start: -200%;
            inset-inline-end: 100%;
        }
        60% {
            inset-inline-start: 107%;
            inset-inline-end: -8%;
        }
        100% {
            inset-inline-start: 107%;
            inset-inline-end: -8%;
        }
    }
    @-webkit-keyframes p-progressbar-indeterminate-anim-short {
        0% {
            inset-inline-start: -200%;
            inset-inline-end: 100%;
        }
        60% {
            inset-inline-start: 107%;
            inset-inline-end: -8%;
        }
        100% {
            inset-inline-start: 107%;
            inset-inline-end: -8%;
        }
    }
`;var ne={root:({instance:n})=>[`p-progressbar p-component`,{"p-progressbar-determinate":n.mode()==`determinate`,"p-progressbar-indeterminate":n.mode()==`indeterminate`}],value:`p-progressbar-value`,label:`p-progressbar-label`};var W=(()=>{class n extends Rr{name=`progressbar`;style=U;classes=ne;static ɵfac=(()=>{let a;return function(o){return(a||(a=Sh(n)))(o||n)}})();static ɵprov=P({token:n,factory:n.ɵfac})}return n})();var X=new T(`PROGRESSBAR_INSTANCE`);var te=(()=>{class n extends AU{componentName=`ProgressBar`;$pcProgressBar=g(X,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=g(q,{self:!0});value=Yt(void 0,{transform:ZT});showValue=Yt(!0,{transform:YT});styleClass=Yt();valueStyleClass=Yt();unit=Yt(`%`);mode=Yt(`determinate`);color=Yt();ariaLabel=Yt();ariaLabelledBy=Yt();contentTemplate=bB(`content`,{descendants:!1});onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms([`host`,`root`]))}_componentStyle=g(W);templates=wB(A2);_contentTemplate;onAfterContentInit(){this.templates()?.forEach(a=>{a.getType()===`content`?this._contentTemplate=a.template:this._contentTemplate=a.template})}get dataP(){return this.cn({determinate:this.mode()===`determinate`,indeterminate:this.mode()===`indeterminate`})}static ɵfac=(()=>{let a;return function(o){return(a||(a=Sh(n)))(o||n)}})();static ɵcmp=(function(){let a=[`content`],l=t=>({$implicit:t});function o(t,i){if(t&1&&(Zs(0,`div`),QS(1),Fu()),t&2){let e=ES(2);Ym(`display`,e.value()!=null&&e.value()!==0?`flex`:`none`),tb(),oy(``,e.value(),``,e.unit())}}function Y(t,i){t&1&&Fm(0)}function Z(t,i){if(t&1&&(Zs(0,`div`,2)(1,`div`,2),aS(2,o,2,4,`div`,3),Tm(3,Y,1,0,`ng-container`,4),Fu()()),t&2){let e=ES();$S(e.cn(e.cx(`value`),e.valueStyleClass())),Ym(`width`,e.value()+`%`)(`display`,`flex`)(`background`,e.color()),Om(`pBind`,e.ptm(`value`)),xm(`data-p`,e.dataP),tb(),$S(e.cx(`label`)),Om(`pBind`,e.ptm(`label`)),xm(`data-p`,e.dataP),tb(),lS(e.showValue()&&!e.contentTemplate()&&!e._contentTemplate?2:-1),tb(),Om(`ngTemplateOutlet`,e.contentTemplate()||e._contentTemplate)(`ngTemplateOutletContext`,sT(17,l,e.value()))}}function ee(t,i){if(t&1&&Rm(0,`div`,2),t&2){let e=ES();$S(e.cn(e.cx(`value`),e.valueStyleClass())),Ym(`background`,e.color()),Om(`pBind`,e.ptm(`value`)),xm(`data-p`,e.dataP)}}return ca({type:n,selectors:[[`p-progressBar`],[`p-progressbar`],[`p-progress-bar`]],contentQueries:function(i,e,T){i&1&&Hm(T,e.contentTemplate,a,4)(T,e.templates,A2,4),i&2&&SS(2)},hostAttrs:[`role`,`progressbar`],hostVars:9,hostBindings:function(i,e){i&2&&(xm(`aria-valuemin`,e.mode()===`determinate`?0:null)(`aria-valuenow`,e.mode()===`determinate`?e.value():null)(`aria-valuemax`,e.mode()===`determinate`?100:null)(`aria-valuetext`,e.mode()===`determinate`?e.value()+e.unit():null)(`aria-label`,e.ariaLabel())(`aria-labelledby`,e.ariaLabelledBy())(`data-p`,e.dataP),$S(e.cn(e.cx(`root`),e.styleClass())))},inputs:{value:[1,`value`],showValue:[1,`showValue`],styleClass:[1,`styleClass`],valueStyleClass:[1,`valueStyleClass`],unit:[1,`unit`],mode:[1,`mode`],color:[1,`color`],ariaLabel:[1,`ariaLabel`],ariaLabelledBy:[1,`ariaLabelledBy`]},features:[Hu([W,{provide:X,useExisting:n},{provide:hM,useExisting:n}]),Vw([q]),wm],decls:2,vars:2,consts:[[3,`class`,`pBind`,`width`,`display`,`background`],[3,`class`,`pBind`,`background`],[3,`pBind`],[3,`display`],[4,`ngTemplateOutlet`,`ngTemplateOutletContext`]],template:function(i,e){i&1&&(aS(0,Z,4,19,`div`,0),aS(1,ee,1,6,`div`,1)),i&2&&(lS(e.mode()===`determinate`?0:-1),tb(),lS(e.mode()===`indeterminate`?1:-1))},dependencies:[nd,y_,x2,q],encapsulation:2})})()}return n})();var Te=(()=>{class n{static ɵfac=function(l){return new(l||n)};static ɵmod=$o({type:n});static ɵinj=Xn({imports:[te,x2,x2]})}return n})();export{te as n,Te as t};