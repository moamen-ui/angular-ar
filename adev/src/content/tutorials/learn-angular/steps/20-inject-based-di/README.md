# حقن التبعيات المعتمد على inject

إنشاء خدمة (service) قابلة للحقن هو الجزء الأول من نظام حقن التبعيات (dependency injection أو DI) في Angular. فكيف تحقن خدمة في مكوّن (component)؟ لدى Angular دالة ملائمة اسمها `inject()` يمكن استخدامها في السياق المناسب.

NOTE: سياقات الحقن خارج نطاق هذا البرنامج التعليمي، لكن يمكنك معرفة المزيد في [دليل أساسيات حقن التبعيات (DI)](/essentials/dependency-injection) و[دليل سياق DI](guide/di/dependency-injection-context).

في هذا النشاط، ستتعلم كيف تحقن خدمة وتستخدمها في مكوّن.

<hr>

كثيرًا ما يكون من المفيد تهيئة خصائص الصنف (class) بقيم يوفّرها نظام حقن التبعيات. إليك مثالًا:

```ts {highlight:[3]}
@Component({...})
class PetCareDashboard {
  petRosterService = inject(PetRosterService);
}
```

<docs-workflow>

<docs-step title="احقن `CarService` {#inject-the-carservice}">

في `app.ts`، استخدم الدالة `inject()` لحقن `CarService` وأسندها إلى خاصية اسمها `carService`

NOTE: لاحظ الفرق بين الخاصية `carService` والصنف `CarService`.

</docs-step>

<docs-step title="استخدم نسخة `carService` {#use-the-carservice-instance}">

أعطاك استدعاء `inject(CarService)` نسخة (instance) من `CarService` يمكنك استخدامها في تطبيقك، وهي مخزَّنة في الخاصية `carService`.

هيّئ الخاصية `display` بالتنفيذ التالي:

```ts
display = this.carService.getCars().join(' ⭐️ ');
```

</docs-step>

<docs-step title="حدّث قالب `App` {#update-the-app-template}">

حدّث قالب (template) المكوّن في `app.ts` بالشيفرة التالية:

```ts
template: `<p>Car Listing: {{ display }}</p>`,
```

</docs-step>

</docs-workflow>

لقد حقنت للتوّ أول خدمة لك في مكوّن، مجهود رائع.
