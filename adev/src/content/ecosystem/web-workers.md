# المعالجة في الخلفية باستخدام عمّال الويب

تتيح لك [عمّال الويب](https://developer.mozilla.org/docs/Web/API/Web_Workers_API) (web workers) تنفيذ عمليات حسابية كثيفة على المعالج في خيط خلفي، مما يحرر الخيط الرئيسي لتحديث واجهة المستخدم.
يمكن للتطبيقات التي تجري كثيرًا من العمليات الحسابية، مثل إنشاء رسومات التصميم بمساعدة الحاسوب \(CAD\) أو إجراء حسابات هندسية ثقيلة، أن تستخدم عمّال الويب لتحسين الأداء.

HELPFUL: لا يدعم Angular CLI تشغيل نفسه داخل عامل ويب.

## إضافة عامل ويب {#adding-a-web-worker}

لإضافة عامل ويب إلى مشروع موجود، استخدم أمر `ng generate` في Angular CLI.

```shell
ng generate web-worker <location>
```

يمكنك إضافة عامل ويب في أي مكان في تطبيقك.
فمثلًا، لإضافة عامل ويب إلى المكوّن (component) الجذر، `src/app/app.ts`، نفّذ الأمر التالي.

```shell
ng generate web-worker app
```

ينفّذ الأمر الإجراءات التالية.

1. يهيّئ مشروعك لاستخدام عمّال الويب، إن لم يكن مهيأً بالفعل.
1. يضيف الشيفرة الأولية التالية إلى `src/app/app.worker.ts` لاستقبال الرسائل.

   ```ts {header:"src/app/app.worker.ts"}
   addEventListener('message', ({data}) => {
     const response = `worker response to ${data}`;
     postMessage(response);
   });
   ```

1. يضيف الشيفرة الأولية التالية إلى `src/app/app.ts` لاستخدام العامل.

   ```ts {header:"src/app/app.ts"}
   if (typeof Worker !== 'undefined') {
     // Create a new
     const worker = new Worker(new URL('./app.worker', import.meta.url));
     worker.onmessage = ({data}) => {
       console.log(`page got message: ${data}`);
     };
     worker.postMessage('hello');
   } else {
     // Web workers are not supported in this environment.
     // You should add a fallback so that your program still executes correctly.
   }
   ```

بعد إنشاء هذه الشيفرة الأولية، عليك إعادة هيكلة شيفرتك لاستخدام عامل الويب بإرسال الرسائل إليه واستقبالها منه.

IMPORTANT: لا تدعم بعض البيئات أو المنصات عمّال الويب، مثل `@angular/platform-server` المستخدمة في [العرض من جهة الخادم](guide/ssr).

ولضمان عمل تطبيقك في هذه البيئات، يجب أن توفر آلية بديلة لإجراء العمليات الحسابية التي كان العامل سيجريها لولا ذلك.
