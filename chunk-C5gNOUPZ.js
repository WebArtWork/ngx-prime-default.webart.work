import{$i as pa,A as ln,Aa as xm,Bn as O2,Br as Ym,Da as x2,Dr as Vb,Ea as wm,En as Ki,F as xe,Ft as $b,Gr as Zm,It as $m,Jr as _2,Kr as Zs,Mi as jm,Nr as Wf,O as hn,Pt as $S,Qr as aS,Qt as CT,Si as g,T as Tt,Ta as wS,U as N,Un as Om,Vr as Yt,Vt as AB,W as b,Wn as P,Yn as QS,Zt as CB,ai as bS,br as Um,ca as st,cr as Sh,da as tb,g as lt,gn as Hu,gt as m,h as Ve$1,in as ES,j as re,kr as Vw,la as sy,li as ca,lt as q,mr as Tm,ni as ay,nn as DS,nr as Rr,or as SS,pn as He$1,qn as Pm,rn as EB,rt as at,sa as se,tr as Rm,ua as tT,un as Fu,ur as T,wi as hM,y as c,yr as Uf,zi as lS,zr as YT}from"./main-LIKQR2UW.js";var De=`
    .p-colorpicker {
        display: inline-block;
        position: relative;
    }

    .p-colorpicker-dragging {
        cursor: pointer;
    }

    .p-colorpicker-preview {
        width: dt('colorpicker.preview.width');
        height: dt('colorpicker.preview.height');
        padding: 0;
        border: 0 none;
        border-radius: dt('colorpicker.preview.border.radius');
        transition:
            background dt('colorpicker.transition.duration'),
            color dt('colorpicker.transition.duration'),
            border-color dt('colorpicker.transition.duration'),
            outline-color dt('colorpicker.transition.duration'),
            box-shadow dt('colorpicker.transition.duration');
        outline-color: transparent;
        cursor: pointer;
    }

    .p-colorpicker-preview:enabled:focus-visible {
        border-color: dt('colorpicker.preview.focus.border.color');
        box-shadow: dt('colorpicker.preview.focus.ring.shadow');
        outline: dt('colorpicker.preview.focus.ring.width') dt('colorpicker.preview.focus.ring.style') dt('colorpicker.preview.focus.ring.color');
        outline-offset: dt('colorpicker.preview.focus.ring.offset');
    }

    .p-colorpicker-panel {
        background: dt('colorpicker.panel.background');
        border: 1px solid dt('colorpicker.panel.border.color');
        border-radius: dt('colorpicker.panel.border.radius');
        box-shadow: dt('colorpicker.panel.shadow');
        width: 193px;
        height: 166px;
        position: absolute;
        top: 0;
        left: 0;
    }

    .p-colorpicker-panel-inline {
        box-shadow: none;
        position: static;
    }

    .p-colorpicker-content {
        position: relative;
    }

    .p-colorpicker-color-selector {
        width: 150px;
        height: 150px;
        inset-block-start: 8px;
        inset-inline-start: 8px;
        position: absolute;
    }

    .p-colorpicker-color-background {
        width: 100%;
        height: 100%;
        background: linear-gradient(to top, #000 0%, rgba(0, 0, 0, 0) 100%), linear-gradient(to right, #fff 0%, rgba(255, 255, 255, 0) 100%);
    }

    .p-colorpicker-color-handle {
        position: absolute;
        inset-block-start: 0px;
        inset-inline-start: 150px;
        border-radius: 100%;
        width: 10px;
        height: 10px;
        border-width: 1px;
        border-style: solid;
        margin: -5px 0 0 -5px;
        cursor: pointer;
        opacity: 0.85;
        border-color: dt('colorpicker.handle.color');
    }

    .p-colorpicker-hue {
        width: 17px;
        height: 150px;
        inset-block-start: 8px;
        inset-inline-start: 167px;
        position: absolute;
        opacity: 0.85;
        background: linear-gradient(0deg, red 0, #ff0 17%, #0f0 33%, #0ff 50%, #00f 67%, #f0f 83%, red);
    }

    .p-colorpicker-hue-handle {
        position: absolute;
        inset-block-start: 150px;
        inset-inline-start: 0px;
        width: 21px;
        margin-inline-start: -2px;
        margin-block-start: -5px;
        height: 10px;
        border-width: 2px;
        border-style: solid;
        opacity: 0.85;
        cursor: pointer;
        border-color: dt('colorpicker.handle.color');
    }
`;var Ve=`
.p-colorpicker-input { inline-size: 2.5rem; block-size: 2.5rem; padding: .125rem; cursor: pointer; border-radius: dt('inputtext.border.radius'); }
.p-colorpicker-input:focus-visible { outline: 2px solid dt('inputtext.focus.border.color'); outline-offset: 2px; }
.p-colorpicker-input.p-invalid { border-color: dt('inputtext.invalid.border.color'); }
.p-colorpicker-input:disabled { cursor: default; opacity: .6; }
.p-colorpicker-clear { cursor: pointer; }
.p-colorpicker-clear:disabled { cursor: default; opacity: .6; }
`;var Te={root:({instance:n})=>[`p-colorpicker p-component`,{"p-colorpicker-overlay":!n.inline(),"p-colorpicker-dragging":n.colorDragging||n.hueDragging}],preview:({instance:n})=>[`p-colorpicker-preview`,{"p-disabled":n.$disabled()}],panel:({instance:n})=>[`p-colorpicker-panel`,{"p-colorpicker-panel-inline":n.inline(),"p-disabled":n.$disabled()}],content:`p-colorpicker-content`,colorSelector:`p-colorpicker-color-selector`,colorBackground:`p-colorpicker-color-background`,colorHandle:`p-colorpicker-color-handle`,hue:`p-colorpicker-hue`,hueHandle:`p-colorpicker-hue-handle`};var He=(()=>{class n extends Rr{name=`colorpicker`;style=`${De}
${Ve}`;classes=Te;static ɵfac=(()=>{let e;return function(o){return(e||(e=Sh(n)))(o||n)}})();static ɵprov=P({token:n,factory:n.ɵfac})}return n})();var Ee=(()=>{class n{element=g(He$1);invalid=Yt(!1,{transform:YT});disabled=Yt(!1,{transform:YT});required=Yt(!1,{transform:YT});readonly=Yt(!1,{transform:YT});ariaLabel=Yt();ariaDescribedBy=Yt();inputId=Yt();name=Yt();tabindex=Yt();colorChange=EB();touch=EB();onInputChange=EB({alias:`onInput`});onChange=EB();onFocus=EB();onBlur=EB();onClear=EB();onInput(e){let t=e.target.value.toUpperCase();this.colorChange.emit(t),this.onInputChange.emit({originalEvent:e,value:t})}onNativeBlur(e){this.touch.emit(),this.onBlur.emit(e)}handleChange(e){this.onChange.emit({originalEvent:e,value:e.target.value.toUpperCase()})}clear(e=`#000000`){this.disabled()||this.readonly()||(this.element.nativeElement.value=e,this.element.nativeElement.dispatchEvent(new Event(`input`,{bubbles:!0})),this.element.nativeElement.dispatchEvent(new Event(`change`,{bubbles:!0})),this.onClear.emit(e.toUpperCase()),this.element.nativeElement.focus())}static ɵfac=function(t){return new(t||n)};static ɵdir=st({type:n,selectors:[[`input`,`type`,`color`,`pColorPicker`,``]],hostAttrs:[1,`p-colorpicker-input`,`p-component`],hostVars:13,hostBindings:function(t,o){t&1&&jm(`input`,function(a){return o.onInput(a)})(`change`,function(a){return o.handleChange(a)})(`focus`,function(a){return o.onFocus.emit(a)})(`blur`,function(a){return o.onNativeBlur(a)}),t&2&&(Pm(`readOnly`,o.readonly())(`disabled`,o.disabled())(`required`,o.required()),xm(`data-pc-name`,`colorpicker`)(`data-pc-section`,`input`)(`data-pc-invalid`,o.invalid()||null)(`aria-label`,o.ariaLabel()||null)(`aria-describedby`,o.ariaDescribedBy()||null)(`id`,o.inputId()||null)(`name`,o.name()||null)(`tabindex`,o.tabindex()??null),Zm(`p-invalid`,o.invalid()))},inputs:{invalid:[1,`invalid`],disabled:[1,`disabled`],required:[1,`required`],readonly:[1,`readonly`],ariaLabel:[1,`ariaLabel`],ariaDescribedBy:[1,`ariaDescribedBy`],inputId:[1,`inputId`],name:[1,`name`],tabindex:[1,`tabindex`]},outputs:{colorChange:`colorChange`,touch:`touch`,onInputChange:`onInput`,onChange:`onChange`,onFocus:`onFocus`,onBlur:`onBlur`,onClear:`onClear`},exportAs:[`pColorPicker`]})}return n})();var Pe={provide:re,useExisting:Ki(()=>Oe),multi:!0};var Be=new T(`COLORPICKER_INSTANCE`);var Oe=(()=>{class n extends c{overlayService=g(_2);componentName=`ColorPicker`;$pcColorPicker=g(Be,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=g(q,{self:!0});onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms([`host`,`root`]))}constructor(){super(),AB()&&console.warn('`<p-colorpicker>` is deprecated and will be removed in a future major version. Use a native `<input type="color" pColorPicker>` instead.')}styleClass=Yt();showTransitionOptions=Yt(`.12s cubic-bezier(0, 0, 0.2, 1)`);hideTransitionOptions=Yt(`.1s linear`);inline=Yt(void 0,{transform:YT});format=Yt(`hex`);tabindex=Yt();inputId=Yt();autoZIndex=Yt(!0,{transform:YT});autofocus=Yt(void 0,{transform:YT});defaultColor=Yt(`ff0000`);appendTo=Yt(void 0);overlayOptions=Yt(void 0);motionOptions=Yt(void 0);onChange=EB();onShow=EB();onHide=EB();inputViewChild=CB(`input`);overlayViewChild=CB.required(`overlay`);$appendTo=pa(()=>this.appendTo()||this.config.overlayAppendTo());value={h:0,s:100,b:100};inputBgColor;shown;overlayVisible;documentMousemoveListener;documentMouseupListener;documentHueMoveListener;scrollHandler;colorDragging;hueDragging;overlay;colorSelectorViewChild;colorHandleViewChild;hueViewChild;hueHandleViewChild;_componentStyle=g(He);set colorSelector(e){this.colorSelectorViewChild=e}set colorHandle(e){this.colorHandleViewChild=e}set hue(e){this.hueViewChild=e}set hueHandle(e){this.hueHandleViewChild=e}get ariaLabel(){return this.config?.getTranslation(O2.ARIA)[O2.SELECT_COLOR]}onHueMousedown(e){this.$disabled()||(this.bindDocumentMousemoveListener(),this.bindDocumentMouseupListener(),this.hueDragging=!0,this.pickHue(e))}onHueDragStart(e){this.$disabled()||(this.hueDragging=!0,this.pickHue(e,e.changedTouches[0]))}onColorDragStart(e){this.$disabled()||(this.colorDragging=!0,this.pickColor(e,e.changedTouches[0]),this.el.nativeElement.setAttribute(`p-colorpicker-dragging`,`true`))}pickHue(e,t){let o=t?t.pageY:e.pageY,l=this.hueViewChild?.nativeElement.getBoundingClientRect().top+(this.document.defaultView.pageYOffset||this.document.documentElement.scrollTop||this.document.body.scrollTop||0);this.value=this.validateHSB({h:Math.floor(360*(150-Math.max(0,Math.min(150,o-l)))/150),s:this.value.s,b:this.value.b}),this.updateColorSelector(),this.updateUI(),this.updateModel(),this.onChange.emit({originalEvent:e,value:this.getValueToUpdate()})}onColorMousedown(e){this.$disabled()||(this.bindDocumentMousemoveListener(),this.bindDocumentMouseupListener(),this.colorDragging=!0,this.pickColor(e))}onDrag(e){this.colorDragging&&(this.pickColor(e,e.changedTouches[0]),e.preventDefault()),this.hueDragging&&(this.pickHue(e,e.changedTouches[0]),e.preventDefault())}onDragEnd(){this.colorDragging=!1,this.hueDragging=!1,this.el.nativeElement.setAttribute(`p-colorpicker-dragging`,`false`),this.unbindDocumentMousemoveListener(),this.unbindDocumentMouseupListener()}pickColor(e,t){let o=t?t.pageX:e.pageX,l=t?t.pageY:e.pageY,a=this.colorSelectorViewChild?.nativeElement.getBoundingClientRect(),v=a.top+(this.document.defaultView.pageYOffset||this.document.documentElement.scrollTop||this.document.body.scrollTop||0),f=a.left+this.document.body.scrollLeft,k=Math.floor(100*Math.max(0,Math.min(150,o-f))/150),w=Math.floor(100*(150-Math.max(0,Math.min(150,l-v)))/150);this.value=this.validateHSB({h:this.value.h,s:k,b:w}),this.updateUI(),this.updateModel(),this.onChange.emit({originalEvent:e,value:this.getValueToUpdate()})}getValueToUpdate(){let e;switch(this.format()){case`hex`:e=`#`+this.HSBtoHEX(this.value);break;case`rgb`:e=this.HSBtoRGB(this.value);break;case`hsb`:e=this.value}return e}updateModel(){this.onModelChange(this.getValueToUpdate()),this.cd.markForCheck()}updateColorSelector(){if(this.colorSelectorViewChild){let e={};e.s=100,e.b=100,e.h=this.value.h,this.colorSelectorViewChild.nativeElement.style.backgroundColor=`#`+this.HSBtoHEX(e)}}updateUI(){this.colorHandleViewChild&&this.hueHandleViewChild?.nativeElement&&(this.colorHandleViewChild.nativeElement.style.left=Math.floor(150*this.value.s/100)+`px`,this.colorHandleViewChild.nativeElement.style.top=Math.floor(150*(100-this.value.b)/100)+`px`,this.hueHandleViewChild.nativeElement.style.top=Math.floor(150-150*this.value.h/360)+`px`),this.inputBgColor=`#`+this.HSBtoHEX(this.value)}onInputFocus(){this.onModelTouched()}show(){this.overlayVisible=!0,this.cd.markForCheck()}onOverlayBeforeEnter(){this.inline()||(this.updateColorSelector(),this.updateUI(),this.onShow.emit({}),setTimeout(()=>this.colorSelectorViewChild?.nativeElement?.focus(),0))}onColorSelectorKeydown(e){if(this.$disabled())return;let t=e.shiftKey?10:1,o=!0;switch(e.key){case`ArrowRight`:this.value=this.validateHSB({h:this.value.h,s:this.value.s+t,b:this.value.b});break;case`ArrowLeft`:this.value=this.validateHSB({h:this.value.h,s:this.value.s-t,b:this.value.b});break;case`ArrowUp`:this.value=this.validateHSB({h:this.value.h,s:this.value.s,b:this.value.b+t});break;case`ArrowDown`:this.value=this.validateHSB({h:this.value.h,s:this.value.s,b:this.value.b-t});break;case`Escape`:this.hide();return;default:o=!1}o&&(e.preventDefault(),this.updateUI(),this.updateModel(),this.onChange.emit({originalEvent:e,value:this.getValueToUpdate()}))}onHueKeydown(e){if(this.$disabled())return;let t=e.shiftKey?10:1,o=!0;switch(e.key){case`ArrowUp`:case`ArrowRight`:this.value=this.validateHSB({h:this.value.h+t,s:this.value.s,b:this.value.b});break;case`ArrowDown`:case`ArrowLeft`:this.value=this.validateHSB({h:this.value.h-t,s:this.value.s,b:this.value.b});break;case`Escape`:this.hide();return;default:o=!1}o&&(e.preventDefault(),this.updateColorSelector(),this.updateUI(),this.updateModel(),this.onChange.emit({originalEvent:e,value:this.getValueToUpdate()}))}onOverlayAfterLeave(){this.inline()||this.onHide.emit({})}hide(){this.overlayVisible=!1,this.cd.markForCheck(),this.inline()||this.inputViewChild()?.nativeElement?.focus()}onInputClick(){this.togglePanel()}togglePanel(){this.overlayVisible?this.hide():this.show()}onInputKeydown(e){switch(e.code){case`Space`:this.togglePanel(),e.preventDefault();break;case`Escape`:case`Tab`:this.hide()}}onOverlayClick(e){this.overlayService.add({originalEvent:e,target:this.el.nativeElement})}bindDocumentMousemoveListener(){if(!this.documentMousemoveListener){let e=this.el?this.el.nativeElement.ownerDocument:`document`;this.documentMousemoveListener=this.renderer.listen(e,`mousemove`,t=>{this.colorDragging&&this.pickColor(t),this.hueDragging&&this.pickHue(t)})}}unbindDocumentMousemoveListener(){this.documentMousemoveListener&&(this.documentMousemoveListener(),this.documentMousemoveListener=null)}bindDocumentMouseupListener(){if(!this.documentMouseupListener){let e=this.el?this.el.nativeElement.ownerDocument:`document`;this.documentMouseupListener=this.renderer.listen(e,`mouseup`,()=>{this.colorDragging=!1,this.hueDragging=!1,this.unbindDocumentMousemoveListener(),this.unbindDocumentMouseupListener()})}}unbindDocumentMouseupListener(){this.documentMouseupListener&&(this.documentMouseupListener(),this.documentMouseupListener=null)}validateHSB(e){return{h:Math.min(360,Math.max(0,e.h)),s:Math.min(100,Math.max(0,e.s)),b:Math.min(100,Math.max(0,e.b))}}validateRGB(e){return{r:Math.min(255,Math.max(0,e.r)),g:Math.min(255,Math.max(0,e.g)),b:Math.min(255,Math.max(0,e.b))}}validateHEX(e){let t=6-e.length;if(t>0){let o=[];for(let l=0;l<t;l++)o.push(`0`);o.push(e),e=o.join(``)}return e}HEXtoRGB(e){if(!e||typeof e!=`string`)return{r:0,g:0,b:0};let t=parseInt(e.indexOf(`#`)>-1?e.substring(1):e,16);return{r:t>>16,g:(t&65280)>>8,b:t&255}}HEXtoHSB(e){return this.RGBtoHSB(this.HEXtoRGB(e))}RGBtoHSB(e){let t={h:0,s:0,b:0},o=Math.min(e.r,e.g,e.b),l=Math.max(e.r,e.g,e.b),a=l-o;return t.b=l,t.s=l!=0?255*a/l:0,t.s!=0?e.r==l?t.h=(e.g-e.b)/a:e.g==l?t.h=2+(e.b-e.r)/a:t.h=4+(e.r-e.g)/a:t.h=-1,t.h*=60,t.h<0&&(t.h+=360),t.s*=100/255,t.b*=100/255,t}HSBtoRGB(e){let t={r:0,g:0,b:0},o=e.h,l=e.s*255/100,a=e.b*255/100;if(l==0)t={r:a,g:a,b:a};else{let v=a,f=(255-l)*a/255,k=(v-f)*(o%60)/60;o==360&&(o=0),o<60?(t.r=v,t.b=f,t.g=f+k):o<120?(t.g=v,t.b=f,t.r=v-k):o<180?(t.g=v,t.r=f,t.b=f+k):o<240?(t.b=v,t.r=f,t.g=v-k):o<300?(t.b=v,t.g=f,t.r=f+k):o<360?(t.r=v,t.g=f,t.b=v-k):(t.r=0,t.g=0,t.b=0)}return{r:Math.round(t.r),g:Math.round(t.g),b:Math.round(t.b)}}RGBtoHEX(e){let t=[e.r.toString(16),e.g.toString(16),e.b.toString(16)];for(let o in t)t[o].length==1&&(t[o]=`0`+t[o]);return t.join(``)}HSBtoHEX(e){return this.RGBtoHEX(this.HSBtoRGB(e))}onAfterViewInit(){this.inline()&&(this.updateColorSelector(),this.updateUI())}writeControlValue(e){if(e)switch(this.format()){case`hex`:this.value=this.HEXtoHSB(e);break;case`rgb`:this.value=this.RGBtoHSB(e);break;case`hsb`:this.value=e}else this.value=this.HEXtoHSB(this.defaultColor());this.updateColorSelector(),this.updateUI(),this.cd.markForCheck()}onDestroy(){this.scrollHandler&&(this.scrollHandler.destroy(),this.scrollHandler=null);let e=this.overlayViewChild();e?.nativeElement&&this.autoZIndex()&&m.clear(e?.nativeElement)}static ɵfac=function(t){return new(t||n)};static ɵcmp=(function(){let e=[`input`],t=[`overlay`],o=[`colorSelector`],l=[`colorHandle`],a=[`hue`],v=[`hueHandle`];function f(w,M){if(w&1){let i=DS();Zs(0,`input`,9,2),jm(`click`,function(){Uf(i);let r=ES();return Wf(r.onInputClick())})(`keydown`,function(r){Uf(i);let u=ES();return Wf(u.onInputKeydown(r))})(`focus`,function(){Uf(i);let r=ES();return Wf(r.onInputFocus())}),Fu()}if(w&2){let i=ES();$S(i.cx(`preview`)),Ym(`background-color`,i.inputBgColor),Om(`pAutoFocus`,i.autofocus())(`pBind`,i.ptm(`preview`)),xm(`tabindex`,i.tabindex())(`disabled`,i.$disabled()?``:void 0)(`id`,i.inputId())(`aria-label`,i.ariaLabel)}}function k(w,M){if(w&1){let i=DS();Zs(0,`div`,10)(1,`div`,10)(2,`div`,11,3),jm(`touchstart`,function(r){Uf(i);let u=ES();return Wf(u.onColorDragStart(r))})(`touchmove`,function(r){Uf(i);let u=ES();return Wf(u.onDrag(r))})(`touchend`,function(){Uf(i);let r=ES();return Wf(r.onDragEnd())})(`mousedown`,function(r){Uf(i);let u=ES();return Wf(u.onColorMousedown(r))})(`keydown`,function(r){Uf(i);let u=ES();return Wf(u.onColorSelectorKeydown(r))}),Zs(4,`div`,10),Rm(5,`div`,10,4),Fu()(),Zs(7,`div`,12,5),jm(`mousedown`,function(r){Uf(i);let u=ES();return Wf(u.onHueMousedown(r))})(`touchstart`,function(r){Uf(i);let u=ES();return Wf(u.onHueDragStart(r))})(`touchmove`,function(r){Uf(i);let u=ES();return Wf(u.onDrag(r))})(`touchend`,function(){Uf(i);let r=ES();return Wf(r.onDragEnd())})(`keydown`,function(r){Uf(i);let u=ES();return Wf(u.onHueKeydown(r))}),Rm(9,`div`,10,6),Fu()()()}if(w&2){let i=ES();$S(i.cx(`panel`)),Om(`pBind`,i.ptm(`panel`)),tb(),$S(i.cx(`content`)),Om(`pBind`,i.ptm(`content`)),tb(),$S(i.cx(`colorSelector`)),Om(`pBind`,i.ptm(`colorSelector`)),xm(`aria-label`,i.ariaLabel)(`aria-valuenow`,i.value.s)(`aria-valuetext`,`Saturation `+i.value.s+`%, brightness `+i.value.b+`%`),tb(2),$S(i.cx(`colorBackground`)),Om(`pBind`,i.ptm(`colorBackground`)),tb(),$S(i.cx(`colorHandle`)),Om(`pBind`,i.ptm(`colorHandle`)),tb(2),$S(i.cx(`hue`)),Om(`pBind`,i.ptm(`hue`)),xm(`aria-label`,`Hue`)(`aria-valuenow`,i.value.h),tb(2),$S(i.cx(`hueHandle`)),Om(`pBind`,i.ptm(`hueHandle`))}}return ca({type:n,selectors:[[`p-colorPicker`],[`p-colorpicker`],[`p-color-picker`]],viewQuery:function(M,i){if(M&1&&(Um(i.inputViewChild,e,5)(i.overlayViewChild,t,5),$m(o,5)(l,5)(a,5)(v,5)),M&2){SS(2);let s;bS(s=wS())&&(i.colorSelector=s.first),bS(s=wS())&&(i.colorHandle=s.first),bS(s=wS())&&(i.hue=s.first),bS(s=wS())&&(i.hueHandle=s.first)}},hostVars:2,hostBindings:function(M,i){M&2&&$S(i.cn(i.cx(`root`),i.styleClass()))},inputs:{styleClass:[1,`styleClass`],showTransitionOptions:[1,`showTransitionOptions`],hideTransitionOptions:[1,`hideTransitionOptions`],inline:[1,`inline`],format:[1,`format`],tabindex:[1,`tabindex`],inputId:[1,`inputId`],autoZIndex:[1,`autoZIndex`],autofocus:[1,`autofocus`],defaultColor:[1,`defaultColor`],appendTo:[1,`appendTo`],overlayOptions:[1,`overlayOptions`],motionOptions:[1,`motionOptions`]},outputs:{onChange:`onChange`,onShow:`onShow`,onHide:`onHide`},features:[Hu([Pe,He,{provide:Be,useExisting:n},{provide:hM,useExisting:n}]),Vw([q]),wm],decls:5,vars:10,consts:[[`overlay`,``],[`content`,``],[`input`,``],[`colorSelector`,``],[`colorHandle`,``],[`hue`,``],[`hueHandle`,``],[`type`,`text`,`readonly`,``,3,`class`,`backgroundColor`,`pAutoFocus`,`pBind`],[3,`visibleChange`,`onBeforeEnter`,`onAfterLeave`,`onHide`,`hostAttrSelector`,`visible`,`options`,`target`,`inline`,`appendTo`,`unstyled`,`pt`,`motionOptions`],[`type`,`text`,`readonly`,``,3,`click`,`keydown`,`focus`,`pAutoFocus`,`pBind`],[3,`pBind`],[`role`,`slider`,`tabindex`,`0`,`aria-valuemin`,`0`,`aria-valuemax`,`100`,3,`touchstart`,`touchmove`,`touchend`,`mousedown`,`keydown`,`pBind`],[`role`,`slider`,`tabindex`,`0`,`aria-orientation`,`vertical`,`aria-valuemin`,`0`,`aria-valuemax`,`360`,3,`mousedown`,`touchstart`,`touchmove`,`touchend`,`keydown`,`pBind`]],template:function(M,i){if(M&1){let s=DS();aS(0,f,2,10,`input`,7),Zs(1,`p-overlay`,8,0),ay(`visibleChange`,function(u){return Uf(s),tT(i.overlayVisible,u)||(i.overlayVisible=u),Wf(u)}),jm(`onBeforeEnter`,function(){return i.onOverlayBeforeEnter()})(`onAfterLeave`,function(){return i.onOverlayAfterLeave()})(`onHide`,function(){return i.hide()}),Tm(3,k,11,26,`ng-template`,null,1,CT),Fu()}M&2&&(lS(i.inline()?-1:0),tb(),Om(`hostAttrSelector`,i.$attrSelector),sy(`visible`,i.overlayVisible),Om(`options`,i.overlayOptions())(`target`,`@parent`)(`inline`,i.inline())(`appendTo`,i.$appendTo())(`unstyled`,i.unstyled())(`pt`,i.ptm(`pcOverlay`))(`motionOptions`,i.motionOptions()))},dependencies:[b,N,x2,q,at,lt,Ve$1],encapsulation:2})})()}return n})();var bt=(()=>{class n{constructor(){this.color=se(`#3357FF`)}static{this.ɵfac=function(t){return new(t||n)}}static{this.ɵcmp=ca({type:n,selectors:[[`uk-colorpicker-demo`]],decls:20,vars:5,consts:[[1,`demo-page__title`],[1,`demo-page__note`],[1,`demo-section`],[1,`demo-section__title`],[`type`,`color`,`pColorPicker`,``,3,`ngModelChange`,`ngModel`],[1,`demo-section__row`],[`type`,`color`,`pColorPicker`,``,3,`ngModel`,`disabled`],[`type`,`color`,`pColorPicker`,``,3,`ngModel`,`invalid`]],template:function(t,o){t&1&&(Zs(0,`h1`,0),QS(1,`ColorPicker`),Fu(),Zs(2,`p`,1),QS(3,` Native `),Zs(4,`code`),QS(5,`<input type="color" pColorPicker>`),Fu(),QS(6,` — the legacy overlay-based `),Zs(7,`code`),QS(8,`p-colorPicker`),Fu(),QS(9,` component is deprecated in favor of this directive.
`),Fu(),Zs(10,`section`,2)(11,`h2`,3),QS(12,`Basic`),Fu(),Zs(13,`input`,4),Vb(),ay(`ngModelChange`,function(a){return tT(o.color,a)||(o.color=a),a}),Fu()(),Zs(14,`section`,2)(15,`h2`,3),QS(16,`States`),Fu(),Zs(17,`div`,5)(18,`input`,6),Vb(),Fu(),Zs(19,`input`,7),Vb(),Fu()()()),t&2&&(tb(13),sy(`ngModel`,o.color),$b(),tb(5),Om(`ngModel`,o.color())(`disabled`,!0),$b(),tb(),Om(`ngModel`,o.color())(`invalid`,!0),$b())},dependencies:[hn,xe,ln,Tt,Ee],encapsulation:2})}}return n})();export{bt as ColorPickerDemo};