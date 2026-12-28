# إضافة ربط الخصائص إلى قالب المكوّن

يوضّح هذا الدرس كيفية إضافة ربط الخصائص (property binding) إلى قالب (template) واستخدامه لتمرير بيانات ديناميكية إلى المكوّنات (components).

<docs-video src="https://www.youtube.com/embed/eM3zi_n7lNs?si=AsiczpWnMz5HhJqB&amp;start=599"/>

## ما الذي ستتعلمه {#what-youll-learn}

- سيحتوي تطبيقك على عمليات ربط البيانات في قالب `Home`.
- سيرسل تطبيقك البيانات من `Home` إلى `HousingLocation`.

## نظرة مفاهيمية على المُدخلات {#conceptual-preview-of-inputs}

في هذا الدرس، ستتابع عملية مشاركة البيانات من المكوّن الأب إلى المكوّن الابن بربط البيانات بتلك الخصائص في القالب باستخدام ربط الخصائص.

يتيح لك ربط الخصائص وصل متغيّر بمُدخل `Input` في قالب Angular. ثم تُربط البيانات ديناميكيًا بالمُدخل `Input`.

للحصول على شرح أكثر تفصيلًا، راجع دليل [ربط الخصائص](/guide/templates/binding#binding-dynamic-properties-and-attributes).

<docs-workflow>

<docs-step title="حدّث قالب `Home` {#update-the-home-template}">
تضيف هذه الخطوة ربط الخصائص إلى الوسم `<app-housing-location>`.

في محرر الشيفرة:

1.  انتقل إلى `src/app/home/home.ts`
1.  في الخاصية template للمزخرِف (decorator) `@Component`، حدّث الشيفرة لتطابق الشيفرة أدناه:
    <docs-code language="angular-ts" header="أضف ربط الخاصية housingLocation" path="adev/src/content/tutorials/first-app/steps/07-dynamic-template-values/src/app/home/home.ts" visibleLines="[15,17]"/>

    عند إضافة ربط خاصية إلى وسم مكوّن، نستخدم الصياغة `[attribute] = "value"` لإعلام Angular بأن القيمة المسندة يجب أن تُعامل على أنها خاصية من صنف (class) المكوّن لا قيمة نصية.

    القيمة في الطرف الأيمن هي اسم الخاصية من `Home`.

</docs-step>

<docs-step title="تأكد من أن الشيفرة لا تزال تعمل {#confirm-the-code-still-works}">
1.  احفظ تغييراتك وتأكد من أن التطبيق لا يحتوي على أي أخطاء.
1.  صحّح أي أخطاء قبل المتابعة إلى الخطوة التالية.
</docs-step>

</docs-workflow>

SUMMARY: في هذا الدرس، أضفت ربط خاصية جديدًا ومرّرت مرجعًا إلى خاصية في الصنف. والآن، أصبح بإمكان `HousingLocation` الوصول إلى بيانات يستطيع استخدامها لتخصيص ما يعرضه المكوّن.

لمزيد من المعلومات عن المواضيع التي يتناولها هذا الدرس، زر:

<docs-pill-row>
  <docs-pill href="/guide/templates/binding#binding-dynamic-properties-and-attributes" title="ربط الخصائص"/>
</docs-pill-row>
