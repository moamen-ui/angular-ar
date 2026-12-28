# تحديث صنف المكوّن

في Angular، يُعرَّف منطق المكوّن (component) وسلوكه في صنف TypeScript الخاص بالمكوّن.

NOTE: تعرّف على المزيد حول [عرض نص ديناميكي في دليل الأساسيات](/essentials/templates#showing-dynamic-text).

في هذا النشاط، ستتعلم كيفية تحديث صنف المكوّن وكيفية استخدام [الاستيفاء النصي (interpolation)](/guide/templates/binding#render-dynamic-text-with-text-interpolation).

<hr />

<docs-workflow>

<docs-step title="أضف خاصية باسم `city` {#add-a-property-called-city}">
حدّث صنف المكوّن بإضافة خاصية باسم `city` إلى الصنف `App`.

```ts
export class App {
  city = 'San Francisco';
}
```

الخاصية `city` من النوع `string`، لكن يمكنك حذف النوع بفضل [استنتاج الأنواع في TypeScript](https://www.typescriptlang.org/docs/handbook/type-inference.html). يمكن استخدام الخاصية `city` في الصنف `App` ويمكن الإشارة إليها في قالب (template) المكوّن.

<br>

لاستخدام خاصية من الصنف في قالب، عليك استخدام صياغة `{{ }}`.
</docs-step>

<docs-step title="حدّث قالب المكوّن {#update-the-component-template}">
حدّث خاصية `template` لتطابق شيفرة HTML التالية:

```ts
template: `Hello {{ city }}`,
```

هذا مثال على الاستيفاء النصي، وهو جزء من صياغة قوالب Angular. وهو يتيح لك أكثر بكثير من وضع نص ديناميكي في القالب. يمكنك أيضًا استخدام هذه الصياغة لاستدعاء الدوال وكتابة التعبيرات وغير ذلك.
</docs-step>

<docs-step title="مزيد من التدريب على الاستيفاء النصي {#more-practice-with-interpolation}">
جرّب هذا: أضف مجموعة أخرى من `{{ }}` محتواها `1 + 1`:

```ts
template: `Hello {{ city }}, {{ 1 + 1 }}`,
```

يقيّم Angular محتوى `{{ }}` ويعرض الناتج في القالب.
</docs-step>

</docs-workflow>

هذه مجرد بداية لما يمكن فعله بقوالب Angular، فواصل التعلّم لتكتشف المزيد.
