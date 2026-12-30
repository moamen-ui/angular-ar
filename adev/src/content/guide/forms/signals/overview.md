<docs-decorative-header title="النماذج باستخدام الـ signals في Angular" imgSrc="adev/src/assets/images/signals.svg"> <!-- markdownlint-disable-line -->
</docs-decorative-header>

يُعد Signal Forms مكتبة تتيح لك إدارة حالة (state) النماذج في تطبيقات Angular بالبناء على الأساس التفاعلي (reactive) للـ signals. وبفضل الـ two-way binding التلقائي، والوصول إلى الحقول بشكل آمن الأنواع (type-safe)، والتحقق (validation) القائم على الـ schemas، يساعدك Signal Forms على إنشاء نماذج متينة.

TIP: للحصول على مقدمة سريعة عن Signal Forms، راجع [دليل أساسيات Signal Forms](essentials/signal-forms).

## لماذا Signal Forms؟ {#why-signal-forms}

يتضمن بناء النماذج في تطبيقات الويب إدارة عدة جوانب مترابطة: تتبع قيم الحقول، والتحقق (validation) من مدخلات المستخدم، ومعالجة حالة الخطأ (error state)، وإبقاء واجهة المستخدم متزامنة مع نموذج البيانات. وتؤدي إدارة هذه الجوانب كلٌّ على حدة إلى شيفرة متكررة وتعقيد.

يعالج Signal Forms هذه التحديات من خلال:

- **مزامنة الحالة تلقائيًا** - تزامن نموذج بيانات النموذج تلقائيًا مع حقول النموذج المرتبطة به
- **توفير أمان الأنواع (type safety)** - يدعم schemas آمنة الأنواع بالكامل، وكذلك الـ bindings بين الـ controls في واجهة المستخدم ونموذج البيانات
- **تجميع منطق التحقق في مكان واحد** - عرّف جميع قواعد التحقق في مكان واحد باستخدام schema تحقق

يعمل Signal Forms على أفضل وجه في التطبيقات الجديدة المبنية بالـ signals. أما إذا كنت تعمل على تطبيق قائم يستخدم الـ reactive forms، فتظل الـ reactive forms خيارًا موثوقًا.

NOTE: إذا كنت قادمًا من الـ template-driven forms أو الـ reactive forms، فقد يهمك [دليل المقارنة](guide/forms/signals/comparison).

## المتطلبات الأساسية {#prerequisites}

يتطلب Signal Forms:

- Angular v21 أو أحدث

## الإعداد {#setup}

Signal Forms مضمَّن بالفعل في الـ package `@angular/forms`. استورد الدوال (function) والـ directives اللازمة من `@angular/forms/signals`:

```ts
import {form, FormField, required, email} from '@angular/forms/signals';
```

يجب استيراد الـ directive `FormField` في أي component يربط حقول النموذج بعناصر الإدخال في HTML:

```ts
@Component({
  // ...
  imports: [FormField],
})
```

## الخطوات التالية {#next-steps}

لمعرفة المزيد عن طريقة عمل Signal Forms، اطّلع على الأدلة التالية:

<docs-pill-row>
  <docs-pill href="essentials/signal-forms" title="أساسيات Signal Forms" />
  <docs-pill href="guide/forms/signals/models" title="الـ form models" />
  <docs-pill href="guide/forms/signals/model-design" title="تصميم الـ form model" />
  <docs-pill href="guide/forms/signals/field-state-management" title="إدارة حالة الحقول" />
  <docs-pill href="guide/forms/signals/validation" title="التحقق" />
  <docs-pill href="guide/forms/signals/custom-controls" title="الـ controls المخصصة" />
  <docs-pill href="guide/forms/signals/comparison" title="المقارنة مع أنظمة النماذج الأخرى" />
</docs-pill-row>
