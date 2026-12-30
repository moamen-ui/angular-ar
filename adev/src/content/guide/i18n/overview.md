<docs-decorative-header title="التدويل في Angular (i18n)" imgSrc="adev/src/assets/images/i18n.svg"> <!-- markdownlint-disable-line -->
</docs-decorative-header>

_التدويل (internationalization)_، ويُشار إليه أحيانًا بـ i18n، هو عملية تصميم مشروعك وإعداده لاستخدامه بلغات محلية (locales) مختلفة حول العالم.
_التوطين (localization)_ هو عملية بناء نسخ من مشروعك للغات محلية مختلفة.
تتضمن عملية التوطين الإجراءات التالية.

- استخراج النصوص لترجمتها إلى لغات مختلفة
- تنسيق البيانات وفق لغة محلية محددة

تحدد _اللغة المحلية_ منطقة يتحدث أهلها لغة معينة أو صيغة من صيغ اللغة.
وتشمل المناطق المحتملة البلدان والمناطق الجغرافية.
تحدد اللغة المحلية طريقة تنسيق التفاصيل التالية وتحليلها.

- وحدات القياس، ومنها التاريخ والوقت والأعداد والعملات
- الأسماء المترجمة، ومنها المناطق الزمنية واللغات والبلدان

للحصول على مقدمة سريعة عن التوطين والتدويل، شاهد هذا الفيديو:

<docs-video src="https://www.youtube.com/embed/KNTN-nsbV7M"/>

## تعرّف على التدويل في Angular {#learn-about-angular-internationalization}

<docs-card-container>
  <docs-card title="إضافة الـ package localize" href="guide/i18n/add-package">
    تعرّف على كيفية إضافة الـ package Angular Localize إلى مشروعك
  </docs-card>
  <docs-card title="الإشارة إلى اللغات المحلية بالمعرّف" href="guide/i18n/locale-id">
    تعرّف على كيفية تحديد معرّف اللغة المحلية لمشروعك وتعيينه
  </docs-card>
  <docs-card title="تنسيق البيانات حسب اللغة المحلية" href="guide/i18n/format-data-locale">
    تعرّف على كيفية تطبيق الـ pipes الموطَّنة للبيانات وتجاوز اللغة المحلية لمشروعك
  </docs-card>
  <docs-card title="إعداد الـ component للترجمة" href="guide/i18n/prepare">
    تعرّف على كيفية تحديد النص المصدر المراد ترجمته
  </docs-card>
  <docs-card title="العمل مع ملفات الترجمة" href="guide/i18n/translation-files">
    تعرّف على كيفية مراجعة نص الترجمة ومعالجته
  </docs-card>
  <docs-card title="دمج الترجمات في التطبيق" href="guide/i18n/merge">
    تعرّف على كيفية دمج الترجمات وبناء تطبيقك المترجم
  </docs-card>
  <docs-card title="نشر عدة لغات محلية" href="guide/i18n/deploy">
    تعرّف على كيفية نشر عدة لغات محلية لتطبيقك
  </docs-card>
  <docs-card title="استيراد الصيغ العامة لبيانات اللغة المحلية" href="guide/i18n/import-global-variants">
    تعرّف على كيفية استيراد بيانات اللغة المحلية لصيغ اللغة
  </docs-card>
  <docs-card title="إدارة النص المعلَّم بمعرّفات مخصصة" href="guide/i18n/manage-marked-text">
    تعرّف على كيفية تطبيق المعرّفات المخصصة لمساعدتك في إدارة النص المعلَّم
  </docs-card>
  <docs-card title="مثال على التدويل" href="guide/i18n/example">
    راجع مثالًا على التدويل في Angular.
  </docs-card>
</docs-card-container>
