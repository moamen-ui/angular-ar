# إضافة property binding إلى template الـ component

يوضّح هذا الدرس كيفية إضافة property binding إلى template واستخدامه لتمرير بيانات ديناميكية إلى الـ components.

<docs-video src="https://www.youtube.com/embed/eM3zi_n7lNs?si=AsiczpWnMz5HhJqB&amp;start=599"/>

## ما الذي ستتعلمه {#what-youll-learn}

- سيحتوي تطبيقك على bindings للبيانات في الـ template `Home`.
- سيرسل تطبيقك البيانات من `Home` إلى `HousingLocation`.

## نظرة مفاهيمية على الـ inputs {#conceptual-preview-of-inputs}

في هذا الدرس، ستتابع عملية مشاركة البيانات من الـ component الأب (parent) إلى الـ component الابن (child) بربط البيانات بتلك الخصائص (property) في الـ template باستخدام الـ property binding.

يتيح لك الـ property binding وصل متغيّر (variable) بـ `Input` في template الخاص بـ Angular. ثم تُربط البيانات ديناميكيًا بالـ `Input`.

للحصول على شرح أكثر تفصيلًا، راجع دليل [الـ property binding](/guide/templates/binding#binding-dynamic-properties-and-attributes).

<docs-workflow>

<docs-step title="حدّث الـ template `Home` {#update-the-home-template}">
تضيف هذه الخطوة property binding إلى الوسم `<app-housing-location>`.

في محرر الشيفرة:

1.  انتقل إلى `src/app/home/home.ts`
1.  في الخاصية template للـ decorator `@Component`، حدّث الشيفرة لتطابق الشيفرة أدناه:
    <docs-code language="angular-ts" header="أضف property binding لـ housingLocation" path="adev/src/content/tutorials/first-app/steps/07-dynamic-template-values/src/app/home/home.ts" visibleLines="[15,17]"/>

    عند إضافة property binding إلى وسم component، نستخدم الصياغة `[attribute] = "value"` لإعلام Angular بأن القيمة المسندة يجب أن تُعامل على أنها خاصية من صنف (class) الـ component لا سلسلة نصية (string).

    القيمة في الطرف الأيمن هي اسم الخاصية من `Home`.

</docs-step>

<docs-step title="تأكد من أن الشيفرة لا تزال تعمل {#confirm-the-code-still-works}">
1.  احفظ تغييراتك وتأكد من أن التطبيق لا يحتوي على أي أخطاء.
1.  صحّح أي أخطاء قبل المتابعة إلى الخطوة التالية.
</docs-step>

</docs-workflow>

SUMMARY: في هذا الدرس، أضفت property binding جديدًا ومرّرت مرجعًا إلى خاصية في الصنف. والآن، أصبح بإمكان `HousingLocation` الوصول إلى بيانات يستطيع استخدامها لتخصيص ما يعرضه الـ component.

لمزيد من المعلومات عن المواضيع التي يتناولها هذا الدرس، زر:

<docs-pill-row>
  <docs-pill href="/guide/templates/binding#binding-dynamic-properties-and-attributes" title="property binding"/>
</docs-pill-row>
