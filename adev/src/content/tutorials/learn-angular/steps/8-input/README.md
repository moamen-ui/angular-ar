# خصائص الـ input في الـ component

يتطلب تطوير التطبيقات أحيانًا إرسال بيانات إلى component. ويمكن استخدام هذه البيانات لتخصيص الـ component، أو ربما لإرسال معلومات من الـ component الأب (parent) إلى الـ component الابن (child).

يستخدم Angular مفهومًا يسمى `input`. وهو يشبه `props` في أطر العمل (framework) الأخرى. لإنشاء خاصية `input`، استخدم الدالة `input()`.

NOTE: تعرّف على المزيد حول [استقبال البيانات عبر خصائص (property) الـ inputs في دليل الـ inputs](/guide/components/inputs).

في هذا النشاط، ستتعلم كيفية استخدام الدالة `input()` لإرسال المعلومات إلى الـ components.

<hr>

لإنشاء خاصية `input`، أضف الدالة `input()` لتهيئة خاصية في صنف (class) الـ component:

```ts {header:"user.ts"}
class User {
  occupation = input<string>();
}
```

عندما تكون مستعدًا لتمرير قيمة عبر `input`، يمكنك ضبط القيم في الـ templates باستخدام صياغة (syntax) السمات (attribute). إليك مثالًا:

```angular-ts {header:"app.ts", highlight:[3]}
@Component({
  ...
  template: `<app-user occupation="Angular Developer"></app-user>`
})
export class App {}
```

تُرجع الدالة `input` كائنًا من النوع `InputSignal`. يمكنك قراءة قيمته باستدعاء الـ signal.

```angular-ts {header:"user.ts"}
@Component({
  ...
  template: `<p>The user's occupation is {{occupation()}}</p>`
})
```

<docs-workflow>

<docs-step title="عرّف خاصية `input()` {#define-an-input-property}">
حدّث الشيفرة في `user.ts` لتعريف خاصية `input` في `User` باسم `name` وحدّد النوع `string`. في الوقت الحالي، لا تضبط قيمة أولية واستدعِ `input()` دون وسائط (argument). تأكد من تحديث الـ template ليستدعي الخاصية `name` ويستوفي قيمتها في نهاية الجملة.
</docs-step>

<docs-step title="مرّر قيمة إلى خاصية `input` {#pass-a-value-to-the-input-property}">
حدّث الشيفرة في `app.ts` لإرسال الخاصية `name` بالقيمة `"Simran"`.
<br>

عندما تُحدَّث الشيفرة بنجاح، سيعرض التطبيق `The user's name is Simran`.
</docs-step>

</docs-workflow>

هذا رائع، لكنه لا يمثّل سوى اتجاه واحد من التواصل بين الـ components. فماذا لو أردت إرسال المعلومات والبيانات من الـ component الابن إلى الـ component الأب؟ اطّلع على الدرس التالي لتعرف ذلك.

ملاحظة أخيرة: أنت تبلي بلاءً رائعًا، فواصل 🎉
