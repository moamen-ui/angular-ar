# تحديث صنف الـ component

في Angular، يُعرَّف منطق الـ component وسلوكه في صنف (class) TypeScript الخاص بالـ component.

NOTE: تعرّف على المزيد حول [عرض نص ديناميكي في دليل الأساسيات](/essentials/templates#showing-dynamic-text).

في هذا النشاط، ستتعلم كيفية تحديث صنف الـ component وكيفية استخدام الـ [interpolation](/guide/templates/binding#render-dynamic-text-with-text-interpolation).

<hr />

<docs-workflow>

<docs-step title="أضف خاصية باسم `city` {#add-a-property-called-city}">
حدّث صنف الـ component بإضافة خاصية (property) باسم `city` إلى الصنف `App`.

```ts
export class App {
  city = 'San Francisco';
}
```

الخاصية `city` من النوع `string`، لكن يمكنك حذف النوع بفضل [استنتاج الأنواع في TypeScript](https://www.typescriptlang.org/docs/handbook/type-inference.html). يمكن استخدام الخاصية `city` في الصنف `App` ويمكن الرجوع إليها في الـ template الخاص بالـ component.

<br>

لاستخدام خاصية من الصنف في الـ template، عليك استخدام صياغة `{{ }}`.
</docs-step>

<docs-step title="حدّث الـ template الخاص بالـ component {#update-the-component-template}">
حدّث خاصية `template` لتطابق شيفرة HTML التالية:

```ts
template: `Hello {{ city }}`,
```

هذا مثال على الـ interpolation، وهو جزء من صياغة (syntax) الـ templates في Angular. وهو يتيح لك أكثر بكثير من وضع نص ديناميكي في الـ template. يمكنك أيضًا استخدام هذه الصياغة لاستدعاء الدوال (function) وكتابة التعبيرات (expression) وغير ذلك.
</docs-step>

<docs-step title="مزيد من التدريب على الـ interpolation {#more-practice-with-interpolation}">
جرّب هذا: أضف مجموعة أخرى من `{{ }}` محتواها `1 + 1`:

```ts
template: `Hello {{ city }}, {{ 1 + 1 }}`,
```

يقيّم Angular محتوى `{{ }}` ويعرض الناتج في الـ template.
</docs-step>

</docs-workflow>

هذه مجرد بداية لما يمكن فعله مع الـ templates في Angular، فواصل التعلّم لتكتشف المزيد.
