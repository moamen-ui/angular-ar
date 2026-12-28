# التحكم في التدفق في المكوّنات - `@if`

تحديد ما يُعرض للمستخدم على الشاشة مهمة شائعة في تطوير التطبيقات. وكثيرًا ما يُتخذ هذا القرار برمجيًا باستخدام الشروط.

للتعبير عن العرض الشرطي في القوالب (templates)، يستخدم Angular صياغة القوالب `@if`.

NOTE: تعرّف على المزيد حول [التحكم في التدفق في دليل الأساسيات](/essentials/templates#control-flow-with-if-and-for).

في هذا النشاط، ستتعلم كيفية استخدام الشروط في القوالب.

<hr/>

الصياغة التي تتيح العرض الشرطي للعناصر في القالب هي `@if`.

إليك مثالًا على كيفية استخدام صياغة `@if` في مكوّن (component):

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

- توجد البادئة `@` قبل `if` لأنها نوع خاص من الصياغات يسمى [صياغة قوالب Angular](guide/templates)
- بالنسبة إلى التطبيقات التي ما زالت تستخدم `*ngIf`، يُرجى الرجوع إلى [توثيق Angular الخاص بـ NgIf](guide/directives/structural-directives) لمزيد من المعلومات.

<docs-workflow>

<docs-step title="أنشئ خاصية باسم `isServerRunning` {#create-a-property-called-isserverrunning}">
في الصنف `App`، أضف خاصية من النوع `boolean` باسم `isServerRunning`، واضبط قيمتها الأولية على `true`.
</docs-step>

<docs-step title="استخدم `@if` في القالب {#use-if-in-the-template}">
حدّث القالب ليعرض الرسالة `Yes, the server is running` إذا كانت قيمة `isServerRunning` هي `true`.

</docs-step>

<docs-step title="استخدم `@else` في القالب {#use-else-in-the-template}">
يدعم Angular الآن صياغة قوالب أصلية لتعريف الحالة البديلة باستخدام الصياغة `@else`. حدّث القالب ليعرض الرسالة `No, the server is not running` في الحالة البديلة.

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

يسمى هذا النوع من الوظائف التحكم الشرطي في التدفق. ستتعلم تاليًا كيفية تكرار العناصر في القالب.
