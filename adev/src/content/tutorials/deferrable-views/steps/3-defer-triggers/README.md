# مشغّلات التأجيل

مع أن الخيارات الافتراضية لـ `@defer` توفّر إمكانيات ممتازة للتحميل الكسول لأجزاء من مكوّناتك، فقد ترغب في تخصيص تجربة التحميل المؤجل أكثر.

افتراضيًا، يُحمَّل المحتوى المؤجل عندما يكون المتصفّح خاملًا. ومع ذلك، يمكنك تخصيص وقت حدوث هذا التحميل بتحديد **مشغّل (trigger)**. ويتيح لك ذلك اختيار سلوك التحميل الأنسب لمكوّنك.

توفّر العروض المؤجلة (deferrable views) نوعين من مشغّلات التحميل:

| المشغّل | الوصف                                                                                                                                                                                |
| ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `on`    | شرط تشغيل يستخدم مشغّلًا من قائمة المشغّلات المدمجة.<br/>مثال: `@defer (on viewport)`                                                                                                |
| `when`  | شرط على شكل تعبير تُقيَّم صحته. وعندما يكون التعبير صحيحًا (truthy)، يحلّ المحتوى المحمَّل تحميلًا كسولًا محلّ العنصر النائب.<br/>مثال: `@defer (when customizedCondition)` |

إذا كانت نتيجة تقييم شرط `when` هي `false`، فلا تعود كتلة `defer` إلى العنصر النائب. فالاستبدال عملية تحدث مرة واحدة.

يمكنك تعريف عدة مشغّلات أحداث في الوقت نفسه، وستُقيَّم هذه المشغّلات على أنها شروط مرتبطة بـ OR.

- مثال: `@defer (on viewport; on timer(2s))`
- مثال: `@defer (on viewport; when customizedCondition)`

ستتعلّم في هذا النشاط كيف تستخدم المشغّلات لتحديد شرط تحميل العروض المؤجلة.

<hr>

<docs-workflow>

<docs-step title="أضف مشغّل `on hover` {#add-on-hover-trigger}">
في ملف `app.ts`، أضف مشغّل `on hover` إلى كتلة `@defer`.

```angular-html {highlight:[1]}
@defer (on hover) {
  <article-comments />
} @placeholder (minimum 1s) {
  <p>Placeholder for comments</p>
} @loading (minimum 1s; after 500ms) {
  <p>Loading comments...</p>
} @error {
  <p>Failed to load comments</p>
}
```

الآن، لن تعرض الصفحة قسم التعليقات إلا عندما تمرّر المؤشر فوق العنصر النائب الخاص به.
</docs-step>

<docs-step title="أضف زر 'Show all comments' {#add-a-show-all-comments-button}">
بعد ذلك، حدّث القالب ليتضمّن زرًا يحمل النص "Show all comments". وأضف إلى الزر متغيّر قالب باسم `#showComments`.

```angular-html {highlight:[1]}
<button type="button" #showComments>Show all comments</button>

@defer (on hover) {
  <article-comments />
} @placeholder (minimum 1s) {
  <p>Placeholder for comments</p>
} @loading (minimum 1s; after 500ms) {
  <p>Loading comments...</p>
} @error {
  <p>Failed to load comments</p>
}
```

NOTE: لمزيد من المعلومات عن [متغيّرات القالب راجع التوثيق](/guide/templates/variables#declaring-a-template-reference-variable).

</docs-step>

<docs-step title="أضف مشغّل `on interaction` {#add-on-interaction-trigger}">
حدّث كتلة `@defer` في القالب لتستخدم مشغّل `on interaction`. ومرّر متغيّر القالب `showComments` معاملًا لـ `interaction`.

```angular-html {highlight:[3]}
<button type="button" #showComments>Show all comments</button>

@defer (on hover; on interaction(showComments)) {
  <article-comments />
} @placeholder (minimum 1s) {
  <p>Placeholder for comments</p>
} @loading (minimum 1s; after 500ms) {
  <p>Loading comments...</p>
} @error {
  <p>Failed to load comments</p>
}
```

بهذه التغييرات، ستنتظر الصفحة تحقّق أحد الشرطين التاليين قبل عرض قسم التعليقات:

- أن يمرّر المستخدم المؤشر فوق العنصر النائب لقسم التعليقات
- أن ينقر المستخدم على زر "Show all comments"

يمكنك إعادة تحميل الصفحة لتجربة مشغّلات مختلفة لعرض قسم التعليقات.
</docs-step>
</docs-workflow>

إذا أردت معرفة المزيد، فاطّلع على توثيق [العروض المؤجلة (Deferrable View)](/guide/templates/defer).
واصل التعلّم لتكتشف المزيد من ميزات Angular الرائعة.
