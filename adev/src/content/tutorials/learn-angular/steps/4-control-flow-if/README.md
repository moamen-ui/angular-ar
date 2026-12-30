# الـ control flow في الـ components - `@if`

تحديد ما يُعرض للمستخدم على الشاشة مهمة شائعة في تطوير التطبيقات. وكثيرًا ما يُتخذ هذا القرار برمجيًا باستخدام الشروط.

للتعبير عن العرض الشرطي في الـ templates، يستخدم Angular صياغة (syntax) الـ templates `@if`.

NOTE: تعرّف على المزيد حول [الـ control flow في دليل الأساسيات](/essentials/templates#control-flow-with-if-and-for).

في هذا النشاط، ستتعلم كيفية استخدام الشروط في الـ templates.

<hr/>

الصياغة التي تتيح العرض الشرطي للعناصر (element) في الـ template هي `@if`.

إليك مثالًا على كيفية استخدام صياغة `@if` في component:

```angular-ts
@Component({
  ...
  template: `
    @if (isLoggedIn) {
      <p>Welcome back, Friend!</p>
    }
  `,
})
export class App {
  isLoggedIn = true;
}
```

هناك أمران يجب الانتباه إليهما:

- توجد البادئة `@` قبل `if` لأنها نوع خاص من الصياغات يسمى [صياغة الـ templates في Angular](guide/templates)
- بالنسبة إلى التطبيقات التي ما زالت تستخدم `*ngIf`، يُرجى الرجوع إلى [توثيق Angular الخاص بـ NgIf](guide/directives/structural-directives) لمزيد من المعلومات.

<docs-workflow>

<docs-step title="أنشئ خاصية باسم `isServerRunning` {#create-a-property-called-isserverrunning}">
في الصنف `App`، أضف خاصية (property) من النوع `boolean` باسم `isServerRunning`، واضبط قيمتها الأولية على `true`.
</docs-step>

<docs-step title="استخدم `@if` في الـ template {#use-if-in-the-template}">
حدّث الـ template ليعرض الرسالة `Yes, the server is running` إذا كانت قيمة `isServerRunning` هي `true`.

</docs-step>

<docs-step title="استخدم `@else` في الـ template {#use-else-in-the-template}">
يدعم Angular الآن صياغة templates أصلية لتعريف الحالة البديلة باستخدام الصياغة `@else`. حدّث الـ template ليعرض الرسالة `No, the server is not running` في الحالة البديلة.

إليك مثالًا:

```angular-html
template: `
@if (isServerRunning) {
  ...
} @else {
  ...
}
`;
```

أضف شيفرتك لإكمال العناصر الناقصة.

</docs-step>

</docs-workflow>

يسمى هذا النوع من الوظائف الـ control flow الشرطي. ستتعلم تاليًا كيفية تكرار العناصر في الـ template.
