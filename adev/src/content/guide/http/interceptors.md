# المعترِضات

يدعم `HttpClient` شكلًا من البرمجيات الوسيطة (middleware) يُعرف باسم _المعترِضات_ (interceptors).

TLDR: المعترِضات برمجيات وسيطة تسمح بفصل الأنماط الشائعة المتعلقة بإعادة المحاولة والتخزين المؤقت والتسجيل والمصادقة عن الطلبات الفردية.

يدعم `HttpClient` نوعين من المعترِضات: الدالّية (functional) والمعتمدة على حقن التبعيات (DI). نوصي باستخدام المعترِضات الدالّية لأن سلوكها أسهل توقعًا، خصوصًا في الإعدادات المعقدة. تستخدم أمثلتنا في هذا الدليل المعترِضات الدالّية، ونتناول [المعترِضات المعتمدة على DI](#di-based-interceptors) في قسم خاص بها في النهاية.

## المعترِضات {#interceptors}

المعترِضات عمومًا دوال يمكنك تشغيلها مع كل طلب، ولها قدرات واسعة على التأثير في محتويات الطلبات والاستجابات وفي تدفقها العام. يمكنك تثبيت عدة معترِضات تشكّل سلسلة اعتراض يعالج فيها كل معترِض الطلب أو الاستجابة قبل تمريره إلى المعترِض التالي في السلسلة.

يمكنك استخدام المعترِضات لتنفيذ مجموعة متنوعة من الأنماط الشائعة، مثل:

- إضافة ترويسات المصادقة إلى الطلبات الصادرة إلى واجهة برمجية معينة.
- إعادة محاولة الطلبات الفاشلة مع تراجع أسي (exponential backoff).
- تخزين الاستجابات مؤقتًا لمدة من الزمن، أو حتى تُبطلها عمليات التعديل.
- تخصيص تحليل الاستجابات.
- قياس أزمنة استجابة الخادم وتسجيلها.
- التحكم في عناصر واجهة المستخدم، مثل مؤشر التحميل الدوار، أثناء تنفيذ عمليات الشبكة.
- تجميع الطلبات المرسلة ضمن إطار زمني معين وإرسالها دفعةً واحدة.
- إفشال الطلبات تلقائيًا بعد موعد نهائي أو مهلة قابلة للضبط.
- استطلاع الخادم دوريًا وتحديث النتائج.

## تعريف معترِض {#defining-an-interceptor}

الشكل الأساسي للمعترِض دالة تستقبل الطلب الصادر `HttpRequest` ودالة `next` تمثل خطوة المعالجة التالية في سلسلة الاعتراض.

على سبيل المثال، يسجل المعترِض `loggingInterceptor` هذا عنوان URL للطلب الصادر باستخدام `console.log` قبل تمرير الطلب:

```ts
export function loggingInterceptor(
  req: HttpRequest<unknown>,
  next: HttpHandlerFn,
): Observable<HttpEvent<unknown>> {
  console.log(req.url);
  return next(req);
}
```

لكي يعترض هذا المعترِض الطلبات فعليًا، يجب أن تهيّئ `HttpClient` لاستخدامه.

## إعداد المعترِضات {#configuring-interceptors}

تصرّح بمجموعة المعترِضات المراد استخدامها عند إعداد `HttpClient` عبر حقن التبعيات، وذلك باستخدام الميزة `withInterceptors`:

```ts
bootstrapApplication(App, {
  providers: [provideHttpClient(withInterceptors([loggingInterceptor, cachingInterceptor]))],
});
```

تُربط المعترِضات التي تهيّئها في سلسلة بالترتيب الذي سردتها به في المزوّدات (providers). في المثال أعلاه، يعالج `loggingInterceptor` الطلب ثم يمرره إلى `cachingInterceptor`.

### اعتراض أحداث الاستجابة {#intercepting-response-events}

يمكن للمعترِض أن يحوّل تدفق `Observable` من أحداث `HttpEvent` الذي تُرجعه `next`، وذلك للوصول إلى الاستجابة أو التعامل معها. وبما أن هذا التدفق يتضمن جميع أحداث الاستجابة، فقد يلزم فحص `.type` لكل حدث لتحديد كائن الاستجابة النهائي.

```ts
export function loggingInterceptor(
  req: HttpRequest<unknown>,
  next: HttpHandlerFn,
): Observable<HttpEvent<unknown>> {
  return next(req).pipe(
    tap((event) => {
      if (event.type === HttpEventType.Response) {
        console.log(req.url, 'returned a response with status', event.status);
      }
    }),
  );
}
```

TIP: تربط المعترِضات الاستجاباتِ بطلباتها الصادرة بصورة طبيعية، لأنها تحوّل تدفق الاستجابة داخل إغلاق (closure) يلتقط كائن الطلب.

## تعديل الطلبات {#modifying-requests}

معظم جوانب نسخ `HttpRequest` و`HttpResponse` _غير قابلة للتغيير_ (immutable)، ولا يمكن للمعترِضات تعديلها مباشرةً. وبدلًا من ذلك، تُجري المعترِضات التعديلات باستنساخ هذه الكائنات باستخدام العملية `.clone()`، مع تحديد الخصائص التي يجب تعديلها في النسخة الجديدة. وقد يتضمن ذلك إجراء تحديثات غير مغيِّرة للأصل على القيمة نفسها (مثل `HttpHeaders` أو `HttpParams`).

على سبيل المثال، لإضافة ترويسة إلى طلب:

```ts
const reqWithHeader = req.clone({
  headers: req.headers.set('X-New-Header', 'new header value'),
});
```

تتيح عدم قابلية التغيير هذه لمعظم المعترِضات أن تكون ثابتة الأثر (idempotent) إذا مُرِّر كائن `HttpRequest` نفسه إلى سلسلة الاعتراض عدة مرات. وقد يحدث ذلك لعدة أسباب، منها إعادة محاولة الطلب بعد فشله.

CRITICAL: متن الطلب أو الاستجابة **غير** محمي من التعديلات العميقة. إذا كان لا بد للمعترِض من تعديل المتن، فاحرص على التعامل مع تشغيله عدة مرات على الطلب نفسه.

## حقن التبعيات في المعترِضات {#dependency-injection-in-interceptors}

تعمل المعترِضات ضمن _سياق الحقن_ (injection context) الخاص بالحاقن الذي سجّلها، ويمكنها استخدام الواجهة البرمجية [`inject`](/api/core/inject) في Angular للحصول على التبعيات.

على سبيل المثال، افترض أن تطبيقًا يحتوي على خدمة اسمها `AuthService` تنشئ رموز المصادقة (tokens) للطلبات الصادرة. يمكن للمعترِض حقن هذه الخدمة واستخدامها:

```ts
export function authInterceptor(req: HttpRequest<unknown>, next: HttpHandlerFn) {
  // Inject the current `AuthService` and use it to get an authentication token:
  const authToken = inject(AuthService).getAuthToken();

  // Clone the request to add the authentication header.
  const newReq = req.clone({
    headers: req.headers.append('X-Authentication-Token', authToken),
  });
  return next(newReq);
}
```

## البيانات الوصفية للطلب والاستجابة {#request-and-response-metadata}

كثيرًا ما يكون من المفيد تضمين معلومات في الطلب لا تُرسَل إلى الواجهة الخلفية، بل هي مخصصة للمعترِضات. تحتوي كائنات `HttpRequest` على كائن `.context` يخزن هذا النوع من البيانات الوصفية في صورة نسخة من `HttpContext`. يعمل هذا الكائن كخريطة (map) محددة الأنواع، مفاتيحها من النوع `HttpContextToken`.

لتوضيح كيفية عمل هذا النظام، لنستخدم البيانات الوصفية للتحكم في تفعيل معترِض التخزين المؤقت لطلب معين أو تعطيله.

### تعريف رموز السياق {#defining-context-tokens}

لكي تسجّل في خريطة `.context` الخاصة بطلب معين ما إذا كان على معترِض التخزين المؤقت تخزين ذلك الطلب، عرّف رمز `HttpContextToken` جديدًا ليكون مفتاحًا:

```ts
export const CACHING_ENABLED = new HttpContextToken<boolean>(() => true);
```

تنشئ الدالة المُمرَّرة القيمة الافتراضية للرمز للطلبات التي لم تعيّن له قيمة صراحةً. ويضمن استخدام دالة أن يحصل كل طلب على نسخته الخاصة إذا كانت قيمة الرمز كائنًا أو مصفوفة.

### قراءة الرمز في المعترِض {#reading-the-token-in-an-interceptor}

يمكن للمعترِض بعد ذلك قراءة الرمز، ثم اختيار تطبيق منطق التخزين المؤقت أو عدم تطبيقه بناءً على قيمته:

```ts
export function cachingInterceptor(req: HttpRequest<unknown>, next: HttpHandlerFn): Observable<HttpEvent<unknown>> {
  if (req.context.get(CACHING_ENABLED)) {
    // apply caching logic
    return ...;
  } else {
    // caching has been disabled for this request
    return next(req);
  }
}
```

### تعيين رموز السياق عند إرسال طلب {#setting-context-tokens-when-making-a-request}

عند إرسال طلب عبر الواجهة البرمجية `HttpClient`، يمكنك تقديم قيم لرموز `HttpContextToken`:

```ts
const data$ = http.get('/sensitive/data', {
  context: new HttpContext().set(CACHING_ENABLED, false),
});
```

يمكن للمعترِضات قراءة هذه القيم من `HttpContext` الخاص بالطلب.

### سياق الطلب قابل للتغيير {#the-request-context-is-mutable}

على خلاف الخصائص الأخرى لكائنات `HttpRequest`، فإن `HttpContext` المرتبط بها _قابل للتغيير_ (mutable). إذا غيّر معترِض سياق طلب تُعاد محاولته لاحقًا، فسيلاحظ المعترِض نفسه تغيير السياق عند تشغيله مرة أخرى. ويفيد هذا في تمرير الحالة بين محاولات إعادة متعددة عند الحاجة.

## الاستجابات المصطنعة {#synthetic-responses}

تكتفي معظم المعترِضات باستدعاء المعالج `next` مع تحويل الطلب أو الاستجابة، لكن هذا ليس شرطًا حتميًا. يناقش هذا القسم عدة طرق يمكن للمعترِض من خلالها تضمين سلوك أكثر تقدمًا.

لا يُشترط على المعترِضات استدعاء `next`. فيمكنها بدلًا من ذلك أن تختار إنشاء الاستجابات بآلية أخرى، كأخذها من ذاكرة مؤقتة أو إرسال الطلب عبر آلية بديلة.

يمكن إنشاء استجابة باستخدام الدالة البانية `HttpResponse`:

```ts
const resp = new HttpResponse({
  body: 'response body',
});
```

## التعامل مع معلومات إعادة التوجيه {#working-with-redirect-information}

عندما يستخدم `HttpClient` الواجهة الخلفية المبنية على fetch، تتضمن الاستجابات خاصية `redirected` تشير إلى ما إذا كانت الاستجابة ناتجة عن إعادة توجيه. تتوافق هذه الخاصية مع مواصفة واجهة Fetch البرمجية الأصلية، ويمكن أن تفيد في المعترِضات للتعامل مع حالات إعادة التوجيه.

يمكن للمعترِض الوصول إلى معلومات إعادة التوجيه والتصرف بناءً عليها:

```ts
export function redirectTrackingInterceptor(
  req: HttpRequest<unknown>,
  next: HttpHandlerFn,
): Observable<HttpEvent<unknown>> {
  return next(req).pipe(
    tap((event) => {
      if (event.type === HttpEventType.Response && event.redirected) {
        console.log('Request to', req.url, 'was redirected to', event.url);
        // Handle redirect logic - maybe update analytics, security checks, etc.
      }
    }),
  );
}
```

يمكنك أيضًا استخدام معلومات إعادة التوجيه لتنفيذ منطق شرطي في معترِضاتك:

```ts
export function authRedirectInterceptor(
  req: HttpRequest<unknown>,
  next: HttpHandlerFn,
): Observable<HttpEvent<unknown>> {
  return next(req).pipe(
    tap((event) => {
      if (event.type === HttpEventType.Response && event.redirected) {
        // Check if we were redirected to a login page
        if (event.url?.includes('/login')) {
          // Handle authentication redirect
          handleAuthRedirect();
        }
      }
    }),
  );
}
```

## التعامل مع أنواع الاستجابة {#working-with-response-types}

عندما يستخدم `HttpClient` الواجهة الخلفية المبنية على fetch، تتضمن الاستجابات خاصية `responseType` تشير إلى كيفية معالجة المتصفح للاستجابة بناءً على سياسات CORS ووضع الطلب. تتوافق هذه الخاصية مع مواصفة واجهة Fetch البرمجية الأصلية، وتوفر معلومات قيّمة لتصحيح مشكلات CORS وفهم إمكانية الوصول إلى الاستجابة.

يمكن أن تأخذ خاصية `responseType` للاستجابة القيم التالية:

- `'basic'` - استجابة من الأصل نفسه مع إمكانية الوصول إلى جميع الترويسات
- `'cors'` - استجابة عبر الأصول مع ترويسات CORS مهيأة على نحو صحيح
- `'opaque'` - استجابة عبر الأصول دون CORS، وقد تكون الترويسات والمتن محدودة
- `'opaqueredirect'` - استجابة من طلب أُعيد توجيهه في الوضع no-cors
- `'error'` - حدث خطأ في الشبكة

يمكن للمعترِض استخدام معلومات نوع الاستجابة لتصحيح مشكلات CORS ومعالجة الأخطاء:

```ts
export function responseTypeInterceptor(
  req: HttpRequest<unknown>,
  next: HttpHandlerFn,
): Observable<HttpEvent<unknown>> {
  return next(req).pipe(
    tap((event) => {
      if (event.type === HttpEventType.Response) {
        // Handle different response types appropriately
        switch (event.responseType) {
          case 'opaque':
            // Limited access to response data
            console.warn('Limited response data due to CORS policy');
            break;
          case 'cors':
          case 'basic':
            // Full access to response data
            break;
          case 'error':
            // Handle network errors
            console.error('Network error in response');
            break;
        }
      }
    }),
  );
}
```

## المعترِضات المعتمدة على DI {#di-based-interceptors}

يدعم `HttpClient` أيضًا المعترِضات المعرَّفة في صورة أصناف قابلة للحقن والمهيأة عبر نظام DI. قدرات المعترِضات المعتمدة على DI مطابقة لقدرات المعترِضات الدالّية، لكن آلية تهيئتها مختلفة.

المعترِض المعتمد على DI صنف قابل للحقن ينفّذ الواجهة `HttpInterceptor`:

```ts
@Injectable()
export class LoggingInterceptor implements HttpInterceptor {
  intercept(req: HttpRequest<any>, handler: HttpHandler): Observable<HttpEvent<any>> {
    console.log('Request URL: ' + req.url);
    return handler.handle(req);
  }
}
```

تُهيَّأ المعترِضات المعتمدة على DI عبر مزوّد متعدد (multi-provider) في حقن التبعيات:

```ts
bootstrapApplication(App, {
  providers: [
    provideHttpClient(
      // DI-based interceptors must be explicitly enabled.
      withInterceptorsFromDi(),
    ),

    {provide: HTTP_INTERCEPTORS, useClass: LoggingInterceptor, multi: true},
  ],
});
```

تعمل المعترِضات المعتمدة على DI بالترتيب الذي سُجِّلت به مزوّداتها. وفي تطبيق ذي إعداد DI واسعة وهرمية، قد يكون توقع هذا الترتيب صعبًا جدًا.
