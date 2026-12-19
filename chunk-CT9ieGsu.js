import{A as ln,Aa as xm,Ar as W,Da as x2,Dr as Vb,Ea as wm,F as xe,Ft as $b,Ht as AU,Ir as Xn,Kr as Zs,Lt as $o,Mi as jm,Nr as Wf,O as hn,Pt as $S,Qr as aS,Si as g,T as Tt,Un as Om,Vr as Yt,Wn as P,Xi as pS,Yn as QS,Zt as CB,_i as fS,aa as ry,br as Um,cr as Sh,da as tb,fi as dS,gn as Hu,in as ES,kr as Vw,la as sy,li as ca,lt as q,ni as ay,nn as DS,nr as Rr,or as SS,tr as Rm,ua as tT,un as Fu,ur as T,wi as hM,xr as Ut,yr as Uf,zi as lS}from"./main-LIKQR2UW.js";var re=`
    .p-terminal {
        display: block;
        height: dt('terminal.height');
        overflow: auto;
        background: dt('terminal.background');
        color: dt('terminal.color');
        border: 1px solid dt('terminal.border.color');
        padding: dt('terminal.padding');
        border-radius: dt('terminal.border.radius');
    }

    .p-terminal-prompt {
        display: flex;
        align-items: center;
    }

    .p-terminal-prompt-value {
        flex: 1 1 auto;
        border: 0 none;
        background: transparent;
        color: inherit;
        padding: 0;
        outline: 0 none;
        font-family: inherit;
        font-feature-settings: inherit;
        font-size: 1rem;
    }

    .p-terminal-prompt-label {
        margin-inline-end: dt('terminal.prompt.gap');
    }

    .p-terminal-input::-ms-clear {
        display: none;
    }

    .p-terminal-command-response {
        margin: dt('terminal.command.response.margin');
    }
`;var ce={root:()=>[`p-terminal p-component`],welcomeMessage:`p-terminal-welcome-message`,commandList:`p-terminal-command-list`,command:`p-terminal-command`,commandValue:`p-terminal-command-value`,commandResponse:`p-terminal-command-response`,prompt:`p-terminal-prompt`,promptLabel:`p-terminal-prompt-label`,promptValue:`p-terminal-prompt-value`};var se=(()=>{class n extends Rr{name=`terminal`;style=re;classes=ce;static ɵfac=(()=>{let t;return function(y){return(t||(t=Sh(n)))(y||n)}})();static ɵprov=P({token:n,factory:n.ɵfac})}return n})();var w=(()=>{class n{commandSource=new W;responseSource=new W;commandHandler=this.commandSource.asObservable();responseHandler=this.responseSource.asObservable();sendCommand(t){t&&this.commandSource.next(t)}sendResponse(t){t&&this.responseSource.next(t)}static ɵfac=function(i){return new(i||n)};static ɵprov=P({token:n,factory:n.ɵfac})}return n})();var me=new T(`TERMINAL_INSTANCE`);var I=(()=>{class n extends AU{terminalService=g(w);componentName=`Terminal`;$pcTerminal=g(me,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=g(q,{self:!0});welcomeMessage=Yt();prompt=Yt();styleClass=Yt();response=Yt();ariaLabel=Yt();ariaLabelledBy=Yt();commands=[];command;container;commandProcessed;subscription;_componentStyle=g(se);inputRef=CB.required(`in`);onHostClick(){this.focus(this.inputRef()?.nativeElement)}constructor(){super();let t=this.terminalService;this.subscription=t.responseHandler.subscribe(i=>{this.commands[this.commands.length-1].response=i,this.commandProcessed=!0}),Ut(()=>{let i=this.response();i&&(this.commands[this.commands.length-1].response=i,this.commandProcessed=!0)})}onAfterViewInit(){this.container=this.el.nativeElement}onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms([`host`,`root`])),this.commandProcessed&&(this.container.scrollTop=this.container.scrollHeight,this.commandProcessed=!1)}handleCommand(t){t.keyCode==13&&(this.commands.push({text:this.command}),this.terminalService.sendCommand(this.command),this.command=``)}focus(t){t.focus()}onDestroy(){this.subscription&&this.subscription.unsubscribe()}static ɵfac=function(i){return new(i||n)};static ɵcmp=(function(){let t=[`in`];function i(c,s){if(c&1&&(Zs(0,`div`,2),QS(1),Fu()),c&2){let e=ES();$S(e.cx(`welcomeMessage`)),Om(`pBind`,e.ptm(`welcomeMessage`)),tb(),ry(e.welcomeMessage())}}function y(c,s){if(c&1&&(Zs(0,`div`,2)(1,`span`,2),QS(2),Fu(),Zs(3,`span`,2),QS(4),Fu(),Zs(5,`div`,2),QS(6),Fu()()),c&2){let e=s.$implicit,o=ES();$S(o.cx(`command`)),Om(`pBind`,o.ptm(`command`)),tb(),$S(o.cx(`promptLabel`)),Om(`pBind`,o.ptm(`promptLabel`)),tb(),ry(o.prompt()),tb(),$S(o.cx(`commandValue`)),Om(`pBind`,o.ptm(`commandValue`)),tb(),ry(e.text),tb(),$S(o.cx(`commandResponse`)),Om(`pBind`,o.ptm(`commandResponse`)),xm(`aria-live`,`polite`),tb(),ry(e.response)}}return ca({type:n,selectors:[[`p-terminal`]],viewQuery:function(s,e){s&1&&Um(e.inputRef,t,5),s&2&&SS()},hostVars:2,hostBindings:function(s,e){s&1&&jm(`click`,function(){return e.onHostClick()}),s&2&&$S(e.cn(e.cx(`root`),e.styleClass()))},inputs:{welcomeMessage:[1,`welcomeMessage`],prompt:[1,`prompt`],styleClass:[1,`styleClass`],response:[1,`response`],ariaLabel:[1,`ariaLabel`],ariaLabelledBy:[1,`ariaLabelledBy`]},features:[Hu([se,{provide:me,useExisting:n},{provide:hM,useExisting:n}]),Vw([q]),wm],decls:9,vars:17,consts:[[`in`,``],[3,`class`,`pBind`],[3,`pBind`],[`type`,`text`,`autocomplete`,`off`,`autofocus`,``,3,`ngModelChange`,`keydown`,`ngModel`,`pBind`]],template:function(s,e){if(s&1){let o=DS();aS(0,i,2,4,`div`,1),Zs(1,`div`,2),fS(2,y,7,16,`div`,1,dS),Fu(),Zs(4,`div`,2)(5,`span`,2),QS(6),Fu(),Zs(7,`input`,3,0),Vb(),ay(`ngModelChange`,function(v){return Uf(o),tT(e.command,v)||(e.command=v),Wf(v)}),jm(`keydown`,function(v){return e.handleCommand(v)}),Fu()()}s&2&&(lS(e.welcomeMessage()?0:-1),tb(),$S(e.cx(`commandList`)),Om(`pBind`,e.ptm(`commandList`)),tb(),pS(e.commands),tb(2),$S(e.cx(`prompt`)),Om(`pBind`,e.ptm(`prompt`)),tb(),$S(e.cx(`promptLabel`)),Om(`pBind`,e.ptm(`promptLabel`)),tb(),ry(e.prompt()),tb(),$S(e.cx(`promptValue`)),sy(`ngModel`,e.command),Om(`pBind`,e.ptm(`promptValue`)),xm(`aria-label`,e.ariaLabel())(`aria-labelledby`,e.ariaLabelledBy()),$b())},dependencies:[hn,xe,ln,Tt,x2,q],encapsulation:2})})()}return n})();var le=(()=>{class n{static ɵfac=function(i){return new(i||n)};static ɵmod=$o({type:n});static ɵinj=Xn({imports:[I,x2,x2]})}return n})();var Fe=(()=>{class n{constructor(){this.terminalService=g(w)}ngOnInit(){this.subscription=this.terminalService.commandHandler.subscribe(t=>{this.terminalService.sendResponse(`Unknown command: ${t}`)})}ngOnDestroy(){this.subscription?.unsubscribe()}static{this.ɵfac=function(i){return new(i||n)}}static{this.ɵcmp=ca({type:n,selectors:[[`uk-terminal-demo`]],features:[Hu([w])],decls:6,vars:0,consts:[[1,`demo-page__title`],[1,`demo-section`],[1,`demo-section__title`],[`welcomeMessage`,`Welcome to the ngx-prime terminal demo`,`prompt`,`uikit $`]],template:function(i,y){i&1&&(Zs(0,`h1`,0),QS(1,`Terminal`),Fu(),Zs(2,`section`,1)(3,`h2`,2),QS(4,`Basic`),Fu(),Rm(5,`p-terminal`,3),Fu())},dependencies:[le,I],encapsulation:2})}}return n})();export{Fe as TerminalDemo};