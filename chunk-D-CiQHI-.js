import{t as u}from"./chunk-BiaBKpsr.js";import{Aa as xm,Ar as W,Bt as A2,Ca as wB,Da as x2,Ea as wm,Gi as ma,Ht as AU,Ir as Xn,Kr as Zs,Lt as $o,Mi as jm,Nr as Wf,Pt as $S,Qr as aS,Si as g,Ta as wS,Un as Om,Vr as Yt,Wi as m_,Wn as P,Xi as pS,Yn as QS,Yt as Bm,_i as fS,aa as ry,ai as bS,at as m,cr as Sh,ct as F,da as tb,fi as dS,fn as HH,gn as Hu,hn as Hm,ia as rp,in as ES,ja as y_,kr as Vw,li as ca,ln as Fm,lt as q,mr as Tm,nn as DS,nr as Rr,oa as sT,or as SS,pn as He,qi as nd,rn as EB,tr as Rm,un as Fu,ur as T,vn as IB,wi as hM,xr as Ut,yr as Uf,zi as lS,zr as YT}from"./main-LIKQR2UW.js";var ze=`
    .p-organizationchart-table {
        border-spacing: 0;
        border-collapse: separate;
        margin: 0 auto;
    }

    .p-organizationchart-table > tbody > tr > td {
        text-align: center;
        vertical-align: top;
        padding: 0 dt('organizationchart.gutter');
    }

    .p-organizationchart-node {
        display: inline-block;
        position: relative;
        border: 1px solid dt('organizationchart.node.border.color');
        background: dt('organizationchart.node.background');
        color: dt('organizationchart.node.color');
        padding: dt('organizationchart.node.padding');
        border-radius: dt('organizationchart.node.border.radius');
        transition:
            background dt('organizationchart.transition.duration'),
            border-color dt('organizationchart.transition.duration'),
            color dt('organizationchart.transition.duration'),
            box-shadow dt('organizationchart.transition.duration');
    }

    .p-organizationchart-node:has(.p-organizationchart-node-toggle-button) {
        padding: dt('organizationchart.node.toggleable.padding');
    }

    .p-organizationchart-node.p-organizationchart-node-selectable:not(.p-organizationchart-node-selected):hover {
        background: dt('organizationchart.node.hover.background');
        color: dt('organizationchart.node.hover.color');
    }

    .p-organizationchart-node-selected {
        background: dt('organizationchart.node.selected.background');
        color: dt('organizationchart.node.selected.color');
    }

    .p-organizationchart-node-toggle-button {
        position: absolute;
        inset-block-end: calc(-1 * calc(dt('organizationchart.node.toggle.button.size') / 2));
        margin-inline-start: calc(-1 * calc(dt('organizationchart.node.toggle.button.size') / 2));
        z-index: 2;
        inset-inline-start: 50%;
        user-select: none;
        cursor: pointer;
        width: dt('organizationchart.node.toggle.button.size');
        height: dt('organizationchart.node.toggle.button.size');
        text-decoration: none;
        background: dt('organizationchart.node.toggle.button.background');
        color: dt('organizationchart.node.toggle.button.color');
        border-radius: dt('organizationchart.node.toggle.button.border.radius');
        border: 1px solid dt('organizationchart.node.toggle.button.border.color');
        display: inline-flex;
        justify-content: center;
        align-items: center;
        outline-color: transparent;
        transition:
            background dt('organizationchart.transition.duration'),
            color dt('organizationchart.transition.duration'),
            border-color dt('organizationchart.transition.duration'),
            outline-color dt('organizationchart.transition.duration'),
            box-shadow dt('organizationchart.transition.duration');
    }

    .p-organizationchart-node-toggle-button:hover {
        background: dt('organizationchart.node.toggle.button.hover.background');
        color: dt('organizationchart.node.toggle.button.hover.color');
    }

    .p-organizationchart-node-toggle-button:focus-visible {
        box-shadow: dt('organizationchart.node.toggle.button.focus.ring.shadow');
        outline: dt('organizationchart.node.toggle.button.focus.ring.width') dt('organizationchart.node.toggle.button.focus.ring.style') dt('organizationchart.node.toggle.button.focus.ring.color');
        outline-offset: dt('organizationchart.node.toggle.button.focus.ring.offset');
    }

    .p-organizationchart-node-toggle-button-icon {
        position: relative;
        inset-block-start: 1px;
    }

    .p-organizationchart-connector-down {
        margin: 0 auto;
        height: dt('organizationchart.connector.height');
        width: 1px;
        background: dt('organizationchart.connector.color');
    }

    .p-organizationchart-connector-right {
        border-radius: 0;
    }

    .p-organizationchart-connector-left {
        border-radius: 0;
        border-inline-end: 1px solid dt('organizationchart.connector.color');
    }

    .p-organizationchart-connector-top {
        border-block-start: 1px solid dt('organizationchart.connector.color');
    }

    .p-organizationchart-node-selectable {
        cursor: pointer;
    }

    .p-organizationchart-connectors :nth-child(1 of .p-organizationchart-connector-left) {
        border-inline-end: 0 none;
    }

    .p-organizationchart-connectors :nth-last-child(1 of .p-organizationchart-connector-left) {
        border-start-end-radius: dt('organizationchart.connector.border.radius');
    }

    .p-organizationchart-connectors :nth-child(1 of .p-organizationchart-connector-right) {
        border-inline-start: 1px solid dt('organizationchart.connector.color');
        border-start-start-radius: dt('organizationchart.connector.border.radius');
    }
`;var Ve={root:({instance:o})=>[`p-organizationchart p-component`,{"p-organizationchart-preservespace":o.preserveSpace()}],table:`p-organizationchart-table`,node:({instance:o})=>[`p-organizationchart-node`,{"p-organizationchart-node":!0,"p-organizationchart-node-selectable":o.chart.selectionMode()&&o.node().selectable!==!1,"p-organizationchart-node-selected":o.isSelected()}],nodeToggleButton:`p-organizationchart-node-toggle-button`,nodeToggleButtonIcon:`p-organizationchart-node-toggle-button-icon`,connectors:`p-organizationchart-connectors`,connectorDown:`p-organizationchart-connector-down`,connectorLeft:({first:o})=>[`p-organizationchart-connector-left`,{"p-organizationchart-connector-top":!o}],connectorRight:({last:o})=>[`p-organizationchart-connector-right`,{"p-organizationchart-connector-top":!o}],nodeChildren:`p-organizationchart-node-children`};var A=(()=>{class o extends Rr{name=`organizationchart`;style=ze;classes=Ve;static ɵfac=(()=>{let t;return function(s){return(t||(t=Sh(o)))(s||o)}})();static ɵprov=P({token:o,factory:o.ɵfac})}return o})();var ve=new T(`ORGANIZATIONCHART_INSTANCE`);var Ne=(()=>{class o extends AU{cd=g(ma);node=Yt();root=Yt(void 0,{transform:YT});first=Yt(void 0,{transform:YT});last=Yt(void 0,{transform:YT});collapsible=Yt(void 0,{transform:YT});chart;subscription;_componentStyle=g(A);constructor(){let t=g(L);super(),this.chart=t,this.subscription=this.chart.selectionSource$.subscribe(()=>{this.cd.markForCheck()})}get leaf(){let t=this.node();if(t)return t.leaf==!1?!1:!(t.children&&t.children.length)}get colspan(){let t=this.node();if(t)return t.children&&t.children.length?t.children.length*2:null}getChildStyle(t){return{visibility:!this.leaf&&t.expanded?`inherit`:`hidden`}}getPTOptions(t){let i=this.node();return this.ptm(t,{context:{expanded:i?.expanded,selectable:i?.selectable!==!1&&this.chart.selectionMode(),selected:this.isSelected(),toggleable:this.collapsible()&&!this.leaf,active:this.isSelected()}})}getNodeOptions(t,i){return this.ptm(i,{context:{lineTop:t}})}onNodeClick(t,i){this.chart.onNodeClick(t,i)}toggleNode(t,i){i.expanded=!i.expanded,i.expanded?this.chart.onNodeExpand.emit({originalEvent:t,node:this.node()}):this.chart.onNodeCollapse.emit({originalEvent:t,node:this.node()}),t.preventDefault()}isSelected(){return this.chart.isSelected(this.node())}onDestroy(){this.subscription.unsubscribe()}static ɵfac=function(i){return new(i||o)};static ɵcmp=(function(){let t=n=>({$implicit:n}),i=n=>({first:n}),s=n=>({last:n});function C(n,d){if(n&1&&(Zs(0,`div`),QS(1),Fu()),n&2){let e=ES(2);tb(),ry(e.node().label)}}function l(n,d){n&1&&Fm(0)}function I(n,d){if(n&1&&(Zs(0,`div`),Tm(1,l,1,0,`ng-container`,5),Fu()),n&2){let e=ES(2);tb(),Om(`ngTemplateOutlet`,e.chart.getTemplateForNode(e.node()))(`ngTemplateOutletContext`,sT(2,t,e.node()))}}function O(n,d){if(n&1&&(rp(),Rm(0,`svg`,11)),n&2){let e=ES(5);$S(e.cx(`nodeToggleButtonIcon`)),Om(`pBind`,e.getPTOptions(`nodeToggleButtonIcon`))}}function Se(n,d){if(n&1&&(rp(),Rm(0,`svg`,12)),n&2){let e=ES(5);$S(e.cx(`nodeToggleButtonIcon`)),Om(`pBind`,e.getPTOptions(`nodeToggleButtonIcon`))}}function Be(n,d){if(n&1&&(aS(0,O,1,3,`svg`,9),aS(1,Se,1,3,`svg`,10)),n&2){let e=ES(4);lS(e.node().expanded?0:-1),tb(),lS(e.node().expanded?-1:1)}}function Oe(n,d){}function Me(n,d){n&1&&Tm(0,Oe,0,0,`ng-template`)}function Ie(n,d){if(n&1&&(Zs(0,`span`,13),Tm(1,Me,1,0,null,5),Fu()),n&2){let e=ES(4);$S(e.cx(`nodeToggleButtonIcon`)),Om(`pBind`,e.getPTOptions(`nodeToggleButtonIcon`)),tb(),Om(`ngTemplateOutlet`,e.chart.togglerIconTemplate||e.chart._togglerIconTemplate)(`ngTemplateOutletContext`,sT(5,t,e.node().expanded))}}function we(n,d){if(n&1){let e=DS();Zs(0,`a`,7),jm(`click`,function(p){Uf(e);let g=ES(3);return Wf(g.toggleNode(p,g.node()))})(`keydown.enter`,function(p){Uf(e);let g=ES(3);return Wf(g.toggleNode(p,g.node()))})(`keydown.space`,function(p){Uf(e);let g=ES(3);return Wf(g.toggleNode(p,g.node()))}),aS(1,Be,2,2),aS(2,Ie,2,7,`span`,8),Fu()}if(n&2){let e=ES(3);$S(e.cx(`nodeToggleButton`)),Om(`pBind`,e.getPTOptions(`nodeToggleButton`)),xm(`aria-label`,e.node().expanded?`Collapse`:`Expand`)(`aria-expanded`,!!e.node().expanded),tb(),lS(!e.chart.togglerIconTemplate&&!e.chart._togglerIconTemplate?1:-1),tb(),lS(e.chart.togglerIconTemplate||e.chart._togglerIconTemplate?2:-1)}}function ke(n,d){if(n&1&&aS(0,we,3,7,`a`,6),n&2){let e=ES(2);lS(e.leaf?-1:0)}}function De(n,d){if(n&1&&(Zs(0,`td`,0),Rm(1,`div`,3),Fu()),n&2){let e=ES(2);Om(`pBind`,e.ptm(`lineCell`)),xm(`colspan`,e.colspan),tb(),$S(e.cx(`connectorDown`)),Om(`pBind`,e.ptm(`connectorDown`))}}function Ee(n,d){if(n&1&&(Zs(0,`td`,0),QS(1,`\xA0`),Fu(),Zs(2,`td`,0),QS(3,`\xA0`),Fu()),n&2){let e=d.$index,f=d.$count,p=ES(3);$S(p.cx(`connectorLeft`,sT(6,i,e===0))),Om(`pBind`,p.getNodeOptions(e!==0,`connectorLeft`)),tb(2),$S(p.cx(`connectorRight`,sT(8,s,e===f-1))),Om(`pBind`,p.getNodeOptions(e!==p.node().children.length-1,`connectorRight`))}}function Fe(n,d){if(n&1&&fS(0,Ee,4,10,null,null,dS),n&2){let e=ES(2);pS(e.node().children)}}function Ae(n,d){if(n&1&&(Zs(0,`td`,4),Rm(1,`table`,14),Fu()),n&2){let e=d.$implicit,f=ES(2);Om(`pBind`,f.ptm(`nodeCell`)),tb(),$S(f.cx(`table`)),Om(`unstyled`,f.unstyled())(`pt`,f.pt)(`node`,e)(`collapsible`,f.node().children&&f.node().children.length>0&&f.collapsible())}}function Le(n,d){if(n&1){let e=DS();Zs(0,`tbody`,0)(1,`tr`,0)(2,`td`,0)(3,`div`,1),jm(`click`,function(p){Uf(e);let g=ES();return Wf(g.onNodeClick(p,g.node()))})(`keydown.enter`,function(p){Uf(e);let g=ES();return Wf(g.onNodeClick(p,g.node()))})(`keydown.space`,function(p){Uf(e);let g=ES();return Wf(g.onNodeClick(p,g.node()))}),aS(4,C,2,1,`div`),aS(5,I,2,4,`div`),aS(6,ke,1,1),Fu()()(),Zs(7,`tr`,2)(8,`td`,0),Rm(9,`div`,3),Fu()(),Zs(10,`tr`,2),aS(11,De,2,5,`td`,0),aS(12,Fe,2,0),Fu(),Zs(13,`tr`,2),fS(14,Ae,2,7,`td`,4,dS),Fu()()}if(n&2){let e=ES();Om(`pBind`,e.ptm(`body`)),tb(),Om(`pBind`,e.ptm(`row`)),tb(),Om(`pBind`,e.ptm(`cell`)),xm(`colspan`,e.colspan),tb(),$S(e.cn(e.cx(`node`),e.node().styleClass)),Om(`pBind`,e.getPTOptions(`node`)),xm(`aria-label`,e.chart.getTemplateForNode(e.node())?void 0:e.node().label)(`aria-selected`,e.chart.selectionMode()&&e.node().selectable!==!1?e.isSelected():void 0)(`aria-expanded`,!e.leaf&&e.collapsible()?!!e.node().expanded:void 0)(`tabindex`,e.chart.selectionMode()&&e.node().selectable!==!1?0:void 0),tb(),lS(e.chart.getTemplateForNode(e.node())?-1:4),tb(),lS(e.chart.getTemplateForNode(e.node())?5:-1),tb(),lS(e.collapsible()?6:-1),tb(),$S(e.cx(`connectors`)),Om(`ngStyle`,e.getChildStyle(e.node()))(`pBind`,e.ptm(`connectors`)),tb(),Om(`pBind`,e.ptm(`lineCell`)),xm(`colspan`,e.colspan),tb(),$S(e.cx(`connectorDown`)),Om(`pBind`,e.ptm(`connectorDown`)),tb(),$S(e.cx(`connectors`)),Om(`ngStyle`,e.getChildStyle(e.node()))(`pBind`,e.ptm(`connectors`)),tb(),lS(e.node().children&&e.node().children.length===1?11:-1),tb(),lS(e.node().children&&e.node().children.length>1?12:-1),tb(),$S(e.cx(`nodeChildren`)),Om(`ngStyle`,e.getChildStyle(e.node()))(`pBind`,e.ptm(`nodeChildren`)),tb(),pS(e.node().children)}}return ca({type:o,selectors:[[``,`pOrganizationChartNode`,``]],inputs:{node:[1,`node`],root:[1,`root`],first:[1,`first`],last:[1,`last`],collapsible:[1,`collapsible`]},features:[Hu([A,{provide:hM,useExisting:o}]),wm],decls:1,vars:1,consts:[[`role`,`presentation`,3,`pBind`],[`role`,`treeitem`,3,`click`,`keydown.enter`,`keydown.space`,`pBind`],[`role`,`presentation`,3,`ngStyle`,`pBind`],[3,`pBind`],[`colspan`,`2`,`role`,`presentation`,3,`pBind`],[4,`ngTemplateOutlet`,`ngTemplateOutletContext`],[`tabindex`,`0`,3,`class`,`pBind`],[`tabindex`,`0`,3,`click`,`keydown.enter`,`keydown.space`,`pBind`],[`aria-hidden`,`true`,3,`class`,`pBind`],[`data-p-icon`,`chevron-down`,`aria-hidden`,`true`,3,`class`,`pBind`],[`data-p-icon`,`chevron-up`,`aria-hidden`,`true`,3,`class`,`pBind`],[`data-p-icon`,`chevron-down`,`aria-hidden`,`true`,3,`pBind`],[`data-p-icon`,`chevron-up`,`aria-hidden`,`true`,3,`pBind`],[`aria-hidden`,`true`,3,`pBind`],[`role`,`presentation`,`pOrganizationChartNode`,``,3,`unstyled`,`pt`,`node`,`collapsible`]],template:function(d,e){d&1&&aS(0,Le,16,33,`tbody`,0),d&2&&lS(e.node()?0:-1)},dependencies:[o,nd,y_,m_,m,u,x2,F,q],encapsulation:2})})()}return o})();var L=(()=>{class o extends AU{el=g(He);cd=g(ma);componentName=`OrganizationChart`;value=Yt();styleClass=Yt();selectionMode=Yt();collapsible=Yt(void 0,{transform:YT});preserveSpace=Yt(!0,{transform:YT});ariaLabel=Yt();ariaLabelledBy=Yt();selection=IB();onNodeSelect=EB();onNodeUnselect=EB();onNodeExpand=EB();onNodeCollapse=EB();templates=wB(A2);togglerIconTemplate;templateMap;_togglerIconTemplate;selectionSource=new W;initialized;selectionSource$=this.selectionSource.asObservable();_componentStyle=g(A);bindDirectiveInstance=g(q,{self:!0});$pcOrganizationChart=g(ve,{optional:!0,skipSelf:!0})??void 0;constructor(){super(),Ut(()=>{this.selection(),this.initialized&&this.selectionSource.next(null)})}ngAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms([`host`,`root`]))}get root(){let t=this.value();return t&&t.length?t[0]:null}onAfterContentInit(){this.templates().length&&(this.templateMap={}),this.templates().forEach(t=>{t.getType()===`togglericon`?this._togglerIconTemplate=t.template:this.templateMap[t.getType()]=t.template}),this.initialized=!0}getTemplateForNode(t){return this.templateMap?t.type?this.templateMap[t.type]:this.templateMap.default:null}onNodeClick(t,i){let s=t.target;if(!(HH(s,`data-pc-section`,`nodetogglebutton`)||HH(s,`data-pc-section`,`nodetogglebuttonicon`))&&this.selectionMode()){if(i.selectable===!1)return;let C=this.findIndexInSelection(i),l=C>=0;this.selectionMode()===`single`?l?(this.selection.set(null),this.onNodeUnselect.emit({originalEvent:t,node:i})):(this.selection.set(i),this.onNodeSelect.emit({originalEvent:t,node:i})):this.selectionMode()===`multiple`&&(l?(this.selection.set(this.selection().filter((I,O)=>O!=C)),this.onNodeUnselect.emit({originalEvent:t,node:i})):(this.selection.set([...this.selection()||[],i]),this.onNodeSelect.emit({originalEvent:t,node:i})))}}findIndexInSelection(t){let i=-1;if(this.selectionMode()&&this.selection()){if(this.selectionMode()===`single`)i=this.selection()==t?0:-1;else if(this.selectionMode()===`multiple`){for(let s=0;s<this.selection().length;s++)if(this.selection()[s]==t){i=s;break}}}return i}isSelected(t){return this.findIndexInSelection(t)!=-1}static ɵfac=function(i){return new(i||o)};static ɵcmp=(function(){let t=[`togglericon`];function i(s,C){if(s&1&&Rm(0,`table`,1),s&2){let l=ES();$S(l.cx(`table`)),Om(`collapsible`,l.collapsible())(`pt`,l.pt)(`unstyled`,l.unstyled())(`node`,l.root)(`pBind`,l.ptm(`table`))}}return ca({type:o,selectors:[[`p-organizationChart`],[`p-organization-chart`],[`p-organizationchart`]],contentQueries:function(C,l,I){if(C&1&&(Hm(I,l.templates,A2,4),Bm(I,t,4)),C&2){SS();let O;bS(O=wS())&&(l.togglerIconTemplate=O.first)}},hostVars:6,hostBindings:function(C,l){C&2&&(xm(`role`,`tree`)(`aria-label`,l.ariaLabelledBy()?void 0:l.ariaLabel())(`aria-labelledby`,l.ariaLabelledBy())(`aria-multiselectable`,l.selectionMode()===`multiple`?`true`:void 0),$S(l.cn(l.cx(`root`),l.styleClass())))},inputs:{value:[1,`value`],styleClass:[1,`styleClass`],selectionMode:[1,`selectionMode`],collapsible:[1,`collapsible`],preserveSpace:[1,`preserveSpace`],ariaLabel:[1,`ariaLabel`],ariaLabelledBy:[1,`ariaLabelledBy`],selection:[1,`selection`]},outputs:{selection:`selectionChange`,onNodeSelect:`onNodeSelect`,onNodeUnselect:`onNodeUnselect`,onNodeExpand:`onNodeExpand`,onNodeCollapse:`onNodeCollapse`},features:[Hu([A,{provide:ve,useExisting:o},{provide:hM,useExisting:o}]),Vw([q]),wm],decls:1,vars:1,consts:[[`role`,`presentation`,`pOrganizationChartNode`,``,3,`class`,`collapsible`,`pt`,`unstyled`,`node`,`pBind`],[`role`,`presentation`,`pOrganizationChartNode`,``,3,`collapsible`,`pt`,`unstyled`,`node`,`pBind`]],template:function(C,l){C&1&&aS(0,i,1,7,`table`,0),C&2&&lS(l.root?0:-1)},dependencies:[nd,Ne,x2,F,q],encapsulation:2})})()}return o})();var Te=(()=>{class o{static ɵfac=function(i){return new(i||o)};static ɵmod=$o({type:o});static ɵinj=Xn({imports:[L,Ne,x2,x2]})}return o})();var ut=(()=>{class o{constructor(){this.data=[{label:`CEO`,expanded:!0,children:[{label:`CTO`,expanded:!0,children:[{label:`Dev Lead`},{label:`QA Lead`}]},{label:`CFO`,expanded:!0,children:[{label:`Accountant`}]}]}]}static{this.ɵfac=function(i){return new(i||o)}}static{this.ɵcmp=ca({type:o,selectors:[[`uk-organizationchart-demo`]],decls:6,vars:1,consts:[[1,`demo-page__title`],[1,`demo-section`],[1,`demo-section__title`],[3,`value`]],template:function(i,s){i&1&&(Zs(0,`h1`,0),QS(1,`OrganizationChart`),Fu(),Zs(2,`section`,1)(3,`h2`,2),QS(4,`Basic`),Fu(),Rm(5,`p-organizationChart`,3),Fu()),i&2&&(tb(5),Om(`value`,s.data))},dependencies:[Te,L],encapsulation:2})}}return o})();export{ut as OrganizationChartDemo};