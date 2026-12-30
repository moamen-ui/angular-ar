# الـ components في Angular

الـ components هي اللبنات الأساسية لأي تطبيق Angular. ولكل component ثلاثة أجزاء:

- صنف (class) TypeScript
- HTML template
- أنماط CSS

NOTE: تعرّف على المزيد حول [الـ components في دليل الأساسيات](/essentials/components).

في هذا النشاط، ستتعلم كيفية تحديث الـ template الخاص بالـ component وأنماطه.

<hr />

هذه فرصة رائعة لتبدأ مع Angular.

<docs-workflow>

<docs-step title="حدّث الـ template الخاص بالـ component {#update-the-component-template}">
حدّث خاصية `template` ليصبح نصها `Hello Universe`

```ts
template: `
  Hello Universe
`,
```

عندما غيّرت الـ HTML template، حُدِّثت المعاينة لتعرض رسالتك. لنتقدّم خطوة أخرى: غيّر لون النص.
</docs-step>

<docs-step title="حدّث أنماط الـ component {#update-the-component-styles}">
حدّث قيمة الأنماط وغيّر خاصية `color` من `blue` إلى `#a144eb`.

```ts
styles: `
  :host {
    color: #a144eb;
  }
`,
```

عندما تتحقق من المعاينة، ستجد أن لون النص قد تغيّر.
</docs-step>

</docs-workflow>

في Angular، يمكنك استخدام كل ما يدعمه المتصفح من CSS وHTML. وإن أردت، يمكنك تخزين الـ template والأنماط في ملفات منفصلة.
