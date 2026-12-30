import{t as Am}from"./chunk-D0007tti.js";import{Ir as Pd,Pr as Oy,Ui as jE,Ur as SU,Wi as jd,aa as mv,ar as Fd,dr as Ha,gn as Bt,ta as mi}from"./main-SMIEJPB6.js";SU();var w=(()=>{class o{Example=f;static ɵfac=function(r){return new(r||o)};static ɵcmp=mv({type:o,selectors:[[`adev-control-flow-example`]],decls:15,vars:2,consts:[[1,`two-column-step`],[1,`step-description`],[1,`header`],[1,`description`],[`routerLink`,`/guide/templates/control-flow`,1,`docs-primary-btn`],[1,`step-code`],[1,`code-block`],[1,`code-header`],[1,`copy-icon`],[`language`,`angular-html`,3,`code`]],template:function(r,s){r&1&&(mi(0,`div`,0)(1,`div`,1)(2,`div`,2),jE(3,`الـ control flow`),Ha(),mi(4,`div`,3),jE(5,` تجعل صياغة الـ control flow الجديدة في Angular الـ templates أسهل كتابةً وفهمًا. `),Ha(),mi(6,`button`,4),jE(7,` اعرف المزيد عن الـ control flow `),Ha()(),mi(8,`div`,5)(9,`div`,6)(10,`div`,7)(11,`span`),jE(12,`my-template.html`),Ha(),jd(13,`span`,8),Ha(),jd(14,`adev-code-block`,9),Ha()()()),r&2&&(Oy(6),Pd(`text`,`اعرف المزيد عن الـ control flow`),Oy(8),Fd(`code`,s.Example))},dependencies:[Bt,Am],styles:[`.two-column-step[_ngcontent-%COMP%]{display:grid;grid-template-columns:1fr 1fr;gap:3rem;text-align:start;width:100%;max-width:1200px;margin:0 auto;box-sizing:border-box;background-color:var(--%NS%card-background);border:1px solid var(--%NS%senary-contrast);border-radius:.5rem;padding:2rem}@media(max-width:775px){.two-column-step[_ngcontent-%COMP%]{grid-template-columns:1fr;gap:2rem;padding:1.5rem}}@media(max-width:700px){.two-column-step[_ngcontent-%COMP%]{padding:1rem}}.step-description[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:1.5rem}.step-description[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]{font-size:1.5rem;font-weight:500}.step-description[_ngcontent-%COMP%]   .description[_ngcontent-%COMP%]{font-size:1.1rem;line-height:1.6;color:var(--%NS%secondary-contrast)}.step-code[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:1.5rem;min-width:0}.step-code[_ngcontent-%COMP%]   .code-block[_ngcontent-%COMP%]{background:var(--%NS%card-background);border:1px solid var(--%NS%senary-contrast);border-radius:.5rem;font-size:.9rem}.step-code[_ngcontent-%COMP%]   .code-block[_ngcontent-%COMP%]   .code-header[_ngcontent-%COMP%]{display:flex;padding:.75rem;background:var(--%NS%subtle-purple);border-radius:.25rem .25rem 0 0;transition:background .3s ease}.step-code[_ngcontent-%COMP%]   .code-block[_ngcontent-%COMP%]   .code-header[_ngcontent-%COMP%] > span[_ngcontent-%COMP%]{background-image:var(--%NS%purple-to-blue-horizontal-gradient);-webkit-background-clip:text;background-clip:text;color:transparent;font-size:.875rem;font-style:normal;font-weight:400;line-height:1.4rem;letter-spacing:0;margin:0;word-wrap:break-word;width:fit-content}.step-code[_ngcontent-%COMP%]   .code-block[_ngcontent-%COMP%]   pre[_ngcontent-%COMP%]{font-family:JetBrains Mono,monospace;margin:0;color:#a9b7c6}`]})}return o})();var f=`
@if(meal() === 'burger') {
  <p>You selected a burger!</p>
} @else if(lang meal === 'pizza') {
  <p>You selected a pizza!</p>
} @else {
  <p>Please select a meal.</p>
}

@for(item of ShoppingList; track $index) {
  <p>{{ item }}</p>
}

@switch(user.role) {
  @case('user') {
    <p>Welcome, {{user.name}}</p>
  }
  @case('moderator')
  @case('admin') {
    <p>Welcome</p>
  }

  @default {
    <p>Welcome, guest!</p>
  }
}
`.trim();export{w as ControlFlowExample};