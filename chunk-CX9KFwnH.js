import{$r as aT,Aa as xm,Bt as A2,Ca as wB,Da as x2,Ea as wm,En as Ki,Ht as AU,Ir as Xn,Kr as Zs,Lt as $o,On as Ky,Pt as $S,Qi as p_,Qr as aS,Si as g,Un as Om,Vr as Yt,Wi as m_,Wn as P,Xi as pS,Yi as oy,Yn as QS,_i as fS,ci as cT,cr as Sh,da as tb,gn as Hu,hn as Hm,ii as bB,in as ES,ja as y_,kr as Vw,li as ca,ln as Fm,lt as q,mr as Tm,nr as Rr,oa as sT,or as SS,qi as nd,tr as Rm,un as Fu,ur as T,vi as fT,wi as hM,zi as lS}from"./main-LIKQR2UW.js";var de=`
    .p-metergroup {
        display: flex;
        gap: dt('metergroup.gap');
    }

    .p-metergroup-meters {
        display: flex;
        background: dt('metergroup.meters.background');
        border-radius: dt('metergroup.border.radius');
    }

    .p-metergroup-label-list {
        display: flex;
        flex-wrap: wrap;
        margin: 0;
        padding: 0;
        list-style-type: none;
    }

    .p-metergroup-label {
        display: inline-flex;
        align-items: center;
        gap: dt('metergroup.label.gap');
    }

    .p-metergroup-label-marker {
        display: inline-flex;
        width: dt('metergroup.label.marker.size');
        height: dt('metergroup.label.marker.size');
        border-radius: 100%;
    }

    .p-metergroup-label-icon {
        font-size: dt('metergroup.label.icon.size');
        width: dt('metergroup.label.icon.size');
        height: dt('metergroup.label.icon.size');
    }

    .p-metergroup-horizontal {
        flex-direction: column;
    }

    .p-metergroup-label-list-horizontal {
        gap: dt('metergroup.label.list.horizontal.gap');
    }

    .p-metergroup-horizontal .p-metergroup-meters {
        height: dt('metergroup.meters.size');
    }

    .p-metergroup-horizontal .p-metergroup-meter:first-of-type {
        border-start-start-radius: dt('metergroup.border.radius');
        border-end-start-radius: dt('metergroup.border.radius');
    }

    .p-metergroup-horizontal .p-metergroup-meter:last-of-type {
        border-start-end-radius: dt('metergroup.border.radius');
        border-end-end-radius: dt('metergroup.border.radius');
    }

    .p-metergroup-vertical {
        flex-direction: row;
    }

    .p-metergroup-label-list-vertical {
        flex-direction: column;
        gap: dt('metergroup.label.list.vertical.gap');
    }

    .p-metergroup-vertical .p-metergroup-meters {
        flex-direction: column;
        width: dt('metergroup.meters.size');
        height: 100%;
    }

    .p-metergroup-vertical .p-metergroup-label-list {
        align-items: flex-start;
    }

    .p-metergroup-vertical .p-metergroup-meter:first-of-type {
        border-start-start-radius: dt('metergroup.border.radius');
        border-start-end-radius: dt('metergroup.border.radius');
    }

    .p-metergroup-vertical .p-metergroup-meter:last-of-type {
        border-end-start-radius: dt('metergroup.border.radius');
        border-end-end-radius: dt('metergroup.border.radius');
    }
`;var Ce={root:({instance:n})=>[`p-metergroup p-component`,{"p-metergroup-horizontal":n.orientation()===`horizontal`,"p-metergroup-vertical":n.orientation()===`vertical`}],meters:`p-metergroup-meters`,meter:`p-metergroup-meter`,labelList:({instance:n})=>[`p-metergroup-label-list`,{"p-metergroup-label-list-vertical":n.labelOrientation()===`vertical`,"p-metergroup-label-list-horizontal":n.labelOrientation()===`horizontal`}],label:`p-metergroup-label`,labelIcon:`p-metergroup-label-icon`,labelMarker:`p-metergroup-label-marker`,labelText:`p-metergroup-label-text`};var K=(()=>{class n extends Rr{name=`metergroup`;style=de;classes=Ce;static ɵfac=(()=>{let t;return function(b){return(t||(t=Sh(n)))(b||n)}})();static ɵprov=P({token:n,factory:n.ɵfac})}return n})();var ge=new T(`METERGROUP_INSTANCE`);var Me=(()=>{class n extends AU{value=Yt([]);labelPosition=Yt(`end`);labelOrientation=Yt(`horizontal`);min=Yt();max=Yt();iconTemplate=Yt();parentInstance=g(Ki(()=>be));_componentStyle=g(K);get dataP(){return this.cn({[this.labelOrientation()]:this.labelOrientation()})}static ɵfac=(()=>{let t;return function(b){return(t||(t=Sh(n)))(b||n)}})();static ɵcmp=(function(){let t=(i,g)=>({$implicit:i,icon:g}),o=i=>({color:i}),b=i=>({backgroundColor:i});function I(i,g){return this.parentInstance.trackByFn(i)}function D(i,g){if(i&1&&Rm(0,`i`,5),i&2){let r=ES(2).$implicit,m=ES();$S(r.icon),Om(`ngClass`,m.cx(`labelIcon`))(`pBind`,m.ptm(`labelIcon`))(`ngStyle`,sT(5,o,r.color))}}function h(i,g){if(i&1&&Rm(0,`span`,6),i&2){let r=ES(2).$implicit,m=ES();$S(m.cx(`labelMarker`)),Om(`pBind`,m.ptm(`labelMarker`))(`ngStyle`,sT(4,b,r.color))}}function k(i,g){if(i&1&&(aS(0,D,1,7,`i`,3),aS(1,h,1,6,`span`,4)),i&2){let r=ES().$implicit;lS(r.icon?0:-1),tb(),lS(r.icon?-1:1)}}function F(i,g){i&1&&Fm(0)}function E(i,g){if(i&1&&(Zs(0,`li`,0),aS(1,k,2,2),Tm(2,F,1,0,`ng-container`,2),Zs(3,`span`,0),QS(4),Fu()()),i&2){let r=g.$implicit,m=ES();$S(m.cx(`label`)),Om(`pBind`,m.ptm(`label`)),tb(),lS(m.iconTemplate()?-1:1),tb(),Om(`ngTemplateOutlet`,m.iconTemplate())(`ngTemplateOutletContext`,aT(11,t,r,r.icon)),tb(),$S(m.cx(`labelText`)),Om(`pBind`,m.ptm(`labelText`)),tb(),oy(``,r.label,` (`,m.parentInstance.percentValue(r.value),`)`)}}return ca({type:n,selectors:[[`p-meterGroupLabel`],[`p-metergrouplabel`]],inputs:{value:[1,`value`],labelPosition:[1,`labelPosition`],labelOrientation:[1,`labelOrientation`],min:[1,`min`],max:[1,`max`],iconTemplate:[1,`iconTemplate`]},features:[wm],decls:3,vars:4,consts:[[3,`pBind`],[3,`class`,`pBind`],[4,`ngTemplateOutlet`,`ngTemplateOutletContext`],[3,`class`,`ngClass`,`pBind`,`ngStyle`],[3,`class`,`pBind`,`ngStyle`],[3,`ngClass`,`pBind`,`ngStyle`],[3,`pBind`,`ngStyle`]],template:function(g,r){g&1&&(Zs(0,`ol`,0),fS(1,E,5,14,`li`,1,I,!0),Fu()),g&2&&($S(r.cx(`labelList`)),Om(`pBind`,r.ptm(`labelList`)),xm(`data-p`,r.dataP),tb(),pS(r.value()))},dependencies:[nd,p_,y_,m_,x2,q],encapsulation:2})})()}return n})();var be=(()=>{class n extends AU{componentName=`MeterGroup`;$pcMeterGroup=g(ge,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=g(q,{self:!0});value=Yt();min=Yt(0);max=Yt(100);orientation=Yt(`horizontal`);labelPosition=Yt(`end`);labelOrientation=Yt(`horizontal`);styleClass=Yt();ariaLabel=Yt();ariaLabelledBy=Yt();get vertical(){return this.orientation()===`vertical`}labelTemplate=bB(`label`,{descendants:!1});meterTemplate=bB(`meter`,{descendants:!1});endTemplate=bB(`end`,{descendants:!1});startTemplate=bB(`start`,{descendants:!1});iconTemplate=bB(`icon`,{descendants:!1});templates=wB(A2);_labelTemplate;_meterTemplate;_endTemplate;_startTemplate;_iconTemplate;onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms([`host`,`root`]))}_componentStyle=g(K);constructor(){super()}onAfterViewInit(){let t=this.el.nativeElement,o=Ky(t);this.vertical&&(t.style.height=o+`px`)}onAfterContentInit(){this.templates()?.forEach(t=>{switch(t.getType()){case`label`:this._labelTemplate=t.template;break;case`meter`:this._meterTemplate=t.template;break;case`icon`:this._iconTemplate=t.template;break;case`start`:this._startTemplate=t.template;break;case`end`:this._endTemplate=t.template}})}percent(t=0){if(this.max()===this.min())return 100;let o=(t-this.min())/(this.max()-this.min())*100;return Math.round(Math.max(0,Math.min(100,o)))}percentValue(t){return this.percent(t)+`%`}meterStyle(t){return{backgroundColor:t.color,width:this.orientation()===`horizontal`&&this.percentValue(t.value||0),height:this.orientation()===`vertical`&&this.percentValue(t.value||0)}}totalPercent(){let t=this.value();return t?this.percent(t.reduce((o,b)=>o+(b.value||0),0)):0}percentages(){let t=this.value();if(!t)return[];let o=0,b=[];return t.forEach(I=>{o+=I.value||0,b.push(o)}),b}trackByFn(t){return t}get dataP(){return this.cn({[this.orientation()]:this.orientation()})}static ɵfac=function(o){return new(o||n)};static ɵcmp=(function(){let t=[`label`],o=[`meter`],b=[`end`],I=[`start`],D=[`icon`],h=(a,l,e)=>({$implicit:a,totalPercent:l,percentages:e}),k=(a,l,e,u,f,xe,he)=>({$implicit:a,index:l,orientation:e,class:u,size:f,totalPercent:xe,dataP:he});function F(a,l){if(a&1&&Rm(0,`p-meterGroupLabel`,2),a&2){let e=ES(2);Om(`value`,e.value())(`labelPosition`,e.labelPosition())(`labelOrientation`,e.labelOrientation())(`min`,e.min())(`max`,e.max())(`iconTemplate`,e.iconTemplate()||e._iconTemplate)(`pt`,e.pt)(`unstyled`,e.unstyled())}}function E(a,l){a&1&&Fm(0)}function i(a,l){if(a&1&&(aS(0,F,1,8,`p-meterGroupLabel`,2),Tm(1,E,1,0,`ng-container`,0)),a&2){let e=ES();lS(!e.labelTemplate()&&!e._labelTemplate?0:-1),tb(),Om(`ngTemplateOutlet`,e.labelTemplate()||e.labelTemplate())(`ngTemplateOutletContext`,cT(3,h,e.value(),e.totalPercent(),e.percentages()))}}function g(a,l){a&1&&Fm(0)}function r(a,l){a&1&&Fm(0)}function m(a,l){if(a&1&&Rm(0,`span`,4),a&2){let e=ES().$implicit,u=ES();$S(u.cx(`meter`)),Om(`pBind`,u.ptm(`meter`))(`ngStyle`,u.meterStyle(e)),xm(`data-p`,u.dataP)}}function fe(a,l){if(a&1&&(Tm(0,r,1,0,`ng-container`,0),aS(1,m,1,5,`span`,3)),a&2){let e=l.$implicit,u=l.$index,f=ES();Om(`ngTemplateOutlet`,f.meterTemplate()||f._meterTemplate)(`ngTemplateOutletContext`,fT(3,k,e,u,f.orientation(),f.cx(`meter`),f.percentValue(e.value),f.totalPercent(),f.dataP)),tb(),lS(!f.meterTemplate()&&!f._meterTemplate&&e.value>0?1:-1)}}function Te(a,l){a&1&&Fm(0)}function _e(a,l){if(a&1&&Rm(0,`p-meterGroupLabel`,2),a&2){let e=ES(2);Om(`value`,e.value())(`labelPosition`,e.labelPosition())(`labelOrientation`,e.labelOrientation())(`min`,e.min())(`max`,e.max())(`iconTemplate`,e.iconTemplate()||e._iconTemplate)(`pt`,e.pt)(`unstyled`,e.unstyled())}}function ve(a,l){a&1&&Fm(0)}function ye(a,l){if(a&1&&(aS(0,_e,1,8,`p-meterGroupLabel`,2),Tm(1,ve,1,0,`ng-container`,0)),a&2){let e=ES();lS(!e.labelTemplate()&&!e._labelTemplate?0:-1),tb(),Om(`ngTemplateOutlet`,e.labelTemplate()||e._labelTemplate)(`ngTemplateOutletContext`,cT(3,h,e.value(),e.totalPercent(),e.percentages()))}}return ca({type:n,selectors:[[`p-meterGroup`],[`p-metergroup`],[`p-meter-group`]],contentQueries:function(l,e,u){l&1&&Hm(u,e.labelTemplate,t,4)(u,e.meterTemplate,o,4)(u,e.endTemplate,b,4)(u,e.startTemplate,I,4)(u,e.iconTemplate,D,4)(u,e.templates,A2,4),l&2&&SS(6)},hostVars:10,hostBindings:function(l,e){l&2&&(xm(`aria-valuemin`,e.min())(`role`,`meter`)(`aria-valuemax`,e.max())(`aria-valuenow`,e.totalPercent())(`aria-valuetext`,e.totalPercent()+`%`)(`aria-label`,e.ariaLabel())(`aria-labelledby`,e.ariaLabelledBy())(`data-p`,e.dataP),$S(e.cn(e.cx(`root`),e.styleClass())))},inputs:{value:[1,`value`],min:[1,`min`],max:[1,`max`],orientation:[1,`orientation`],labelPosition:[1,`labelPosition`],labelOrientation:[1,`labelOrientation`],styleClass:[1,`styleClass`],ariaLabel:[1,`ariaLabel`],ariaLabelledBy:[1,`ariaLabelledBy`]},features:[Hu([K,{provide:ge,useExisting:n},{provide:hM,useExisting:n}]),Vw([q]),wm],decls:7,vars:18,consts:[[4,`ngTemplateOutlet`,`ngTemplateOutletContext`],[3,`pBind`],[3,`value`,`labelPosition`,`labelOrientation`,`min`,`max`,`iconTemplate`,`pt`,`unstyled`],[3,`class`,`pBind`,`ngStyle`],[3,`pBind`,`ngStyle`]],template:function(l,e){l&1&&(aS(0,i,2,7),Tm(1,g,1,0,`ng-container`,0),Zs(2,`div`,1),fS(3,fe,2,11,null,null,e.trackByFn,!0),Fu(),Tm(5,Te,1,0,`ng-container`,0),aS(6,ye,2,7)),l&2&&(lS(e.labelPosition()===`start`?0:-1),tb(),Om(`ngTemplateOutlet`,e.startTemplate()||e._startTemplate)(`ngTemplateOutletContext`,cT(10,h,e.value(),e.totalPercent(),e.percentages())),tb(),$S(e.cx(`meters`)),Om(`pBind`,e.ptm(`meters`)),xm(`data-p`,e.dataP),tb(),pS(e.value()),tb(2),Om(`ngTemplateOutlet`,e.endTemplate()||e._endTemplate)(`ngTemplateOutletContext`,cT(14,h,e.value(),e.totalPercent(),e.percentages())),tb(),lS(e.labelPosition()===`end`?6:-1))},dependencies:[nd,y_,m_,Me,x2,q],encapsulation:2})})()}return n})();var He=(()=>{class n{static ɵfac=function(o){return new(o||n)};static ɵmod=$o({type:n});static ɵinj=Xn({imports:[be,x2,x2]})}return n})();export{be as n,He as t};