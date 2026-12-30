import{Aa as uO,Ar as Ms,Dt as I,Ei as dE,Fa as vv,G as B,Gn as BH,Gr as St$1,Ha as yv,Hn as AE,Hr as RE,Ia as wE,Ir as Pd,Ji as ko,Jr as Ua,K as _t$1,Ka as zs,Kn as Ba,Lr as Pe,Mr as Nd,Ni as fE,Nr as OE,Oa as uE,Pa as vl,Pr as Oy,Qn as DI,Ri as hE,Sr as Ku,Ta as tI,Ua as zD,Ui as jE,Ur as SU,Vn as $d,Vr as Qd,Wa as zT,Wi as jd,Xi as lE,Xn as Cm,Y as Ge,Yn as Ci$1,Zn as D,Zr as Vt,_ as Xl,_a as qe,_i as _l,aa as mv,an as C,ar as Fd,at as x$1,ba as rf,br as Jd,ca as nf,ci as Ya,da as pE,di as Yt,dr as Ha,er as EI,fi as Yy,ga as qa,gi as _,gn as Bt,gt as fr,hi as Zy,hn as ye,i as j$1,ir as Fc,ja as ue,ji as ee,jr as NE,l as l$1,lr as GT,nr as El,on as F,or as Fe,pt as an,q as it,rr as FE,s as ct,sa as nU,ta as mi,ti as Wt,tt as oe,u as o,va as rU,vn as Se,vr as JA,wn as Ce,x as gn,xr as Kd,y as ap,ya as rb,za as xE,zr as QH}from"./main-SMIEJPB6.js";SU();SU();SU();rb();Fc();var ht=new _(`mat-chips-default-options`,{providedIn:`root`,factory:()=>({separatorKeyCodes:[13]})});var rt=new _(`MatChipAvatar`);var dt=new _(`MatChipLeadingIcon`);var lt=new _(`MatChipTrailingIcon`);var pt=new _(`MatChipEdit`);var st=new _(`MatChipRemove`);var bi=new _(`MatChip`);var mt=(()=>{class n{_elementRef=D(Ci$1);_parentChip=D(bi);_isPrimary=!0;_isLeading=!1;get disabled(){return this._disabled||this._parentChip?.disabled||!1}set disabled(i){this._disabled=i}_disabled=!1;tabIndex=-1;_allowFocusWhenDisabled=!1;_getDisabledAttribute(){return this.disabled&&!this._allowFocusWhenDisabled?``:null}constructor(){D(ye).load(_t$1),this._elementRef.nativeElement.nodeName===`BUTTON`&&this._elementRef.nativeElement.setAttribute(`type`,`button`)}focus(){this._elementRef.nativeElement.focus()}static ɵfac=function(t){return new(t||n)};static ɵdir=yv({type:n,selectors:[[``,`matChipContent`,``]],hostAttrs:[1,`mat-mdc-chip-action`,`mdc-evolution-chip__action`,`mdc-evolution-chip__action--presentational`],hostVars:8,hostBindings:function(t,e){t&2&&(Pd(`disabled`,e._getDisabledAttribute())(`aria-disabled`,e.disabled),nf(`mdc-evolution-chip__action--primary`,e._isPrimary)(`mdc-evolution-chip__action--secondary`,!e._isPrimary)(`mdc-evolution-chip__action--trailing`,!e._isPrimary&&!e._isLeading))},inputs:{disabled:[2,`disabled`,`disabled`,nU],tabIndex:[2,`tabIndex`,`tabIndex`,i=>i==null?-1:rU(i)],_allowFocusWhenDisabled:`_allowFocusWhenDisabled`}})}return n})();var ut=(()=>{class n extends mt{_getTabindex(){return this.disabled&&!this._allowFocusWhenDisabled?null:this.tabIndex.toString()}_handleClick(i){!this.disabled&&this._isPrimary&&(i.preventDefault(),this._parentChip._handlePrimaryActionInteraction())}_handleKeydown(i){(i.keyCode===13||i.keyCode===32)&&!this.disabled&&this._isPrimary&&!this._parentChip._isEditing&&(i.preventDefault(),this._parentChip._handlePrimaryActionInteraction())}static ɵfac=(()=>{let i;return function(e){return(i||(i=Cm(n)))(e||n)}})();static ɵdir=yv({type:n,selectors:[[``,`matChipAction`,``]],hostVars:3,hostBindings:function(t,e){t&1&&Qd(`click`,function(o){return e._handleClick(o)})(`keydown`,function(o){return e._handleKeydown(o)}),t&2&&(Pd(`tabindex`,e._getTabindex()),nf(`mdc-evolution-chip__action--presentational`,!1))},features:[Nd]})}return n})();var fi=(()=>{class n{_changeDetectorRef=D(JA);_elementRef=D(Ci$1);_tagName=D(BH);_ngZone=D(ee);_focusMonitor=D(Ge);_globalRippleOptions=D(it,{optional:!0});_document=D(Wt);_onFocus=new Pe;_onBlur=new Pe;_isBasicChip=!1;role=null;_hasFocusInternal=!1;_pendingFocus=!1;_actionChanges;_animationsDisabled=B();_allAvatars;_allLeadingIcons;_allTrailingIcons;_allEditIcons;_allRemoveIcons;_hasFocus(){return this._hasFocusInternal}id=D(F).getId(`mat-mdc-chip-`);ariaLabel=null;ariaDescription=null;_chipListDisabled=!1;_hadFocusOnRemove=!1;_textElement;get value(){return this._value!==void 0?this._value:this._textElement.textContent.trim()}set value(i){this._value=i}_value;color;removable=!0;highlighted=!1;disableRipple=!1;get disabled(){return this._disabled||this._chipListDisabled}set disabled(i){this._disabled=i}_disabled=!1;removed=new Vt;destroyed=new Vt;basicChipAttrName=`mat-basic-chip`;avatar;leadingIcon;editIcon;trailingIcon;removeIcon;primaryAction;_rippleLoader=D(j$1);_injector=D(ue);constructor(){let i=D(ye);i.load(_t$1),i.load(x$1),this._monitorFocus(),this._rippleLoader?.configureRipple(this._elementRef.nativeElement,{className:`mat-mdc-chip-ripple`,disabled:this._isRippleDisabled()})}ngOnInit(){this._isBasicChip=this._elementRef.nativeElement.hasAttribute(this.basicChipAttrName)||this._tagName.toLowerCase()===this.basicChipAttrName}ngAfterViewInit(){this._textElement=this._elementRef.nativeElement.querySelector(`.mat-mdc-chip-action-label`),this._pendingFocus&&(this._pendingFocus=!1,this.focus())}ngAfterContentInit(){this._actionChanges=uO(this._allAvatars.changes,this._allLeadingIcons.changes,this._allTrailingIcons.changes,this._allEditIcons.changes,this._allRemoveIcons.changes).subscribe(()=>this._changeDetectorRef.markForCheck())}ngDoCheck(){this._rippleLoader.setDisabled(this._elementRef.nativeElement,this._isRippleDisabled())}ngOnDestroy(){this.destroyed.emit({chip:this}),this.destroyed.complete(),this._focusMonitor.stopMonitoring(this._elementRef),this._rippleLoader?.destroyRipple(this._elementRef.nativeElement),this._actionChanges?.unsubscribe()}remove(){this.removable&&(this._hadFocusOnRemove=this._hasFocus(),this.removed.emit({chip:this}))}_isRippleDisabled(){return this.disabled||this.disableRipple||this._animationsDisabled||this._isBasicChip||!this._hasInteractiveActions()||!!this._globalRippleOptions?.disabled}_hasLeadingGraphic(){return!!(this.leadingIcon||this.avatar)}_hasTrailingIcon(){return!!(this.trailingIcon||this.removeIcon)}_handleKeydown(i){(i.keyCode===8&&!i.repeat||i.keyCode===46)&&(i.preventDefault(),this.remove())}focus(){this.disabled||(this.primaryAction?this.primaryAction.focus():this._pendingFocus=!0)}_getSourceAction(i){return this._getActions().find(t=>{let e=t._elementRef.nativeElement;return e===i||e.contains(i)})}_getActions(){let i=[];return this.editIcon&&i.push(this.editIcon),this.primaryAction&&i.push(this.primaryAction),this.removeIcon&&i.push(this.removeIcon),i}_handlePrimaryActionInteraction(){}_hasInteractiveActions(){return this._getActions().length>0}_edit(i){}_monitorFocus(){this._focusMonitor.monitor(this._elementRef,!0).subscribe(i=>{let t=i!==null;t!==this._hasFocusInternal&&(this._hasFocusInternal=t,t?this._onFocus.next({chip:this}):(this._changeDetectorRef.markForCheck(),setTimeout(()=>this._ngZone.run(()=>this._onBlur.next({chip:this})))))})}static ɵfac=function(t){return new(t||n)};static ɵcmp=(function(){let i=[`*`,[[`mat-chip-avatar`],[``,`matChipAvatar`,``],[`mat-chip-leading-icon`],[``,`matChipLeadingIcon`,``]],[[`mat-chip-trailing-icon`],[``,`matChipRemove`,``],[``,`matChipTrailingIcon`,``]]],t=[`*`,`mat-chip-avatar, [matChipAvatar], mat-chip-leading-icon, [matChipLeadingIcon]`,`mat-chip-trailing-icon,[matChipRemove],[matChipTrailingIcon]`];function e(o,r){o&1&&(mi(0,`span`,3),AE(1,1),Ha())}function c(o,r){o&1&&(mi(0,`span`,7),AE(1,2),Ha())}return mv({type:n,selectors:[[`mat-basic-chip`],[``,`mat-basic-chip`,``],[`mat-chip`],[``,`mat-chip`,``]],contentQueries:function(r,a,v){if(r&1&&Kd(v,rt,5)(v,dt,5)(v,pt,5)(v,lt,5)(v,st,5)(v,rt,5)(v,dt,5)(v,lt,5)(v,pt,5)(v,st,5),r&2){let m;RE(m=OE())&&(a.avatar=m.first),RE(m=OE())&&(a.leadingIcon=m.first),RE(m=OE())&&(a.editIcon=m.first),RE(m=OE())&&(a.trailingIcon=m.first),RE(m=OE())&&(a.removeIcon=m.first),RE(m=OE())&&(a._allAvatars=m),RE(m=OE())&&(a._allLeadingIcons=m),RE(m=OE())&&(a._allTrailingIcons=m),RE(m=OE())&&(a._allEditIcons=m),RE(m=OE())&&(a._allRemoveIcons=m)}},viewQuery:function(r,a){if(r&1&&Jd(ut,5),r&2){let v;RE(v=OE())&&(a.primaryAction=v.first)}},hostAttrs:[1,`mat-mdc-chip`],hostVars:33,hostBindings:function(r,a){r&1&&Qd(`keydown`,function(m){return a._handleKeydown(m)}),r&2&&($d(`id`,a.id),Pd(`role`,a.role)(`aria-label`,a.ariaLabel),FE(`mat-`+(a.color||`primary`)),nf(`mdc-evolution-chip`,!a._isBasicChip)(`mdc-evolution-chip--disabled`,a.disabled)(`mdc-evolution-chip--with-trailing-action`,a._hasTrailingIcon())(`mdc-evolution-chip--with-primary-graphic`,a._hasLeadingGraphic())(`mdc-evolution-chip--with-primary-icon`,a.leadingIcon||a.avatar)(`mdc-evolution-chip--with-avatar`,a.avatar)(`mat-mdc-chip-with-avatar`,a.avatar)(`mat-mdc-chip-with-leading-icon`,a.leadingIcon)(`mat-mdc-chip-highlighted`,a.highlighted)(`mat-mdc-chip-disabled`,a.disabled)(`mat-mdc-basic-chip`,a._isBasicChip)(`mat-mdc-standard-chip`,!a._isBasicChip)(`mat-mdc-chip-with-trailing-icon`,a._hasTrailingIcon())(`_mat-animation-noopable`,a._animationsDisabled))},inputs:{role:`role`,id:`id`,ariaLabel:[0,`aria-label`,`ariaLabel`],ariaDescription:[0,`aria-description`,`ariaDescription`],value:`value`,color:`color`,removable:[2,`removable`,`removable`,nU],highlighted:[2,`highlighted`,`highlighted`,nU],disableRipple:[2,`disableRipple`,`disableRipple`,nU],disabled:[2,`disabled`,`disabled`,nU]},outputs:{removed:`removed`,destroyed:`destroyed`},exportAs:[`matChip`],features:[tI([{provide:bi,useExisting:n}])],ngContentSelectors:t,decls:9,vars:2,consts:[[1,`mat-mdc-chip-focus-overlay`],[1,`mdc-evolution-chip__cell`,`mdc-evolution-chip__cell--primary`],[`matChipContent`,``],[1,`mdc-evolution-chip__graphic`,`mat-mdc-chip-graphic`],[1,`mdc-evolution-chip__text-label`,`mat-mdc-chip-action-label`],[1,`mat-mdc-chip-primary-focus-indicator`,`mat-focus-indicator`],[1,`mat-mdc-chip-touch-target`],[1,`mdc-evolution-chip__cell`,`mdc-evolution-chip__cell--trailing`]],template:function(r,a){r&1&&(xE(i),jd(0,`span`,0),mi(1,`span`,1)(2,`span`,2),lE(3,e,2,0,`span`,3),mi(4,`span`,4),AE(5),jd(6,`span`,5),Ha(),jd(7,`span`,6),Ha()(),lE(8,c,2,0,`span`,7)),r&2&&(Oy(3),uE(a._hasLeadingGraphic()?3:-1),Oy(5),uE(a._hasTrailingIcon()?8:-1))},dependencies:[mt],styles:[`.mdc-evolution-chip,
.mdc-evolution-chip__cell,
.mdc-evolution-chip__action {
  display: inline-flex;
  align-items: center;
}

.mdc-evolution-chip {
  position: relative;
  max-width: 100%;
}

.mat-mdc-chip-touch-target {
  position: absolute;
  top: 50%;
  left: 0;
  right: 0;
  height: 48px;
  transform: translateY(-50%);
  display: var(--%NS%mat-chip-touch-target-display, block);
  pointer-events: auto;
}

.mdc-evolution-chip__cell,
.mdc-evolution-chip__action {
  height: 100%;
}

.mdc-evolution-chip__cell--primary {
  flex-basis: 100%;
  overflow-x: hidden;
}

.mdc-evolution-chip__cell--trailing {
  flex: 1 0 auto;
}

.mdc-evolution-chip__action {
  align-items: center;
  background: none;
  border: none;
  box-sizing: content-box;
  cursor: pointer;
  display: inline-flex;
  justify-content: center;
  outline: none;
  padding: 0;
  text-decoration: none;
  color: inherit;
}

.mdc-evolution-chip__action--presentational {
  cursor: auto;
}

.mdc-evolution-chip--disabled,
.mdc-evolution-chip__action:disabled {
  pointer-events: none;
}
@media (forced-colors: active) {
  .mdc-evolution-chip--disabled,
  .mdc-evolution-chip__action:disabled {
    forced-color-adjust: none;
  }
}

.mdc-evolution-chip__action--primary {
  font: inherit;
  letter-spacing: inherit;
  white-space: inherit;
  overflow-x: hidden;
}
.mat-mdc-standard-chip .mdc-evolution-chip__action--%NS%primary::before {
  border-width: var(--%NS%mat-chip-outline-width, 1px);
  border-radius: var(--%NS%mat-chip-container-shape-radius, 8px);
  box-sizing: border-box;
  content: "";
  height: 100%;
  left: 0;
  position: absolute;
  pointer-events: none;
  top: 0;
  width: 100%;
  z-index: 1;
  border-style: solid;
}
.mat-mdc-standard-chip .mdc-evolution-chip__action--primary {
  padding-left: 12px;
  padding-right: 12px;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-primary-graphic .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 12px;
}
[dir=rtl] .mat-mdc-standard-chip.mdc-evolution-chip--with-primary-graphic .mdc-evolution-chip__action--primary {
  padding-left: 12px;
  padding-right: 0;
}
.mat-mdc-standard-chip:not(.mdc-evolution-chip--disabled) .mdc-evolution-chip__action--%NS%primary::before {
  border-color: var(--%NS%mat-chip-outline-color, var(--%NS%mat-sys-outline));
}
.mdc-evolution-chip__action--%NS%primary:not(.mdc-evolution-chip__action--presentational):not(.mdc-ripple-upgraded):focus::before {
  border-color: var(--%NS%mat-chip-focus-outline-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-standard-chip.mdc-evolution-chip--disabled .mdc-evolution-chip__action--%NS%primary::before {
  border-color: var(--%NS%mat-chip-disabled-outline-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
.mat-mdc-standard-chip.mdc-evolution-chip--selected .mdc-evolution-chip__action--%NS%primary::before {
  border-width: var(--%NS%mat-chip-flat-selected-outline-width, 0);
}
.mat-mdc-basic-chip .mdc-evolution-chip__action--primary {
  font: inherit;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-leading-action .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 12px;
}
[dir=rtl] .mat-mdc-standard-chip.mdc-evolution-chip--with-leading-action .mdc-evolution-chip__action--primary {
  padding-left: 12px;
  padding-right: 0;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--primary {
  padding-left: 12px;
  padding-right: 0;
}
[dir=rtl] .mat-mdc-standard-chip.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 12px;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-leading-action.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 0;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 0;
}
[dir=rtl] .mat-mdc-standard-chip.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 0;
}
.mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 12px;
}
[dir=rtl] .mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic .mdc-evolution-chip__action--primary {
  padding-left: 12px;
  padding-right: 0;
}
.mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 0;
}
[dir=rtl] .mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 0;
}

.mdc-evolution-chip__action--secondary {
  position: relative;
  overflow: visible;
}
.mat-mdc-standard-chip:not(.mdc-evolution-chip--disabled) .mdc-evolution-chip__action--secondary {
  color: var(--%NS%mat-chip-with-trailing-icon-trailing-icon-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-standard-chip.mdc-evolution-chip--disabled .mdc-evolution-chip__action--secondary {
  color: var(--%NS%mat-chip-with-trailing-icon-disabled-trailing-icon-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--secondary, .mat-mdc-standard-chip.mdc-evolution-chip--with-leading-action .mdc-evolution-chip__action--secondary {
  padding-left: 8px;
  padding-right: 8px;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--secondary, .mat-mdc-standard-chip.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-leading-action .mdc-evolution-chip__action--secondary {
  padding-left: 8px;
  padding-right: 8px;
}
.mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--secondary, .mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-leading-action .mdc-evolution-chip__action--secondary {
  padding-left: 8px;
  padding-right: 8px;
}
[dir=rtl] .mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--secondary, [dir=rtl] .mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-leading-action .mdc-evolution-chip__action--secondary {
  padding-left: 8px;
  padding-right: 8px;
}

.mdc-evolution-chip__text-label {
  -webkit-user-select: none;
  user-select: none;
  white-space: nowrap;
  text-overflow: ellipsis;
  overflow: hidden;
}
.mat-mdc-standard-chip .mdc-evolution-chip__text-label {
  font-family: var(--%NS%mat-chip-label-text-font, var(--%NS%mat-sys-label-large-font));
  line-height: var(--%NS%mat-chip-label-text-line-height, var(--%NS%mat-sys-label-large-line-height));
  font-size: var(--%NS%mat-chip-label-text-size, var(--%NS%mat-sys-label-large-size));
  font-weight: var(--%NS%mat-chip-label-text-weight, var(--%NS%mat-sys-label-large-weight));
  letter-spacing: var(--%NS%mat-chip-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
}
.mat-mdc-standard-chip:not(.mdc-evolution-chip--disabled) .mdc-evolution-chip__text-label {
  color: var(--%NS%mat-chip-label-text-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-standard-chip.mdc-evolution-chip--%NS%selected:not(.mdc-evolution-chip--disabled) .mdc-evolution-chip__text-label {
  color: var(--%NS%mat-chip-selected-label-text-color, var(--%NS%mat-sys-on-secondary-container));
}
.mat-mdc-standard-chip.mdc-evolution-chip--disabled .mdc-evolution-chip__text-label, .mat-mdc-standard-chip.mdc-evolution-chip--selected.mdc-evolution-chip--disabled .mdc-evolution-chip__text-label {
  color: var(--%NS%mat-chip-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}

.mdc-evolution-chip__graphic {
  align-items: center;
  display: inline-flex;
  justify-content: center;
  overflow: hidden;
  pointer-events: none;
  position: relative;
  flex: 1 0 auto;
}
.mat-mdc-standard-chip .mdc-evolution-chip__graphic {
  width: var(--%NS%mat-chip-with-avatar-avatar-size, 24px);
  height: var(--%NS%mat-chip-with-avatar-avatar-size, 24px);
  font-size: var(--%NS%mat-chip-with-avatar-avatar-size, 24px);
}
.mdc-evolution-chip--selecting .mdc-evolution-chip__graphic {
  transition: width 150ms 0ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mdc-evolution-chip--%NS%selectable:not(.mdc-evolution-chip--selected):not(.mdc-evolution-chip--with-primary-icon) .mdc-evolution-chip__graphic {
  width: 0;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-primary-graphic .mdc-evolution-chip__graphic {
  padding-left: 6px;
  padding-right: 6px;
}
.mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic .mdc-evolution-chip__graphic {
  padding-left: 4px;
  padding-right: 8px;
}
[dir=rtl] .mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic .mdc-evolution-chip__graphic {
  padding-left: 8px;
  padding-right: 4px;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__graphic {
  padding-left: 6px;
  padding-right: 6px;
}
.mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__graphic {
  padding-left: 4px;
  padding-right: 8px;
}
[dir=rtl] .mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__graphic {
  padding-left: 8px;
  padding-right: 4px;
}
.mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-leading-action .mdc-evolution-chip__graphic {
  padding-left: 0;
}

.mdc-evolution-chip__checkmark {
  position: absolute;
  opacity: 0;
  top: 50%;
  left: 50%;
  height: 20px;
  width: 20px;
}
.mat-mdc-standard-chip:not(.mdc-evolution-chip--disabled) .mdc-evolution-chip__checkmark {
  color: var(--%NS%mat-chip-with-icon-selected-icon-color, var(--%NS%mat-sys-on-secondary-container));
}
.mat-mdc-standard-chip.mdc-evolution-chip--disabled .mdc-evolution-chip__checkmark {
  color: var(--%NS%mat-chip-with-icon-disabled-icon-color, var(--%NS%mat-sys-on-surface));
}
.mdc-evolution-chip--selecting .mdc-evolution-chip__checkmark {
  transition: transform 150ms 0ms cubic-bezier(0.4, 0, 0.2, 1);
  transform: translate(-75%, -50%);
}
.mdc-evolution-chip--selected .mdc-evolution-chip__checkmark {
  transform: translate(-50%, -50%);
  opacity: 1;
}

.mdc-evolution-chip__checkmark-svg {
  display: block;
}

.mdc-evolution-chip__checkmark-path {
  stroke-width: 2px;
  stroke-dasharray: 29.7833385;
  stroke-dashoffset: 29.7833385;
  stroke: currentColor;
}
.mdc-evolution-chip--selecting .mdc-evolution-chip__checkmark-path {
  transition: stroke-dashoffset 150ms 45ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mdc-evolution-chip--selected .mdc-evolution-chip__checkmark-path {
  stroke-dashoffset: 0;
}
@media (forced-colors: active) {
  .mdc-evolution-chip__checkmark-path {
    stroke: CanvasText !important;
  }
}

.mat-mdc-standard-chip .mdc-evolution-chip__icon--trailing {
  height: 18px;
  width: 18px;
  font-size: 18px;
}
.mdc-evolution-chip--disabled .mdc-evolution-chip__icon--trailing.mat-mdc-chip-remove {
  opacity: calc(var(--%NS%mat-chip-trailing-action-opacity, 1) * var(--%NS%mat-chip-with-trailing-icon-disabled-trailing-icon-opacity, 0.38));
}
.mdc-evolution-chip--disabled .mdc-evolution-chip__icon--trailing.mat-mdc-chip-remove:focus {
  opacity: calc(var(--%NS%mat-chip-trailing-action-focus-opacity, 1) * var(--%NS%mat-chip-with-trailing-icon-disabled-trailing-icon-opacity, 0.38));
}

.mat-mdc-standard-chip {
  border-radius: var(--%NS%mat-chip-container-shape-radius, 8px);
  height: var(--%NS%mat-chip-container-height, 32px);
}
.mat-mdc-standard-chip:not(.mdc-evolution-chip--disabled) {
  background-color: var(--%NS%mat-chip-elevated-container-color, transparent);
}
.mat-mdc-standard-chip.mdc-evolution-chip--disabled {
  background-color: var(--%NS%mat-chip-elevated-disabled-container-color);
}
.mat-mdc-standard-chip.mdc-evolution-chip--%NS%selected:not(.mdc-evolution-chip--disabled) {
  background-color: var(--%NS%mat-chip-elevated-selected-container-color, var(--%NS%mat-sys-secondary-container));
}
.mat-mdc-standard-chip.mdc-evolution-chip--selected.mdc-evolution-chip--disabled {
  background-color: var(--%NS%mat-chip-flat-disabled-selected-container-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
@media (forced-colors: active) {
  .mat-mdc-standard-chip {
    outline: solid 1px;
  }
}

.mat-mdc-standard-chip .mdc-evolution-chip__icon--primary {
  width: var(--%NS%mat-chip-with-icon-icon-size, 18px);
  height: var(--%NS%mat-chip-with-icon-icon-size, 18px);
  font-size: var(--%NS%mat-chip-with-icon-icon-size, 18px);
}
.mdc-evolution-chip--selected .mdc-evolution-chip__icon--primary {
  opacity: 0;
}
.mat-mdc-standard-chip:not(.mdc-evolution-chip--disabled) .mdc-evolution-chip__icon--primary {
  color: var(--%NS%mat-chip-with-icon-icon-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-standard-chip.mdc-evolution-chip--disabled .mdc-evolution-chip__icon--primary {
  color: var(--%NS%mat-chip-with-icon-disabled-icon-color, var(--%NS%mat-sys-on-surface));
}

.mat-mdc-chip-highlighted {
  --%NS%mat-chip-with-icon-icon-color: var(--%NS%mat-chip-with-icon-selected-icon-color, var(--%NS%mat-sys-on-secondary-container));
  --%NS%mat-chip-elevated-container-color: var(--%NS%mat-chip-elevated-selected-container-color, var(--%NS%mat-sys-secondary-container));
  --%NS%mat-chip-label-text-color: var(--%NS%mat-chip-selected-label-text-color, var(--%NS%mat-sys-on-secondary-container));
  --%NS%mat-chip-outline-width: var(--%NS%mat-chip-flat-selected-outline-width, 0);
}

.mat-mdc-chip-focus-overlay {
  background: var(--%NS%mat-chip-focus-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-chip-selected .mat-mdc-chip-focus-overlay, .mat-mdc-chip-highlighted .mat-mdc-chip-focus-overlay {
  background: var(--%NS%mat-chip-selected-focus-state-layer-color, var(--%NS%mat-sys-on-secondary-container));
}
.mat-mdc-chip:hover .mat-mdc-chip-focus-overlay {
  background: var(--%NS%mat-chip-hover-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
  opacity: var(--%NS%mat-chip-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-chip-focus-overlay .mat-mdc-chip-selected:hover, .mat-mdc-chip-highlighted:hover .mat-mdc-chip-focus-overlay {
  background: var(--%NS%mat-chip-selected-hover-state-layer-color, var(--%NS%mat-sys-on-secondary-container));
  opacity: var(--%NS%mat-chip-selected-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-chip.cdk-focused .mat-mdc-chip-focus-overlay {
  background: var(--%NS%mat-chip-focus-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
  opacity: var(--%NS%mat-chip-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mat-mdc-chip-selected.cdk-focused .mat-mdc-chip-focus-overlay, .mat-mdc-chip-highlighted.cdk-focused .mat-mdc-chip-focus-overlay {
  background: var(--%NS%mat-chip-selected-focus-state-layer-color, var(--%NS%mat-sys-on-secondary-container));
  opacity: var(--%NS%mat-chip-selected-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}

.mdc-evolution-chip--%NS%disabled:not(.mdc-evolution-chip--selected) .mat-mdc-chip-avatar {
  opacity: var(--%NS%mat-chip-with-avatar-disabled-avatar-opacity, 0.38);
}

.mdc-evolution-chip--%NS%disabled:not(.mdc-evolution-chip--selected) .mat-mdc-chip-leading-icon {
  opacity: var(--%NS%mat-chip-with-icon-disabled-icon-opacity, 0.38);
}

.mdc-evolution-chip--disabled .mdc-evolution-chip__icon--trailing {
  opacity: var(--%NS%mat-chip-with-trailing-icon-disabled-trailing-icon-opacity, 0.38);
}

.mdc-evolution-chip--disabled.mdc-evolution-chip--selected .mdc-evolution-chip__checkmark {
  opacity: var(--%NS%mat-chip-with-icon-disabled-icon-opacity, 0.38);
}

.mat-mdc-standard-chip.mdc-evolution-chip--disabled {
  opacity: var(--%NS%mat-chip-disabled-container-opacity, 1);
}
.mat-mdc-standard-chip.mdc-evolution-chip--selected .mdc-evolution-chip__icon--trailing, .mat-mdc-standard-chip.mat-mdc-chip-highlighted .mdc-evolution-chip__icon--trailing {
  color: var(--%NS%mat-chip-selected-trailing-icon-color, var(--%NS%mat-sys-on-secondary-container));
}
.mat-mdc-standard-chip.mdc-evolution-chip--selected.mdc-evolution-chip--disabled .mdc-evolution-chip__icon--trailing, .mat-mdc-standard-chip.mat-mdc-chip-highlighted.mdc-evolution-chip--disabled .mdc-evolution-chip__icon--trailing {
  color: var(--%NS%mat-chip-selected-disabled-trailing-icon-color, var(--%NS%mat-sys-on-surface));
}

.mat-mdc-chip-edit, .mat-mdc-chip-remove {
  opacity: var(--%NS%mat-chip-trailing-action-opacity, 1);
}
.mat-mdc-chip-edit:focus, .mat-mdc-chip-remove:focus {
  opacity: var(--%NS%mat-chip-trailing-action-focus-opacity, 1);
}
.mat-mdc-chip-edit::after, .mat-mdc-chip-remove::after {
  background-color: var(--%NS%mat-chip-trailing-action-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-chip-edit:hover::after, .mat-mdc-chip-remove:hover::after {
  opacity: calc(var(--%NS%mat-chip-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity)) + var(--%NS%mat-chip-trailing-action-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity)));
}
.mat-mdc-chip-edit:focus::after, .mat-mdc-chip-remove:focus::after {
  opacity: calc(var(--%NS%mat-chip-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity)) + var(--%NS%mat-chip-trailing-action-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity)));
}

.mat-mdc-chip-selected .mat-mdc-chip-remove::after,
.mat-mdc-chip-highlighted .mat-mdc-chip-remove::after {
  background-color: var(--%NS%mat-chip-selected-trailing-action-state-layer-color, var(--%NS%mat-sys-on-secondary-container));
}

.mat-mdc-chip.cdk-focused .mat-mdc-chip-edit:focus::after, .mat-mdc-chip.cdk-focused .mat-mdc-chip-remove:focus::after {
  opacity: calc(var(--%NS%mat-chip-selected-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity)) + var(--%NS%mat-chip-trailing-action-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity)));
}
.mat-mdc-chip.cdk-focused .mat-mdc-chip-edit:hover::after, .mat-mdc-chip.cdk-focused .mat-mdc-chip-remove:hover::after {
  opacity: calc(var(--%NS%mat-chip-selected-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity)) + var(--%NS%mat-chip-trailing-action-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity)));
}

.mat-mdc-standard-chip {
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-standard-chip .mat-mdc-chip-graphic,
.mat-mdc-standard-chip .mat-mdc-chip-leading-icon,
.mat-mdc-standard-chip .mat-mdc-chip-trailing-icon {
  box-sizing: content-box;
}
.mat-mdc-standard-chip._mat-animation-noopable,
.mat-mdc-standard-chip._mat-animation-noopable .mdc-evolution-chip__graphic,
.mat-mdc-standard-chip._mat-animation-noopable .mdc-evolution-chip__checkmark,
.mat-mdc-standard-chip._mat-animation-noopable .mdc-evolution-chip__checkmark-path {
  transition-duration: 1ms;
  animation-duration: 1ms;
}

.mat-mdc-chip-focus-overlay {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
  opacity: 0;
  border-radius: inherit;
  transition: opacity 150ms linear;
}
._mat-animation-noopable .mat-mdc-chip-focus-overlay {
  transition: none;
}
.mat-mdc-basic-chip .mat-mdc-chip-focus-overlay {
  display: none;
}

.mat-mdc-chip .mat-ripple.mat-mdc-chip-ripple {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
  border-radius: inherit;
}

.mat-mdc-chip-avatar {
  text-align: center;
  line-height: 1;
  color: var(--%NS%mat-chip-with-icon-icon-color, currentColor);
}
.mat-mdc-standard-chip .mat-mdc-chip-avatar {
  border-radius: var(--%NS%mat-chip-with-avatar-avatar-shape-radius, 24px);
}

.mat-mdc-chip {
  position: relative;
  z-index: 0;
}

.mat-mdc-chip-action-label {
  text-align: left;
  z-index: 1;
}
[dir=rtl] .mat-mdc-chip-action-label {
  text-align: right;
}
.mat-mdc-chip.mdc-evolution-chip--with-trailing-action .mat-mdc-chip-action-label {
  position: relative;
}
.mat-mdc-chip-action-label .mat-mdc-chip-primary-focus-indicator {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  pointer-events: none;
}
.mat-mdc-chip-action-label .mat-focus-indicator::before {
  margin: calc(calc(var(--%NS%mat-focus-indicator-border-width, 3px) + 2px) * -1);
}

.mat-mdc-chip-edit::before, .mat-mdc-chip-remove::before {
  margin: calc(var(--%NS%mat-focus-indicator-border-width, 3px) * -1);
  left: 8px;
  right: 8px;
}
.mat-mdc-chip-edit::after, .mat-mdc-chip-remove::after {
  content: "";
  display: block;
  opacity: 0;
  position: absolute;
  top: -3px;
  bottom: -3px;
  left: 5px;
  right: 5px;
  border-radius: 50%;
  box-sizing: border-box;
  padding: 12px;
  margin: -12px;
  background-clip: content-box;
}
.mat-mdc-chip-edit .mat-icon, .mat-mdc-chip-remove .mat-icon {
  width: 18px;
  height: 18px;
  font-size: 18px;
  box-sizing: content-box;
}

.mat-chip-edit-input {
  cursor: text;
  display: inline-block;
  color: inherit;
  outline: 0;
}

@media (forced-colors: active) {
  .mat-mdc-chip-selected:not(.mat-mdc-chip-multiple) {
    outline-width: 3px;
  }
}

.mat-mdc-chip-action:focus-visible .mat-focus-indicator::before {
  content: "";
}

.mdc-evolution-chip__icon, .mat-mdc-chip-edit .mat-icon, .mat-mdc-chip-remove .mat-icon {
  min-height: fit-content;
}

img.mdc-evolution-chip__icon {
  min-height: 0;
}
`],encapsulation:2})})()}return n})();var wi=(()=>{class n extends fi{_defaultOptions=D(ht,{optional:!0});chipListSelectable=!0;_chipListMultiple=!1;_chipListHideSingleSelectionIndicator=this._defaultOptions?.hideSingleSelectionIndicator??!1;get selectable(){return this._selectable&&this.chipListSelectable}set selectable(i){this._selectable=i,this._changeDetectorRef.markForCheck()}_selectable=!0;get selected(){return this._selected}set selected(i){this._setSelectedState(i,!1,!0)}_selected=!1;get ariaSelected(){return this.selectable?this.selected.toString():null}basicChipAttrName=`mat-basic-chip-option`;selectionChange=new Vt;ngOnInit(){super.ngOnInit(),this.role=`presentation`}select(){this._setSelectedState(!0,!1,!0)}deselect(){this._setSelectedState(!1,!1,!0)}selectViaInteraction(){this._setSelectedState(!0,!0,!0)}toggleSelected(i=!1){return this._setSelectedState(!this.selected,i,!0),this.selected}_handlePrimaryActionInteraction(){this.disabled||(this.focus(),this.selectable&&this.toggleSelected(!0))}_hasLeadingGraphic(){return this.leadingIcon||this.avatar?!0:!this._chipListHideSingleSelectionIndicator||this._chipListMultiple}_setSelectedState(i,t,e){i!==this.selected&&(this._selected=i,e&&this.selectionChange.emit({source:this,isUserInput:t,selected:this.selected}),this._changeDetectorRef.markForCheck())}static ɵfac=(()=>{let i;return function(e){return(i||(i=Cm(n)))(e||n)}})();static ɵcmp=(function(){let i=[`*`,[[`mat-chip-avatar`],[``,`matChipAvatar`,``],[`mat-chip-leading-icon`],[``,`matChipLeadingIcon`,``]],[[`mat-chip-trailing-icon`],[``,`matChipRemove`,``],[``,`matChipTrailingIcon`,``]]],t=[`*`,`mat-chip-avatar, [matChipAvatar], mat-chip-leading-icon, [matChipLeadingIcon]`,`mat-chip-trailing-icon,[matChipRemove],[matChipTrailingIcon]`];function e(o,r){o&1&&(mi(0,`span`,3),AE(1,1),mi(2,`span`,8),_l(),mi(3,`svg`,9),jd(4,`path`,10),Ha()()())}function c(o,r){o&1&&(mi(0,`span`,7),AE(1,2),Ha())}return mv({type:n,selectors:[[`mat-basic-chip-option`],[``,`mat-basic-chip-option`,``],[`mat-chip-option`],[``,`mat-chip-option`,``]],hostAttrs:[1,`mat-mdc-chip`,`mat-mdc-chip-option`],hostVars:39,hostBindings:function(r,a){r&2&&($d(`id`,a.id),Pd(`tabindex`,null)(`aria-label`,null)(`aria-description`,null)(`role`,a.role),nf(`mdc-evolution-chip`,!a._isBasicChip)(`mdc-evolution-chip--filter`,!a._isBasicChip)(`mdc-evolution-chip--selectable`,!a._isBasicChip)(`mat-mdc-chip-selected`,a.selected)(`mat-mdc-chip-multiple`,a._chipListMultiple)(`mat-mdc-chip-disabled`,a.disabled)(`mat-mdc-chip-with-avatar`,a.avatar)(`mat-mdc-chip-with-leading-icon`,a.leadingIcon)(`mdc-evolution-chip--disabled`,a.disabled)(`mdc-evolution-chip--selected`,a.selected)(`mdc-evolution-chip--selecting`,!a._animationsDisabled)(`mdc-evolution-chip--with-trailing-action`,a._hasTrailingIcon())(`mdc-evolution-chip--with-primary-icon`,a.leadingIcon||a.avatar)(`mdc-evolution-chip--with-primary-graphic`,a._hasLeadingGraphic())(`mdc-evolution-chip--with-avatar`,a.avatar)(`mat-mdc-chip-highlighted`,a.highlighted)(`mat-mdc-chip-with-trailing-icon`,a._hasTrailingIcon()))},inputs:{selectable:[2,`selectable`,`selectable`,nU],selected:[2,`selected`,`selected`,nU]},outputs:{selectionChange:`selectionChange`},features:[tI([{provide:fi,useExisting:n},{provide:bi,useExisting:n}]),Nd],ngContentSelectors:t,decls:9,vars:6,consts:[[1,`mat-mdc-chip-focus-overlay`],[`role`,`presentation`,1,`mdc-evolution-chip__cell`,`mdc-evolution-chip__cell--primary`],[`matChipAction`,``,`role`,`option`,3,`_allowFocusWhenDisabled`],[1,`mdc-evolution-chip__graphic`,`mat-mdc-chip-graphic`],[1,`mdc-evolution-chip__text-label`,`mat-mdc-chip-action-label`],[1,`mat-mdc-chip-primary-focus-indicator`,`mat-focus-indicator`],[1,`mat-mdc-chip-touch-target`],[`role`,`presentation`,1,`mdc-evolution-chip__cell`,`mdc-evolution-chip__cell--trailing`],[1,`mdc-evolution-chip__checkmark`],[`viewBox`,`-2 -3 30 30`,`focusable`,`false`,`aria-hidden`,`true`,1,`mdc-evolution-chip__checkmark-svg`],[`fill`,`none`,`stroke`,`currentColor`,`d`,`M1.73,12.91 8.1,19.28 22.79,4.59`,1,`mdc-evolution-chip__checkmark-path`]],template:function(r,a){r&1&&(xE(i),jd(0,`span`,0),mi(1,`span`,1)(2,`button`,2),lE(3,e,5,0,`span`,3),mi(4,`span`,4),AE(5),jd(6,`span`,5)(7,`span`,6),Ha()()(),lE(8,c,2,0,`span`,7)),r&2&&(Oy(2),Fd(`_allowFocusWhenDisabled`,!0),Pd(`aria-description`,a.ariaDescription)(`aria-label`,a.ariaLabel)(`aria-selected`,a.ariaSelected),Oy(),uE(a._hasLeadingGraphic()?3:-1),Oy(5),uE(a._hasTrailingIcon()?8:-1))},dependencies:[ut],styles:[`.mdc-evolution-chip,
.mdc-evolution-chip__cell,
.mdc-evolution-chip__action {
  display: inline-flex;
  align-items: center;
}

.mdc-evolution-chip {
  position: relative;
  max-width: 100%;
}

.mat-mdc-chip-touch-target {
  position: absolute;
  top: 50%;
  left: 0;
  right: 0;
  height: 48px;
  transform: translateY(-50%);
  display: var(--%NS%mat-chip-touch-target-display, block);
  pointer-events: auto;
}

.mdc-evolution-chip__cell,
.mdc-evolution-chip__action {
  height: 100%;
}

.mdc-evolution-chip__cell--primary {
  flex-basis: 100%;
  overflow-x: hidden;
}

.mdc-evolution-chip__cell--trailing {
  flex: 1 0 auto;
}

.mdc-evolution-chip__action {
  align-items: center;
  background: none;
  border: none;
  box-sizing: content-box;
  cursor: pointer;
  display: inline-flex;
  justify-content: center;
  outline: none;
  padding: 0;
  text-decoration: none;
  color: inherit;
}

.mdc-evolution-chip__action--presentational {
  cursor: auto;
}

.mdc-evolution-chip--disabled,
.mdc-evolution-chip__action:disabled {
  pointer-events: none;
}
@media (forced-colors: active) {
  .mdc-evolution-chip--disabled,
  .mdc-evolution-chip__action:disabled {
    forced-color-adjust: none;
  }
}

.mdc-evolution-chip__action--primary {
  font: inherit;
  letter-spacing: inherit;
  white-space: inherit;
  overflow-x: hidden;
}
.mat-mdc-standard-chip .mdc-evolution-chip__action--%NS%primary::before {
  border-width: var(--%NS%mat-chip-outline-width, 1px);
  border-radius: var(--%NS%mat-chip-container-shape-radius, 8px);
  box-sizing: border-box;
  content: "";
  height: 100%;
  left: 0;
  position: absolute;
  pointer-events: none;
  top: 0;
  width: 100%;
  z-index: 1;
  border-style: solid;
}
.mat-mdc-standard-chip .mdc-evolution-chip__action--primary {
  padding-left: 12px;
  padding-right: 12px;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-primary-graphic .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 12px;
}
[dir=rtl] .mat-mdc-standard-chip.mdc-evolution-chip--with-primary-graphic .mdc-evolution-chip__action--primary {
  padding-left: 12px;
  padding-right: 0;
}
.mat-mdc-standard-chip:not(.mdc-evolution-chip--disabled) .mdc-evolution-chip__action--%NS%primary::before {
  border-color: var(--%NS%mat-chip-outline-color, var(--%NS%mat-sys-outline));
}
.mdc-evolution-chip__action--%NS%primary:not(.mdc-evolution-chip__action--presentational):not(.mdc-ripple-upgraded):focus::before {
  border-color: var(--%NS%mat-chip-focus-outline-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-standard-chip.mdc-evolution-chip--disabled .mdc-evolution-chip__action--%NS%primary::before {
  border-color: var(--%NS%mat-chip-disabled-outline-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
.mat-mdc-standard-chip.mdc-evolution-chip--selected .mdc-evolution-chip__action--%NS%primary::before {
  border-width: var(--%NS%mat-chip-flat-selected-outline-width, 0);
}
.mat-mdc-basic-chip .mdc-evolution-chip__action--primary {
  font: inherit;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-leading-action .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 12px;
}
[dir=rtl] .mat-mdc-standard-chip.mdc-evolution-chip--with-leading-action .mdc-evolution-chip__action--primary {
  padding-left: 12px;
  padding-right: 0;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--primary {
  padding-left: 12px;
  padding-right: 0;
}
[dir=rtl] .mat-mdc-standard-chip.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 12px;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-leading-action.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 0;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 0;
}
[dir=rtl] .mat-mdc-standard-chip.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 0;
}
.mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 12px;
}
[dir=rtl] .mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic .mdc-evolution-chip__action--primary {
  padding-left: 12px;
  padding-right: 0;
}
.mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 0;
}
[dir=rtl] .mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 0;
}

.mdc-evolution-chip__action--secondary {
  position: relative;
  overflow: visible;
}
.mat-mdc-standard-chip:not(.mdc-evolution-chip--disabled) .mdc-evolution-chip__action--secondary {
  color: var(--%NS%mat-chip-with-trailing-icon-trailing-icon-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-standard-chip.mdc-evolution-chip--disabled .mdc-evolution-chip__action--secondary {
  color: var(--%NS%mat-chip-with-trailing-icon-disabled-trailing-icon-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--secondary, .mat-mdc-standard-chip.mdc-evolution-chip--with-leading-action .mdc-evolution-chip__action--secondary {
  padding-left: 8px;
  padding-right: 8px;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--secondary, .mat-mdc-standard-chip.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-leading-action .mdc-evolution-chip__action--secondary {
  padding-left: 8px;
  padding-right: 8px;
}
.mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--secondary, .mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-leading-action .mdc-evolution-chip__action--secondary {
  padding-left: 8px;
  padding-right: 8px;
}
[dir=rtl] .mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--secondary, [dir=rtl] .mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-leading-action .mdc-evolution-chip__action--secondary {
  padding-left: 8px;
  padding-right: 8px;
}

.mdc-evolution-chip__text-label {
  -webkit-user-select: none;
  user-select: none;
  white-space: nowrap;
  text-overflow: ellipsis;
  overflow: hidden;
}
.mat-mdc-standard-chip .mdc-evolution-chip__text-label {
  font-family: var(--%NS%mat-chip-label-text-font, var(--%NS%mat-sys-label-large-font));
  line-height: var(--%NS%mat-chip-label-text-line-height, var(--%NS%mat-sys-label-large-line-height));
  font-size: var(--%NS%mat-chip-label-text-size, var(--%NS%mat-sys-label-large-size));
  font-weight: var(--%NS%mat-chip-label-text-weight, var(--%NS%mat-sys-label-large-weight));
  letter-spacing: var(--%NS%mat-chip-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
}
.mat-mdc-standard-chip:not(.mdc-evolution-chip--disabled) .mdc-evolution-chip__text-label {
  color: var(--%NS%mat-chip-label-text-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-standard-chip.mdc-evolution-chip--%NS%selected:not(.mdc-evolution-chip--disabled) .mdc-evolution-chip__text-label {
  color: var(--%NS%mat-chip-selected-label-text-color, var(--%NS%mat-sys-on-secondary-container));
}
.mat-mdc-standard-chip.mdc-evolution-chip--disabled .mdc-evolution-chip__text-label, .mat-mdc-standard-chip.mdc-evolution-chip--selected.mdc-evolution-chip--disabled .mdc-evolution-chip__text-label {
  color: var(--%NS%mat-chip-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}

.mdc-evolution-chip__graphic {
  align-items: center;
  display: inline-flex;
  justify-content: center;
  overflow: hidden;
  pointer-events: none;
  position: relative;
  flex: 1 0 auto;
}
.mat-mdc-standard-chip .mdc-evolution-chip__graphic {
  width: var(--%NS%mat-chip-with-avatar-avatar-size, 24px);
  height: var(--%NS%mat-chip-with-avatar-avatar-size, 24px);
  font-size: var(--%NS%mat-chip-with-avatar-avatar-size, 24px);
}
.mdc-evolution-chip--selecting .mdc-evolution-chip__graphic {
  transition: width 150ms 0ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mdc-evolution-chip--%NS%selectable:not(.mdc-evolution-chip--selected):not(.mdc-evolution-chip--with-primary-icon) .mdc-evolution-chip__graphic {
  width: 0;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-primary-graphic .mdc-evolution-chip__graphic {
  padding-left: 6px;
  padding-right: 6px;
}
.mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic .mdc-evolution-chip__graphic {
  padding-left: 4px;
  padding-right: 8px;
}
[dir=rtl] .mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic .mdc-evolution-chip__graphic {
  padding-left: 8px;
  padding-right: 4px;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__graphic {
  padding-left: 6px;
  padding-right: 6px;
}
.mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__graphic {
  padding-left: 4px;
  padding-right: 8px;
}
[dir=rtl] .mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__graphic {
  padding-left: 8px;
  padding-right: 4px;
}
.mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-leading-action .mdc-evolution-chip__graphic {
  padding-left: 0;
}

.mdc-evolution-chip__checkmark {
  position: absolute;
  opacity: 0;
  top: 50%;
  left: 50%;
  height: 20px;
  width: 20px;
}
.mat-mdc-standard-chip:not(.mdc-evolution-chip--disabled) .mdc-evolution-chip__checkmark {
  color: var(--%NS%mat-chip-with-icon-selected-icon-color, var(--%NS%mat-sys-on-secondary-container));
}
.mat-mdc-standard-chip.mdc-evolution-chip--disabled .mdc-evolution-chip__checkmark {
  color: var(--%NS%mat-chip-with-icon-disabled-icon-color, var(--%NS%mat-sys-on-surface));
}
.mdc-evolution-chip--selecting .mdc-evolution-chip__checkmark {
  transition: transform 150ms 0ms cubic-bezier(0.4, 0, 0.2, 1);
  transform: translate(-75%, -50%);
}
.mdc-evolution-chip--selected .mdc-evolution-chip__checkmark {
  transform: translate(-50%, -50%);
  opacity: 1;
}

.mdc-evolution-chip__checkmark-svg {
  display: block;
}

.mdc-evolution-chip__checkmark-path {
  stroke-width: 2px;
  stroke-dasharray: 29.7833385;
  stroke-dashoffset: 29.7833385;
  stroke: currentColor;
}
.mdc-evolution-chip--selecting .mdc-evolution-chip__checkmark-path {
  transition: stroke-dashoffset 150ms 45ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mdc-evolution-chip--selected .mdc-evolution-chip__checkmark-path {
  stroke-dashoffset: 0;
}
@media (forced-colors: active) {
  .mdc-evolution-chip__checkmark-path {
    stroke: CanvasText !important;
  }
}

.mat-mdc-standard-chip .mdc-evolution-chip__icon--trailing {
  height: 18px;
  width: 18px;
  font-size: 18px;
}
.mdc-evolution-chip--disabled .mdc-evolution-chip__icon--trailing.mat-mdc-chip-remove {
  opacity: calc(var(--%NS%mat-chip-trailing-action-opacity, 1) * var(--%NS%mat-chip-with-trailing-icon-disabled-trailing-icon-opacity, 0.38));
}
.mdc-evolution-chip--disabled .mdc-evolution-chip__icon--trailing.mat-mdc-chip-remove:focus {
  opacity: calc(var(--%NS%mat-chip-trailing-action-focus-opacity, 1) * var(--%NS%mat-chip-with-trailing-icon-disabled-trailing-icon-opacity, 0.38));
}

.mat-mdc-standard-chip {
  border-radius: var(--%NS%mat-chip-container-shape-radius, 8px);
  height: var(--%NS%mat-chip-container-height, 32px);
}
.mat-mdc-standard-chip:not(.mdc-evolution-chip--disabled) {
  background-color: var(--%NS%mat-chip-elevated-container-color, transparent);
}
.mat-mdc-standard-chip.mdc-evolution-chip--disabled {
  background-color: var(--%NS%mat-chip-elevated-disabled-container-color);
}
.mat-mdc-standard-chip.mdc-evolution-chip--%NS%selected:not(.mdc-evolution-chip--disabled) {
  background-color: var(--%NS%mat-chip-elevated-selected-container-color, var(--%NS%mat-sys-secondary-container));
}
.mat-mdc-standard-chip.mdc-evolution-chip--selected.mdc-evolution-chip--disabled {
  background-color: var(--%NS%mat-chip-flat-disabled-selected-container-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
@media (forced-colors: active) {
  .mat-mdc-standard-chip {
    outline: solid 1px;
  }
}

.mat-mdc-standard-chip .mdc-evolution-chip__icon--primary {
  width: var(--%NS%mat-chip-with-icon-icon-size, 18px);
  height: var(--%NS%mat-chip-with-icon-icon-size, 18px);
  font-size: var(--%NS%mat-chip-with-icon-icon-size, 18px);
}
.mdc-evolution-chip--selected .mdc-evolution-chip__icon--primary {
  opacity: 0;
}
.mat-mdc-standard-chip:not(.mdc-evolution-chip--disabled) .mdc-evolution-chip__icon--primary {
  color: var(--%NS%mat-chip-with-icon-icon-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-standard-chip.mdc-evolution-chip--disabled .mdc-evolution-chip__icon--primary {
  color: var(--%NS%mat-chip-with-icon-disabled-icon-color, var(--%NS%mat-sys-on-surface));
}

.mat-mdc-chip-highlighted {
  --%NS%mat-chip-with-icon-icon-color: var(--%NS%mat-chip-with-icon-selected-icon-color, var(--%NS%mat-sys-on-secondary-container));
  --%NS%mat-chip-elevated-container-color: var(--%NS%mat-chip-elevated-selected-container-color, var(--%NS%mat-sys-secondary-container));
  --%NS%mat-chip-label-text-color: var(--%NS%mat-chip-selected-label-text-color, var(--%NS%mat-sys-on-secondary-container));
  --%NS%mat-chip-outline-width: var(--%NS%mat-chip-flat-selected-outline-width, 0);
}

.mat-mdc-chip-focus-overlay {
  background: var(--%NS%mat-chip-focus-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-chip-selected .mat-mdc-chip-focus-overlay, .mat-mdc-chip-highlighted .mat-mdc-chip-focus-overlay {
  background: var(--%NS%mat-chip-selected-focus-state-layer-color, var(--%NS%mat-sys-on-secondary-container));
}
.mat-mdc-chip:hover .mat-mdc-chip-focus-overlay {
  background: var(--%NS%mat-chip-hover-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
  opacity: var(--%NS%mat-chip-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-chip-focus-overlay .mat-mdc-chip-selected:hover, .mat-mdc-chip-highlighted:hover .mat-mdc-chip-focus-overlay {
  background: var(--%NS%mat-chip-selected-hover-state-layer-color, var(--%NS%mat-sys-on-secondary-container));
  opacity: var(--%NS%mat-chip-selected-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-chip.cdk-focused .mat-mdc-chip-focus-overlay {
  background: var(--%NS%mat-chip-focus-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
  opacity: var(--%NS%mat-chip-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mat-mdc-chip-selected.cdk-focused .mat-mdc-chip-focus-overlay, .mat-mdc-chip-highlighted.cdk-focused .mat-mdc-chip-focus-overlay {
  background: var(--%NS%mat-chip-selected-focus-state-layer-color, var(--%NS%mat-sys-on-secondary-container));
  opacity: var(--%NS%mat-chip-selected-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}

.mdc-evolution-chip--%NS%disabled:not(.mdc-evolution-chip--selected) .mat-mdc-chip-avatar {
  opacity: var(--%NS%mat-chip-with-avatar-disabled-avatar-opacity, 0.38);
}

.mdc-evolution-chip--%NS%disabled:not(.mdc-evolution-chip--selected) .mat-mdc-chip-leading-icon {
  opacity: var(--%NS%mat-chip-with-icon-disabled-icon-opacity, 0.38);
}

.mdc-evolution-chip--disabled .mdc-evolution-chip__icon--trailing {
  opacity: var(--%NS%mat-chip-with-trailing-icon-disabled-trailing-icon-opacity, 0.38);
}

.mdc-evolution-chip--disabled.mdc-evolution-chip--selected .mdc-evolution-chip__checkmark {
  opacity: var(--%NS%mat-chip-with-icon-disabled-icon-opacity, 0.38);
}

.mat-mdc-standard-chip.mdc-evolution-chip--disabled {
  opacity: var(--%NS%mat-chip-disabled-container-opacity, 1);
}
.mat-mdc-standard-chip.mdc-evolution-chip--selected .mdc-evolution-chip__icon--trailing, .mat-mdc-standard-chip.mat-mdc-chip-highlighted .mdc-evolution-chip__icon--trailing {
  color: var(--%NS%mat-chip-selected-trailing-icon-color, var(--%NS%mat-sys-on-secondary-container));
}
.mat-mdc-standard-chip.mdc-evolution-chip--selected.mdc-evolution-chip--disabled .mdc-evolution-chip__icon--trailing, .mat-mdc-standard-chip.mat-mdc-chip-highlighted.mdc-evolution-chip--disabled .mdc-evolution-chip__icon--trailing {
  color: var(--%NS%mat-chip-selected-disabled-trailing-icon-color, var(--%NS%mat-sys-on-surface));
}

.mat-mdc-chip-edit, .mat-mdc-chip-remove {
  opacity: var(--%NS%mat-chip-trailing-action-opacity, 1);
}
.mat-mdc-chip-edit:focus, .mat-mdc-chip-remove:focus {
  opacity: var(--%NS%mat-chip-trailing-action-focus-opacity, 1);
}
.mat-mdc-chip-edit::after, .mat-mdc-chip-remove::after {
  background-color: var(--%NS%mat-chip-trailing-action-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-chip-edit:hover::after, .mat-mdc-chip-remove:hover::after {
  opacity: calc(var(--%NS%mat-chip-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity)) + var(--%NS%mat-chip-trailing-action-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity)));
}
.mat-mdc-chip-edit:focus::after, .mat-mdc-chip-remove:focus::after {
  opacity: calc(var(--%NS%mat-chip-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity)) + var(--%NS%mat-chip-trailing-action-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity)));
}

.mat-mdc-chip-selected .mat-mdc-chip-remove::after,
.mat-mdc-chip-highlighted .mat-mdc-chip-remove::after {
  background-color: var(--%NS%mat-chip-selected-trailing-action-state-layer-color, var(--%NS%mat-sys-on-secondary-container));
}

.mat-mdc-chip.cdk-focused .mat-mdc-chip-edit:focus::after, .mat-mdc-chip.cdk-focused .mat-mdc-chip-remove:focus::after {
  opacity: calc(var(--%NS%mat-chip-selected-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity)) + var(--%NS%mat-chip-trailing-action-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity)));
}
.mat-mdc-chip.cdk-focused .mat-mdc-chip-edit:hover::after, .mat-mdc-chip.cdk-focused .mat-mdc-chip-remove:hover::after {
  opacity: calc(var(--%NS%mat-chip-selected-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity)) + var(--%NS%mat-chip-trailing-action-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity)));
}

.mat-mdc-standard-chip {
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-standard-chip .mat-mdc-chip-graphic,
.mat-mdc-standard-chip .mat-mdc-chip-leading-icon,
.mat-mdc-standard-chip .mat-mdc-chip-trailing-icon {
  box-sizing: content-box;
}
.mat-mdc-standard-chip._mat-animation-noopable,
.mat-mdc-standard-chip._mat-animation-noopable .mdc-evolution-chip__graphic,
.mat-mdc-standard-chip._mat-animation-noopable .mdc-evolution-chip__checkmark,
.mat-mdc-standard-chip._mat-animation-noopable .mdc-evolution-chip__checkmark-path {
  transition-duration: 1ms;
  animation-duration: 1ms;
}

.mat-mdc-chip-focus-overlay {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
  opacity: 0;
  border-radius: inherit;
  transition: opacity 150ms linear;
}
._mat-animation-noopable .mat-mdc-chip-focus-overlay {
  transition: none;
}
.mat-mdc-basic-chip .mat-mdc-chip-focus-overlay {
  display: none;
}

.mat-mdc-chip .mat-ripple.mat-mdc-chip-ripple {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
  border-radius: inherit;
}

.mat-mdc-chip-avatar {
  text-align: center;
  line-height: 1;
  color: var(--%NS%mat-chip-with-icon-icon-color, currentColor);
}
.mat-mdc-standard-chip .mat-mdc-chip-avatar {
  border-radius: var(--%NS%mat-chip-with-avatar-avatar-shape-radius, 24px);
}

.mat-mdc-chip {
  position: relative;
  z-index: 0;
}

.mat-mdc-chip-action-label {
  text-align: left;
  z-index: 1;
}
[dir=rtl] .mat-mdc-chip-action-label {
  text-align: right;
}
.mat-mdc-chip.mdc-evolution-chip--with-trailing-action .mat-mdc-chip-action-label {
  position: relative;
}
.mat-mdc-chip-action-label .mat-mdc-chip-primary-focus-indicator {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  pointer-events: none;
}
.mat-mdc-chip-action-label .mat-focus-indicator::before {
  margin: calc(calc(var(--%NS%mat-focus-indicator-border-width, 3px) + 2px) * -1);
}

.mat-mdc-chip-edit::before, .mat-mdc-chip-remove::before {
  margin: calc(var(--%NS%mat-focus-indicator-border-width, 3px) * -1);
  left: 8px;
  right: 8px;
}
.mat-mdc-chip-edit::after, .mat-mdc-chip-remove::after {
  content: "";
  display: block;
  opacity: 0;
  position: absolute;
  top: -3px;
  bottom: -3px;
  left: 5px;
  right: 5px;
  border-radius: 50%;
  box-sizing: border-box;
  padding: 12px;
  margin: -12px;
  background-clip: content-box;
}
.mat-mdc-chip-edit .mat-icon, .mat-mdc-chip-remove .mat-icon {
  width: 18px;
  height: 18px;
  font-size: 18px;
  box-sizing: content-box;
}

.mat-chip-edit-input {
  cursor: text;
  display: inline-block;
  color: inherit;
  outline: 0;
}

@media (forced-colors: active) {
  .mat-mdc-chip-selected:not(.mat-mdc-chip-multiple) {
    outline-width: 3px;
  }
}

.mat-mdc-chip-action:focus-visible .mat-focus-indicator::before {
  content: "";
}

.mdc-evolution-chip__icon, .mat-mdc-chip-edit .mat-icon, .mat-mdc-chip-remove .mat-icon {
  min-height: fit-content;
}

img.mdc-evolution-chip__icon {
  min-height: 0;
}
`],encapsulation:2})})()}return n})();var wt=(()=>{class n{_elementRef=D(Ci$1);_changeDetectorRef=D(JA);_dir=D(C,{optional:!0});_lastDestroyedFocusedChipIndex=null;_keyManager;_destroyed=new Pe;_defaultRole=`presentation`;get chipFocusChanges(){return this._getChipStream(i=>i._onFocus)}get chipDestroyedChanges(){return this._getChipStream(i=>i.destroyed)}get chipRemovedChanges(){return this._getChipStream(i=>i.removed)}get disabled(){return this._disabled}set disabled(i){this._disabled=i,this._syncChipsState()}_disabled=!1;get empty(){return!this._chips||this._chips.length===0}get role(){return this._explicitRole?this._explicitRole:this.empty?null:this._defaultRole}tabIndex=0;set role(i){this._explicitRole=i}_explicitRole=null;get focused(){return this._hasFocusedChip()}_chips;_chipActions=new zs;ngAfterViewInit(){this._setUpFocusManagement(),this._trackChipSetChanges(),this._trackDestroyedFocusedChip()}ngOnDestroy(){this._keyManager?.destroy(),this._chipActions.destroy(),this._destroyed.next(),this._destroyed.complete()}_hasFocusedChip(){return this._chips&&this._chips.some(i=>i._hasFocus())}_syncChipsState(){this._chips?.forEach(i=>{i._chipListDisabled=this._disabled,i._changeDetectorRef.markForCheck()})}focus(){}_handleKeydown(i){this._originatesFromChip(i)&&this._keyManager.onKeydown(i)}_isValidIndex(i){return i>=0&&i<this._chips.length}_allowFocusEscape(){let i=this._elementRef.nativeElement.tabIndex;i!==-1&&(this._elementRef.nativeElement.tabIndex=-1,setTimeout(()=>this._elementRef.nativeElement.tabIndex=i))}_getChipStream(i){return this._chips.changes.pipe(GT(null),zD(()=>uO(...this._chips.map(i))))}_originatesFromChip(i){let t=i.target;for(;t&&t!==this._elementRef.nativeElement;){if(t.classList.contains(`mat-mdc-chip`))return!0;t=t.parentElement}return!1}_setUpFocusManagement(){this._chips.changes.pipe(GT(this._chips)).subscribe(i=>{let t=[];i.forEach(e=>e._getActions().forEach(c=>t.push(c))),this._chipActions.reset(t),this._chipActions.notifyOnChanges()}),this._keyManager=new oe(this._chipActions).withVerticalOrientation().withHorizontalOrientation(this._dir?this._dir.value:`ltr`).withHomeAndEnd().skipPredicate(i=>this._skipPredicate(i)),this.chipFocusChanges.pipe(zT(this._destroyed)).subscribe(({chip:i})=>{let t=i._getSourceAction(document.activeElement);t&&this._keyManager.updateActiveItem(t)}),this._dir?.change.pipe(zT(this._destroyed)).subscribe(i=>this._keyManager.withHorizontalOrientation(i))}_skipPredicate(i){return i.disabled}_trackChipSetChanges(){this._chips.changes.pipe(GT(null),zT(this._destroyed)).subscribe(()=>{this.disabled&&Promise.resolve().then(()=>this._syncChipsState()),this._redirectDestroyedChipFocus()})}_trackDestroyedFocusedChip(){this.chipDestroyedChanges.pipe(zT(this._destroyed)).subscribe(i=>{let e=this._chips.toArray().indexOf(i.chip),c=i.chip._hasFocus(),o=i.chip._hadFocusOnRemove&&this._keyManager.activeItem&&i.chip._getActions().includes(this._keyManager.activeItem),r=c||o;this._isValidIndex(e)&&r&&(this._lastDestroyedFocusedChipIndex=e)})}_redirectDestroyedChipFocus(){if(this._lastDestroyedFocusedChipIndex!=null){if(this._chips.length){let i=Math.min(this._lastDestroyedFocusedChipIndex,this._chips.length-1),t=this._chips.toArray()[i];t.disabled?this._chips.length===1?this.focus():this._keyManager.setPreviousItemActive():t.focus()}else this.focus();this._lastDestroyedFocusedChipIndex=null}}static ɵfac=function(t){return new(t||n)};static ɵcmp=(function(){return mv({type:n,selectors:[[`mat-chip-set`]],contentQueries:function(e,c,o){if(e&1&&Kd(o,fi,5),e&2){let r;RE(r=OE())&&(c._chips=r)}},hostAttrs:[1,`mat-mdc-chip-set`,`mdc-evolution-chip-set`],hostVars:1,hostBindings:function(e,c){e&1&&Qd(`keydown`,function(r){return c._handleKeydown(r)}),e&2&&Pd(`role`,c.role)},inputs:{disabled:[2,`disabled`,`disabled`,nU],role:`role`,tabIndex:[2,`tabIndex`,`tabIndex`,t=>t==null?0:rU(t)]},ngContentSelectors:[`*`],decls:2,vars:0,consts:[[`role`,`presentation`,1,`mdc-evolution-chip-set__chips`]],template:function(e,c){e&1&&(xE(),Ba(0,`div`,0),AE(1),Ua())},styles:[`.mat-mdc-chip-set {
  display: flex;
}
.mat-mdc-chip-set:focus {
  outline: none;
}
.mat-mdc-chip-set .mdc-evolution-chip-set__chips {
  min-width: 100%;
  margin-left: -8px;
  margin-right: 0;
}
.mat-mdc-chip-set .mdc-evolution-chip {
  margin: 8px 0 8px 8px;
}
[dir=rtl] .mat-mdc-chip-set .mdc-evolution-chip-set__chips {
  margin-left: 0;
  margin-right: -8px;
}
[dir=rtl] .mat-mdc-chip-set .mdc-evolution-chip {
  margin-left: 0;
  margin-right: 8px;
}

.mdc-evolution-chip-set__chips {
  display: flex;
  flex-flow: wrap;
  min-width: 0;
}

.mat-mdc-chip-set-stacked {
  flex-direction: column;
  align-items: flex-start;
}
.mat-mdc-chip-set-stacked .mat-mdc-chip {
  width: 100%;
}
.mat-mdc-chip-set-stacked .mdc-evolution-chip__graphic {
  flex-grow: 0;
}
.mat-mdc-chip-set-stacked .mdc-evolution-chip__action--primary {
  flex-basis: 100%;
  justify-content: start;
}

input.mat-mdc-chip-input {
  flex: 1 0 150px;
  margin-left: 8px;
}
[dir=rtl] input.mat-mdc-chip-input {
  margin-left: 0;
  margin-right: 8px;
}
.mat-mdc-form-field:not(.mat-form-field-hide-placeholder) input.mat-mdc-chip-input::placeholder {
  opacity: 1;
}
.mat-mdc-form-field:not(.mat-form-field-hide-placeholder) input.mat-mdc-chip-input::-moz-placeholder {
  opacity: 1;
}
.mat-mdc-form-field:not(.mat-form-field-hide-placeholder) input.mat-mdc-chip-input::-webkit-input-placeholder {
  opacity: 1;
}
.mat-mdc-form-field:not(.mat-form-field-hide-placeholder) input.mat-mdc-chip-input:-ms-input-placeholder {
  opacity: 1;
}
.mat-mdc-chip-set + input.mat-mdc-chip-input {
  margin-left: 0;
  margin-right: 0;
}
`],encapsulation:2})})()}return n})();var yi=class{source;value;constructor(u,i){this.source=u,this.value=i}};var xt={provide:I,useExisting:ko(()=>xi),multi:!0};var xi=(()=>{class n extends wt{_onTouched=()=>{};_onChange=()=>{};_defaultRole=`listbox`;_defaultOptions=D(ht,{optional:!0});get multiple(){return this._multiple}set multiple(i){this._multiple=i,this._syncListboxProperties()}_multiple=!1;get selected(){let i=this._chips.toArray().filter(t=>t.selected);return this.multiple?i:i[0]}ariaOrientation=`horizontal`;get selectable(){return this._selectable}set selectable(i){this._selectable=i,this._syncListboxProperties()}_selectable=!0;compareWith=(i,t)=>i===t;required=!1;get hideSingleSelectionIndicator(){return this._hideSingleSelectionIndicator}set hideSingleSelectionIndicator(i){this._hideSingleSelectionIndicator=i,this._syncListboxProperties()}_hideSingleSelectionIndicator=this._defaultOptions?.hideSingleSelectionIndicator??!1;get chipSelectionChanges(){return this._getChipStream(i=>i.selectionChange)}get chipBlurChanges(){return this._getChipStream(i=>i._onBlur)}get value(){return this._value}set value(i){this._chips&&this._chips.length&&this._setSelectionByValue(i,!1),this._value=i}_value;change=new Vt;_chips=void 0;ngAfterContentInit(){this._chips.changes.pipe(GT(null),zT(this._destroyed)).subscribe(()=>{this.value!==void 0&&Promise.resolve().then(()=>{this._setSelectionByValue(this.value,!1)}),this._syncListboxProperties()}),this.chipBlurChanges.pipe(zT(this._destroyed)).subscribe(()=>this._blur()),this.chipSelectionChanges.pipe(zT(this._destroyed)).subscribe(i=>{this.multiple||this._chips.forEach(t=>{t!==i.source&&t._setSelectedState(!1,!1,!1)}),i.isUserInput&&this._propagateChanges()})}focus(){if(this.disabled)return;let i=this._getFirstSelectedChip();i&&!i.disabled?i.focus():this._chips.length>0?this._keyManager.setFirstItemActive():this._elementRef.nativeElement.focus()}writeValue(i){i!=null?this.value=i:this.value=void 0}registerOnChange(i){this._onChange=i}registerOnTouched(i){this._onTouched=i}setDisabledState(i){this.disabled=i}_setSelectionByValue(i,t=!0){this._clearSelection(),Array.isArray(i)?i.forEach(e=>this._selectValue(e,t)):this._selectValue(i,t)}_blur(){this.disabled||setTimeout(()=>{this.focused||this._markAsTouched()})}_keydown(i){i.keyCode===9&&super._allowFocusEscape()}_markAsTouched(){this._onTouched(),this._changeDetectorRef.markForCheck()}_propagateChanges(){let i=null;Array.isArray(this.selected)?i=this.selected.map(t=>t.value):i=this.selected?this.selected.value:void 0,this._value=i,this.change.emit(new yi(this,i)),this._onChange(i),this._changeDetectorRef.markForCheck()}_clearSelection(i){this._chips.forEach(t=>{t!==i&&t.deselect()})}_selectValue(i,t){let e=this._chips.find(c=>c.value!=null&&this.compareWith(c.value,i));return e&&(t?e.selectViaInteraction():e.select()),e}_syncListboxProperties(){this._chips&&Promise.resolve().then(()=>{this._chips.forEach(i=>{i._chipListMultiple=this.multiple,i.chipListSelectable=this._selectable,i._chipListHideSingleSelectionIndicator=this.hideSingleSelectionIndicator,i._changeDetectorRef.markForCheck()})})}_getFirstSelectedChip(){return Array.isArray(this.selected)?this.selected.length?this.selected[0]:void 0:this.selected}_skipPredicate(i){return!1}static ɵfac=(()=>{let i;return function(e){return(i||(i=Cm(n)))(e||n)}})();static ɵcmp=(function(){return mv({type:n,selectors:[[`mat-chip-listbox`]],contentQueries:function(e,c,o){if(e&1&&Kd(o,wi,5),e&2){let r;RE(r=OE())&&(c._chips=r)}},hostAttrs:[1,`mdc-evolution-chip-set`,`mat-mdc-chip-listbox`],hostVars:10,hostBindings:function(e,c){e&1&&Qd(`focus`,function(){return c.focus()})(`blur`,function(){return c._blur()})(`keydown`,function(r){return c._keydown(r)}),e&2&&($d(`tabIndex`,c.disabled||c.empty?-1:c.tabIndex),Pd(`role`,c.role)(`aria-required`,c.role?c.required:null)(`aria-disabled`,c.disabled.toString())(`aria-multiselectable`,c.multiple)(`aria-orientation`,c.ariaOrientation),nf(`mat-mdc-chip-list-disabled`,c.disabled)(`mat-mdc-chip-list-required`,c.required))},inputs:{multiple:[2,`multiple`,`multiple`,nU],ariaOrientation:[0,`aria-orientation`,`ariaOrientation`],selectable:[2,`selectable`,`selectable`,nU],compareWith:`compareWith`,required:[2,`required`,`required`,nU],hideSingleSelectionIndicator:[2,`hideSingleSelectionIndicator`,`hideSingleSelectionIndicator`,nU],value:`value`},outputs:{change:`change`},features:[tI([xt]),Nd],ngContentSelectors:[`*`],decls:2,vars:0,consts:[[`role`,`presentation`,1,`mdc-evolution-chip-set__chips`]],template:function(e,c){e&1&&(xE(),Ba(0,`div`,0),AE(1),Ua())},styles:[`.mat-mdc-chip-set {
  display: flex;
}
.mat-mdc-chip-set:focus {
  outline: none;
}
.mat-mdc-chip-set .mdc-evolution-chip-set__chips {
  min-width: 100%;
  margin-left: -8px;
  margin-right: 0;
}
.mat-mdc-chip-set .mdc-evolution-chip {
  margin: 8px 0 8px 8px;
}
[dir=rtl] .mat-mdc-chip-set .mdc-evolution-chip-set__chips {
  margin-left: 0;
  margin-right: -8px;
}
[dir=rtl] .mat-mdc-chip-set .mdc-evolution-chip {
  margin-left: 0;
  margin-right: 8px;
}

.mdc-evolution-chip-set__chips {
  display: flex;
  flex-flow: wrap;
  min-width: 0;
}

.mat-mdc-chip-set-stacked {
  flex-direction: column;
  align-items: flex-start;
}
.mat-mdc-chip-set-stacked .mat-mdc-chip {
  width: 100%;
}
.mat-mdc-chip-set-stacked .mdc-evolution-chip__graphic {
  flex-grow: 0;
}
.mat-mdc-chip-set-stacked .mdc-evolution-chip__action--primary {
  flex-basis: 100%;
  justify-content: start;
}

input.mat-mdc-chip-input {
  flex: 1 0 150px;
  margin-left: 8px;
}
[dir=rtl] input.mat-mdc-chip-input {
  margin-left: 0;
  margin-right: 8px;
}
.mat-mdc-form-field:not(.mat-form-field-hide-placeholder) input.mat-mdc-chip-input::placeholder {
  opacity: 1;
}
.mat-mdc-form-field:not(.mat-form-field-hide-placeholder) input.mat-mdc-chip-input::-moz-placeholder {
  opacity: 1;
}
.mat-mdc-form-field:not(.mat-form-field-hide-placeholder) input.mat-mdc-chip-input::-webkit-input-placeholder {
  opacity: 1;
}
.mat-mdc-form-field:not(.mat-form-field-hide-placeholder) input.mat-mdc-chip-input:-ms-input-placeholder {
  opacity: 1;
}
.mat-mdc-chip-set + input.mat-mdc-chip-input {
  margin-left: 0;
  margin-right: 0;
}
`],encapsulation:2})})()}return n})();SU();var l;(function(n){n.BLOCK=`block`,n.CLASS=`undecorated_class`,n.CONST=`constant`,n.DECORATOR=`decorator`,n.DIRECTIVE=`directive`,n.ELEMENT=`element`,n.ENUM=`enum`,n.FUNCTION=`function`,n.INTERFACE=`interface`,n.PIPE=`pipe`,n.NG_MODULE=`ng_module`,n.TYPE_ALIAS=`type_alias`,n.INITIALIZER_API_FUNCTION=`initializer_api_function`})(l||(l={}));SU();var vt=(()=>{class n{transform(i,t){return t===`full`?Ct[i]:Ci[i]}static ɵfac=function(t){return new(t||n)};static ɵpipe=vv({name:`adevApiLabel`,type:n,pure:!0})}return n})();var Ci={[l.BLOCK]:`B`,[l.CLASS]:`C`,[l.CONST]:`K`,[l.DECORATOR]:`@`,[l.DIRECTIVE]:`D`,[l.ELEMENT]:`El`,[l.ENUM]:`E`,[l.FUNCTION]:`F`,[l.INTERFACE]:`I`,[l.PIPE]:`P`,[l.NG_MODULE]:`M`,[l.TYPE_ALIAS]:`T`,[l.INITIALIZER_API_FUNCTION]:`IA`};var Ct={[l.BLOCK]:`كتلة`,[l.CLASS]:`صنف`,[l.CONST]:`ثابت`,[l.DECORATOR]:`Decorator`,[l.DIRECTIVE]:`Directive`,[l.ELEMENT]:`عنصر`,[l.ENUM]:`تعداد`,[l.FUNCTION]:`دالة`,[l.INTERFACE]:`واجهة`,[l.PIPE]:`Pipe`,[l.NG_MODULE]:`NgModule`,[l.TYPE_ALIAS]:`اسم مستعار للنوع`,[l.INITIALIZER_API_FUNCTION]:`دالة تهيئة`};SU();var ii=(()=>{class n{type=QH.required();label=Fe(()=>Ci[this.type()]);clazz=Fe(()=>`type-${this.type()}`);static ɵfac=function(t){return new(t||n)};static ɵcmp=mv({type:n,selectors:[[`docs-api-item-label`]],hostVars:2,hostBindings:function(t,e){t&2&&FE(e.clazz())},inputs:{type:[1,`type`]},decls:1,vars:1,template:function(t,e){t&1&&jE(0),t&2&&rf(e.label())},encapsulation:2})}return n})();SU();SU();var St=(n,u)=>u.url;function kt(n,u){n&1&&(mi(0,`span`,8),jE(1,` مهمل `),Ha())}function Nt(n,u){n&1&&(mi(0,`span`,9),jE(1,` تجريبي `),Ha())}function It(n,u){n&1&&(mi(0,`span`,10),jE(1,` معاينة `),Ha())}function Mt(n,u){if(n&1&&(mi(0,`li`)(1,`a`,5),jd(2,`docs-api-item-label`,6),mi(3,`span`,7),jE(4),Ha()(),lE(5,kt,2,0,`span`,8),lE(6,Nt,2,0,`span`,9),lE(7,It,2,0,`span`,10),Ha()),n&2){let i=u.$implicit;nf(`adev-api-items-section-item-deprecated`,i.deprecated),Oy(),Fd(`routerLink`,`/`+i.url),Pd(`aria-describedby`,i.deprecated?`deprecated-description`:null),Oy(),Fd(`type`,i.itemType),Oy(),Pd(`title`,i.title),Oy(),rf(i.title),Oy(),uE(i.deprecated?5:-1),Oy(),uE(i.experimental?6:-1),Oy(),uE(i.developerPreview?7:-1)}}var gt=(()=>{class n{group=QH.required();static ɵfac=function(t){return new(t||n)};static ɵcmp=mv({type:n,selectors:[[`adev-api-items-section`]],inputs:{group:[1,`group`]},decls:7,vars:3,consts:[[1,`adev-api-items-section-header`],[3,`id`],[`routerLink`,`/api`,`queryParamsHandling`,`preserve`,`tabindex`,`-1`,1,`adev-api-anchor`,3,`fragment`],[1,`adev-api-items-section-grid`],[3,`adev-api-items-section-item-deprecated`],[1,`adev-api-items-section-item`,3,`routerLink`],[`mode`,`short`,`aria-hidden`,`true`,1,`docs-api-item-label`,3,`type`],[1,`adev-item-title`],[`matTooltip`,`مهمل`,1,`adev-item-attribute`,`adev-deprecated`],[`matTooltip`,`تجريبي`,1,`adev-item-attribute`,`adev-experimental`],[`matTooltip`,`معاينة للمطورين`,1,`adev-item-attribute`,`adev-dev-preview`]],template:function(t,e){t&1&&(mi(0,`header`,0)(1,`h3`,1)(2,`a`,2),jE(3),Ha()()(),mi(4,`ul`,3),pE(5,Mt,8,10,`li`,4,St),Ha()),t&2&&(Oy(),Fd(`id`,e.group().id),Oy(),Fd(`fragment`,e.group().id),Oy(),qa(` `,e.group().title,` `),Oy(2),hE(e.group().items))},dependencies:[ii,Bt,gn],styles:[`.adev-api-items-section-header[_ngcontent-%COMP%]{display:flex}.adev-api-items-section-header[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%]{fill:var(--%NS%primary-contrast)}.adev-api-items-section-header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%]{flex:1;display:flex;gap:.75em;align-items:flex-start;margin-top:1.43rem;font-size:1.25rem}.adev-api-items-section-grid[_ngcontent-%COMP%]{column-count:3;column-gap:.5rem;padding:0}@container api-ref-page (max-width: 798px){.adev-api-items-section-grid[_ngcontent-%COMP%]{column-count:2}}@container api-ref-page (max-width: 600px){.adev-api-items-section-grid[_ngcontent-%COMP%]{column-count:1}}.adev-api-items-section-grid[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]{display:inline-flex;align-items:center;border-inline-start:1px solid var(--%NS%senary-contrast);padding:.3rem;padding-inline-start:.75rem;font-size:.875rem;text-overflow:ellipsis;box-sizing:border-box;width:100%;justify-content:start}.adev-api-items-section-grid[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]{color:var(--%NS%quaternary-contrast);display:flex;align-items:center;overflow:hidden;padding-block:2px}.adev-api-items-section-grid[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]   .adev-item-title[_ngcontent-%COMP%]{direction:ltr;overflow:hidden;text-overflow:ellipsis}.adev-api-items-section-grid[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]:hover{border-inline-start:1px solid var(--%NS%quaternary-contrast);background-color:var(--%NS%septenary-contrast)}.adev-api-items-section-grid[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]:hover   a[_ngcontent-%COMP%]{color:var(--%NS%primary-contrast)}.adev-api-items-section-item[_ngcontent-%COMP%]{display:flex;gap:1em}[_nghost-%COMP%]{--%NS%item-attr-base-mix: 80%;--%NS%item-attr-text: var(--%NS%page-background)}.docs-light-mode   [_nghost-%COMP%]{--%NS%item-attr-base-mix: 20%;--%NS%item-attr-text: var(--%NS%primary-contrast)}@media screen and (prefers-color-scheme:light){[_nghost-%COMP%]{--%NS%item-attr-base-mix: 20%;--%NS%item-attr-text: var(--%NS%primary-contrast)}}.docs-api-item-label[_ngcontent-%COMP%]{pointer-events:none}.adev-item-attribute[_ngcontent-%COMP%]{text-align:center;border-radius:.5rem;padding:0rem .375rem;margin-inline-start:.5rem;display:block;font-size:.625rem;line-height:1rem;cursor:default;-webkit-user-select:none;user-select:none;white-space:nowrap;font-weight:700}.adev-item-attribute.adev-dev-preview[_ngcontent-%COMP%]{background:color-mix(in srgb,var(--%NS%symbolic-yellow) var(--%NS%item-attr-base-mix),var(--%NS%octonary-contrast));color:var(--%NS%item-attr-text)}.adev-item-attribute.adev-experimental[_ngcontent-%COMP%]{background:color-mix(in srgb,var(--%NS%symbolic-green) var(--%NS%item-attr-base-mix),var(--%NS%octonary-contrast));color:var(--%NS%item-attr-text)}.adev-item-attribute.adev-deprecated[_ngcontent-%COMP%]{background-color:var(--%NS%senary-contrast);color:var(--%NS%tertiary-contrast)}.adev-api-anchor[_ngcontent-%COMP%]{color:inherit}`]})}return n})();SU();SU();var At=o;var _t=(()=>{class n{apiGroups=St$1(this.mapManifestToApiGroups());mapManifestToApiGroups(){let i=[];for(let t of At)i.push({title:t.moduleLabel.replace(`@angular/`,``),id:t.normalizedModuleName,items:t.entries.map(e=>{let c=l$1(t,e.name);return{itemType:e.type,title:e.name,deprecated:e.deprecated,developerPreview:e.developerPreview,experimental:e.experimental,stable:e.stable,url:c,category:e.category}})});return i}static ɵfac=function(t){return new(t||n)};static ɵprov=Yt({token:n,factory:n.ɵfac})}return n})();SU();var Et=(n,u)=>u.id;function Pt(n,u){if(n&1){let i=wE();mi(0,`mat-chip-option`,12),Qd(`click`,function(){let e=vl(i).$implicit,c=NE();return El(c.setStatus(e.value))}),jE(1),Ha()}if(n&2){let i=u.$implicit,t=NE();Fd(`selected`,t.isStatusSelected(i.value)),Oy(),qa(` `,t.statusLabels[i.value],` `)}}function Ot(n,u){if(n&1){let i=wE();mi(0,`li`,13),Qd(`click`,function(){let e=vl(i).$implicit,c=NE();return El(c.setItemType(e))}),jd(1,`docs-api-item-label`,14),mi(2,`span`,15),jE(3),EI(4,`adevApiLabel`),Ha()()}if(n&2){let i=u.$implicit,t=NE();nf(`adev-reference-list-type-filter-item-active`,t.form.type().value()===i),Oy(),Fd(`type`,i),Oy(2),rf(DI(4,4,i,`full`))}}function Tt(n,u){if(n&1&&jd(0,`adev-api-items-section`,10),n&2){let i=u.$implicit;Fd(`group`,i)}}function Dt(n,u){n&1&&(mi(0,`div`,11),jd(1,`img`,16),mi(2,`p`),jE(3,`لم يُعثر على عناصر في الـ API.`),Ha()())}var V=`All`;var j=`All`;var x={stable:1,developerPreview:2,experimental:4,deprecated:8};var Si=x.stable|x.developerPreview|x.experimental;var $n=(()=>{class n{apiReferenceManager=D(_t);router=D(Se);injector=D(qe);queryInput=QH(``,{alias:`query`});typeInput=QH(V,{alias:`type`});statusInput=QH(Si,{alias:`status`});selectedPackageInput=QH(j,{alias:`package`});form=an(Ya(()=>({query:this.queryInput()??``,status:this.statusInput()??Si,type:this.typeInput()??V,selectedPackage:this.selectedPackageInput()??j})));packageOptions=Fe(()=>[{label:`جميع الـ packages`,value:j},...this.apiReferenceManager.apiGroups().map(i=>({label:i.title,value:i.id}))]);itemTypes=Object.values(l);statuses=x;statusLabels={[x.stable]:`مستقر`,[x.developerPreview]:`معاينة للمطورين`,[x.experimental]:`تجريبي`,[x.deprecated]:`مهمل`};filteredGroups=Fe(()=>{let i=this.form.query().value().toLocaleLowerCase(),t=this.form.status().value(),e=this.form.type().value();return this.apiReferenceManager.apiGroups().map(c=>({title:c.title,id:c.id,items:c.items.filter(o=>(i==``?!0:o.title.toLocaleLowerCase().includes(i)||c.title.toLocaleLowerCase().includes(i))&&(e===V||o.itemType===e)&&(t&x.stable&&!o.developerPreview&&!o.deprecated&&!o.experimental||t&x.deprecated&&o.deprecated||t&x.developerPreview&&o.developerPreview||t&x.experimental&&o.experimental))})).filter(c=>c.items.length>0&&(this.form.selectedPackage().value()===j||c.id===this.form.selectedPackage().value()))});constructor(){Ms(()=>{let i=this.form.query();Ku({write:()=>{matchMedia(`(hover: hover) and (pointer:fine)`).matches&&Ft(()=>i.focusBoundControl())}},{injector:this.injector})}),Ms(()=>{let i={query:this.form.query().value()||null,type:this.form.type().value()===V?null:this.form.type().value(),status:this.form.status().value()===Si?null:this.form.status().value(),package:this.form.selectedPackage().value()===j?null:this.form.selectedPackage().value()};this.router.navigate([],{queryParams:i,replaceUrl:!0,preserveFragment:!0,scroll:`manual`,focusReset:`manual`})})}setItemType(i){this.form.type().value.update(t=>t===i?V:i)}setStatus(i){this.form.status().value.update(t=>this.isStatusSelected(i)?t&~i:t|i)}isStatusSelected(i){return(this.form.status().value()&i)===i}static ɵfac=function(t){return new(t||n)};static ɵcmp=mv({type:n,selectors:[[`adev-reference-list`]],inputs:{queryInput:[1,`query`,`queryInput`],typeInput:[1,`type`,`typeInput`],statusInput:[1,`status`,`statusInput`],selectedPackageInput:[1,`package`,`selectedPackageInput`]},decls:20,vars:7,consts:[[1,`adev-reference-list-filter`],[1,`adev-reference-list-query-filter`],[`placeholder`,`تصفية`,3,`formField`],[`selectId`,`package-entry-filter`,3,`options`,`formField`],[1,`adev-reference-list-status`],[`multiple`,`true`,`aria-label`,`تحديد الحالة`],[3,`selected`],[1,`adev-reference-list-type-filter-label`],[1,`adev-reference-list-type-filter`],[1,`adev-reference-list-type-filter-item`,3,`adev-reference-list-type-filter-item-active`],[3,`group`],[1,`adev-reference-list-empty`],[3,`click`,`selected`],[1,`adev-reference-list-type-filter-item`,3,`click`],[`mode`,`short`,1,`docs-api-item-label`,3,`type`],[1,`docs-api-item-label-full`],[`src`,`assets/images/angie/question.svg`,`aria-hidden`,`true`,1,`adev-reference-list-empty-angie`]],template:function(t,e){t&1&&(mi(0,`header`)(1,`h1`),jE(2,`مرجع الـ API`),Ha()(),mi(3,`div`,0)(4,`div`,1)(5,`docs-text-field`,2),Zy(),Ha(),mi(6,`docs-select`,3),Zy(),Ha()(),mi(7,`div`,4)(8,`mat-chip-listbox`,5),pE(9,Pt,2,2,`mat-chip-option`,6,dE),EI(11,`keyvalue`),Ha()(),mi(12,`p`,7),jE(13,`التصفية حسب نوع المعرّف`),Ha(),mi(14,`ul`,8),pE(15,Ot,5,7,`li`,9,fE),Ha()(),pE(17,Tt,1,1,`adev-api-items-section`,10,Et,!1,Dt,4,0,`div`,11)),t&2&&(Oy(5),Fd(`formField`,e.form.query),Yy(),Oy(),Fd(`options`,e.packageOptions())(`formField`,e.form.selectedPackage),Yy(),Oy(3),hE(DI(11,4,e.statuses,null)),Oy(6),hE(e.itemTypes),Oy(2),hE(e.filteredGroups()))},dependencies:[gt,ii,Xl,ct,xi,wi,ap,fr,vt,Ce],styles:[`[_nghost-%COMP%]{padding:var(--%NS%layout-padding);display:block;container:api-ref-page/inline-size}[_nghost-%COMP%]   header[_ngcontent-%COMP%]{margin-block-end:2.75rem}[_nghost-%COMP%]   header[_ngcontent-%COMP%]   h6[_ngcontent-%COMP%]{color:var(--%NS%quaternary-contrast);font-weight:500;font-size:.875rem;margin:0}[_nghost-%COMP%]   header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{max-width:78ch;color:var(--%NS%secondary-contrast)}[_nghost-%COMP%]   .adev-reference-list-filter[_ngcontent-%COMP%]{border-block-end:1px solid var(--%NS%senary-contrast);padding-block-end:2rem;margin-block-end:1rem;-webkit-tap-highlight-color:transparent}[_nghost-%COMP%]   .adev-reference-list-filter[_ngcontent-%COMP%]   .adev-reference-list-type-filter-label[_ngcontent-%COMP%]{margin-block:1rem}[_nghost-%COMP%]   .adev-reference-list-filter[_ngcontent-%COMP%]   .adev-reference-list-type-filter[_ngcontent-%COMP%]{box-sizing:border-box;display:grid;grid-template-columns:repeat(6,1fr);margin-block:0;padding-inline:0;cursor:pointer;width:100%;gap:.5rem}@container api-ref-page (max-width: 775px){[_nghost-%COMP%]   .adev-reference-list-filter[_ngcontent-%COMP%]   .adev-reference-list-type-filter[_ngcontent-%COMP%]{grid-template-columns:repeat(5,1fr)}}@container api-ref-page (max-width: 600px){[_nghost-%COMP%]   .adev-reference-list-filter[_ngcontent-%COMP%]   .adev-reference-list-type-filter[_ngcontent-%COMP%]{grid-template-columns:repeat(4,1fr);max-width:500px}}@container api-ref-page (max-width: 500px){[_nghost-%COMP%]   .adev-reference-list-filter[_ngcontent-%COMP%]   .adev-reference-list-type-filter[_ngcontent-%COMP%]{grid-template-columns:repeat(3,1fr)}}@container api-ref-page (max-width: 350px){[_nghost-%COMP%]   .adev-reference-list-filter[_ngcontent-%COMP%]   .adev-reference-list-type-filter[_ngcontent-%COMP%]{grid-template-columns:repeat(2,1fr)}}[_nghost-%COMP%]   .adev-reference-list-filter[_ngcontent-%COMP%]   .adev-reference-list-type-filter[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]{display:flex;gap:.5rem;align-items:center;padding:.3rem;font-size:.875rem;color:var(--%NS%quaternary-contrast);font-weight:500;text-transform:capitalize;border:1px solid transparent;border-radius:.25rem;transition:color .3s ease,background .3s ease,border .3s ease}[_nghost-%COMP%]   .adev-reference-list-filter[_ngcontent-%COMP%]   .adev-reference-list-type-filter[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]:hover{color:var(--%NS%primary-contrast);border:1px solid var(--%NS%senary-contrast)}[_nghost-%COMP%]   .adev-reference-list-filter[_ngcontent-%COMP%]   .adev-reference-list-type-filter[_ngcontent-%COMP%]   li.adev-reference-list-type-filter-item-active[_ngcontent-%COMP%]{background:var(--%NS%septenary-contrast);border:1px solid var(--%NS%quinary-contrast);color:var(--%NS%primary-contrast)}[_nghost-%COMP%]   .adev-reference-list-filter[_ngcontent-%COMP%]   .adev-reference-list-type-filter[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]   .docs-api-item-label-full[_ngcontent-%COMP%]{white-space:nowrap}[_nghost-%COMP%]   .adev-reference-list-filter[_ngcontent-%COMP%]   .adev-reference-list-query-filter[_ngcontent-%COMP%]{display:flex;gap:1rem;flex-wrap:wrap;align-items:center;justify-content:space-between}[_nghost-%COMP%]   .adev-reference-list-filter[_ngcontent-%COMP%]   .adev-reference-list-query-filter[_ngcontent-%COMP%]   *[_ngcontent-%COMP%]{box-sizing:border-box}[_nghost-%COMP%]   .adev-reference-list-filter[_ngcontent-%COMP%]   .adev-reference-list-query-filter[_ngcontent-%COMP%]   docs-text-field[_ngcontent-%COMP%], [_nghost-%COMP%]   .adev-reference-list-filter[_ngcontent-%COMP%]   .adev-reference-list-query-filter[_ngcontent-%COMP%]   docs-select[_ngcontent-%COMP%]{width:100%;max-width:350px}@container api-ref-page (max-width: 600px){[_nghost-%COMP%]   .adev-reference-list-filter[_ngcontent-%COMP%]   .adev-reference-list-query-filter[_ngcontent-%COMP%]{flex-direction:column;align-items:stretch}[_nghost-%COMP%]   .adev-reference-list-filter[_ngcontent-%COMP%]   .adev-reference-list-query-filter[_ngcontent-%COMP%]   docs-text-field[_ngcontent-%COMP%], [_nghost-%COMP%]   .adev-reference-list-filter[_ngcontent-%COMP%]   .adev-reference-list-query-filter[_ngcontent-%COMP%]   docs-select[_ngcontent-%COMP%]{width:100%;max-width:500px}}[_nghost-%COMP%]   .adev-reference-list-filter[_ngcontent-%COMP%]   .adev-reference-list-status[_ngcontent-%COMP%]{display:flex;align-items:center;margin-top:1rem}@container api-ref-page (max-width: 600px){[_nghost-%COMP%]   .adev-reference-list-filter[_ngcontent-%COMP%]   .adev-reference-list-status[_ngcontent-%COMP%]     .mat-mdc-chip-listbox{width:100%;max-width:500px}[_nghost-%COMP%]   .adev-reference-list-filter[_ngcontent-%COMP%]   .adev-reference-list-status[_ngcontent-%COMP%]     .mat-mdc-chip-listbox .mdc-evolution-chip-set__chips{display:grid!important;grid-template-columns:repeat(2,1fr);gap:8px;margin-inline-start:0}[_nghost-%COMP%]   .adev-reference-list-filter[_ngcontent-%COMP%]   .adev-reference-list-status[_ngcontent-%COMP%]     .mat-mdc-chip-listbox .mat-mdc-chip-option{min-width:0;width:100%;margin:0}}@container api-ref-page (max-width: 350px){[_nghost-%COMP%]   .adev-reference-list-filter[_ngcontent-%COMP%]   .adev-reference-list-status[_ngcontent-%COMP%]     .mat-mdc-chip-listbox .mdc-evolution-chip-set__chips{grid-template-columns:1fr}}[_nghost-%COMP%]   .adev-reference-list-empty[_ngcontent-%COMP%]{text-align:center;margin-block-start:2rem;flex-basis:100%}[_nghost-%COMP%]   .adev-reference-list-empty[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{font-size:1rem}[_nghost-%COMP%]   .adev-reference-list-empty-angie[_ngcontent-%COMP%]{display:block;width:180px;height:auto;aspect-ratio:1;margin-block:0 1rem;margin-inline:auto}[_nghost-%COMP%]   adev-api-items-section[_ngcontent-%COMP%]{width:100%}`]})}return n})();function Ft(n){typeof requestIdleCallback<`u`?requestIdleCallback(n):setTimeout(n,0)}export{j as ALL_PACKAGES,V as ALL_TYPES_KEY,Si as DEFAULT_STATUS,x as STATUSES,$n as default};