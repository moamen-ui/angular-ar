# ترحيل مشروع Angular قائم إلى النمط المستقل

توفّر **المكوّنات المستقلة (standalone components)** طريقة مبسّطة لبناء تطبيقات Angular. وتهدف المكوّنات والموجّهات (directives) والأنابيب (pipes) المستقلة إلى تسهيل تجربة الكتابة بتقليل الحاجة إلى `NgModule`. ويمكن للتطبيقات القائمة تبنّي النمط المستقل الجديد اختياريًا وتدريجيًا دون أي تغييرات غير متوافقة.

<docs-video src="https://www.youtube.com/embed/x5PZwb4XurU" title="بدء استخدام المكوّنات المستقلة"/>

يساعد مخطط التوليد (schematic) هذا على تحويل المكوّنات والموجّهات والأنابيب في المشاريع القائمة إلى مستقلة. ويهدف إلى تحويل أكبر قدر ممكن من الشيفرة تلقائيًا، لكنه قد يتطلب بعض الإصلاحات اليدوية من صاحب المشروع.

شغّل المخطط بالأمر التالي:

```shell
ng generate @angular/core:standalone
```

## قبل التحديث {#before-updating}

قبل استخدام المخطط، تأكد من أن المشروع:

1. يستخدم Angular 15.2.0 أو أحدث.
2. يُبنى دون أي أخطاء ترجمة برمجية (compile).
3. على فرع Git نظيف وقد حُفظ كل العمل.

## خيارات المخطط {#schematic-options}

| الخيار | التفاصيل                                                                                                                                   |
| :----- | :----------------------------------------------------------------------------------------------------------------------------------------- |
| `mode` | التحويل المراد تنفيذه. انظر [أوضاع الترحيل](#migration-modes) أدناه للاطلاع على تفاصيل الخيارات المتاحة.                                  |
| `path` | المسار المراد ترحيله، نسبةً إلى جذر المشروع. يمكنك استخدام هذا الخيار لترحيل أقسام من مشروعك على نحو تدريجي.                              |

## خطوات الترحيل {#migrations-steps}

تتكون عملية الترحيل (migration) من ثلاث خطوات. وسيتعين عليك تشغيلها عدة مرات والتحقق يدويًا من أن المشروع يُبنى ويعمل كما هو متوقع.

NOTE: مع أن المخطط يستطيع تحديث معظم الشيفرة تلقائيًا، فإن بعض الحالات الخاصة تتطلب تدخّل المطوّر.
لذا ينبغي أن تخطط لإجراء إصلاحات يدوية بعد كل خطوة من الترحيل. كما أن الشيفرة الجديدة التي يولّدها المخطط قد لا تطابق قواعد تنسيق شيفرتك.

شغّل الترحيل بالترتيب المذكور أدناه، مع التحقق من أن شيفرتك تُبنى وتعمل بين كل خطوة وأخرى:

1. شغّل `ng g @angular/core:standalone` واختر "Convert all components, directives and pipes to standalone"
2. شغّل `ng g @angular/core:standalone` واختر "Remove unnecessary NgModule classes"
3. شغّل `ng g @angular/core:standalone` واختر "Bootstrap the application using standalone APIs"
4. شغّل فحوصات التدقيق والتنسيق، وأصلح أي إخفاقات، ثم أودع النتيجة (commit)

## بعد الترحيل {#after-the-migration}

تهانينا، لقد حُوّل تطبيقك إلى النمط المستقل 🎉. وهذه بعض خطوات المتابعة الاختيارية التي قد ترغب في تنفيذها الآن:

- ابحث عن أي تصريحات `NgModule` متبقية وأزلها: بما أن [خطوة "Remove unnecessary NgModules"](#remove-unnecessary-ngmodules) لا تستطيع إزالة جميع الوحدات تلقائيًا، فقد تضطر إلى إزالة التصريحات المتبقية يدويًا.
- شغّل اختبارات الوحدة في المشروع وأصلح أي إخفاقات.
- شغّل أي أدوات تنسيق للشيفرة، إذا كان المشروع يستخدم التنسيق التلقائي.
- شغّل أي أدوات تدقيق في مشروعك وأصلح التحذيرات الجديدة. تدعم بعض أدوات التدقيق الخيار `--fix` الذي قد يعالج بعض تحذيراتك تلقائيًا.

## أوضاع الترحيل {#migration-modes}

للترحيل الأوضاع التالية:

1. تحويل التصريحات إلى مستقلة.
2. إزالة NgModules غير الضرورية.
3. التبديل إلى واجهة الإقلاع (bootstrapping) المستقلة.
   وينبغي أن تشغّل عمليات الترحيل هذه بالترتيب المذكور.

### تحويل التصريحات إلى مستقلة {#convert-declarations-to-standalone}

في هذا الوضع، يحوّل الترحيل جميع المكوّنات والموجّهات والأنابيب إلى مستقلة، وذلك بإزالة `standalone: false` وإضافة التبعيات (dependencies) إلى مصفوفة `imports` الخاصة بها.

HELPFUL: يتجاهل المخطط في هذه الخطوة وحدات NgModules التي تُقلع مكوّنًا، لأنها على الأرجح وحدات جذرية يستخدمها `bootstrapModule` لا `bootstrapApplication` المتوافق مع النمط المستقل. ويحوّل المخطط هذه التصريحات تلقائيًا ضمن خطوة ["التبديل إلى واجهة الإقلاع المستقلة"](#switch-to-standalone-bootstrapping-api).

**قبل:**

```typescript {header: "shared.module.ts"}
@NgModule({
  imports: [CommonModule],
  declarations: [Greeter],
  exports: [Greeter],
})
export class SharedModule {}
```

```angular-ts {header: "greeter.ts"}
@Component({
  selector: 'greeter',
  template: '<div *ngIf="showGreeting">Hello</div>',
  standalone: false,
})
export class Greeter {
  showGreeting = true;
}
```

**بعد:**

```typescript {header: "shared.module.ts"}
@NgModule({
  imports: [CommonModule, Greeter],
  exports: [Greeter],
})
export class SharedModule {}
```

```angular-ts {header: "greeter.ts"}
@Component({
  selector: 'greeter',
  template: '<div *ngIf="showGreeting">Hello</div>',
  imports: [NgIf],
})
export class Greeter {
  showGreeting = true;
}
```

### إزالة NgModules غير الضرورية {#remove-unnecessary-ngmodules}

بعد تحويل جميع التصريحات إلى مستقلة، يمكن إزالة كثير من NgModules بأمان. وتحذف هذه الخطوة تصريحات تلك الوحدات وأكبر عدد ممكن من المراجع المقابلة لها. وإذا تعذّر على الترحيل حذف مرجع تلقائيًا، فإنه يترك تعليق TODO التالي لتتمكن من حذف NgModule يدويًا:

```typescript
/* TODO(standalone-migration): clean up removed NgModule reference manually */
```

يَعدّ الترحيل الوحدة آمنة للإزالة إذا كانت:

- لا تحتوي على `declarations`.
- لا تحتوي على `providers`.
- لا تحتوي على مكوّنات `bootstrap`.
- لا تحتوي على `imports` تشير إلى رمز `ModuleWithProviders` أو إلى وحدة لا يمكن إزالتها.
- لا تحتوي على أعضاء صنف. وتُتجاهل الدوال البانية الفارغة.

**قبل:**

```typescript {header: "importer.module.ts"}
@NgModule({
  imports: [FooComponent, BarPipe],
  exports: [FooComponent, BarPipe],
})
export class ImporterModule {}
```

**بعد:**

```typescript {header: "importer.module.ts"}
// Does not exist!
```

### التبديل إلى واجهة الإقلاع المستقلة {#switch-to-standalone-bootstrapping-api}

تحوّل هذه الخطوة أي استخدامات لـ `bootstrapModule` إلى `bootstrapApplication` الجديدة القائمة على النمط المستقل. كما تزيل `standalone: false` من المكوّن الجذر وتحذف NgModule الجذرية. وإذا كانت للوحدة الجذرية أي `providers` أو `imports`، يحاول الترحيل نسخ أكبر قدر ممكن من هذا الإعداد إلى استدعاء الإقلاع الجديد.

**قبل:**

```typescript {header: "./app/app.module.ts"}
import {NgModule} from '@angular/core';
import {App} from './app';

@NgModule({
  declarations: [App],
  bootstrap: [App],
})
export class AppModule {}
```

```typescript {header: "./app/app.ts"}
@Component({
  selector: 'app',
  template: 'hello',
  standalone: false,
})
export class App {}
```

```typescript {header: "./main.ts"}
import {platformBrowser} from '@angular/platform-browser';
import {AppModule} from './app/app.module';

platformBrowser()
  .bootstrapModule(AppModule)
  .catch((e) => console.error(e));
```

**بعد:**

```typescript {header: "./app/app.module.ts"}
// Does not exist!
```

```typescript {header: "./app/app.ts"}
@Component({
  selector: 'app',
  template: 'hello',
})
export class App {}
```

```typescript {header: "./main.ts"}
import {bootstrapApplication} from '@angular/platform-browser';
import {App} from './app/app';

bootstrapApplication(App).catch((e) => console.error(e));
```

## مشكلات شائعة {#common-problems}

من المشكلات الشائعة التي قد تمنع المخطط من العمل على نحو صحيح:

- أخطاء الترجمة البرمجية - إذا كان المشروع يحوي أخطاء ترجمة، فلن يتمكن Angular من تحليله وترحيله على نحو صحيح.
- ملفات غير مضمّنة في tsconfig - يحدد المخطط الملفات المراد ترحيلها بتحليل ملفات `tsconfig.json` في مشروعك. ويستبعد أي ملفات لا يشملها tsconfig.
- شيفرة لا يمكن تحليلها ثابتًا - يستخدم المخطط التحليل الثابت لفهم شيفرتك وتحديد مواضع التغيير. وقد يتخطى الترحيل أي أصناف ذات بيانات وصفية (metadata) لا يمكن تحليلها ثابتًا وقت البناء.

## القيود {#limitations}

نظرًا إلى حجم الترحيل وتعقيده، توجد بعض الحالات التي لا يستطيع المخطط التعامل معها:

- لأن اختبارات الوحدة لا تُترجم مسبقًا (ahead-of-time أو AoT)، فقد لا تكون `imports` المضافة إلى المكوّنات في اختبارات الوحدة صحيحة تمامًا.
- يعتمد المخطط على الاستدعاءات المباشرة لواجهات Angular البرمجية. ولا يستطيع التعرّف على الأغلفة المخصصة حول واجهات Angular. فمثلًا، إذا عرّفت دالة مخصصة `customConfigureTestModule` تغلّف `TestBed.configureTestingModule`، فقد لا يُتعرَّف على المكوّنات التي تصرّح عنها.
