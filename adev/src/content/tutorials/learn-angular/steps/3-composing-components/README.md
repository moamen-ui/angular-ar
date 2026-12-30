# تركيب الـ components

تعلّمت كيفية تحديث الـ template الخاص بالـ component ومنطقه وأنماطه، لكن كيف تستخدم component في تطبيقك؟

تمنحك الخاصية `selector` في إعدادات الـ component اسمًا تستخدمه عند الإشارة إلى الـ component في template آخر. وتستخدم الـ `selector` كأنه وسم HTML، فمثلًا يصبح `app-user` في الـ template `<app-user />`.

NOTE: تعرّف على المزيد حول [استخدام الـ components في دليل الأساسيات](/essentials/components#using-components).

في هذا النشاط، ستتعلم كيفية تركيب الـ components.

<hr/>

في هذا المثال، يوجد اثنان من الـ components هما `User` و`App`.

<docs-workflow>

<docs-step title="أضف إشارة إلى `User` {#add-a-reference-to-user}">
حدّث الـ template الخاص بـ `App` ليتضمن إشارة إلى `User` الذي يستخدم الـ selector `app-user`. تأكد من إضافة `User` إلى مصفوفة (array) الاستيرادات في `App`، فهذا يجعله متاحًا للاستخدام في الـ template الخاص بـ `App`.

```angular-html
template: `<app-user />`, imports: [User]
```

يعرض الـ component الآن الرسالة `Username: youngTech`. يمكنك تحديث شيفرة الـ template لتتضمن المزيد من العناصر (element).
</docs-step>

<docs-step title="أضف المزيد من العناصر {#add-more-markup}">
بما أنه يمكنك استخدام أي عناصر HTML تريدها في الـ template، فجرّب تحديث الـ template الخاص بـ `App` ليتضمن أيضًا المزيد من عناصر HTML. سيضيف هذا المثال عنصر `<section>` ليكون العنصر الأب (parent) للعنصر `<app-user>`.

```angular-html
template: `
<section><app-user /></section>
`,
```

</docs-step>

</docs-workflow>
يمكنك استخدام أي قدر من عناصر HTML وأي عدد من الـ components تحتاج إليه لتحوّل فكرة تطبيقك إلى واقع. بل يمكنك وضع عدة نسخ من الـ component في الصفحة نفسها.

وهذا يقودنا إلى سؤال مهم: كيف تعرض component بشرط يعتمد على البيانات؟ انتقل إلى القسم التالي لتعرف الإجابة.
