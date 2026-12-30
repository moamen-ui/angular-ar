# جلب البيانات التفاعلي باستخدام `httpResource`

`httpResource` هو wrapper تفاعلي (reactive) حول `HttpClient` يقدّم لك حالة الطلب (request) والاستجابة (response) على هيئة signals. وبذلك يمكنك استخدام هذه الـ signals مع `computed` أو `effect` أو `linkedSignal` أو أي API تفاعلي آخر. ولأنه مبني فوق `HttpClient`، فإن `httpResource` يدعم جميع الميزات نفسها، مثل الـ interceptors.

لمعرفة المزيد عن نمط `resource` في Angular، راجع [التفاعلية غير المتزامنة باستخدام `resource`](/guide/signals/resource).

## استخدام `httpResource` {#using-httpresource}

TIP: يستخدم `httpResource` نسخة `HttpClient` المتاحة عمومًا. لا تستخدم `provideHttpClient(...)` إلا عندما تحتاج إلى إعداد ميزات HTTP، مثل الـ interceptors أو خيارات XSRF. راجع [إعداد HttpClient](/guide/http/setup) للاطلاع على التفاصيل.

يمكنك تعريف HTTP resource بإرجاع عنوان url:

```ts
userId = input.required<string>();

user = httpResource(() => `/api/user/${userId()}`); // A reactive function as argument
```

`httpResource` تفاعلي (reactive)، أي أنه كلما تغيرت إحدى الـ signals التي يعتمد عليها (مثل `userId`)، يرسل الـ resource طلب (request) http جديدًا.
وإذا كان هناك طلب معلّق بالفعل، يلغي الـ resource الطلب القائم قبل إرسال طلب جديد.

HELPFUL: يختلف `httpResource` عن `HttpClient` في أنه يبدأ الطلب بأسلوب _eager_. أما `HttpClient` فلا يبدأ الطلبات إلا عند عمل subscribe في الـ `Observable` المُرجَع.

وللطلبات الأكثر تقدمًا، يمكنك تعريف كائن (object) طلب مشابه للطلب الذي يقبله `HttpClient`.
يجب أن تُبنى كل خاصية (property) تريدها تفاعلية في كائن الطلب على signal.

```ts
user = httpResource(() => ({
  url: `/api/user/${userId()}`,
  method: 'GET',
  headers: {
    'X-Special': 'true',
  },
  params: {
    'fast': 'yes',
  },
  reportProgress: true,
  transferCache: true,
  keepalive: true,
  mode: 'cors',
  redirect: 'error',
  priority: 'high',
  cache: 'force-cache',
  credentials: 'include',
  referrer: '',
  integrity: 'sha384-oqVuAfXRKap7fdgcCY5uykM6+R9GhEXAMPLEKEY=',
  referrerPolicy: 'no-referrer',
}));
```

TIP: تجنب استخدام `httpResource` في _عمليات التعديل_ (mutations) مثل `POST` أو `PUT`. ويُفضَّل بدلًا من ذلك استخدام الـ APIs الأساسية في `HttpClient` مباشرةً.

يمكن استخدام signals الخاصة بالـ `httpResource` في الـ template للتحكم في العناصر (element) التي ينبغي عرضها.

```angular-html
@if (user.hasValue()) {
  <user-details [user]="user.value()" />
} @else if (user.error()) {
  <div>Could not load user information</div>
} @else if (user.isLoading()) {
  <div>Loading user info...</div>
}
```

HELPFUL: تؤدي قراءة الـ signal `value` في `resource` وهو في حالة (state) خطأ إلى رمي خطأ وقت التشغيل (runtime). يُنصح بحماية قراءات `value` باستخدام `hasValue()`.

### أنواع الاستجابة {#response-types}

افتراضيًا، يُرجع `httpResource` الاستجابة (response) ويحللها على أنها JSON. لكن يمكنك تحديد نوع إرجاع بديل باستخدام دوال (function) إضافية في `httpResource`:

```ts
httpResource.text(() => ({ … })); // returns a string in value()

httpResource.blob(() => ({ … })); // returns a Blob object in value()

httpResource.arrayBuffer(() => ({ … })); // returns an ArrayBuffer in value()
```

### تتبع تقدم التنزيل {#tracking-download-progress}

عيّن `reportProgress: true` في كائن (object) الطلب (request) لتتبع تقدم تنزيل الاستجابة (response). يتوفر أحدث `HttpProgressEvent` عبر الـ signal `progress` في الـ resource:

```ts
file = httpResource.blob(() => ({
  url: `/api/files/${fileId()}`,
  reportProgress: true,
}));

downloaded = computed(() => this.file.progress()?.loaded ?? 0);
```

NOTE: على خلاف `HttpClient`، حيث أصبح `reportProgress` مهملًا (deprecated) وحلّ محله `reportUploadProgress` و`reportDownloadProgress`، يحتفظ `httpResource` بالخيار الوحيد `reportProgress`. وهو لا يفعّل إلا أحداث (event) تقدم التنزيل.

## تحليل الاستجابة والتحقق منها {#response-parsing-and-validation}

عند جلب البيانات، قد ترغب في التحقق (validation) من الاستجابات (response) وفق schema محدد مسبقًا، وغالبًا باستخدام مكتبات شائعة مفتوحة المصدر مثل [Zod](https://zod.dev) أو [Valibot](https://valibot.dev). يمكنك دمج مكتبات تحقق كهذه مع `httpResource` بتحديد الخيار `parse`. ويحدد نوع الإرجاع للدالة `parse` نوع `value` الخاصة بالـ resource.

يستخدم المثال التالي Zod لتحليل الاستجابة القادمة من [StarWars API](https://swapi.info/) والتحقق منها. وعندئذ يكون نوع الـ resource مطابقًا لنوع ناتج التحليل في Zod.

```ts
const starWarsPersonSchema = z.object({
  name: z.string(),
  height: z.number({coerce: true}),
  edited: z.string().datetime(),
  films: z.array(z.string()),
});

export class CharacterViewer {
  id = signal(1);

  swPersonResource = httpResource(() => `https://swapi.info/api/people/${this.id()}`, {
    parse: starWarsPersonSchema.parse,
  });
}
```

## اختبار httpResource {#testing-an-httpresource}

لأن `httpResource` هو wrapper حول `HttpClient`، يمكنك اختبار `httpResource` باستخدام الـ APIs نفسها المستخدمة مع `HttpClient` تمامًا. راجع [اختبار HttpClient](/guide/http/testing) للاطلاع على التفاصيل.

يوضح المثال التالي اختبار وحدة لشيفرة تستخدم `httpResource`.

```ts
TestBed.configureTestingModule({
  providers: [provideHttpClientTesting()],
});

const id = signal(0);
const mockBackend = TestBed.inject(HttpTestingController);
const response = httpResource(() => `/data/${id()}`, {injector: TestBed.inject(Injector)});
TestBed.tick(); // Triggers the effect
const firstRequest = mockBackend.expectOne('/data/0');
firstRequest.flush(0);

// Ensures the values are propagated to the httpResource
await TestBed.inject(ApplicationRef).whenStable();

expect(response.value()).toEqual(0);
```
