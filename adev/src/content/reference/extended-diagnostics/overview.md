# التشخيصات الموسَّعة

توجد أنماط برمجية كثيرة صحيحة تقنيًا من منظور المصرِّف (compiler) أو وقت التشغيل (runtime)، لكنها قد تنطوي على تفاصيل دقيقة أو محاذير معقدة.
وقد لا تؤدي هذه الأنماط الأثر الذي يتوقعه المطور، مما يقود في كثير من الأحيان إلى أخطاء.
يتضمن مصرِّف Angular «التشخيصات الموسَّعة» (extended diagnostics) التي ترصد كثيرًا من هذه الأنماط، بهدف تحذير المطورين من المشكلات المحتملة وفرض أفضل الممارسات الشائعة داخل قاعدة الشيفرة.

## التشخيصات {#diagnostics}

يدعم Angular حاليًا التشخيصات الموسَّعة التالية:

| الرمز    | الاسم                                                                 |
| :------- | :-------------------------------------------------------------------- |
| `NG8101` | [`invalidBananaInBox`](extended-diagnostics/NG8101)                   |
| `NG8102` | [`nullishCoalescingNotNullable`](extended-diagnostics/NG8102)         |
| `NG8103` | [`missingControlFlowDirective`](extended-diagnostics/NG8103)          |
| `NG8104` | [`textAttributeNotBinding`](extended-diagnostics/NG8104)              |
| `NG8105` | [`missingNgForOfLet`](extended-diagnostics/NG8105)                    |
| `NG8106` | [`suffixNotSupported`](extended-diagnostics/NG8106)                   |
| `NG8107` | [`optionalChainNotNullable`](extended-diagnostics/NG8107)             |
| `NG8108` | [`skipHydrationNotStatic`](extended-diagnostics/NG8108)               |
| `NG8109` | [`interpolatedSignalNotInvoked`](extended-diagnostics/NG8109)         |
| `NG8111` | [`uninvokedFunctionInEventBinding`](extended-diagnostics/NG8111)      |
| `NG8112` | [`unusedLetDeclaration`](extended-diagnostics/NG8112)                 |
| `NG8113` | [`unusedStandaloneImports`](extended-diagnostics/NG8113)              |
| `NG8114` | [`unparenthesizedNullishCoalescing`](extended-diagnostics/NG8114)     |
| `NG8115` | [`uninvokedTrackFunction`](extended-diagnostics/NG8115)               |
| `NG8116` | [`missingStructuralDirective`](extended-diagnostics/NG8116)           |
| `NG8117` | [`uninvokedFunctionInTextInterpolation`](extended-diagnostics/NG8117) |
| `NG8119` | [`numericCssPropertyRequiresUnit`](extended-diagnostics/NG8119)       |
| `NG8021` | [`deferTriggerMisconfiguration`](extended-diagnostics/NG8021)         |

## الإعداد {#configuration}

التشخيصات الموسَّعة تحذيرات في الوضع الافتراضي ولا توقف الترجمة البرمجية.
ويمكن إعداد كل تشخيص على إحدى الصور التالية:

| فئة الخطأ      | الأثر                                                                                                                                                                    |
| :------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `warning`      | الافتراضي - يُصدر المصرِّف (compiler) التشخيص على شكل تحذير لكنه لا يوقف التصريف. وسينتهي المصرِّف برمز الحالة 0 حتى لو صدرت تحذيرات. |
| `error`        | يُصدر المصرِّف التشخيص على شكل خطأ ويفشل التصريف. وينتهي المصرِّف برمز حالة غير صفري إذا صدر خطأ واحد أو أكثر.           |
| `suppress`     | _لا_ يُصدر المصرِّف التشخيص إطلاقًا.                                                                                                                      |

يمكن ضبط درجة خطورة الفحص بوصفها أحد [خيارات مصرِّف Angular](reference/configs/angular-compiler-options):

```json
{
  "angularCompilerOptions": {
    "extendedDiagnostics": {
      "checks": {
        "invalidBananaInBox": "suppress"
      },
      "defaultCategory": "error"
    }
  }
}
```

يربط الحقل `checks` اسم كل تشخيص بالفئة المرتبطة به.
راجع [التشخيصات](#diagnostics) للاطلاع على القائمة الكاملة للتشخيصات الموسَّعة والاسم المستخدم لإعداد كل منها.

يُستخدم الحقل `defaultCategory` لأي تشخيص غير مذكور صراحةً ضمن `checks`.
وإذا لم يُضبط، فستُعامل هذه التشخيصات على أنها `warning`.

تصدر التشخيصات الموسَّعة عند تفعيل [`strictTemplates`](tools/cli/template-typecheck#strict-mode).
وهذا مطلوب كي يتمكن المصرِّف من فهم أنواع (type) الـ templates في Angular فهمًا أفضل وتقديم تشخيصات دقيقة ومفيدة.

## الإصدارات الدلالية {#semantic-versioning}

يعتزم فريق Angular إضافة تشخيصات موسَّعة جديدة أو تفعيلها في الإصدارات **الثانوية** من Angular (راجع [semver](https://docs.npmjs.com/about-semantic-versioning)).
وهذا يعني أن ترقية Angular قد تُظهر تحذيرات جديدة في قاعدة الشيفرة الحالية لديك.
ويتيح ذلك للفريق تقديم الميزات بسرعة أكبر وجعل التشخيصات الموسَّعة في متناول المطورين بصورة أفضل.

غير أن ضبط `"defaultCategory": "error"` سيرفع هذه التحذيرات إلى أخطاء صريحة.
وقد يتسبب ذلك في أن تؤدي ترقية إصدار ثانوي إلى ظهور أخطاء ترجمة برمجية، وهو ما قد يُعد تغييرًا كاسرًا (breaking change) لا يتوافق مع semver.
ويمكن تعطيل أي تشخيص جديد أو خفضه إلى تحذير عبر [الإعداد](#configuration) المذكور أعلاه، ولذلك ينبغي أن يكون أثر التشخيص الجديد ضئيلًا على
المشاريع التي تعامل التشخيصات الموسَّعة على أنها أخطاء في الوضع الافتراضي.
إن جعل الوضع الافتراضي هو الخطأ أداة قوية جدًا؛ لكن انتبه إلى هذا المحذور المتعلق بـ semver عند تقرير ما إذا كان `error` هو الوضع الافتراضي المناسب لمشروعك.

## التشخيصات الجديدة {#new-diagnostics}

يرحب فريق Angular دائمًا بالاقتراحات حول تشخيصات جديدة يمكن إضافتها.
وينبغي للتشخيصات الموسَّعة عمومًا أن:

- ترصد خطأً شائعًا وغير بديهي يقع فيه المطورون في الـ templates في Angular
- توضح بجلاء لماذا قد يقود هذا النمط إلى أخطاء أو سلوك غير مقصود
- تقترح حلًا واضحًا واحدًا أو أكثر
- يكون معدل الإنذارات الكاذبة فيها منخفضًا، ويفضل أن يكون صفرًا
- تنطبق على الغالبية العظمى من تطبيقات Angular (لا أن تخص مكتبة غير رسمية)
- تحسن صحة البرنامج أو أداءه (لا أسلوب الكتابة، فتلك مسؤولية الـ linter)

إذا كانت لديك فكرة لتشخيص موسَّع يستوفي هذه المعايير، ففكر في تقديم [طلب ميزة](https://github.com/angular/angular/issues/new?template=2-feature-request.yaml).
