import{$i as pa,Aa as xm,Bt as A2,Ca as wB,Da as x2,Ea as wm,En as Ki,Fi as kH,Hn as O_,Ht as AU,Ir as Xn,Kr as Zs,Lt as $o,Mi as jm,Nr as Wf,Oi as iT,On as Ky,Pt as $S,Qr as aS,Qt as CT,Si as g,Sr as Uy,Un as Om,Ur as ZT,Vr as Yt,Wi as m_,Wn as P,Xi as pS,Yn as QS,_i as fS,_n as Hy,cr as Sh,ct as F,da as tb,fi as dS,gi as fH,gn as Hu,hn as Hm,ii as bB,in as ES,ja as y_,ka as x_,kr as Vw,li as ca,ln as Fm,lt as q$1,mr as Tm,nn as DS,nr as Rr,or as SS,qi as nd,qt as BH,rn as EB,un as Fu,ur as T,wi as hM,xr as Ut,yr as Uf,zi as lS}from"./main-LIKQR2UW.js";var ve=`
    .p-splitter {
        display: flex;
        flex-wrap: nowrap;
        border: 1px solid dt('splitter.border.color');
        background: dt('splitter.background');
        border-radius: dt('border.radius.md');
        color: dt('splitter.color');
    }

    .p-splitter-vertical {
        flex-direction: column;
    }

    .p-splitter-gutter {
        flex-grow: 0;
        flex-shrink: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 1;
        background: dt('splitter.gutter.background');
    }

    .p-splitter-gutter-handle {
        border-radius: dt('splitter.handle.border.radius');
        background: dt('splitter.handle.background');
        transition:
            outline-color dt('splitter.transition.duration'),
            box-shadow dt('splitter.transition.duration');
        outline-color: transparent;
    }

    .p-splitter-gutter-handle:focus-visible {
        box-shadow: dt('splitter.handle.focus.ring.shadow');
        outline: dt('splitter.handle.focus.ring.width') dt('splitter.handle.focus.ring.style') dt('splitter.handle.focus.ring.color');
        outline-offset: dt('splitter.handle.focus.ring.offset');
    }

    .p-splitter-horizontal.p-splitter-resizing {
        cursor: col-resize;
        user-select: none;
    }

    .p-splitter-vertical.p-splitter-resizing {
        cursor: row-resize;
        user-select: none;
    }

    .p-splitter-horizontal > .p-splitter-gutter > .p-splitter-gutter-handle {
        height: dt('splitter.handle.size');
        width: 100%;
    }

    .p-splitter-vertical > .p-splitter-gutter > .p-splitter-gutter-handle {
        width: dt('splitter.handle.size');
        height: 100%;
    }

    .p-splitter-horizontal > .p-splitter-gutter {
        cursor: col-resize;
    }

    .p-splitter-vertical > .p-splitter-gutter {
        cursor: row-resize;
    }

    .p-splitterpanel {
        flex-grow: 1;
        overflow: hidden;
    }

    .p-splitterpanel-nested {
        display: flex;
    }

    .p-splitterpanel .p-splitter {
        flex-grow: 1;
        min-width: 0;
        min-height: 0;
        border: 0 none;
    }
`;var we={root:({instance:i})=>[`p-splitter p-component`,`p-splitter-`+i.layout()],panel:({instance:i})=>[`p-splitterpanel`,{"p-splitterpanel-nested":i.nestedState()}],gutter:`p-splitter-gutter`,gutterHandle:`p-splitter-gutter-handle`};var be={root:({instance:i})=>[{display:`flex`,"flex-wrap":`nowrap`},i.layout()===`vertical`?{"flex-direction":`column`}:``]};var ye=(()=>{class i extends Rr{name=`splitter`;style=ve;classes=we;inlineStyles=be;static ɵfac=(()=>{let e;return function(s){return(e||(e=Sh(i)))(s||i)}})();static ɵprov=P({token:i,factory:i.ɵfac})}return i})();var xe=new T(`SPLITTER_INSTANCE`);var q=(()=>{class i extends AU{componentName=`Splitter`;$pcSplitter=g(xe,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=g(q$1,{self:!0});onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms([`host`,`root`]))}styleClass=Yt();panelStyleClass=Yt();panelStyle=Yt();stateStorage=Yt(`session`);stateKey=Yt(null);layout=Yt(`horizontal`);gutterSize=Yt(4,{transform:ZT});step=Yt(5,{transform:ZT});minSizes=Yt([]);panelSizes=Yt([]);onResizeEnd=EB();onResizeStart=EB();templates=wB(A2);panelChildren=wB(`panel`);splitter=bB(Ki(()=>i));nestedState=pa(()=>this.splitter());panels=[];dragging=!1;mouseMoveListener;mouseUpListener;touchMoveListener;touchEndListener;size;gutterElement;startPos;prevPanelElement;nextPanelElement;nextPanelSize;prevPanelSize;_panelSizes=[];prevPanelIndex;timer;prevSize;_componentStyle=g(ye);constructor(){super(),Ut(()=>{let e=this.panelSizes();if(this._panelSizes=e,this.el&&this.el.nativeElement&&this.panels.length>0){let t=[...this.el.nativeElement.children].filter(s=>s.getAttribute(`data-pc-section`)===`panel`);this.panels.map((s,a)=>{let l=(e.length-1>=a?e[a]:null)||100/this.panels.length;t[a].style.flexBasis=`calc(`+l+`% - `+(this.panels.length-1)*this.gutterSize()+`px)`})}})}onAfterContentInit(){let e=this.templates();e&&e.length>0&&e.forEach(s=>{s.getType()===`panel`?this.panels.push(s.template):this.panels.push(s.template)});let t=this.panelChildren();t&&t.length>0&&t.forEach(s=>{this.panels.push(s)})}onAfterViewInit(){if(fH(this.platformId)&&this.panels&&this.panels.length){let e=!1;if(this.isStateful()&&(e=this.restoreState()),!e){let t=[...this.el.nativeElement.children].filter(a=>a.getAttribute(`data-pc-section`)===`panel`),s=[];this.panels.map((a,r)=>{let n=(this.panelSizes().length-1>=r?this.panelSizes()[r]:null)||100/this.panels.length;s[r]=n,t[r].style.flexBasis=`calc(`+n+`% - `+(this.panels.length-1)*this.gutterSize()+`px)`}),this._panelSizes=s,this.prevSize=parseFloat(s[0]).toFixed(4)}}}resizeStart(e,t,s){this.gutterElement=e.currentTarget||e.target.parentElement,this.size=this.horizontal()?BH(this.el.nativeElement):kH(this.el.nativeElement),s||(this.dragging=!0,this.startPos=this.horizontal()?e instanceof MouseEvent?e.pageX:e.changedTouches[0].pageX:e instanceof MouseEvent?e.pageY:e.changedTouches[0].pageY),this.prevPanelElement=this.gutterElement.previousElementSibling,this.nextPanelElement=this.gutterElement.nextElementSibling,s?(this.prevPanelSize=this.horizontal()?O_(this.prevPanelElement,!0):Ky(this.prevPanelElement,!0),this.nextPanelSize=this.horizontal()?O_(this.nextPanelElement,!0):Ky(this.nextPanelElement,!0)):(this.prevPanelSize=100*(this.horizontal()?O_(this.prevPanelElement,!0):Ky(this.prevPanelElement,!0))/this.size,this.nextPanelSize=100*(this.horizontal()?O_(this.nextPanelElement,!0):Ky(this.nextPanelElement,!0))/this.size),this.prevPanelIndex=t,Hy(this.gutterElement,`p-splitter-gutter-resizing`),this.gutterElement.setAttribute(`data-p-gutter-resizing`,`true`),Hy(this.el.nativeElement,`p-splitter-resizing`),this.el.nativeElement.setAttribute(`data-p-resizing`,`true`),this.onResizeStart.emit({originalEvent:e,sizes:this._panelSizes})}onResize(e,t,s){let a,r,l;s?this.horizontal()?(r=100*((this.prevPanelSize??0)+(t??0))/(this.size??1),l=100*((this.nextPanelSize??0)-(t??0))/(this.size??1)):(r=100*((this.prevPanelSize??0)-(t??0))/(this.size??1),l=100*((this.nextPanelSize??0)+(t??0))/(this.size??1)):(this.horizontal()?x_(this.el.nativeElement)?a=((this.startPos??0)-e.pageX)*100/(this.size??1):a=(e.pageX-(this.startPos??0))*100/(this.size??1):a=(e.pageY-(this.startPos??0))*100/(this.size??1),r=this.prevPanelSize+a,l=this.nextPanelSize-a),this.prevSize=parseFloat(r).toFixed(4),this.validateResize(r,l)&&(this.prevPanelElement.style.flexBasis=`calc(`+r+`% - `+(this.panels.length-1)*this.gutterSize()+`px)`,this.nextPanelElement.style.flexBasis=`calc(`+l+`% - `+(this.panels.length-1)*this.gutterSize()+`px)`,this._panelSizes[this.prevPanelIndex]=r,this._panelSizes[this.prevPanelIndex+1]=l)}resizeEnd(e){this.isStateful()&&this.saveState(),this.onResizeEnd.emit({originalEvent:e,sizes:this._panelSizes}),Uy(this.gutterElement,`p-splitter-gutter-resizing`),Uy(this.el.nativeElement,`p-splitter-resizing`),this.clear()}onGutterMouseDown(e,t){this.resizeStart(e,t),this.bindMouseListeners()}onGutterTouchStart(e,t){e.cancelable&&(this.resizeStart(e,t),this.bindTouchListeners(),e.preventDefault())}onGutterTouchMove(e){this.onResize(e),e.preventDefault()}onGutterTouchEnd(e){this.resizeEnd(e),this.unbindTouchListeners(),e.cancelable&&e.preventDefault()}repeat(e,t,s){this.resizeStart(e,t,!0),this.onResize(e,s,!0)}setTimer(e,t,s){this.clearTimer(),this.timer=setTimeout(()=>{this.repeat(e,t,s)},40)}clearTimer(){this.timer&&clearTimeout(this.timer)}onGutterKeyUp(e){this.clearTimer(),this.resizeEnd(e)}onGutterKeyDown(e,t){switch(e.code){case`ArrowLeft`:this.layout()===`horizontal`&&this.setTimer(e,t,this.step()*-1),e.preventDefault();break;case`ArrowRight`:this.layout()===`horizontal`&&this.setTimer(e,t,this.step()),e.preventDefault();break;case`ArrowDown`:this.layout()===`vertical`&&this.setTimer(e,t,this.step()*-1),e.preventDefault();break;case`ArrowUp`:this.layout()===`vertical`&&this.setTimer(e,t,this.step()),e.preventDefault()}}validateResize(e,t){return!(this.minSizes().length>=1&&this.minSizes()[0]&&this.minSizes()[0]>e||this.minSizes().length>1&&this.minSizes()[1]&&this.minSizes()[1]>t)}bindMouseListeners(){this.mouseMoveListener||(this.mouseMoveListener=this.renderer.listen(this.document,`mousemove`,e=>{this.onResize(e)})),this.mouseUpListener||(this.mouseUpListener=this.renderer.listen(this.document,`mouseup`,e=>{this.resizeEnd(e),this.unbindMouseListeners()}))}bindTouchListeners(){this.touchMoveListener||(this.touchMoveListener=this.renderer.listen(this.document,`touchmove`,e=>{this.onResize(e.changedTouches[0])})),this.touchEndListener||(this.touchEndListener=this.renderer.listen(this.document,`touchend`,e=>{this.resizeEnd(e),this.unbindTouchListeners()}))}unbindMouseListeners(){this.mouseMoveListener&&(this.mouseMoveListener(),this.mouseMoveListener=null),this.mouseUpListener&&(this.mouseUpListener(),this.mouseUpListener=null)}unbindTouchListeners(){this.touchMoveListener&&(this.touchMoveListener(),this.touchMoveListener=null),this.touchEndListener&&(this.touchEndListener(),this.touchEndListener=null)}clear(){this.dragging=!1,this.size=null,this.startPos=null,this.prevPanelElement=null,this.nextPanelElement=null,this.prevPanelSize=null,this.nextPanelSize=null,this.gutterElement=null,this.prevPanelIndex=null}isStateful(){return this.stateKey()!=null}getStorage(){if(fH(this.platformId))switch(this.stateStorage()){case`local`:return this.document.defaultView?.localStorage;case`session`:return this.document.defaultView?.sessionStorage;default:throw new Error(this.stateStorage()+` is not a valid value for the state storage, supported values are "local" and "session".`)}else throw new Error(`Storage is not a available by default on the server.`)}saveState(){this.getStorage()?.setItem(this.stateKey(),JSON.stringify(this._panelSizes))}restoreState(){let t=this.getStorage()?.getItem(this.stateKey());return t?(this._panelSizes=JSON.parse(t),[...this.el.nativeElement.children].filter(a=>a.getAttribute(`data-pc-section`)===`panel`).forEach((a,r)=>{a.style.flexBasis=`calc(`+this._panelSizes[r]+`% - `+(this.panels.length-1)*this.gutterSize()+`px)`}),!0):!1}gutterStyle(){return this.horizontal()?{width:this.gutterSize()+`px`}:{height:this.gutterSize()+`px`}}horizontal(){return this.layout()===`horizontal`}get dataP(){return this.cn({[this.layout()]:this.layout(),nested:this.nestedState()!=null})}static ɵfac=function(t){return new(t||i)};static ɵcmp=(function(){let e=[`panel`];function t(r,l){r&1&&Fm(0)}function s(r,l){if(r&1){let n=DS();Zs(0,`div`,3),jm(`mousedown`,function(o){Uf(n);let c=ES().$index,y=ES();return Wf(y.onGutterMouseDown(o,c))})(`touchstart`,function(o){Uf(n);let c=ES().$index,y=ES();return Wf(y.onGutterTouchStart(o,c))})(`touchmove`,function(o){Uf(n);let c=ES(2);return Wf(c.onGutterTouchMove(o))})(`touchend`,function(o){Uf(n);let c=ES(2);return Wf(c.onGutterTouchEnd(o))}),Zs(1,`div`,4),jm(`keyup`,function(o){Uf(n);let c=ES(2);return Wf(c.onGutterKeyUp(o))})(`keydown`,function(o){Uf(n);let c=ES().$index,y=ES();return Wf(y.onGutterKeyDown(o,c))}),Fu()()}if(r&2){let n=ES(2);$S(n.cx(`gutter`)),Om(`pBind`,n.ptm(`gutter`)),xm(`data-p-gutter-resizing`,!1)(`data-p`,n.dataP),tb(),$S(n.cx(`gutterHandle`)),Om(`pBind`,n.ptm(`gutterHandle`))(`ngStyle`,n.gutterStyle()),xm(`aria-orientation`,n.layout())(`aria-valuenow`,n.prevSize)(`aria-valuemin`,0)(`aria-valuemax`,100)}}function a(r,l){if(r&1&&(Zs(0,`div`,0),Tm(1,t,1,0,`ng-container`,1),Fu(),aS(2,s,2,13,`div`,2)),r&2){let n=l.$implicit,h=l.$index,o=ES();$S(o.cn(o.cx(`panel`),o.panelStyleClass())),Om(`pBind`,o.ptm(`panel`))(`ngStyle`,o.panelStyle()),tb(),Om(`ngTemplateOutlet`,n),tb(),lS(h!==o.panels.length-1?2:-1)}}return ca({type:i,selectors:[[`p-splitter`]],contentQueries:function(l,n,h){l&1&&Hm(h,n.templates,A2,4)(h,n.panelChildren,e,4)(h,n.splitter,i,5),l&2&&SS(3)},hostVars:4,hostBindings:function(l,n){l&2&&(xm(`data-p-gutter-resizing`,!1)(`data-p`,n.dataP),$S(n.cn(n.cx(`root`),n.styleClass())))},inputs:{styleClass:[1,`styleClass`],panelStyleClass:[1,`panelStyleClass`],panelStyle:[1,`panelStyle`],stateStorage:[1,`stateStorage`],stateKey:[1,`stateKey`],layout:[1,`layout`],gutterSize:[1,`gutterSize`],step:[1,`step`],minSizes:[1,`minSizes`],panelSizes:[1,`panelSizes`]},outputs:{onResizeEnd:`onResizeEnd`,onResizeStart:`onResizeStart`},features:[Hu([ye,{provide:xe,useExisting:i},{provide:hM,useExisting:i}]),Vw([q$1]),wm],decls:2,vars:0,consts:[[`tabindex`,`-1`,3,`pBind`,`ngStyle`],[4,`ngTemplateOutlet`],[`tabindex`,`-1`,3,`pBind`,`class`],[`tabindex`,`-1`,3,`mousedown`,`touchstart`,`touchmove`,`touchend`,`pBind`],[`tabindex`,`0`,`role`,`separator`,3,`keyup`,`keydown`,`pBind`,`ngStyle`]],template:function(l,n){l&1&&fS(0,a,3,6,null,null,dS),l&2&&pS(n.panels)},dependencies:[nd,y_,m_,x2,F,q$1],encapsulation:2})})()}return i})();var _e=(()=>{class i{static ɵfac=function(t){return new(t||i)};static ɵmod=$o({type:i});static ɵinj=Xn({imports:[q,x2,F,x2,F]})}return i})();var Me=()=>[50,50];var Te=()=>[30,70];function Pe(i,L){i&1&&(Zs(0,`div`,6),QS(1,`Panel 1`),Fu())}function De(i,L){i&1&&(Zs(0,`div`,6),QS(1,`Panel 2`),Fu())}function Ie(i,L){i&1&&(Zs(0,`div`,6),QS(1,`Panel 1`),Fu())}function Le(i,L){i&1&&(Zs(0,`div`,6),QS(1,`Panel 2`),Fu())}var it=(()=>{class i{static{this.ɵfac=function(t){return new(t||i)}}static{this.ɵcmp=ca({type:i,selectors:[[`uk-splitter-demo`]],decls:18,vars:4,consts:[[`panel`,``],[1,`demo-page__title`],[1,`demo-section`],[1,`demo-section__title`],[2,`height`,`10rem`,3,`panelSizes`],[`layout`,`vertical`,2,`height`,`16rem`,3,`panelSizes`],[2,`padding`,`1rem`]],template:function(t,s){t&1&&(Zs(0,`h1`,1),QS(1,`Splitter`),Fu(),Zs(2,`section`,2)(3,`h2`,3),QS(4,`Horizontal`),Fu(),Zs(5,`p-splitter`,4),Tm(6,Pe,2,0,`ng-template`,null,0,CT)(8,De,2,0,`ng-template`,null,0,CT),Fu()(),Zs(10,`section`,2)(11,`h2`,3),QS(12,`Vertical`),Fu(),Zs(13,`p-splitter`,5),Tm(14,Ie,2,0,`ng-template`,null,0,CT)(16,Le,2,0,`ng-template`,null,0,CT),Fu()()),t&2&&(tb(5),Om(`panelSizes`,iT(2,Me)),tb(8),Om(`panelSizes`,iT(3,Te)))},dependencies:[_e,q],encapsulation:2})}}return i})();export{it as SplitterDemo};