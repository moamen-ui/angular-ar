# كتل @loading و@error و@placeholder

تتيح لك الـ deferrable views تحديد المحتوى الذي يظهر في حالات (state) التحميل المختلفة.

| الكتلة         | الوصف                                                                                                                                                                                                                                                                                                                                                                  |
| -------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `@placeholder` | افتراضيًا، لا تعرض كتل التأجيل أي محتوى قبل تفعيلها. و`@placeholder` كتلة اختيارية تحدّد المحتوى الذي يظهر قبل تحميل المحتوى المؤجل. وبعد اكتمال التحميل، يُحِلّ Angular المحتوى المؤجل محلّ الـ placeholder. ومع أن هذه الكتلة اختيارية، يوصي فريق Angular بتضمين placeholder دائمًا. [اعرف المزيد في التوثيق الكامل للـ deferrable views](guide/templates/defer) |
| `@loading`     | تتيح لك هذه الكتلة الاختيارية تحديد المحتوى الذي يظهر أثناء تحميل أي dependencies مؤجلة.                                                                                                                                                                                                                                                                                  |
| `@error`       | تتيح لك هذه الكتلة تحديد المحتوى الذي يظهر إذا فشل التحميل المؤجل.                                                                                                                                                                                                                                                                                                  |

تُحمَّل محتويات جميع الكتل الفرعية المذكورة أعلاه بأسلوب eager. إضافةً إلى ذلك، تتطلّب بعض الميزات وجود كتلة `@placeholder`.

ستتعلّم في هذا النشاط كيف تستخدم الكتل `@loading` و`@error` و`@placeholder` لإدارة حالات الـ deferrable views.

<hr>

<docs-workflow>

<docs-step title="أضف كتلة `@placeholder` {#add-placeholder-block}">
في ملف `app.ts`، أضف كتلة `@placeholder` إلى كتلة `@defer`.

```angular-html {highlight:[3,4,5]}
@defer {
  <article-comments />
} @placeholder {
  <p>Placeholder for comments</p>
}
```

</docs-step>

<docs-step title="اضبط كتلة `@placeholder` {#configure-the-placeholder-block}">
تقبل كتلة `@placeholder` معاملًا (parameter) اختياريًا يحدّد أقل مدة (`minimum`) يجب أن يظهر خلالها هذا الـ placeholder. ويُحدَّد المعامل `minimum` بوحدات زمنية هي المللي ثانية (ms) أو الثانية (s). وهو موجود لمنع الوميض السريع لمحتوى الـ placeholder في حال جُلبت الـ dependencies المؤجلة بسرعة.

```angular-html {highlight:[3,4,5]}
@defer {
  <article-comments />
} @placeholder (minimum 1s) {
  <p>Placeholder for comments</p>
}
```

</docs-step>

<docs-step title="أضف كتلة `@loading` {#add-loading-block}">
بعد ذلك أضف كتلة `@loading` إلى الـ template الخاص بالـ component.

تقبل كتلة `@loading` معاملين اختياريين:

- `minimum`: المدة التي يجب أن تظهر خلالها هذه الكتلة
- `after`: المدة التي يجب انتظارها بعد بدء التحميل قبل عرض الـ loading template

يُحدَّد كلا المعاملين بوحدات زمنية هي المللي ثانية أو الثانية.

حدّث ملف `app.ts` ليتضمّن كتلة `@loading` بمعامل `minimum` قيمته `1s`، إضافةً إلى معامل `after` بالقيمة 500ms لكتلة @loading.

```angular-html {highlight:[5,6,7]}
@defer {
  <article-comments />
} @placeholder (minimum 1s) {
  <p>Placeholder for comments</p>
} @loading (minimum 1s; after 500ms) {
  <p>Loading comments...</p>
}
```

NOTE: يستخدم هذا المثال معاملين يفصل بينهما المحرف ;.

</docs-step>

<docs-step title="أضف كتلة `@error` {#add-error-block}">
أخيرًا، أضف كتلة `@error` إلى كتلة `@defer`.

```angular-html {highlight:[7,8,9]}
@defer {
  <article-comments />
} @placeholder (minimum 1s) {
  <p>Placeholder for comments</p>
} @loading (minimum 1s; after 500ms) {
  <p>Loading comments...</p>
} @error {
  <p>Failed to load comments</p>
}
```

</docs-step>
</docs-workflow>

تهانينا! أصبح لديك الآن فهم جيد للـ deferrable views. واصل عملك الرائع، ولنتعرّف تاليًا على الـ triggers.
