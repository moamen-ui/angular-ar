# إرسال طلبات HTTP

يحتوي `HttpClient` على دوال (function) تقابل أفعال HTTP المختلفة المستخدمة في إرسال الطلبات (request)، سواء لتحميل البيانات أو لإجراء تعديلات على الخادم (server). تُرجع كل دالة [كائن `Observable` من RxJS](https://rxjs.dev/guide/observable)، وعند عمل subscribe فيه يُرسل الطلب ثم يُصدر النتائج عندما يستجيب الخادم.

NOTE: يمكن عمل subscribe في كائنات `Observable` التي ينشئها `HttpClient` أي عدد من المرات، وسيُرسَل طلب جديد إلى الـ backend مع كل subscription.

من خلال كائن (object) خيارات يُمرَّر إلى دالة الطلب، يمكن ضبط خصائص (property) متعددة للطلب ولنوع الاستجابة (response) المُرجَعة.

## جلب بيانات JSON {#fetching-json-data}

كثيرًا ما يتطلب جلب البيانات من الـ backend إرسال طلب (request) GET باستخدام الدالة [`HttpClient.get()`](api/common/http/HttpClient#get). تأخذ هذه الدالة وسيطين (argument): عنوان URL لنقطة النهاية من نوع سلسلة نصية (string) الذي ستجلب منه، وكائن (object) _خيارات اختياري_ لضبط الطلب.

على سبيل المثال، لجلب بيانات الإعدادات من API مفترض باستخدام الدالة `HttpClient.get()`:

```ts
http.get<Config>('/api/config').subscribe((config) => {
  // process the configuration.
});
```

لاحظ وسيط النوع الـ generic الذي يحدد أن البيانات المُرجَعة من الخادم (server) ستكون من النوع `Config`. هذا الوسيط اختياري، وإذا حذفته فسيكون نوع البيانات المُرجَعة `Object`.

TIP: عند التعامل مع بيانات غير مؤكدة البنية وقد تحتوي على قيم `undefined` أو `null`، فكّر في استخدام النوع `unknown` بدلًا من `Object` نوعًا للاستجابة (response).

CRITICAL: النوع الـ generic في دوال الطلب هو **تأكيد** (assertion) على نوع البيانات المُرجَعة من الخادم. لا يتحقق `HttpClient` من أن البيانات المُرجَعة فعليًا تطابق هذا النوع.

## جلب أنواع أخرى من البيانات {#fetching-other-types-of-data}

يفترض `HttpClient` افتراضيًا أن الخوادم ستُرجع بيانات JSON. عند التعامل مع API لا يستخدم JSON، يمكنك إخبار `HttpClient` بنوع الاستجابة (response) المتوقع عند إرسال الطلب (request). يتم ذلك باستخدام الخيار `responseType`.

| **قيمة `responseType`** | **نوع الاستجابة المُرجَعة**                                                                                                                         |
| ----------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| `'json'` (الافتراضي)    | بيانات JSON من النوع الـ generic المحدد                                                                                                                   |
| `'text'`                | بيانات نصية                                                                                                                                         |
| `'arraybuffer'`         | [`ArrayBuffer`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer) يحتوي على البايتات الخام للاستجابة           |
| `'blob'`                | نسخة من [`Blob`](https://developer.mozilla.org/docs/Web/API/Blob)                                                                        |

على سبيل المثال، يمكنك أن تطلب من `HttpClient` تنزيل البايتات الخام لصورة `.jpeg` في `ArrayBuffer`:

```ts
http.get('/images/dog.jpg', {responseType: 'arraybuffer'}).subscribe((buffer) => {
  console.log('The image is ' + buffer.byteLength + ' bytes large');
});
```

<docs-callout important title="قيمة حرفية للخيار `responseType`">
بما أن قيمة `responseType` تؤثر في النوع الذي يُرجعه `HttpClient`، يجب أن يكون نوعها حرفيًا (literal) وليس من النوع `string`.

يحدث هذا تلقائيًا إذا كان كائن (object) الخيارات المُمرَّر إلى دالة الطلب كائنًا حرفيًا، لكن إذا استخرجت خيارات الطلب إلى متغير (variable) أو دالة مساعدة، فقد تحتاج إلى تحديدها صراحةً على أنها قيمة حرفية، مثل `responseType: 'text' as const`.
</docs-callout>

## تعديل حالة الخادم {#mutating-server-state}

كثيرًا ما تتطلب الـ APIs الخاصة بالخادم (server) التي تُجري تعديلات إرسال طلبات POST بمتن طلب (request body) يحدد الحالة (state) الجديدة أو التغيير المطلوب.

تعمل الدالة [`HttpClient.post()`](api/common/http/HttpClient#post) بطريقة مشابهة لـ `get()`، وتقبل وسيطًا (argument) إضافيًا هو `body` قبل خياراته:

```ts
http.post<Config>('/api/config', newConfig).subscribe((config) => {
  console.log('Updated config:', config);
});
```

يمكن تقديم أنواع كثيرة من القيم بوصفها `body` للطلب، وسيتولى `HttpClient` إجراء الـ serialization لها وفقًا لذلك:

| **نوع `body`**                                                                                                               | **يُحوَّل إلى**                                        |
| ---------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------ |
| سلسلة نصية                                                                                                                   | نص عادي                                                |
| عدد أو قيمة منطقية أو مصفوفة أو كائن عادي                                                                                    | JSON                                                   |
| [`ArrayBuffer`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer)                      | بيانات خام من المخزن المؤقت                            |
| [`Blob`](https://developer.mozilla.org/docs/Web/API/Blob)                                                                    | بيانات خام بنوع محتوى `Blob`                           |
| [`FormData`](https://developer.mozilla.org/docs/Web/API/FormData)                                                            | بيانات بترميز `multipart/form-data`                    |
| [`HttpParams`](api/common/http/HttpParams) أو [`URLSearchParams`](https://developer.mozilla.org/docs/Web/API/URLSearchParams) | سلسلة نصية بتنسيق `application/x-www-form-urlencoded`  |

IMPORTANT: تذكّر استدعاء `.subscribe()` على كائنات `Observable` الخاصة بطلبات التعديل حتى يُرسَل الطلب فعلًا.

## تعيين معاملات URL {#setting-url-parameters}

حدد معاملات (parameter) الطلب (request) التي يجب تضمينها في عنوان URL للطلب باستخدام الخيار `params`.

تمرير كائن (object) حرفي هو أبسط طريقة لضبط معاملات URL:

```ts
http
  .get('/api/config', {
    params: {filter: 'all'},
  })
  .subscribe((config) => {
    // ...
  });
```

وبدلًا من ذلك، مرّر نسخة من `HttpParams` إذا احتجت إلى تحكم أكبر في بناء المعاملات أو إجراء الـ serialization لها.

IMPORTANT: نسخ `HttpParams` هي _immutable_ ولا يمكن تعديلها مباشرةً. وبدلًا من ذلك، تُرجع دوال التعديل مثل `append()` نسخة جديدة من `HttpParams` مطبَّقًا عليها التعديل.

```ts
const baseParams = new HttpParams().set('filter', 'all');

http
  .get('/api/config', {
    params: baseParams.set('details', 'enabled'),
  })
  .subscribe((config) => {
    // ...
  });
```

يمكنك إنشاء نسخة من `HttpParams` باستخدام `HttpParameterCodec` مخصص يحدد كيف سيرمّز `HttpClient` المعاملات في عنوان URL.

### ترميز مخصص للمعاملات {#custom-parameter-encoding}

يستخدم `HttpParams` افتراضيًا المرمِّز المدمج [`HttpUrlEncodingCodec`](api/common/http/HttpUrlEncodingCodec) لترميز مفاتيح المعاملات (parameter) وقيمها وفك ترميزها.

يمكنك تقديم تنفيذك الخاص للواجهة [`HttpParameterCodec`](api/common/http/HttpParameterCodec) لتخصيص طريقة الترميز وفك الترميز.

```ts
import {HttpClient, HttpParams, HttpParameterCodec} from '@angular/common/http';
import {inject} from '@angular/core';

export class CustomHttpParamEncoder implements HttpParameterCodec {
  encodeKey(key: string): string {
    return encodeURIComponent(key);
  }

  encodeValue(value: string): string {
    return encodeURIComponent(value);
  }

  decodeKey(key: string): string {
    return decodeURIComponent(key);
  }

  decodeValue(value: string): string {
    return decodeURIComponent(value);
  }
}

export class ApiService {
  private http = inject(HttpClient);

  search() {
    const params = new HttpParams({
      encoder: new CustomHttpParamEncoder(),
    })
      .set('email', 'dev+alerts@example.com')
      .set('q', 'a & b? c/d = e');

    return this.http.get('/api/items', {params});
  }
}
```

## تعيين ترويسات الطلب {#setting-request-headers}

حدد ترويسات الطلب (request) التي يجب تضمينها فيه باستخدام الخيار `headers`.

تمرير كائن (object) حرفي هو أبسط طريقة لضبط ترويسات الطلب:

```ts
http
  .get('/api/config', {
    headers: {
      'X-Debug-Level': 'verbose',
    },
  })
  .subscribe((config) => {
    // ...
  });
```

وبدلًا من ذلك، مرّر نسخة من `HttpHeaders` إذا احتجت إلى تحكم أكبر في بناء الترويسات.

IMPORTANT: نسخ `HttpHeaders` هي _immutable_ ولا يمكن تعديلها مباشرةً. وبدلًا من ذلك، تُرجع دوال التعديل مثل `append()` نسخة جديدة من `HttpHeaders` مطبَّقًا عليها التعديل.

```ts
const baseHeaders = new HttpHeaders().set('X-Debug-Level', 'minimal');

http
  .get<Config>('/api/config', {
    headers: baseHeaders.set('X-Debug-Level', 'verbose'),
  })
  .subscribe((config) => {
    // ...
  });
```

## التعامل مع أحداث استجابة الخادم {#interacting-with-the-server-response-events}

للتسهيل، يُرجع `HttpClient` افتراضيًا كائن `Observable` للبيانات التي يُرجعها الخادم (server)، وهي متن الاستجابة (response). وقد ترغب أحيانًا في فحص الاستجابة الفعلية، مثلًا للحصول على ترويسات استجابة محددة.

للوصول إلى الاستجابة كاملةً، اضبط الخيار `observe` على `'response'`:

```ts
http.get<Config>('/api/config', {observe: 'response'}).subscribe((res) => {
  console.log('Response status:', res.status);
  console.log('Body:', res.body);
});
```

<docs-callout important title="قيمة حرفية للخيار `observe`">
بما أن قيمة `observe` تؤثر في النوع الذي يُرجعه `HttpClient`، يجب أن يكون نوعها حرفيًا وليس من النوع `string`.

يحدث هذا تلقائيًا إذا كان كائن (object) الخيارات المُمرَّر إلى دالة الطلب كائنًا حرفيًا، لكن إذا استخرجت خيارات الطلب (request) إلى متغير (variable) أو دالة مساعدة، فقد تحتاج إلى تحديدها صراحةً على أنها قيمة حرفية، مثل `observe: 'response' as const`.
</docs-callout>

## استقبال أحداث التقدم الخام {#receiving-raw-progress-events}

إضافةً إلى متن الاستجابة (response) أو كائن (object) الاستجابة، يمكن لـ `HttpClient` أيضًا أن يُرجع stream من _الأحداث_ (event) الخام المقابلة للحظات محددة في دورة حياة (lifecycle) الطلب (request). تشمل هذه الأحداث لحظة إرسال الطلب، ولحظة وصول ترويسة الاستجابة، ولحظة اكتمال المتن. ويمكن أن تتضمن هذه الأحداث أيضًا _أحداث التقدم_ (progress events) التي تُبلِّغ عن حالة الرفع والتنزيل لمتون الطلبات أو الاستجابات الكبيرة.

أحداث التقدم معطلة افتراضيًا (لأن لها كلفة على الأداء)، لكن يمكن تفعيلها بالخيارين `reportUploadProgress` و`reportDownloadProgress`.

NOTE: الـ backend الافتراضي لـ `HttpClient` المبني على fetch لا يدعم أحداث تقدم _الرفع_، ويرمي خطأً إذا عيّنت `reportUploadProgress`. إذا كان تطبيقك يحتاج إلى أحداث تقدم الرفع، فهيّئ `HttpClient` باستخدام `withXhr()` داخل `provideHttpClient(...)`.

لمراقبة الـ stream الخاص بالأحداث، اضبط الخيار `observe` على `'events'`:

```ts
http
  .get('/api/download', {
    reportDownloadProgress: true,
    observe: 'events',
  })
  .subscribe((event) => {
    switch (event.type) {
      case HttpEventType.DownloadProgress:
        if (event.total !== undefined) {
          console.log('Downloaded ' + event.loaded + ' out of ' + event.total + ' bytes');
        } else {
          console.log('Downloaded ' + event.loaded + ' bytes');
        }
        break;
      case HttpEventType.Response:
        console.log('Finished downloading!');
        break;
    }
  });
```

قد تكون قيمة `event.total` هي `undefined` عندما لا يكون حجم متن الاستجابة معروفًا مسبقًا، كما في الاستجابة المضغوطة أو الاستجابة التي لا تحتوي على ترويسة `Content-Length`.

<docs-callout important title="قيمة حرفية للخيار `observe`">
بما أن قيمة `observe` تؤثر في النوع الذي يُرجعه `HttpClient`، يجب أن يكون نوعها حرفيًا وليس من النوع `string`.

يحدث هذا تلقائيًا إذا كان كائن الخيارات المُمرَّر إلى دالة الطلب كائنًا حرفيًا، لكن إذا استخرجت خيارات الطلب إلى متغير (variable) أو دالة مساعدة، فقد تحتاج إلى تحديدها صراحةً على أنها قيمة حرفية، مثل `observe: 'events' as const`.
</docs-callout>

لكل `HttpEvent` يُبلَّغ عنه في الـ stream الخاص بالأحداث خاصية `type` تميّز ما يمثله الحدث:

| **قيمة `type`**                  | **معنى الحدث**                                                          |
| -------------------------------- | ----------------------------------------------------------------------- |
| `HttpEventType.Sent`             | أُرسل الطلب إلى الخادم                                                  |
| `HttpEventType.UploadProgress`   | حدث `HttpUploadProgressEvent` يُبلِّغ عن تقدم رفع متن الطلب               |
| `HttpEventType.ResponseHeader`   | استُلم رأس الاستجابة، ويشمل رمز الحالة والترويسات                       |
| `HttpEventType.DownloadProgress` | حدث `HttpDownloadProgressEvent` يُبلِّغ عن تقدم تنزيل متن الاستجابة       |
| `HttpEventType.Response`         | استُلمت الاستجابة كاملةً، بما فيها متن الاستجابة                        |
| `HttpEventType.User`             | حدث مخصص من الـ interceptor الخاص بـ HTTP.                                   |

## التعامل مع فشل الطلب {#handling-request-failure}

هناك ثلاث حالات يمكن أن يفشل فيها طلب HTTP:

- أن يمنع خطأ في الشبكة أو الاتصال وصول الطلب (request) إلى خادم (server) الـ backend.
- ألا يتلقى الطلب استجابة (response) في الوقت المناسب عند تعيين خيار المهلة (timeout).
- أن يستلم الـ backend الطلب لكنه يفشل في معالجته، فيُرجع استجابة خطأ.

يلتقط `HttpClient` جميع أنواع الأخطاء المذكورة أعلاه في كائن `HttpErrorResponse` ويُرجعه عبر قناة الخطأ في `Observable`. تحمل أخطاء الشبكة وانتهاء المهلة رمز حالة `status` قيمته `0`. في حالة انتهاء المهلة يكون `error` كائن `DOMException` اسمه `TimeoutError`؛ وفي أخطاء الشبكة يكون هو الخطأ الذي ترميه `fetch` (أو [`ProgressEvent`](https://developer.mozilla.org/docs/Web/API/ProgressEvent) عند استخدام `withXhr()`). أما أخطاء الـ backend فتحمل رمز الحالة `status` الفاشل الذي أرجعه الـ backend، وتكون استجابة الخطأ هي `error`. افحص الاستجابة لتحديد سبب الخطأ والإجراء المناسب للتعامل معه.

توفر [مكتبة RxJS](https://rxjs.dev/) عدة operators يمكن أن تفيد في معالجة الأخطاء.

يمكنك استخدام الـ operator `catchError` لتحويل استجابة الخطأ إلى قيمة لواجهة المستخدم. يمكن لهذه القيمة أن تخبر الواجهة بعرض صفحة خطأ أو قيمة خطأ، وأن تلتقط سبب الخطأ عند الحاجة.

قد تتسبب أحيانًا أخطاء عابرة، مثل انقطاع الشبكة، في فشل الطلب على نحو غير متوقع، ويكفي إعادة المحاولة لينجح. يوفر RxJS عدة operators _لإعادة المحاولة_ تعيد عمل subscribe تلقائيًا في كائن `Observable` فاشل وفق شروط معينة. على سبيل المثال، يحاول الـ operator `retry()` إعادة عمل subscribe تلقائيًا عددًا محددًا من المرات.

### المهلات {#timeouts}

لتعيين مهلة لطلب (request) ما، يمكنك ضبط الخيار `timeout` على عدد من الملي ثانية مع خيارات الطلب الأخرى. إذا لم يكتمل طلب الـ backend خلال الوقت المحدد، فسيُلغى الطلب ويُصدَر خطأ.

NOTE: تنطبق المهلة على طلب HTTP المرسل إلى الـ backend نفسه فقط. وهي ليست مهلة لسلسلة معالجة الطلب بأكملها. لذلك لا يتأثر هذا الخيار بأي تأخير تسببه الـ interceptors.

```ts
http
  .get('/api/config', {
    timeout: 3000,
  })
  .subscribe({
    next: (config) => {
      console.log('Config fetched successfully:', config);
    },
    error: (err) => {
      // If the request times out, an error will have been emitted.
    },
  });
```

## خيارات fetch المتقدمة {#advanced-fetch-options}

يدعم `HttpClient` في Angular خيارات متقدمة من fetch API يمكنها تحسين الأداء وتجربة المستخدم. تتوفر هذه الخيارات عند استخدام الـ backend المبني على fetch، وهو الافتراضي.

### خيارات fetch {#fetch-options}

توفر الخيارات التالية تحكمًا دقيقًا في سلوك الطلب (request) عند استخدام الـ backend المبني على fetch.

#### اتصالات Keep-alive {#keep-alive-connections}

يسمح الخيار `keepalive` للطلب (request) بأن يستمر بعد إغلاق الصفحة التي بدأته. ويفيد هذا خصوصًا في طلبات التحليلات أو التسجيل التي يجب أن تكتمل حتى لو غادر المستخدم الصفحة.

```ts
http
  .post('/api/analytics', analyticsData, {
    keepalive: true,
  })
  .subscribe();
```

#### التحكم في الـ caching الخاص بـ HTTP {#http-caching-control}

يتحكم الخيار `cache` في طريقة تعامل الطلب (request) مع الـ cache الخاص بـ HTTP في المتصفح، ويمكنه تحسين أداء الطلبات المتكررة تحسينًا ملحوظًا.

```ts
//  Use cached response regardless of freshness
http
  .get('/api/config', {
    cache: 'force-cache',
  })
  .subscribe((config) => {
    // ...
  });

// Always fetch from network, bypass cache
http
  .get('/api/live-data', {
    cache: 'no-cache',
  })
  .subscribe((data) => {
    // ...
  });

// Use cached response only, fail if not in cache
http
  .get('/api/static-data', {
    cache: 'only-if-cached',
  })
  .subscribe((data) => {
    // ...
  });
```

#### أولوية الطلب من أجل Core Web Vitals {#request-priority-for-core-web-vitals}

يتيح لك الخيار `priority` الإشارة إلى الأهمية النسبية للطلب (request)، مما يساعد المتصفحات على تحسين تحميل الموارد للحصول على درجات أفضل في Core Web Vitals.

```ts
// High priority for critical resources
http
  .get('/api/user-profile', {
    priority: 'high',
  })
  .subscribe((profile) => {
    // ...
  });

// Low priority for non-critical resources
http
  .get('/api/recommendations', {
    priority: 'low',
  })
  .subscribe((recommendations) => {
    // ...
  });

// Auto priority (default) lets the browser decide
http
  .get('/api/settings', {
    priority: 'auto',
  })
  .subscribe((settings) => {
    // ...
  });
```

قيم `priority` المتاحة:

- `'high'`: أولوية عالية، يُحمَّل مبكرًا (مثل بيانات المستخدم الحرجة، والمحتوى الظاهر قبل التمرير)
- `'low'`: أولوية منخفضة، يُحمَّل عند توفر الموارد (مثل التحليلات، وبيانات الجلب المسبق)
- `'auto'`: يحدد المتصفح الأولوية بناءً على سياق الطلب (الافتراضي)

TIP: استخدم `priority: 'high'` للطلبات التي تؤثر في مقياس Largest Contentful Paint (LCP)، و`priority: 'low'` للطلبات التي لا تؤثر في تجربة المستخدم الأولية.

#### وضع الطلب {#request-mode}

يتحكم الخيار `mode` في طريقة تعامل الطلب (request) مع الطلبات عبر الأصول (cross-origin)، ويحدد نوع الاستجابة (response).

```ts
// Same-origin requests only
http
  .get('/api/local-data', {
    mode: 'same-origin',
  })
  .subscribe((data) => {
    // ...
  });

// CORS-enabled cross-origin requests
http
  .get('https://api.external.com/data', {
    mode: 'cors',
  })
  .subscribe((data) => {
    // ...
  });

// No-CORS mode for simple cross-origin requests
http
  .get('https://external-api.com/public-data', {
    mode: 'no-cors',
  })
  .subscribe((data) => {
    // ...
  });
```

قيم `mode` المتاحة:

- `'same-origin'`: السماح بطلبات الأصل نفسه فقط، مع فشل الطلبات عبر الأصول
- `'cors'`: السماح بالطلبات عبر الأصول باستخدام CORS (الافتراضي)
- `'no-cors'`: السماح بالطلبات البسيطة عبر الأصول دون CORS، وتكون الاستجابة معتمة (opaque)

TIP: في المتصفح، استخدم `mode: 'same-origin'` للطلبات الحساسة التي ينبغي ألا تعبر الأصول أبدًا.

IMPORTANT: أثناء SSR على Node.js، يستخدم `HttpClient` [تنفيذ Fetch المبني على Undici](https://nodejs.org/api/globals.html#fetch) في Node.js. [لا يفرض Undici فحوصات CORS الخاصة بالمتصفح](https://undici.nodejs.org/#cors)، لذا فإن `mode: 'same-origin'` لا يقيّد الطلبات من جهة الخادم (server). تحقق من عناوين URL التي يؤثر فيها المستخدم بمقارنتها بقائمة المسموح بها.

#### معالجة إعادة التوجيه {#redirect-handling}

يحدد الخيار `redirect` كيفية التعامل مع استجابات (response) إعادة التوجيه من الخادم (server).

```ts
// Follow redirects automatically (default behavior)
http
  .get('/api/resource', {
    redirect: 'follow',
  })
  .subscribe((data) => {
    // ...
  });

// Prevent automatic redirects
http
  .get('/api/resource', {
    redirect: 'manual',
  })
  .subscribe((response) => {
    // Handle redirect manually
  });

// Treat redirects as errors
http
  .get('/api/resource', {
    redirect: 'error',
  })
  .subscribe({
    next: (data) => {
      // Success response
    },
    error: (err) => {
      // Redirect responses will trigger this error handler
    },
  });
```

قيم `redirect` المتاحة:

- `'follow'`: اتباع عمليات إعادة التوجيه تلقائيًا (الافتراضي)
- `'error'`: معاملة عمليات إعادة التوجيه على أنها أخطاء
- `'manual'`: عدم اتباع عمليات إعادة التوجيه تلقائيًا، وإرجاع استجابة إعادة التوجيه

TIP: استخدم `redirect: 'manual'` عندما تحتاج إلى معالجة عمليات إعادة التوجيه بمنطق مخصص.

#### معالجة بيانات الاعتماد {#credentials-handling}

يتحكم الخيار `credentials` في إرسال ملفات تعريف الارتباط (cookies) وترويسات التفويض وبيانات الاعتماد الأخرى مع الطلبات (request) عبر الأصول. وهذا مهم خصوصًا في سيناريوهات المصادقة.

```ts
// Include credentials for cross-origin requests
http
  .get('https://api.example.com/protected-data', {
    credentials: 'include',
  })
  .subscribe((data) => {
    // ...
  });

// Never send credentials (default for cross-origin)
http
  .get('https://api.example.com/public-data', {
    credentials: 'omit',
  })
  .subscribe((data) => {
    // ...
  });

// Send credentials only for same-origin requests
http
  .get('/api/user-data', {
    credentials: 'same-origin',
  })
  .subscribe((data) => {
    // ...
  });

// withCredentials overrides credentials setting
http
  .get('https://api.example.com/data', {
    credentials: 'omit', // This will be ignored
    withCredentials: true, // This forces credentials: 'include'
  })
  .subscribe((data) => {
    // Request will include credentials despite credentials: 'omit'
  });

// Legacy approach (still supported)
http
  .get('https://api.example.com/data', {
    withCredentials: true,
  })
  .subscribe((data) => {
    // Equivalent to credentials: 'include'
  });
```

IMPORTANT: للخيار `withCredentials` أولوية على الخيار `credentials`. إذا حُدِّد كلاهما، فإن `withCredentials: true` يؤدي دائمًا إلى `credentials: 'include'`، بصرف النظر عن قيمة `credentials` الصريحة.

قيم `credentials` المتاحة:

- `'omit'`: عدم إرسال بيانات الاعتماد أبدًا
- `'same-origin'`: إرسال بيانات الاعتماد مع طلبات الأصل نفسه فقط (الافتراضي)
- `'include'`: إرسال بيانات الاعتماد دائمًا، حتى مع الطلبات عبر الأصول

TIP: استخدم `credentials: 'include'` عندما تحتاج إلى إرسال ملفات تعريف ارتباط أو ترويسات المصادقة إلى نطاق مختلف يدعم CORS. تجنّب الجمع بين الخيارين `credentials` و`withCredentials` منعًا للالتباس.

IMPORTANT: أثناء SSR على Node.js، لا يمرّر `credentials: 'include'` تلقائيًا ملفات تعريف الارتباط من طلب المتصفح الوارد. ولا يزيل الخيار `credentials` ترويستي `Cookie` أو `Authorization` اللتين تضيفهما صراحةً. [يسمح Undici ببعض الترويسات التي تحظرها المتصفحات](https://undici.nodejs.org/#forbidden-and-safelisted-header-names)، لذا لا تمرّر ترويسات بيانات الاعتماد إلا إلى الأصول الموثوقة.

#### المُحيل {#referrer}

يتيح لك الخيار `referrer` التحكم في معلومات المُحيل (referrer) المرسلة مع الطلب (request). وهذا مهم لاعتبارات الخصوصية والأمان.

```ts
// Send a specific referrer URL
http
  .get('/api/data', {
    referrer: 'https://example.com/page',
  })
  .subscribe((data) => {
    // ...
  });

// Use the current page as referrer (default behavior)
http
  .get('/api/analytics', {
    referrer: 'about:client',
  })
  .subscribe((data) => {
    // ...
  });
```

يقبل الخيار `referrer`:

- سلسلة نصية (string) لعنوان URL صالح: تعيّن عنوان URL المحدد للمُحيل المراد إرساله
- سلسلة نصية فارغة `''`: لا ترسل أي معلومات عن المُحيل
- `'about:client'`: يستخدم المُحيل الافتراضي (عنوان URL للصفحة الحالية)

TIP: استخدم `referrer: ''` للطلبات الحساسة التي لا تريد فيها تسريب عنوان URL للصفحة المُحيلة.

#### سياسة المُحيل {#referrer-policy}

يتحكم الخيار `referrerPolicy` في مقدار معلومات المُحيل (أي عنوان URL للصفحة التي ترسل الطلب) المرسلة مع طلب (request) HTTP. يؤثر هذا الإعداد في الخصوصية والتحليلات معًا، ويتيح لك الموازنة بين ظهور البيانات واعتبارات الأمان.

```ts
// Send no referrer information regardless of the current page
http
  .get('/api/data', {
    referrerPolicy: 'no-referrer',
  })
  .subscribe();

// Send origin only (e.g. https://example.com)
http
  .get('/api/analytics', {
    referrerPolicy: 'origin',
  })
  .subscribe();
```

يقبل الخيار `referrerPolicy`:

- `'no-referrer'` لا تُرسَل ترويسة `Referer` أبدًا.
- `'no-referrer-when-downgrade'` يرسل المُحيل مع طلبات الأصل نفسه والطلبات الآمنة (HTTPS→HTTPS)، لكنه يحذفه عند الانتقال من أصل آمن إلى أصل أقل أمانًا (HTTPS→HTTP).
- `'origin'` يرسل أصل المُحيل فقط (المخطط والمضيف والمنفذ)، دون معلومات المسار والاستعلام.
- `'origin-when-cross-origin'` يرسل عنوان URL كاملًا مع طلبات الأصل نفسه، والأصل فقط مع الطلبات عبر الأصول.
- `'same-origin'` يرسل عنوان URL كاملًا مع طلبات الأصل نفسه، ولا يرسل أي مُحيل مع الطلبات عبر الأصول.
- `'strict-origin'` يرسل الأصل فقط، وبشرط ألا ينخفض مستوى أمان البروتوكول (مثل HTTPS→HTTPS). ويحذف المُحيل عند انخفاضه.
- `'strict-origin-when-cross-origin'` سلوك المتصفح الافتراضي. يرسل عنوان URL كاملًا مع طلبات الأصل نفسه، والأصل فقط مع الطلبات عبر الأصول عندما لا ينخفض مستوى الأمان، ويحذف المُحيل عند انخفاضه.
- `'unsafe-url'` يرسل دائمًا عنوان URL كاملًا (بما فيه المسار والاستعلام). قد يكشف هذا بيانات حساسة، ويجب استخدامه بحذر.

TIP: فضّل القيم المتحفظة مثل `'no-referrer'` أو `'origin'` أو `'strict-origin-when-cross-origin'` في الطلبات الحساسة للخصوصية.

#### السلامة {#integrity}

يتيح لك الخيار `integrity` التحقق من أن الاستجابة (response) لم يُعبث بها، وذلك بتقديم تجزئة تشفيرية (hash) للمحتوى المتوقع. ويفيد هذا خصوصًا عند تحميل السكربتات أو الموارد الأخرى من شبكات توصيل المحتوى (CDN).

```ts
// Verify response integrity with SHA-256 hash
http
  .get('/api/script.js', {
    integrity: 'sha256-ABC123...',
    responseType: 'text',
  })
  .subscribe((script) => {
    // Script content is verified against the hash
  });
```

IMPORTANT: يتطلب الخيار `integrity` تطابقًا تامًا بين محتوى الاستجابة والتجزئة المقدمة. إذا لم يتطابق المحتوى، فسيفشل الطلب (request) بخطأ شبكة.

CRITICAL: أثناء SSR، يقرأ تنفيذ Fetch متن الاستجابة كاملًا للتحقق من `integrity` قبل إرجاع الاستجابة، كما يقتضي [معيار Fetch](https://fetch.spec.whatwg.org/#concept-main-fetch). يطبّق Angular الحد [`maxResponseBodySize`](/guide/ssr#configuring-the-response-body-size-limit) فقط بعد أن يُرجع Fetch استجابة، لذا لا يقيّد هذا الحد البيانات المخزنة مؤقتًا أثناء التحقق من السلامة.

TIP: استخدم سلامة الموارد الفرعية (subresource integrity) عند تحميل موارد حرجة من مصادر خارجية للتأكد من أنها لم تُعدَّل. أنشئ التجزئات باستخدام أدوات مثل `openssl`.

## كائنات `Observable` في HTTP {#http-observables}

تنشئ كل دالة طلب (request) في `HttpClient` كائن `Observable` لنوع الاستجابة (response) المطلوب وتُرجعه. ومن المهم فهم طريقة عمل هذه الكائنات عند استخدام `HttpClient`.

ينتج `HttpClient` ما يسميه RxJS كائنات `Observable` "باردة" (cold)، أي أنه لا يحدث أي طلب فعلي حتى تعمل subscribe في كائن `Observable`. عندئذ فقط يُرسَل الطلب فعلًا إلى الخادم (server). وعمل subscribe في كائن `Observable` نفسه عدة مرات يؤدي إلى إرسال عدة طلبات إلى الـ backend. وكل subscription مستقل عن غيره.

TIP: يمكنك اعتبار كائنات `Observable` الخاصة بـ `HttpClient` _مخططات أولية_ لطلبات الخادم الفعلية.

بعد عمل subscribe، يؤدي عمل unsubscribe إلى إلغاء الطلب الجاري. وهذا مفيد جدًا إذا كنت تعمل subscribe في `Observable` عبر الـ pipe `async`، لأنه سيلغي الطلب تلقائيًا إذا غادر المستخدم الصفحة الحالية. وإضافةً إلى ذلك، إذا استخدمت `Observable` مع أحد معاملات الدمج في RxJS مثل `switchMap`، فإن هذا الإلغاء سيتخلص من أي طلبات قديمة.

بعد وصول الاستجابة، تكتمل عادةً كائنات `Observable` الصادرة عن `HttpClient` (مع أن الـ interceptors قد تؤثر في ذلك).

وبسبب الاكتمال التلقائي، لا يوجد عادةً خطر تسرب للذاكرة إذا لم تُنظَّف الـ subscriptions الخاصة بـ `HttpClient`. ولكن، كما هو الحال مع أي عملية غير متزامنة، نوصي بشدة بتنظيف الـ subscriptions عند تدمير الـ component الذي يستخدمها، وإلا فقد يعمل الـ callback الخاص بالـ subscription ويواجه أخطاء عند محاولته التعامل مع الـ component المدمَّر.

TIP: استخدام الـ pipe `async` أو العملية `toSignal` لعمل subscribe في كائنات `Observable` يضمن التخلص من الـ subscriptions على نحو صحيح.

IMPORTANT: عند تدمير الـ injector الذي يوفّر `HttpClient` (مع استخدام الـ backend الافتراضي المبني على fetch)، كأن يُلغى طلب SSR أو يُدمَّر `EnvironmentInjector` فرعي، يلغي Angular الطلبات الجارية دون إصدار `complete` أو `error`. إذا كنت تنتظر طلبًا باستخدام `await` مع `firstValueFrom` أو `lastValueFrom`، فسيبقى الـ `Promise` المُرجَع دون تسوية، ولن تُنفَّذ أي كتلة `finally` تالية. لتجنب تسريب موارد خارجية مثل الأقفال أو الاتصالات، سجّل عملية التنظيف باستخدام [`DestroyRef.onDestroy()`](api/core/DestroyRef#onDestroy)، أو مرّر [`takeUntilDestroyed()`](ecosystem/rxjs-interop/take-until-destroyed) عبر `pipe` قبل تحويل `Observable` إلى `Promise`.

## أفضل الممارسات {#best-practices}

مع أنه يمكن حقن `HttpClient` واستخدامه مباشرةً من الـ components، فإننا نوصي عمومًا بإنشاء services قابلة لإعادة الاستخدام والحقن تعزل منطق الوصول إلى البيانات وتغلّفه. على سبيل المثال، يغلّف الـ service `UserService` هذا منطق طلب (request) بيانات مستخدم بواسطة معرّفه (id):

```ts
@Service()
export class UserService {
  private http = inject(HttpClient);

  getUser(id: string): Observable<User> {
    return this.http.get<User>(`/api/user/${id}`);
  }
}
```

داخل الـ component، يمكنك الجمع بين `@if` والـ pipe `async` لعرض واجهة المستخدم الخاصة بالبيانات فقط بعد انتهاء تحميلها:

```angular-ts
import {AsyncPipe} from '@angular/common';
import {Component, input, inject, effect} from '@angular/core';
import {Observable} from 'rxjs';

@Component({
  imports: [AsyncPipe],
  template: `
    @if (user$ | async; as user) {
      <p>Name: {{ user.name }}</p>
      <p>Biography: {{ user.biography }}</p>
    }
  `,
})
export class UserProfile {
  userId = input.required<string>();
  user$!: Observable<User>;

  private userService = inject(UserService);

  constructor() {
    effect(() => {
      this.user$ = this.userService.getUser(this.userId());
    });
  }
}
```
