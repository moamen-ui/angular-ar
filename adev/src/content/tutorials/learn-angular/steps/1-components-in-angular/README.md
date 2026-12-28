# المكوّنات في Angular

المكوّنات (components) هي اللبنات الأساسية لأي تطبيق Angular. ولكل مكوّن ثلاثة أجزاء:

- صنف TypeScript
- قالب HTML
- أنماط CSS

NOTE: تعرّف على المزيد حول [المكوّنات في دليل الأساسيات](/essentials/components).

في هذا النشاط، ستتعلم كيفية تحديث قالب (template) المكوّن وأنماطه.

<hr />

هذه فرصة رائعة لتبدأ مع Angular.

<docs-workflow>

<docs-step title="حدّث قالب المكوّن {#update-the-component-template}">
حدّث خاصية `template` ليصبح نصها `Hello Universe`

```ts
template: `
  Hello Universe
`,
```

عندما غيّرت قالب HTML، حُدِّثت المعاينة لتعرض رسالتك. لنتقدّم خطوة أخرى: غيّر لون النص.
</docs-step>

<docs-step title="حدّث أنماط المكوّن {#update-the-component-styles}">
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

في Angular، يمكنك استخدام كل ما يدعمه المتصفح من CSS وHTML. وإن أردت، يمكنك تخزين القالب والأنماط في ملفات منفصلة.
