# الـ defer triggers

مع أن الخيارات الافتراضية لـ `@defer` توفّر إمكانيات ممتازة للـ lazy loading لأجزاء من الـ components، فقد ترغب في تخصيص تجربة التحميل المؤجل أكثر.

افتراضيًا، يُحمَّل المحتوى المؤجل عندما يكون المتصفّح خاملًا. ومع ذلك، يمكنك تخصيص وقت حدوث هذا التحميل بتحديد **trigger**. ويتيح لك ذلك اختيار سلوك التحميل الأنسب للـ component.

توفّر الـ deferrable views نوعين من الـ triggers الخاصة بالتحميل:

| الـ trigger | الوصف                                                                                                                                                                                |
| ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `on`    | شرط trigger يستخدم trigger من قائمة الـ triggers المدمجة.<br/>مثال: `@defer (on viewport)`                                                                                                |
| `when`  | شرط على شكل تعبير (expression) تُقيَّم صحته. وعندما يكون التعبير صحيحًا (truthy)، يحلّ المحتوى المحمَّل بأسلوب lazy محلّ الـ placeholder.<br/>مثال: `@defer (when customizedCondition)` |

إذا كانت نتيجة تقييم شرط `when` هي `false`، فلا تعود كتلة `defer` إلى الـ placeholder. فالاستبدال عملية تحدث مرة واحدة.

يمكنك تعريف عدة triggers خاصة بالأحداث (event) في الوقت نفسه، وستُقيَّم هذه الـ triggers على أنها شروط مرتبطة بـ OR.

- مثال: `@defer (on viewport; on timer(2s))`
- مثال: `@defer (on viewport; when customizedCondition)`

ستتعلّم في هذا النشاط كيف تستخدم الـ triggers لتحديد شرط تحميل الـ deferrable views.

<hr>

<docs-workflow>

<docs-step title="أضف الـ trigger `on hover` {#add-on-hover-trigger}">
في ملف `app.ts`، أضف الـ trigger `on hover` إلى كتلة `@defer`.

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

الآن، لن تعرض الصفحة قسم التعليقات إلا عندما تمرّر المؤشر فوق الـ placeholder الخاص به.
</docs-step>

<docs-step title="أضف زر 'Show all comments' {#add-a-show-all-comments-button}">
بعد ذلك، حدّث الـ template ليتضمّن زرًا يحمل النص "Show all comments". وأضف إلى الزر template variable باسم `#showComments`.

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

NOTE: لمزيد من المعلومات عن [الـ template variables راجع التوثيق](/guide/templates/variables#declaring-a-template-reference-variable).

</docs-step>

<docs-step title="أضف الـ trigger `on interaction` {#add-on-interaction-trigger}">
حدّث كتلة `@defer` في الـ template لتستخدم الـ trigger `on interaction`. ومرّر الـ template variable `showComments` معاملًا (parameter) لـ `interaction`.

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

- أن يمرّر المستخدم المؤشر فوق الـ placeholder الخاص بقسم التعليقات
- أن ينقر المستخدم على زر "Show all comments"

يمكنك إعادة تحميل الصفحة لتجربة triggers مختلفة لعرض قسم التعليقات.
</docs-step>
</docs-workflow>

إذا أردت معرفة المزيد، فاطّلع على توثيق [الـ deferrable views](/guide/templates/defer).
واصل التعلّم لتكتشف المزيد من ميزات Angular الرائعة.
