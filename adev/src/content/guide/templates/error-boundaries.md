# حدود الأخطاء باستخدام `@boundary`

IMPORTANT: `@boundary` في مرحلة [معاينة للمطورين](reference/releases#developer-preview).

تدعم قوالب Angular حدود الأخطاء (error boundaries) لمعالجة أخطاء وقت التشغيل التي تقع أثناء العرض وكشف التغييرات (change detection) معالجةً سلسة.

تمنع حدود الأخطاء أن يؤدي إخفاق مكوّن (component) واحد إلى انهيار التطبيق بأكمله، وتوفر طريقة لعرض واجهة مستخدم احتياطية للمستخدم.

## التقاط الأخطاء باستخدام `@boundary` و`@error` {#catching-errors-with-boundary-and-error}

تغلّف كتلة `@boundary` قسمًا من قالبك. فإذا رمى أي مكوّن أو موجّه (directive) داخل هذا الحد خطأً أثناء التهيئة أو كشف التغييرات، فإن إطار العمل يلتقط الخطأ ويعرض كتلة `@error` بدلًا من ذلك.

```angular-html
@boundary {
  <app-risky-component />
} @error {
  <p>Something went wrong!</p>
}
```

## الوصول إلى كائن الخطأ {#accessing-the-error-object}

يمكنك الوصول إلى الخطأ الملتقط عبر المتغير الضمني `$error`:

```angular-html
@boundary {
  <app-risky-component />
} @error {
  <p>Error occurred: {{ $error.message }}</p>
}
```

## إعادة ضبط الحد {#resetting-the-boundary}

يمكنك محاولة إعادة عرض محتوى `@boundary` باستدعاء الدالة الضمنية `$reset` داخل كتلة `@error`. وعند استدعائها، تعيد ضبط حالة الحد وتحاول عرض المحتوى الأصلي من جديد.

```angular-html
@boundary {
  <app-flaky-component />
} @error {
  <p>Loading failed.</p>
  <button (click)="$reset()">Try again</button>
}
```

## معالجة الأخطاء المشروطة باستخدام `when` {#conditional-error-handling-with-when}

يمكنك استخدام عبارات `when` لمعالجة أنواع محددة من الأخطاء بشروط، مما يتيح لك توفير واجهات مستخدم احتياطية مختلفة. ويقيّم Angular هذا الشرط عندما يلتقط خطأً.

```angular-html
@boundary {
  <app-chart-dashboard />
} @error (let err; reset = $reset; when isRenderError(err)) {
  <p>Network issue. Check your connection.</p>
  <button (click)="reset()">Retry</button>
} @error {
  <p>An unexpected error occurred: {{ $error.message }}</p>
}
```

رتّب كتل `@error` من الأكثر تحديدًا إلى الأقل تحديدًا، لأن Angular يقيّم عبارات `when` بالترتيب ويستخدم أول عبارة قيمتها true. وتعمل كتلة `@error` الأخيرة التي ليس فيها عبارة `when` بديلًا احتياطيًا يلتقط كل ما تبقى.

## التكامل مع معالج الأخطاء العام {#global-error-handler-integration}

عندما يلتقط أحد الحدود خطأً، يظل بإمكان Angular إخطار `ErrorHandler` العام. ويمكنك تنفيذ الخطّاف (hook) الاختياري `onViewError` في `ErrorHandler` المخصص لديك لتسجيل هذه الأخطاء الملتقطة في خدمة تتبع الأخطاء التي تستخدمها.

```ts
@Injectable()
export class MyErrorHandler implements ErrorHandler {
  handleError(error: any): void {
    // Handle uncaught errors
  }

  onViewError(error: Error, details: ErrorDetails): void {
    // Handle errors caught by a @boundary
    console.warn('Caught by boundary:', details.boundary);
    myErrorTrackingService.log(error);
  }
}
```

IMPORTANT: إذا رمت كتلة `@error` نفسها خطأً، فإن الخطأ ينتشر إلى `@boundary` الخارجية التالية، وإلا فإن Angular يعامله على أنه خطأ غير معالَج في التطبيق.

## إسقاط المحتوى {#content-projection}

إذا كان مكوّنك يستخدم [إسقاط المحتوى](guide/components/content-projection) (content projection)، فإن تغليف `<ng-content>` داخل `@boundary` لا يلتقط الأخطاء الصادرة عن المحتوى المُسقَط. فهذا المحتوى ينتمي إلى العرض (view) الذي يصرّح عنه، لا إلى عرض المكوّن المستقبِل.

فمثلًا، المكوّن المغلِّف ذو القالب التالي لا يلتقط أخطاء المكوّنات المُسقَطة فيه:

```angular-html {avoid}
@boundary {
  <ng-content />
} @error {
  <p>Something went wrong!</p>
}
```

لالتقاط تلك الأخطاء، غلّف المكوّن المغلِّف ومحتواه المُسقَط داخل `@boundary` في القالب الأب:

```angular-html {prefer}
@boundary {
  <app-wrapper>
    <app-risky-component />
  </app-wrapper>
} @error {
  <p>Something went wrong!</p>
}
```

## العروض الديناميكية ومعالجة الأخطاء برمجيًا {#dynamic-views-and-programmatic-error-handling}

لا تقتصر معالجة الأخطاء على صياغة القوالب. فإذا كنت تنشئ مكوّنات أو عروضًا مضمّنة بشكل ديناميكي، يمكنك استخدام الخيار `onError` لمعالجة الأخطاء. راجع قسم [معالجة أخطاء العرض](guide/components/programmatic-rendering#handling-rendering-errors) في دليل العرض البرمجي لمزيد من المعلومات.
