import{Aa as xm,Bt as A2,Ca as wB,Da as x2,Ea as wm,Ht as AU,Ir as Xn,Kr as Zs,Lt as $o,Pt as $S,Qr as aS,Si as g,Ta as wS,Un as Om,Vr as Yt,Wn as P,Xi as pS,Yt as Bm,_i as fS,ai as bS,cr as Sh,da as tb,fi as dS,gn as Hu,hn as Hm,ii as bB,in as ES,ja as y_,kr as Vw,li as ca,ln as Fm,lt as q,mr as Tm,nr as Rr,oa as sT,or as SS,qi as nd,tr as Rm,un as Fu,ur as T,wi as hM,zi as lS}from"./main-LIKQR2UW.js";var Z=`
    .p-timeline {
        display: flex;
        flex-grow: 1;
        flex-direction: column;
        direction: ltr;
        list-style: none;
        margin: 0;
        padding: 0;
    }

    .p-timeline-left .p-timeline-event-opposite {
        text-align: right;
    }

    .p-timeline-left .p-timeline-event-content {
        text-align: left;
    }

    .p-timeline-right .p-timeline-event {
        flex-direction: row-reverse;
    }

    .p-timeline-right .p-timeline-event-opposite {
        text-align: left;
    }

    .p-timeline-right .p-timeline-event-content {
        text-align: right;
    }

    .p-timeline-vertical.p-timeline-alternate .p-timeline-event:nth-child(even) {
        flex-direction: row-reverse;
    }

    .p-timeline-vertical.p-timeline-alternate .p-timeline-event:nth-child(odd) .p-timeline-event-opposite {
        text-align: right;
    }

    .p-timeline-vertical.p-timeline-alternate .p-timeline-event:nth-child(odd) .p-timeline-event-content {
        text-align: left;
    }

    .p-timeline-vertical.p-timeline-alternate .p-timeline-event:nth-child(even) .p-timeline-event-opposite {
        text-align: left;
    }

    .p-timeline-vertical.p-timeline-alternate .p-timeline-event:nth-child(even) .p-timeline-event-content {
        text-align: right;
    }

    .p-timeline-vertical .p-timeline-event-opposite,
    .p-timeline-vertical .p-timeline-event-content {
        padding: dt('timeline.vertical.event.content.padding');
    }

    .p-timeline-vertical .p-timeline-event-connector {
        width: dt('timeline.event.connector.size');
    }

    .p-timeline-event {
        display: flex;
        position: relative;
        min-height: dt('timeline.event.min.height');
    }

    .p-timeline-event:last-child {
        min-height: 0;
    }

    .p-timeline-event-opposite {
        flex: 1;
    }

    .p-timeline-event-content {
        flex: 1;
    }

    .p-timeline-event-separator {
        flex: 0;
        display: flex;
        align-items: center;
        flex-direction: column;
    }

    .p-timeline-event-marker {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        position: relative;
        align-self: baseline;
        border-width: dt('timeline.event.marker.border.width');
        border-style: solid;
        border-color: dt('timeline.event.marker.border.color');
        border-radius: dt('timeline.event.marker.border.radius');
        width: dt('timeline.event.marker.size');
        height: dt('timeline.event.marker.size');
        background: dt('timeline.event.marker.background');
    }

    .p-timeline-event-marker::before {
        content: ' ';
        border-radius: dt('timeline.event.marker.content.border.radius');
        width: dt('timeline.event.marker.content.size');
        height: dt('timeline.event.marker.content.size');
        background: dt('timeline.event.marker.content.background');
    }

    .p-timeline-event-marker::after {
        content: ' ';
        position: absolute;
        width: 100%;
        height: 100%;
        border-radius: dt('timeline.event.marker.border.radius');
        box-shadow: dt('timeline.event.marker.content.inset.shadow');
    }

    .p-timeline-event-connector {
        flex-grow: 1;
        background: dt('timeline.event.connector.color');
    }

    .p-timeline-horizontal {
        flex-direction: row;
    }

    .p-timeline-horizontal .p-timeline-event {
        flex-direction: column;
        flex: 1;
    }

    .p-timeline-horizontal .p-timeline-event:last-child {
        flex: 0;
    }

    .p-timeline-horizontal .p-timeline-event-separator {
        flex-direction: row;
    }

    .p-timeline-horizontal .p-timeline-event-connector {
        width: 100%;
        height: dt('timeline.event.connector.size');
    }

    .p-timeline-horizontal .p-timeline-event-opposite,
    .p-timeline-horizontal .p-timeline-event-content {
        padding: dt('timeline.horizontal.event.content.padding');
    }

    .p-timeline-horizontal.p-timeline-alternate .p-timeline-event:nth-child(even) {
        flex-direction: column-reverse;
    }

    .p-timeline-bottom .p-timeline-event {
        flex-direction: column-reverse;
    }
`;var me={root:({instance:t})=>[`p-timeline p-component`,`p-timeline-`+t.align(),`p-timeline-`+t.layout()],event:`p-timeline-event`,eventOpposite:`p-timeline-event-opposite`,eventSeparator:`p-timeline-event-separator`,eventMarker:`p-timeline-event-marker`,eventConnector:`p-timeline-event-connector`,eventContent:`p-timeline-event-content`};var ee=(()=>{class t extends Rr{name=`timeline`;style=Z;classes=me;static ɵfac=(()=>{let l;return function(u){return(l||(l=Sh(t)))(u||t)}})();static ɵprov=P({token:t,factory:t.ɵfac})}return t})();var te=new T(`TIMELINE_INSTANCE`);var de=(()=>{class t extends AU{componentName=`Timeline`;bindDirectiveInstance=g(q,{self:!0});$pcTimeline=g(te,{optional:!0,skipSelf:!0})??void 0;onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms([`host`,`root`]))}value=Yt();styleClass=Yt();align=Yt(`left`);layout=Yt(`vertical`);ariaLabel=Yt();ariaLabelledBy=Yt();contentTemplate=bB(`content`,{descendants:!1});oppositeTemplate=bB(`opposite`,{descendants:!1});markerTemplate;templates=wB(A2);_contentTemplate;_oppositeTemplate;_markerTemplate;_componentStyle=g(ee);getBlockableElement(){return this.el.nativeElement.children[0]}onAfterContentInit(){this.templates().forEach(l=>{switch(l.getType()){case`content`:this._contentTemplate=l.template;break;case`opposite`:this._oppositeTemplate=l.template;break;case`marker`:this._markerTemplate=l.template}})}get dataP(){return this.cn({[this.layout()]:this.layout(),[this.align()]:this.align()})}static ɵfac=(()=>{let l;return function(u){return(l||(l=Sh(t)))(u||t)}})();static ɵcmp=(function(){let l=[`content`],v=[`opposite`],u=[`marker`],k=n=>({$implicit:n});function ne(n,a){n&1&&Fm(0)}function ie(n,a){n&1&&Fm(0)}function ae(n,a){if(n&1&&Tm(0,ie,1,0,`ng-container`,3),n&2){let e=ES().$implicit,o=ES();Om(`ngTemplateOutlet`,o.markerTemplate||o._markerTemplate)(`ngTemplateOutletContext`,sT(2,k,e))}}function le(n,a){if(n&1&&Rm(0,`div`,2),n&2){let e=ES(2);$S(e.cx(`eventMarker`)),Om(`pBind`,e.ptm(`eventMarker`)),xm(`data-p`,e.dataP)}}function re(n,a){if(n&1&&Rm(0,`div`,2),n&2){let e=ES(2);$S(e.cx(`eventConnector`)),Om(`pBind`,e.ptm(`eventConnector`)),xm(`data-p`,e.dataP)}}function oe(n,a){n&1&&Fm(0)}function pe(n,a){if(n&1&&(Zs(0,`div`,1)(1,`div`,2),Tm(2,ne,1,0,`ng-container`,3),Fu(),Zs(3,`div`,2),aS(4,ae,1,4,`ng-container`)(5,le,1,4,`div`,4),aS(6,re,1,4,`div`,4),Fu(),Zs(7,`div`,2),Tm(8,oe,1,0,`ng-container`,3),Fu()()),n&2){let e=a.$implicit,o=a.$index,g=a.$count,i=ES();$S(i.cx(`event`)),Om(`pBind`,i.ptm(`event`)),xm(`data-p`,i.dataP),tb(),$S(i.cx(`eventOpposite`)),Om(`pBind`,i.ptm(`eventOpposite`)),xm(`data-p`,i.dataP),tb(),Om(`ngTemplateOutlet`,i.oppositeTemplate()||i._oppositeTemplate)(`ngTemplateOutletContext`,sT(22,k,e)),tb(),$S(i.cx(`eventSeparator`)),Om(`pBind`,i.ptm(`eventSeparator`)),xm(`data-p`,i.dataP),tb(),lS(i.markerTemplate||i._markerTemplate?4:5),tb(2),lS(o!==g-1?6:-1),tb(),$S(i.cx(`eventContent`)),Om(`pBind`,i.ptm(`eventContent`)),xm(`data-p`,i.dataP),tb(),Om(`ngTemplateOutlet`,i.contentTemplate()||i._contentTemplate)(`ngTemplateOutletContext`,sT(24,k,e))}}return ca({type:t,selectors:[[`p-timeline`]],contentQueries:function(a,e,o){if(a&1&&(Hm(o,e.contentTemplate,l,4)(o,e.oppositeTemplate,v,4)(o,e.templates,A2,4),Bm(o,u,4)),a&2){SS(3);let g;bS(g=wS())&&(e.markerTemplate=g.first)}},hostVars:6,hostBindings:function(a,e){a&2&&(xm(`data-p`,e.dataP)(`role`,`list`)(`aria-label`,e.ariaLabelledBy()?void 0:e.ariaLabel())(`aria-labelledby`,e.ariaLabelledBy()),$S(e.cn(e.cx(`root`),e.styleClass())))},inputs:{value:[1,`value`],styleClass:[1,`styleClass`],align:[1,`align`],layout:[1,`layout`],ariaLabel:[1,`ariaLabel`],ariaLabelledBy:[1,`ariaLabelledBy`]},features:[Hu([ee,{provide:te,useExisting:t},{provide:hM,useExisting:t}]),Vw([q]),wm],decls:2,vars:0,consts:[[`role`,`listitem`,3,`pBind`,`class`],[`role`,`listitem`,3,`pBind`],[3,`pBind`],[4,`ngTemplateOutlet`,`ngTemplateOutletContext`],[3,`pBind`,`class`]],template:function(a,e){a&1&&fS(0,pe,9,26,`div`,0,dS),a&2&&pS(e.value())},dependencies:[nd,y_,x2,q],encapsulation:2})})()}return t})();var we=(()=>{class t{static ɵfac=function(v){return new(v||t)};static ɵmod=$o({type:t});static ɵinj=Xn({imports:[de,x2,x2]})}return t})();export{we as n,de as t};