<docs-decorative-header title="النماذج باستخدام إشارات Angular" imgSrc="adev/src/assets/images/signals.svg"> <!-- markdownlint-disable-line -->
</docs-decorative-header>

نماذج الإشارات (Signal Forms) مكتبة تتيح لك إدارة حالة النماذج في تطبيقات Angular بالبناء على الأساس التفاعلي للإشارات (signals). وبفضل الربط ثنائي الاتجاه التلقائي، والوصول إلى الحقول بشكل آمن الأنواع، والتحقق القائم على المخططات (schemas)، تساعدك نماذج الإشارات على إنشاء نماذج متينة.

TIP: للحصول على مقدمة سريعة عن نماذج الإشارات، راجع [دليل أساسيات نماذج الإشارات](essentials/signal-forms).

## لماذا نماذج الإشارات؟ {#why-signal-forms}

يتضمن بناء النماذج (forms) في تطبيقات الويب إدارة عدة جوانب مترابطة: تتبع قيم الحقول، والتحقق من مدخلات المستخدم، ومعالجة حالات الأخطاء، وإبقاء واجهة المستخدم متزامنة مع نموذج البيانات. وتؤدي إدارة هذه الجوانب كلٌّ على حدة إلى شيفرة متكررة وتعقيد.

تعالج نماذج الإشارات هذه التحديات من خلال:

- **مزامنة الحالة تلقائيًا** - تزامن نموذج بيانات النموذج تلقائيًا مع حقول النموذج المرتبطة به
- **توفير أمان الأنواع** - تدعم مخططات وربطًا آمنة الأنواع بالكامل بين عناصر تحكم واجهة المستخدم ونموذج البيانات
- **تجميع منطق التحقق في مكان واحد** - عرّف جميع قواعد التحقق في مكان واحد باستخدام مخطط تحقق

تعمل نماذج الإشارات على أفضل وجه في التطبيقات الجديدة المبنية بالإشارات. أما إذا كنت تعمل على تطبيق قائم يستخدم النماذج التفاعلية، فتظل النماذج التفاعلية خيارًا موثوقًا.

NOTE: إذا كنت قادمًا من النماذج المعتمدة على القالب أو النماذج التفاعلية، فقد يهمك [دليل المقارنة](guide/forms/signals/comparison).

## المتطلبات الأساسية {#prerequisites}

تتطلب نماذج الإشارات:

- Angular v21 أو أحدث

## الإعداد {#setup}

نماذج الإشارات مضمَّنة بالفعل في حزمة `@angular/forms`. استورد الدوال والموجّهات (directives) اللازمة من `@angular/forms/signals`:

```ts
import {form, FormField, required, email} from '@angular/forms/signals';
```

يجب استيراد الموجّه `FormField` في أي مكوّن (component) يربط حقول النموذج بعناصر الإدخال في HTML:

```ts
@Component({
  // ...
  imports: [FormField],
})
```

## الخطوات التالية {#next-steps}

لمعرفة المزيد عن طريقة عمل نماذج الإشارات، اطّلع على الأدلة التالية:

<docs-pill-row>
  <docs-pill href="essentials/signal-forms" title="أساسيات نماذج الإشارات" />
  <docs-pill href="guide/forms/signals/models" title="نماذج البيانات" />
  <docs-pill href="guide/forms/signals/model-design" title="تصميم نموذج البيانات" />
  <docs-pill href="guide/forms/signals/field-state-management" title="إدارة حالة الحقول" />
  <docs-pill href="guide/forms/signals/validation" title="التحقق" />
  <docs-pill href="guide/forms/signals/custom-controls" title="عناصر التحكم المخصصة" />
  <docs-pill href="guide/forms/signals/comparison" title="المقارنة مع أنظمة النماذج الأخرى" />
</docs-pill-row>
