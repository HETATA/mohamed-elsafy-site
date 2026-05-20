let currentLang = "ar";

const translations = {
  en: {
    langBtn: "العربية",
    badge: "🏭 Smart Factory Web System",
    mainTitle: "Production Planning & Line Balancing System",
    mainDesc: "A professional web system that solves the required case study: Process Chart, Gantt Chart, Operation Plan, Line Balancing, Bottleneck Analysis, and Final Conclusion.",
    aboutTitle: "Project Information",
    aboutSubtitle: "Smart Production Planning & Line Balancing System",
    studentNameLabel: "Prepared by",
    studentName: "Eng. Mohamed El Safy Mohamed El Qazzaz",
    supervisorLabel: "Supervisor",
    supervisorName: "Dr. Hanan Qouta",
    aboutText: "This web system is designed to support production planning inside factories by analyzing process data, drawing process charts, creating Gantt charts, predicting risk, detecting bottlenecks, and providing line balancing recommendations. The system allows the user to change the input data and instantly regenerate the analysis, charts, and final report.",
    requiredMonth: "Required units / month",
    actualMonth: "Actual production / month",
    efficiencyText: "Production efficiency",
    statusText: "Current production status",
    dashboardShortcutTitle: "Dashboard",
    dashboardShortcutDesc: "Open quick performance summary",
    sourcePurchased: "Purchased",
    sourceCompany: "Company",
    sourceInventory: "Inventory",
    tabDashboard: "Dashboard",
    tabData: "Input Data",
    tabProcess: "Process Chart",
    tabFlow: "Flow Chart",
    tabLOB: "LOB Chart",
    tabGantt: "Gantt Chart",
    tabPlan: "Operation Plan",
    tabBalance: "Line Balancing",
    tabRisk: "Risk Prediction",
    tabReport: "Final Report",
    dashTitle: "Production Dashboard",
    dashDesc: "Quick summary of the production case and current performance.",
    generateBtn: "Generate Analysis",
    monthlyDemand: "Monthly Demand",
    unitsMonth: "units / month",
    actualProduction: "Actual Production",
    productionGap: "Production Gap",
    shortageMonth: "units shortage / month",
    efficiency: "Efficiency",
    actualRequired: "actual ÷ required",
    achievement: "Production Achievement",
    inputTitle: "Input Data",
    inputDesc: "Change the product data and principal events. All charts will update automatically.",
    updateBtn: "Update Results",
    productTemplate: "Product Template",
    productName: "Product Name",
    templateProductA: "Product A",
    templatePlasticBags: "Plastic Bags",
    templatePaperBags: "Paper Bags",
    templateCartonBox: "Carton Box",
    templateWaterBottle: "Water Bottle",
    templateCustom: "Custom / Manual Input",
    templateHint: "Choose a ready product template to fill the operations automatically, or choose Custom / Manual Input and enter your own data.",
    requiredUnits: "Required Units / Month",
    actualUnits: "Actual Production / Month",
    workingDays: "Working Days / Month",
    studyPeriod: "Study Period / Months",
    addOperationTitle: "Add New Operation",
    partStage: "Part / Stage",
    principalEvent: "Principal Event",
    source: "Source",
    leadTime: "Lead Time",
    volume: "Volume",
    addOperationBtn: "+ Add Operation",
    action: "Action",
    processTitle: "1. Process Chart",
    processDesc: "Visual sequence of principal events grouped by product parts and final assembly.",
    processMapText: "<strong>Process Map:</strong> Part I, Part II, and Part III are prepared first. Then the assembly operations start, and finally the finished product is shipped.",
    ganttTitle: "2. Gantt Chart",
    ganttDesc: "Time-based chart showing lead time differences between operations.",
    planTitle: "3. Plan Operation",
    planDesc: "Required production rate, actual production rate, shortage, and improvement target.",
    rateAnalysis: "Production Rate Analysis",
    recommendedPlan: "Recommended Operation Plan",
    balanceTitle: "4. Line Balancing & Conclusion",
    balanceDesc: "Detect bottlenecks and evaluate whether the production line is balanced.",
    bottleneckAnalysis: "Bottleneck Analysis",
    operation: "Operation",
    status: "Status",
    finalConclusion: "Final Conclusion",
    reportTitle: "Final Report",
    reportDesc: "Ready report that can be printed or saved as PDF from the browser.",
    riskRatio: "Safety Ratio",
    flowTitle: "Flow Chart",
    flowDesc: "Automatic flow chart based on the entered operations and stages.",
    flowNote: "The flow chart takes the entered operations, groups them by stage, then connects all parts to assembly and shipment.",
    lobTitle: "LOB / Actual LOB Chart",
    lobDesc: "A line of balance style chart like your example with Activity A, Activity B, and startup delay.",
    lobNote: "This chart uses the values you enter in the Input Data page to draw Activity A, Activity B, time axis, units axis, and startup delay.",
    lobInputTitle: "LOB Chart Inputs",
    activityAName: "Activity A Name",
    activityAUnits: "Activity A Units",
    activityAStart: "Activity A Start",
    activityADuration: "Activity A Duration",
    activityAColor: "Activity A Color",
    activityBName: "Activity B Name",
    activityBUnits: "Activity B Units",
    activityBStart: "Activity B Start",
    activityBDuration: "Activity B Duration",
    activityBColor: "Activity B Color",
    riskTitle: "5. Risk Prediction",
    riskDesc: "Predict operation risk using: operation lead time ÷ working days per month.",
    riskRuleTitle: "Risk Rule",
    riskSummaryTitle: "Risk Summary",
    riskCalculation: "Lead ÷ Days",
    riskTreatment: "Treatment",
    safeStatus: "Safe",
    dangerStatus: "Risk",
    printBtn: "Print / Save as PDF",
    delete: "Delete",
    steps: "steps",
    sourceWord: "Source",
    leadWord: "Lead Time",
    volumeWord: "Volume",
    onTrack: "On Track",
    behind: "Behind",
    timelineScale: "Timeline Scale",
    lead: "Lead",
    mainBottleneck: "Main Bottleneck",
    critical: "Critical"
  },
  ar: {
    langBtn: "English",
    badge: "🏭 نظام تخطيط إنتاج ذكي",
    mainTitle: "نظام تخطيط الإنتاج وموازنة خط الإنتاج",
    mainDesc: "نظام عربي احترافي لتحليل الإنتاج، رسم خرائط العمليات، مخطط التدفق، مخطط خط التوازن، مخطط جانت، التنبؤ بالخطر، وإخراج التقرير النهائي.",
    aboutTitle: "معلومات المشروع",
    aboutSubtitle: "نظام تخطيط الإنتاج وموازنة خط الإنتاج",
    studentNameLabel: "إعداد",
    studentName: "المهندس محمد الصافي محمد القزاز",
    supervisorLabel: "الدكتورة المشرفة",
    supervisorName: "الدكتورة حنان قوطه",
    aboutText: "تم تصميم هذا الموقع لمساعدة المصانع في تخطيط الإنتاج من خلال تحليل بيانات العمليات، ورسم خريطة العمليات، وإنشاء مخطط جانت، والتنبؤ بالخطر، وتحديد عنق الزجاجة، وتقديم توصيات لموازنة خط الإنتاج. يتيح النظام للمستخدم تغيير المعطيات وإعادة توليد التحليل والشارتات والتقرير النهائي بشكل فوري واحترافي.",
    requiredMonth: "الوحدات المطلوبة / شهر",
    actualMonth: "الإنتاج الفعلي / شهر",
    efficiencyText: "كفاءة الإنتاج",
    statusText: "حالة الإنتاج الحالية",
    dashboardShortcutTitle: "لوحة التحكم",
    dashboardShortcutDesc: "افتح ملخص الأداء والنتائج السريعة",
    sourcePurchased: "مشتراة",
    sourceCompany: "داخل المصنع",
    sourceInventory: "المخزن",
    tabDashboard: "لوحة التحكم",
    tabData: "إدخال البيانات",
    tabProcess: "خريطة العمليات",
    tabFlow: "مخطط التدفق",
    tabLOB: "مخطط خط التوازن",
    tabGantt: "مخطط جانت",
    tabPlan: "خطة التشغيل",
    tabBalance: "موازنة الخط",
    tabRisk: "التنبؤ بالخطر",
    tabReport: "التقرير النهائي",
    dashTitle: "لوحة تحليل الإنتاج",
    dashDesc: "ملخص سريع لحالة الإنتاج والأداء الحالي.",
    generateBtn: "توليد التحليل",
    monthlyDemand: "الطلب الشهري",
    unitsMonth: "وحدة / شهر",
    actualProduction: "الإنتاج الفعلي",
    productionGap: "عجز الإنتاج",
    shortageMonth: "وحدة عجز / شهر",
    efficiency: "الكفاءة",
    actualRequired: "الفعلي ÷ المطلوب",
    achievement: "نسبة تحقيق الإنتاج",
    inputTitle: "إدخال البيانات",
    inputDesc: "غيّر بيانات المنتج والعمليات، وكل الشارتات ستتحدث تلقائيًا.",
    updateBtn: "تحديث النتائج",
    productTemplate: "قالب المنتج",
    productName: "اسم المنتج",
    templateProductA: "منتج أساسي",
    templatePlasticBags: "أكياس بلاستيك",
    templatePaperBags: "أكياس ورق",
    templateCartonBox: "علب كرتون",
    templateWaterBottle: "زجاجات مياه",
    templateCustom: "إدخال يدوي / منتج خاص",
    templateHint: "اختار قالب جاهز فيتم ملء العمليات تلقائيًا، أو اختار إدخال يدوي واكتب بياناتك بنفسك.",
    requiredUnits: "الوحدات المطلوبة / شهر",
    actualUnits: "الإنتاج الفعلي / شهر",
    workingDays: "أيام العمل / شهر",
    studyPeriod: "فترة الدراسة / شهر",
    addOperationTitle: "إضافة عملية جديدة",
    partStage: "الجزء / المرحلة",
    principalEvent: "العملية الرئيسية",
    source: "المصدر",
    leadTime: "زمن التنفيذ",
    volume: "الكمية",
    addOperationBtn: "+ إضافة عملية",
    action: "إجراء",
    processTitle: "1. خريطة العمليات",
    processDesc: "تسلسل بصري للعمليات الرئيسية مقسمة حسب أجزاء المنتج والتجميع النهائي.",
    processMapText: "<strong>خريطة العملية:</strong> يتم تجهيز الجزء الأول والثاني والثالث أولًا، ثم تبدأ عمليات التجميع، وفي النهاية يتم شحن المنتج النهائي.",
    ganttTitle: "2. مخطط جانت",
    ganttDesc: "مخطط زمني يوضح الفرق في زمن التنفيذ بين العمليات.",
    planTitle: "3. خطة التشغيل",
    planDesc: "معدل الإنتاج المطلوب، معدل الإنتاج الفعلي، العجز، ونسبة التحسين المطلوبة.",
    rateAnalysis: "تحليل معدل الإنتاج",
    recommendedPlan: "خطة التشغيل المقترحة",
    balanceTitle: "4. موازنة الخط والاستنتاج",
    balanceDesc: "تحديد عنق الزجاجة وتقييم هل خط الإنتاج متوازن أم لا.",
    bottleneckAnalysis: "تحليل عنق الزجاجة",
    operation: "العملية",
    status: "الحالة",
    finalConclusion: "الاستنتاج النهائي",
    reportTitle: "التقرير النهائي",
    reportDesc: "تقرير جاهز للطباعة أو الحفظ PDF من المتصفح.",
    riskRatio: "نسبة الأمان",
    flowTitle: "مخطط التدفق",
    flowDesc: "مخطط تدفق تلقائي يعتمد على العمليات والمراحل التي تدخلها.",
    flowNote: "مخطط التدفق يجمع العمليات حسب المرحلة، ثم يربط كل الأجزاء بعمليات التجميع ثم الشحن.",
    lobTitle: "مخطط خط التوازن / خط التوازن",
    lobDesc: "مخطط خط التوازن مشابه للمثال، ويعرض النشاط الأول والنشاط الثاني وتأخير البداية.",
    lobNote: "هذا المخطط يستخدم القيم التي تدخلها في صفحة إدخال البيانات لرسم الأنشطة ومحور الزمن ومحور الوحدات وتأخير البداية.",
    lobInputTitle: "مدخلات مخطط خط التوازن",
    activityAName: "اسم النشاط الأول",
    activityAUnits: "وحدات النشاط الأول",
    activityAStart: "بداية النشاط الأول",
    activityADuration: "مدة النشاط الأول",
    activityAColor: "لون النشاط الأول",
    activityBName: "اسم النشاط الثاني",
    activityBUnits: "وحدات النشاط الثاني",
    activityBStart: "بداية النشاط الثاني",
    activityBDuration: "مدة النشاط الثاني",
    activityBColor: "لون النشاط الثاني",
    riskTitle: "5. التنبؤ بالخطر",
    riskDesc: "التنبؤ بخطر كل عملية باستخدام: زمن تنفيذ العملية ÷ أيام العمل في الشهر.",
    riskRuleTitle: "قاعدة الخطر",
    riskSummaryTitle: "ملخص الخطر",
    riskCalculation: "الزمن ÷ الأيام",
    riskTreatment: "طريقة العلاج",
    safeStatus: "آمن",
    dangerStatus: "خطر",
    printBtn: "طباعة / حفظ كملف PDF",
    delete: "حذف",
    steps: "خطوات",
    sourceWord: "المصدر",
    leadWord: "زمن التنفيذ",
    volumeWord: "الكمية",
    onTrack: "محقق المطلوب",
    behind: "متأخر",
    timelineScale: "المخطط الزمني",
    lead: "الزمن",
    mainBottleneck: "عنق الزجاجة الأساسي",
    critical: "حرج"
  }
};

let operations = [
  { part: "Part I", event: "Raw material received", source: "Purchased", lead: 60, volume: 90 },
  { part: "Part I", event: "Manufacturing Part I Process (1)", source: "Company", lead: 47, volume: 70 },
  { part: "Part I", event: "Manufacturing Part I Process (2)", source: "Company", lead: 39, volume: 60 },
  { part: "Part II", event: "Raw material received", source: "Purchased", lead: 45, volume: 60 },
  { part: "Part II", event: "Manufacturing Part II Process (1)", source: "Company", lead: 40, volume: 38 },
  { part: "Part II", event: "Manufacturing Part II Process (2)", source: "Company", lead: 30, volume: 45 },
  { part: "Part III", event: "Raw material received", source: "Inventory", lead: 30, volume: 80 },
  { part: "Assembly", event: "Subassembly I and II", source: "Company", lead: 15, volume: 40 },
  { part: "Assembly", event: "Subassembly II and III", source: "Company", lead: 10, volume: 40 },
  { part: "Shipment", event: "Shipment made", source: "Company", lead: 0, volume: 20 }
];

const productTemplates = {
  productA: {
    product: "منتج A",
    demand: 20,
    actual: 10,
    days: 26,
    months: 2,
    riskThreshold: 1.5,
    lobAName: "نشاط A",
    lobAUnits: 70,
    lobAStart: 0,
    lobADuration: 47,
    lobAColor: "#a855f7",
    lobBName: "نشاط B",
    lobBUnits: 60,
    lobBStart: 26,
    lobBDuration: 30,
    lobBColor: "#14b8a6",
    operations: [
      { part: "Part I", event: "Raw material received", source: "Purchased", lead: 60, volume: 90 },
      { part: "Part I", event: "Manufacturing Part I Process (1)", source: "Company", lead: 47, volume: 70 },
      { part: "Part I", event: "Manufacturing Part I Process (2)", source: "Company", lead: 39, volume: 60 },
      { part: "Part II", event: "Raw material received", source: "Purchased", lead: 45, volume: 60 },
      { part: "Part II", event: "Manufacturing Part II Process (1)", source: "Company", lead: 40, volume: 38 },
      { part: "Part II", event: "Manufacturing Part II Process (2)", source: "Company", lead: 30, volume: 45 },
      { part: "Part III", event: "Raw material received", source: "Inventory", lead: 30, volume: 80 },
      { part: "Assembly", event: "Subassembly I and II", source: "Company", lead: 15, volume: 40 },
      { part: "Assembly", event: "Subassembly II and III", source: "Company", lead: 10, volume: 40 },
      { part: "Shipment", event: "Shipment made", source: "Company", lead: 0, volume: 20 }
    ]
  },

  plasticBags: {
    product: "أكياس بلاستيك",
    demand: 700,
    actual: 520,
    days: 26,
    months: 2,
    riskThreshold: 0.25,
    lobAName: "بثق الفيلم",
    lobAUnits: 900,
    lobAStart: 0,
    lobADuration: 3,
    lobAColor: "#a855f7",
    lobBName: "القص واللحام",
    lobBUnits: 800,
    lobBStart: 3,
    lobBDuration: 2,
    lobBColor: "#14b8a6",
    operations: [
      { part: "Material", event: "Plastic granules received", source: "Purchased", lead: 7, volume: 1000 },
      { part: "Material", event: "Color masterbatch received", source: "Purchased", lead: 5, volume: 80 },
      { part: "Film", event: "Film extrusion process", source: "Company", lead: 3, volume: 900 },
      { part: "Printing", event: "Printing / branding", source: "Company", lead: 2, volume: 850 },
      { part: "Cutting", event: "Cutting and side sealing", source: "Company", lead: 2, volume: 800 },
      { part: "Cutting", event: "Handle punching / shaping", source: "Company", lead: 1, volume: 780 },
      { part: "Quality", event: "Quality inspection", source: "Company", lead: 1, volume: 760 },
      { part: "Assembly", event: "Packing bags in bundles", source: "Company", lead: 1, volume: 740 },
      { part: "Inventory", event: "Finished bags storage", source: "Inventory", lead: 1, volume: 720 },
      { part: "Shipment", event: "Shipment made", source: "Company", lead: 0, volume: 700 }
    ]
  },

  paperBags: {
    product: "أكياس ورق",
    demand: 650,
    actual: 480,
    days: 26,
    months: 2,
    riskThreshold: 0.25,
    lobAName: "الطباعة",
    lobAUnits: 760,
    lobAStart: 1,
    lobADuration: 2,
    lobAColor: "#a855f7",
    lobBName: "التشكيل واللحام",
    lobBUnits: 720,
    lobBStart: 3,
    lobBDuration: 2,
    lobBColor: "#14b8a6",
    operations: [
      { part: "Material", event: "Kraft paper rolls received", source: "Purchased", lead: 6, volume: 800 },
      { part: "Material", event: "Glue and ink received", source: "Purchased", lead: 4, volume: 100 },
      { part: "Preparation", event: "Paper roll unwinding", source: "Company", lead: 1, volume: 780 },
      { part: "Printing", event: "Flexo printing", source: "Company", lead: 2, volume: 760 },
      { part: "Forming", event: "Tube forming and gluing", source: "Company", lead: 2, volume: 740 },
      { part: "Forming", event: "Bottom folding and sealing", source: "Company", lead: 2, volume: 720 },
      { part: "Finishing", event: "Handle fixing", source: "Company", lead: 1, volume: 700 },
      { part: "Quality", event: "Final quality check", source: "Company", lead: 1, volume: 680 },
      { part: "Assembly", event: "Packing paper bags in bundles", source: "Company", lead: 1, volume: 660 },
      { part: "Shipment", event: "Shipment made", source: "Company", lead: 0, volume: 650 }
    ]
  },

  cartonBox: {
    product: "علب كرتون",
    demand: 500,
    actual: 390,
    days: 26,
    months: 2,
    riskThreshold: 0.30,
    lobAName: "الطباعة",
    lobAUnits: 520,
    lobAStart: 2,
    lobADuration: 2,
    lobAColor: "#a855f7",
    lobBName: "القص بالاسطمبة",
    lobBUnits: 500,
    lobBStart: 4,
    lobBDuration: 2,
    lobBColor: "#14b8a6",
    operations: [
      { part: "Material", event: "Corrugated board received", source: "Purchased", lead: 8, volume: 600 },
      { part: "Material", event: "Ink and glue received", source: "Purchased", lead: 4, volume: 90 },
      { part: "Printing", event: "Carton sheet printing", source: "Company", lead: 2, volume: 560 },
      { part: "Cutting", event: "Die cutting", source: "Company", lead: 2, volume: 540 },
      { part: "Creasing", event: "Creasing and slotting", source: "Company", lead: 1, volume: 520 },
      { part: "Assembly", event: "Folding and gluing", source: "Company", lead: 2, volume: 500 },
      { part: "Quality", event: "Dimension and strength inspection", source: "Company", lead: 1, volume: 490 },
      { part: "Packing", event: "Bundling cartons", source: "Company", lead: 1, volume: 480 },
      { part: "Inventory", event: "Finished carton storage", source: "Inventory", lead: 1, volume: 470 },
      { part: "Shipment", event: "Shipment made", source: "Company", lead: 0, volume: 460 }
    ]
  },

  waterBottle: {
    product: "زجاجات مياه",
    demand: 900,
    actual: 700,
    days: 26,
    months: 2,
    riskThreshold: 0.25,
    lobAName: "النفخ",
    lobAUnits: 850,
    lobAStart: 0,
    lobADuration: 2,
    lobAColor: "#a855f7",
    lobBName: "التعبئة",
    lobBUnits: 800,
    lobBStart: 2,
    lobBDuration: 2,
    lobBColor: "#14b8a6",
    operations: [
      { part: "Material", event: "PET preforms received", source: "Purchased", lead: 6, volume: 950 },
      { part: "Material", event: "Caps and labels received", source: "Purchased", lead: 5, volume: 950 },
      { part: "Bottle", event: "Preform heating", source: "Company", lead: 1, volume: 900 },
      { part: "Bottle", event: "Blow molding", source: "Company", lead: 2, volume: 850 },
      { part: "Filling", event: "Water filling", source: "Company", lead: 2, volume: 800 },
      { part: "Closing", event: "Cap tightening", source: "Company", lead: 1, volume: 790 },
      { part: "Labeling", event: "Label application", source: "Company", lead: 1, volume: 770 },
      { part: "Quality", event: "Leak and weight inspection", source: "Company", lead: 1, volume: 750 },
      { part: "Assembly", event: "Shrink wrapping packs", source: "Company", lead: 1, volume: 730 },
      { part: "Shipment", event: "Shipment made", source: "Company", lead: 0, volume: 700 }
    ]
  }
};

function t(key) {
  return translations[currentLang][key] || key;
}


const displayLabels = {
  ar: {
    parts: {
      "Part I": "الجزء الأول", "Part II": "الجزء الثاني", "Part III": "الجزء الثالث",
      "Assembly": "التجميع", "Shipment": "الشحن", "Material": "الخامات", "Film": "فيلم البلاستيك",
      "Printing": "الطباعة", "Cutting": "القص", "Quality": "الجودة", "Inventory": "المخزن",
      "Preparation": "التحضير", "Forming": "التشكيل", "Finishing": "التشطيب", "Creasing": "التجعيد",
      "Packing": "التعبئة", "Bottle": "تشكيل الزجاجة", "Filling": "التعبئة", "Closing": "الغلق", "Labeling": "اللصق"
    },
    sources: { "Purchased": "مشتراة", "Company": "داخل المصنع", "Inventory": "المخزن" },
    events: {
      "Raw material received": "استلام الخامات", "Manufacturing Part I Process (1)": "تصنيع الجزء الأول - عملية 1",
      "Manufacturing Part I Process (2)": "تصنيع الجزء الأول - عملية 2", "Manufacturing Part II Process (1)": "تصنيع الجزء الثاني - عملية 1",
      "Manufacturing Part II Process (2)": "تصنيع الجزء الثاني - عملية 2", "Subassembly I and II": "تجميع فرعي للجزء الأول والثاني",
      "Subassembly II and III": "تجميع فرعي للجزء الثاني والثالث", "Shipment made": "تم الشحن",
      "Plastic granules received": "استلام حبيبات البلاستيك", "Color masterbatch received": "استلام ماستر باتش الألوان",
      "Film extrusion process": "عملية بثق فيلم البلاستيك", "Printing / branding": "الطباعة ووضع العلامة التجارية",
      "Cutting and side sealing": "القص واللحام الجانبي", "Handle punching / shaping": "تخريم وتشكيل اليد",
      "Quality inspection": "فحص الجودة", "Packing bags in bundles": "تجميع الأكياس في رزم", "Finished bags storage": "تخزين الأكياس النهائية",
      "Kraft paper rolls received": "استلام رولات ورق كرافت", "Glue and ink received": "استلام الغراء والحبر", "Paper roll unwinding": "فك رولات الورق",
      "Flexo printing": "طباعة فليكسو", "Tube forming and gluing": "تشكيل الأنبوب واللصق", "Bottom folding and sealing": "طي القاع واللحام",
      "Handle fixing": "تثبيت اليد", "Final quality check": "فحص الجودة النهائي", "Packing paper bags in bundles": "تعبئة أكياس الورق في رزم",
      "Corrugated board received": "استلام ألواح الكرتون المضلع", "Ink and glue received": "استلام الحبر والغراء", "Carton sheet printing": "طباعة شيت الكرتون",
      "Die cutting": "القص بالاسطمبة", "Creasing and slotting": "التجعيد وفتح الشقوق", "Folding and gluing": "الطي واللصق",
      "Dimension and strength inspection": "فحص الأبعاد والمتانة", "Bundling cartons": "تجميع الكراتين في حزم", "Finished carton storage": "تخزين الكراتين النهائية",
      "PET preforms received": "استلام بريفورم PET", "Caps and labels received": "استلام الأغطية والليبل", "Preform heating": "تسخين البريفورم",
      "Blow molding": "التشكيل بالنفخ", "Water filling": "تعبئة المياه", "Cap tightening": "ربط الغطاء", "Label application": "لصق الليبل",
      "Leak and weight inspection": "فحص التسريب والوزن", "Shrink wrapping packs": "تغليف العبوات بشرنك"
    }
  }
};

function displayLabel(type, value) {
  return displayLabels.ar[type]?.[value] || value;
}

function displayOperation(op) {
  return `${displayLabel("parts", op.part)} - ${displayLabel("events", op.event)}`;
}

function setInputValue(id, value) {
  const element = document.getElementById(id);
  if (element) element.value = value;
}

function clearNewOperationFields() {
  ["newPart", "newEvent", "newLead", "newVolume"].forEach(id => setInputValue(id, ""));
}

function markCustomMode() {
  const selector = document.getElementById("productTemplate");
  if (selector) selector.value = "custom";
}

function loadProductTemplate(templateKey) {
  if (templateKey === "custom") {
    recalculate();
    return;
  }

  const template = productTemplates[templateKey];
  if (!template) return;

  setInputValue("productName", template.product);
  setInputValue("monthlyDemand", template.demand);
  setInputValue("actualProduction", template.actual);
  setInputValue("workingDays", template.days);
  setInputValue("studyMonths", template.months);
  setInputValue("riskThreshold", template.riskThreshold);
  setInputValue("lobAName", template.lobAName);
  setInputValue("lobAUnits", template.lobAUnits);
  setInputValue("lobAStart", template.lobAStart);
  setInputValue("lobADuration", template.lobADuration);
  setInputValue("lobAColor", template.lobAColor);
  setInputValue("lobBName", template.lobBName);
  setInputValue("lobBUnits", template.lobBUnits);
  setInputValue("lobBStart", template.lobBStart);
  setInputValue("lobBDuration", template.lobBDuration);
  setInputValue("lobBColor", template.lobBColor);

  operations = template.operations.map(operation => ({ ...operation }));
  clearNewOperationFields();
  recalculate();
}

function openAboutModal() {
  document.getElementById("aboutModal").classList.add("show");
}

function closeAboutModal() {
  document.getElementById("aboutModal").classList.remove("show");
}

document.addEventListener("keydown", function(event) {
  if (event.key === "Escape") {
    closeAboutModal();
  }
});

function toggleLanguage() {
  currentLang = "ar";
  applyLanguage();
  recalculate();
}

function applyLanguage() {
  document.documentElement.lang = "ar";
  document.documentElement.dir = "rtl";
  document.body.dir = "rtl";

  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.getAttribute("data-i18n");
    element.innerHTML = t(key);
  });

  document.querySelectorAll("[data-i18n-option]").forEach(option => {
    const key = option.getAttribute("data-i18n-option");
    option.textContent = t(key);
  });

  const langBtn = document.getElementById("langBtn");
  if (langBtn) langBtn.textContent = t("langBtn");
}


function openDashboardShortcut() {
  const dashboardButton = document.querySelector('.tab-btn[onclick*="dashboard"]');
  if (dashboardButton) {
    showTab("dashboard", dashboardButton);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

function showTab(id, btn) {
  document.querySelectorAll(".section").forEach(section => {
    section.classList.remove("active");
  });

  document.querySelectorAll(".tab-btn").forEach(button => {
    button.classList.remove("active");
  });

  document.getElementById(id).classList.add("active");
  btn.classList.add("active");
}

function getInputs() {
  return {
    product: document.getElementById("productName").value || "منتج A",
    demand: Number(document.getElementById("monthlyDemand").value) || 0,
    actual: Number(document.getElementById("actualProduction").value) || 0,
    days: Number(document.getElementById("workingDays").value) || 1,
    months: Number(document.getElementById("studyMonths").value) || 1,
    riskThreshold: Number(document.getElementById("riskThreshold").value) || 1.5,
    lobAName: document.getElementById("lobAName").value || "نشاط A",
    lobAUnits: Number(document.getElementById("lobAUnits").value) || 70,
    lobAStart: Number(document.getElementById("lobAStart").value) || 0,
    lobADuration: Number(document.getElementById("lobADuration").value) || 47,
    lobAColor: document.getElementById("lobAColor").value || "#a855f7",
    lobBName: document.getElementById("lobBName").value || "نشاط B",
    lobBUnits: Number(document.getElementById("lobBUnits").value) || 60,
    lobBStart: Number(document.getElementById("lobBStart").value) || 26,
    lobBDuration: Number(document.getElementById("lobBDuration").value) || 30,
    lobBColor: document.getElementById("lobBColor").value || "#14b8a6"
  };
}

function addOperation() {
  const part = document.getElementById("newPart").value.trim();
  const event = document.getElementById("newEvent").value.trim();
  const source = document.getElementById("newSource").value;
  const lead = Number(document.getElementById("newLead").value);
  const volume = Number(document.getElementById("newVolume").value);

  if (!part || !event || isNaN(lead) || isNaN(volume)) {
    alert(currentLang === "ar" ? "اكتب الجزء والعملية وزمن التنفيذ والكمية." : "Please enter Part, Event, Lead Time, and Volume.");
    return;
  }

  markCustomMode();
  operations.push({ part, event, source, lead, volume });

  document.getElementById("newPart").value = "";
  document.getElementById("newEvent").value = "";
  document.getElementById("newLead").value = "";
  document.getElementById("newVolume").value = "";

  recalculate();
}

function removeOperation(index) {
  markCustomMode();
  operations.splice(index, 1);
  recalculate();
}

function renderTable() {
  const tbody = document.getElementById("operationsTable");

  tbody.innerHTML = operations.map((op, index) => `
    <tr>
      <td><span class="tag">${displayLabel("parts", op.part)}</span></td>
      <td>${displayLabel("events", op.event)}</td>
      <td>${displayLabel("sources", op.source)}</td>
      <td><strong>${op.lead}</strong></td>
      <td>${op.volume}</td>
      <td class="delete-col">
        <button class="btn danger" onclick="removeOperation(${index})">${t("delete")}</button>
      </td>
    </tr>
  `).join("");
}

function renderDashboard(data) {
  const gap = Math.max(data.demand - data.actual, 0);
  const efficiency = data.demand > 0 ? (data.actual / data.demand) * 100 : 0;
  const status = efficiency >= 100 ? t("onTrack") : t("behind");

  document.getElementById("heroDemand").textContent = data.demand;
  document.getElementById("heroActual").textContent = data.actual;
  document.getElementById("heroEff").textContent = efficiency.toFixed(0) + "%";
  document.getElementById("heroStatus").textContent = status;

  document.getElementById("demandStat").textContent = data.demand;
  document.getElementById("actualStat").textContent = data.actual;
  document.getElementById("gapStat").textContent = gap;
  document.getElementById("effStat").textContent = efficiency.toFixed(0) + "%";

  document.getElementById("progressText").textContent = efficiency.toFixed(0) + "%";
  document.getElementById("progressFill").style.width = Math.min(efficiency, 100) + "%";

  document.getElementById("progressFill").style.background =
    efficiency >= 100
      ? "linear-gradient(90deg,#059669,#34d399)"
      : "linear-gradient(90deg,#e11d48,#f97316)";
}

function groupByPart() {
  const groups = {};

  operations.forEach(op => {
    if (!groups[op.part]) {
      groups[op.part] = [];
    }
    groups[op.part].push(op);
  });

  return groups;
}

function renderProcessChart() {
  const board = document.getElementById("processBoard");
  const groups = groupByPart();

  board.innerHTML = Object.entries(groups).map(([part, ops]) => `
    <div class="lane">
      <h3>${displayLabel("parts", part)} <span class="tag">${ops.length} ${t("steps")}</span></h3>
      ${ops.map(op => `
        <div class="node">
          <div class="node-title">${displayLabel("events", op.event)}</div>
          <div class="node-meta">
            ${t("sourceWord")}: ${displayLabel("sources", op.source)}<br>
            ${t("leadWord")}: ${op.lead}<br>
            ${t("volumeWord")}: ${op.volume}
          </div>
        </div>
      `).join("")}
    </div>
  `).join("");
}


function escapeHtml(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function renderFlowChart() {
  const container = document.getElementById("flowChartContainer");
  const grouped = groupByPart();

  const partNames = Object.keys(grouped).filter(name => !["Assembly", "Shipment"].includes(name));
  const assemblyOps = grouped["Assembly"] || [];
  const shipmentOps = grouped["Shipment"] || [];

  const boxWidth = 240;
  const boxHeight = 68;
  const partGap = 70;
  const stepGap = 62;

  const left = 80;
  const top = 80;

  const cols = Math.max(partNames.length, 1);
  const partsWidth = cols * boxWidth + (cols - 1) * partGap;
  const assemblyX = left + partsWidth + 150;
  const shipmentX = assemblyX + boxWidth + 170;

  const maxPartOps = Math.max(...partNames.map(name => grouped[name].length), 1);
  const assemblyCount = Math.max(assemblyOps.length, 1);

  const width = Math.max(shipmentX + boxWidth + 220, 1600);
  const height = Math.max(
    top + Math.max(maxPartOps, assemblyCount) * (boxHeight + stepGap) + 220,
    720
  );

  let svg = `
    <svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
      <defs>
        <marker id="arrowFlow" markerWidth="12" markerHeight="12" refX="11" refY="6" orient="auto">
          <path d="M0,0 L12,6 L0,12 Z" fill="#7c3aed"></path>
        </marker>
        <filter id="softShadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="6" stdDeviation="6" flood-color="#1f2937" flood-opacity="0.12"/>
        </filter>
      </defs>
      <rect x="0" y="0" width="${width}" height="${height}" rx="22" fill="#ffffff"></rect>
  `;

  const partEnds = [];

  partNames.forEach((part, partIndex) => {
    const x = left + partIndex * (boxWidth + partGap);
    const ops = grouped[part];

    svg += `
      <text x="${x + boxWidth / 2}" y="42" text-anchor="middle" fill="#1f2937" font-size="20" font-weight="800">
        ${escapeHtml(displayLabel("parts", part))}
      </text>
    `;

    let last = null;

    ops.forEach((op, opIndex) => {
      const y = top + opIndex * (boxHeight + stepGap);
      const cx = x + boxWidth / 2;
      const cy = y + boxHeight / 2;

      svg += `
        <rect x="${x}" y="${y}" rx="18" ry="18" width="${boxWidth}" height="${boxHeight}" fill="#ffffff" stroke="#7c3aed" stroke-width="3" filter="url(#softShadow)"></rect>
        <text x="${cx}" y="${y + 28}" text-anchor="middle" fill="#1f2937" font-size="13" font-weight="800">${escapeHtml(displayLabel("events", op.event)).slice(0, 31)}</text>
        <text x="${cx}" y="${y + 49}" text-anchor="middle" fill="#6b7280" font-size="12">${escapeHtml(displayLabel("sources", op.source))} | ${op.lead}</text>
      `;

      if (last) {
        svg += `
          <line x1="${last.x}" y1="${last.y + boxHeight / 2}" x2="${cx}" y2="${y - 8}"
                stroke="#7c3aed" stroke-width="3" marker-end="url(#arrowFlow)"></line>
        `;
      }

      last = { x: cx, y: y + boxHeight };
    });

    if (last) {
      partEnds.push({ x: x + boxWidth, y: last.y - boxHeight / 2 });
    }
  });

  // Assembly boxes positioned clearly in the middle
  const assemblyCenters = [];
  const assemblyStartY = top + 110;

  assemblyOps.forEach((op, index) => {
    const y = assemblyStartY + index * (boxHeight + stepGap + 22);
    const cx = assemblyX + boxWidth / 2;
    const cy = y + boxHeight / 2;

    svg += `
      <text x="${cx}" y="${y - 16}" text-anchor="middle" fill="#1f2937" font-size="16" font-weight="800">
        ${currentLang === "ar" ? "تجميع" : "Assembly"}
      </text>
      <rect x="${assemblyX}" y="${y}" rx="18" ry="18" width="${boxWidth}" height="${boxHeight}" fill="#f5f3ff" stroke="#14b8a6" stroke-width="3" filter="url(#softShadow)"></rect>
      <text x="${cx}" y="${y + 28}" text-anchor="middle" fill="#1f2937" font-size="13" font-weight="800">${escapeHtml(displayLabel("events", op.event)).slice(0, 31)}</text>
      <text x="${cx}" y="${y + 49}" text-anchor="middle" fill="#6b7280" font-size="12">${escapeHtml(displayLabel("sources", op.source))} | ${op.lead}</text>
    `;

    assemblyCenters.push({ x: assemblyX, y: cy });
  });

  // Clean routing: connect each part to one assembly box using curved paths
  partEnds.forEach((partEnd, index) => {
    if (assemblyCenters.length === 0) return;

    const target = assemblyCenters[index % assemblyCenters.length];
    const c1x = partEnd.x + 70;
    const c2x = target.x - 70;

    svg += `
      <path d="M ${partEnd.x} ${partEnd.y} C ${c1x} ${partEnd.y}, ${c2x} ${target.y}, ${target.x - 8} ${target.y}"
            fill="none" stroke="#a78bfa" stroke-width="2.8" marker-end="url(#arrowFlow)"></path>
    `;
  });

  // Connect assembly to shipment
  if (shipmentOps.length > 0) {
    const ship = shipmentOps[0];
    const shipY = assemblyStartY + 70;
    const shipCx = shipmentX + boxWidth / 2;
    const shipCy = shipY + boxHeight / 2;

    svg += `
      <text x="${shipCx}" y="${shipY - 16}" text-anchor="middle" fill="#1f2937" font-size="16" font-weight="800">
        ${currentLang === "ar" ? "شحن" : "Shipment"}
      </text>
      <rect x="${shipmentX}" y="${shipY}" rx="18" ry="18" width="${boxWidth}" height="${boxHeight}" fill="#ecfdf5" stroke="#059669" stroke-width="3" filter="url(#softShadow)"></rect>
      <text x="${shipCx}" y="${shipY + 28}" text-anchor="middle" fill="#1f2937" font-size="13" font-weight="800">${escapeHtml(displayLabel("events", ship.event)).slice(0, 31)}</text>
      <text x="${shipCx}" y="${shipY + 49}" text-anchor="middle" fill="#6b7280" font-size="12">${escapeHtml(displayLabel("sources", ship.source))} | ${ship.lead}</text>
    `;

    assemblyCenters.forEach(center => {
      svg += `
        <path d="M ${assemblyX + boxWidth + 8} ${center.y} C ${assemblyX + boxWidth + 80} ${center.y}, ${shipmentX - 80} ${shipCy}, ${shipmentX - 8} ${shipCy}"
              fill="none" stroke="#7c3aed" stroke-width="3.2" marker-end="url(#arrowFlow)"></path>
      `;
    });
  }

  svg += `</svg>`;
  container.innerHTML = svg;
}

function renderLOBChart(data) {
  const container = document.getElementById("lobChartContainer");

  const width = 1200;
  const height = 700;
  const margin = { top: 40, right: 80, bottom: 110, left: 90 };

  const maxX = Math.max(data.lobAStart + data.lobADuration, data.lobBStart + data.lobBDuration, 1);
  const maxY = Math.max(data.lobAUnits, data.lobBUnits, 1);

  const plotWidth = width - margin.left - margin.right;
  const plotHeight = height - margin.top - margin.bottom;

  const xScale = value => margin.left + (value / maxX) * plotWidth;
  const yScale = value => height - margin.bottom - (value / maxY) * plotHeight;

  const aX1 = xScale(data.lobAStart);
  const aY1 = yScale(0);
  const aX2 = xScale(data.lobAStart + data.lobADuration);
  const aY2 = yScale(data.lobAUnits);

  const bX1 = xScale(data.lobBStart);
  const bY1 = yScale(0);
  const bX2 = xScale(data.lobBStart + data.lobBDuration);
  const bY2 = yScale(data.lobBUnits);

  const startupY = height - margin.bottom + 18;
  const startupX1 = xScale(Math.min(data.lobAStart, data.lobBStart));
  const startupX2 = xScale(Math.max(data.lobAStart, data.lobBStart));

  const xLabel = currentLang === "ar" ? "الزمن" : "time";
  const yLabel = currentLang === "ar" ? "الوحدات" : "units";
  const delayText = currentLang === "ar" ? "تأخير البداية لضمان الإنتاجية" : "Startup delay to ensure productivity";

  let xTicks = "";
  for (let i = 0; i <= maxX; i += Math.max(1, Math.ceil(maxX / 10))) {
    const x = xScale(i);
    xTicks += `
      <line x1="${x}" y1="${height - margin.bottom}" x2="${x}" y2="${height - margin.bottom + 8}" stroke="#111827"></line>
      <text x="${x}" y="${height - margin.bottom + 28}" text-anchor="middle" fill="#1f2937" font-size="12">${i}</text>
    `;
  }

  let yTicks = "";
  for (let i = 0; i <= maxY; i += Math.max(5, Math.ceil(maxY / 5 / 5) * 5)) {
    const y = yScale(i);
    yTicks += `
      <line x1="${margin.left - 8}" y1="${y}" x2="${margin.left}" y2="${y}" stroke="#111827"></line>
      <text x="${margin.left - 16}" y="${y + 4}" text-anchor="end" fill="#1f2937" font-size="12">${i}</text>
    `;
  }

  const angleA = -Math.atan2(aY2 - aY1, aX2 - aX1) * 180 / Math.PI;
  const angleB = -Math.atan2(bY2 - bY1, bX2 - bX1) * 180 / Math.PI;

  container.innerHTML = `
    <svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
      <defs>
        <marker id="arrowLob" markerWidth="12" markerHeight="12" refX="10" refY="6" orient="auto">
          <path d="M0,0 L12,6 L0,12 Z" fill="#111827"></path>
        </marker>
      </defs>

      <rect x="0" y="0" width="${width}" height="${height}" fill="#faf5ff"></rect>

      <!-- Axes -->
      <line x1="${margin.left}" y1="${height - margin.bottom}" x2="${width - margin.right}" y2="${height - margin.bottom}" stroke="#111827" stroke-width="5" marker-end="url(#arrowLob)"></line>
      <line x1="${margin.left}" y1="${height - margin.bottom}" x2="${margin.left}" y2="${margin.top}" stroke="#111827" stroke-width="5" marker-end="url(#arrowLob)"></line>

      ${xTicks}
      ${yTicks}

      <text x="${width - margin.right - 30}" y="${height - margin.bottom + 55}" fill="#111827" font-size="32" font-weight="500">${xLabel}</text>
      <text transform="translate(38 ${height/2}) rotate(-90)" fill="#111827" font-size="32" font-weight="500">${yLabel}</text>

      <!-- Activity A -->
      <line x1="${aX1}" y1="${aY1}" x2="${aX2}" y2="${aY2}" stroke="${data.lobAColor}" stroke-width="3"></line>
      <text x="${(aX1+aX2)/2 + 14}" y="${(aY1+aY2)/2 - 10}" fill="${data.lobAColor}" font-size="22" transform="rotate(${angleA} ${(aX1+aX2)/2 + 14} ${(aY1+aY2)/2 - 10})">${escapeHtml(data.lobAName)}</text>

      <!-- Activity B -->
      <line x1="${bX1}" y1="${bY1}" x2="${bX2}" y2="${bY2}" stroke="${data.lobBColor}" stroke-width="3"></line>
      <text x="${(bX1+bX2)/2 + 12}" y="${(bY1+bY2)/2 - 10}" fill="${data.lobBColor}" font-size="22" transform="rotate(${angleB} ${(bX1+bX2)/2 + 12} ${(bY1+bY2)/2 - 10})">${escapeHtml(data.lobBName)}</text>

      <!-- Startup delay -->
      <line x1="${startupX1}" y1="${startupY}" x2="${startupX2}" y2="${startupY}" stroke="#059669" stroke-width="2.5"></line>
      <line x1="${startupX1}" y1="${startupY - 8}" x2="${startupX1}" y2="${startupY + 8}" stroke="#059669" stroke-width="2.5"></line>
      <line x1="${startupX2}" y1="${startupY - 8}" x2="${startupX2}" y2="${startupY + 8}" stroke="#059669" stroke-width="2.5"></line>
      <text x="${(startupX1+startupX2)/2}" y="${startupY + 38}" text-anchor="middle" fill="#059669" font-size="18">${delayText}</text>
    </svg>
  `;
}

function renderGantt() {
  const maxLead = Math.max(...operations.map(op => op.lead), 1);
  const chart = document.getElementById("ganttChart");

  chart.innerHTML = `
    <div class="gantt-row head">
      <div class="gantt-name">${t("operation")}</div>
      <div class="gantt-name" style="border-right:0;">${t("timelineScale")}</div>
      <div class="gantt-days">${t("lead")}</div>
    </div>
  ` + operations.map((op, index) => {
    const width = op.lead === 0 ? 1 : (op.lead / maxLead) * 100;
    const left = Math.min(index * 2.5, 18);

    return `
      <div class="gantt-row">
        <div class="gantt-name">
          <strong>${displayLabel("parts", op.part)}</strong><br>
          ${displayLabel("events", op.event)}
        </div>
        <div class="gantt-timeline">
          <div class="bar" style="left:${left}%; width:${Math.max(width - left, 1)}%;"></div>
        </div>
        <div class="gantt-days">${op.lead}</div>
      </div>
    `;
  }).join("");
}

function renderPlan(data) {
  const requiredDaily = data.demand / data.days;
  const actualDaily = data.actual / data.days;
  const gap = Math.max(data.demand - data.actual, 0);
  const improvement = data.actual > 0 ? ((data.demand - data.actual) / data.actual) * 100 : 100;
  const totalRequired = data.demand * data.months;
  const totalActual = data.actual * data.months;

  if (currentLang === "ar") {
    document.getElementById("planSummary").innerHTML = `
      الشركة تحتاج إلى <strong>${data.demand}</strong> وحدة شهريًا، بينما الإنتاج الفعلي هو <strong>${data.actual}</strong> وحدة شهريًا.
      لذلك عجز الإنتاج الشهري يساوي <strong>${gap}</strong> وحدة.
      <br><br>
      معدل الإنتاج المطلوب يوميًا = <strong>${requiredDaily.toFixed(2)}</strong> وحدة/يوم.<br>
      معدل الإنتاج الفعلي يوميًا = <strong>${actualDaily.toFixed(2)}</strong> وحدة/يوم.<br>
      خلال فترة دراسة <strong>${data.months}</strong> شهر، يجب إنتاج <strong>${totalRequired}</strong> وحدة،
      لكن عند نفس الأداء الحالي سيتم إنتاج <strong>${totalActual}</strong> وحدة فقط.
    `;

    document.getElementById("planRecommendations").innerHTML = `
      <li>زيادة الإنتاج بنسبة تقريبية <strong>${Math.max(improvement, 0).toFixed(0)}%</strong> لتحقيق الطلب الشهري.</li>
      <li>بدء شراء الخامات مبكرًا للعمليات ذات زمن التنفيذ الطويل.</li>
      <li>التركيز على تحسين العمليات ذات أعلى زمن تنفيذ وأقل كمية.</li>
      <li>متابعة الإنتاج أسبوعيًا بدلًا من شهريًا لاكتشاف التأخير مبكرًا.</li>
      <li>توفير مخزون أمان للأجزاء المهمة قبل التجميع.</li>
    `;
  } else {
    document.getElementById("planSummary").innerHTML = `
      The company requires <strong>${data.demand}</strong> units per month,
      while the actual production is only <strong>${data.actual}</strong> units per month.
      Therefore, the monthly production shortage is <strong>${gap}</strong> units.
      <br><br>
      Required daily production rate = <strong>${requiredDaily.toFixed(2)}</strong> unit/day.<br>
      Actual daily production rate = <strong>${actualDaily.toFixed(2)}</strong> unit/day.<br>
      During the study period of <strong>${data.months}</strong> months, the company should produce
      <strong>${totalRequired}</strong> units, but it will produce only <strong>${totalActual}</strong>
      units if the current performance continues.
    `;

    document.getElementById("planRecommendations").innerHTML = `
      <li>Increase production output by approximately <strong>${Math.max(improvement, 0).toFixed(0)}%</strong> to meet the monthly demand.</li>
      <li>Start procurement activities earlier for long lead-time raw materials.</li>
      <li>Focus improvement on operations with the highest lead time and lowest volume.</li>
      <li>Use weekly monitoring instead of monthly monitoring to detect delays early.</li>
      <li>Create safety stock for critical parts before assembly.</li>
    `;
  }
}

function renderLineBalancing() {
  const sorted = [...operations].sort((a, b) => b.lead - a.lead);
  const bottleneck = sorted[0];

  const totalLead = operations.reduce((sum, op) => sum + op.lead, 0);
  const averageLead = totalLead / operations.length;

  const highLeadOps = operations.filter(op => op.lead > averageLead * 1.25);
  const balanceStatus = highLeadOps.length > 0
    ? (currentLang === "ar" ? "غير متوازن" : "not balanced")
    : (currentLang === "ar" ? "متوازن" : "balanced");

  if (currentLang === "ar") {
    document.getElementById("bottleneckText").innerHTML = `
      عنق الزجاجة الأساسي هو <strong>${displayLabel("events", bottleneck.event)}</strong> في <strong>${displayLabel("parts", bottleneck.part)}</strong>،
      لأنه يمتلك أعلى زمن تنفيذ وهو <strong>${bottleneck.lead}</strong>.
      متوسط زمن التنفيذ لكل العمليات يساوي <strong>${averageLead.toFixed(1)}</strong>.
    `;

    document.getElementById("balanceConclusion").innerHTML = `
      خط الإنتاج <strong>${balanceStatus}</strong>.
      السبب أن بعض العمليات لها زمن تنفيذ كبير جدًا مقارنة بعمليات التجميع والشحن.
      هذا يسبب وقت انتظار قبل التجميع النهائي ويقلل قدرة المصنع على الوصول للطلب الشهري المطلوب.
    `;

    document.getElementById("balanceRecommendations").innerHTML = `
      <li>تقليل زمن تنفيذ عملية <strong>${displayLabel("events", bottleneck.event)}</strong>.</li>
      <li>تحسين أداء الموردين للمواد الخام المشتراة.</li>
      <li>زيادة الطاقة الإنتاجية في عمليات التصنيع ذات الزمن الطويل.</li>
      <li>موازنة العمل بين مراحل الإنتاج لتجنب الانتظار قبل التجميع.</li>
      <li>توفير مخزون احتياطي للأجزاء ذات زمن التنفيذ العالي والكمية الكبيرة.</li>
    `;
  } else {
    document.getElementById("bottleneckText").innerHTML = `
      The main bottleneck is <strong>${bottleneck.event}</strong> in <strong>${bottleneck.part}</strong>,
      because it has the highest lead time of <strong>${bottleneck.lead}</strong>.
      The average lead time of all operations is <strong>${averageLead.toFixed(1)}</strong>.
    `;

    document.getElementById("balanceConclusion").innerHTML = `
      The production line is <strong>${balanceStatus}</strong>.
      The reason is that some operations have very high lead times compared with assembly
      and shipment operations. This causes waiting time before final assembly and reduces
      the ability of the factory to reach the required monthly demand.
    `;

    document.getElementById("balanceRecommendations").innerHTML = `
      <li>Reduce the lead time of <strong>${bottleneck.event}</strong>.</li>
      <li>Improve supplier delivery performance for purchased raw materials.</li>
      <li>Increase capacity in company manufacturing processes with long lead times.</li>
      <li>Balance work between production stages to avoid waiting before assembly.</li>
      <li>Keep inventory buffer for parts with high lead time and high volume.</li>
    `;
  }

  document.getElementById("bottleneckTable").innerHTML = sorted.slice(0, 5).map((op, index) => `
    <tr>
      <td>${displayOperation(op)}</td>
      <td><strong>${op.lead}</strong></td>
      <td>${op.volume}</td>
      <td>
        ${
          index === 0
          ? `<span class="tag" style="background:#fff1f2;color:#be123c;">${t("mainBottleneck")}</span>`
          : `<span class="tag">${t("critical")}</span>`
        }
      </td>
    </tr>
  `).join("");
}


function getRiskTreatment(op, ratio, data) {
  if (currentLang === "ar") {
    if (op.source === "Purchased") {
      return "تقليل زمن التوريد، اختيار مورد أسرع، عمل مخزون أمان، ومتابعة المورد قبل موعد الاحتياج.";
    }

    if (op.source === "Inventory") {
      return "مراجعة مستوى المخزون، تحديد حد إعادة الطلب، وتجهيز الكمية قبل بداية التصنيع.";
    }

    return "زيادة عدد العمال أو الورديات، تحسين طريقة التشغيل، تقليل وقت الانتظار، أو تقسيم العملية على أكثر من محطة.";
  }

  if (op.source === "Purchased") {
    return "Reduce supplier lead time, use a faster supplier, keep safety stock, and follow up before the required date.";
  }

  if (op.source === "Inventory") {
    return "Review inventory level, set a reorder point, and prepare the required quantity before production starts.";
  }

  return "Increase workers or shifts, improve the method, reduce waiting time, or split the operation across more stations.";
}

function renderRiskPrediction(data) {
  const threshold = data.riskThreshold;
  const riskyOperations = operations.filter(op => (op.lead / data.days) < threshold);
  const safeOperations = operations.length - riskyOperations.length;

  if (currentLang === "ar") {
    document.getElementById("riskRuleText").innerHTML = `
      النسبة المستخدمة = <strong>زمن تنفيذ العملية ÷ عدد أيام العمل في الشهر</strong>.<br>
      نسبة الأمان التي أدخلتها = <strong>${threshold}</strong>.<br><br>
      إذا كانت النسبة <strong>أكبر من أو تساوي ${threshold}</strong> ⇒ العملية آمنة.<br>
      إذا كانت النسبة <strong>أقل من ${threshold}</strong> ⇒ يوجد خطر ويجب علاج العملية.
    `;

    document.getElementById("riskSummary").innerHTML = `
      عدد العمليات الآمنة = <strong>${safeOperations}</strong>.<br>
      عدد العمليات الخطرة = <strong>${riskyOperations.length}</strong>.<br>
      ${riskyOperations.length > 0
        ? "يوجد خطر في بعض العمليات، لذلك يجب التركيز على تقليل زمن التنفيذ أو زيادة الطاقة أو توفير مخزون أمان."
        : "كل العمليات آمنة حسب نسبة الأمان المدخلة."
      }
    `;
  } else {
    document.getElementById("riskRuleText").innerHTML = `
      Used ratio = <strong>operation lead time ÷ working days per month</strong>.<br>
      Your safety ratio = <strong>${threshold}</strong>.<br><br>
      If the ratio is <strong>greater than or equal to ${threshold}</strong> ⇒ the operation is safe.<br>
      If the ratio is <strong>less than ${threshold}</strong> ⇒ the operation is risky and needs treatment.
    `;

    document.getElementById("riskSummary").innerHTML = `
      Safe operations = <strong>${safeOperations}</strong>.<br>
      Risky operations = <strong>${riskyOperations.length}</strong>.<br>
      ${riskyOperations.length > 0
        ? "Some operations are risky, so the factory should reduce lead time, increase capacity, or prepare safety stock."
        : "All operations are safe according to the entered safety ratio."
      }
    `;
  }

  document.getElementById("riskTable").innerHTML = operations.map(op => {
    const ratio = op.lead / data.days;
    const isSafe = ratio >= threshold;
    const treatment = isSafe
      ? (currentLang === "ar" ? "لا تحتاج علاج حاليًا، فقط استمر في المتابعة." : "No treatment needed now, only keep monitoring.")
      : getRiskTreatment(op, ratio, data);

    return `
      <tr>
        <td>${displayOperation(op)}</td>
        <td><strong>${op.lead}</strong></td>
        <td>${data.days}</td>
        <td><strong>${ratio.toFixed(2)}</strong></td>
        <td>
          <span class="tag ${isSafe ? "risk-safe" : "risk-danger"}">
            ${isSafe ? t("safeStatus") : t("dangerStatus")}
          </span>
        </td>
        <td class="treatment">${treatment}</td>
      </tr>
    `;
  }).join("");
}

function renderReport(data) {
  const gap = Math.max(data.demand - data.actual, 0);
  const efficiency = data.demand > 0 ? (data.actual / data.demand) * 100 : 0;
  const requiredDaily = data.demand / data.days;
  const actualDaily = data.actual / data.days;
  const sorted = [...operations].sort((a, b) => b.lead - a.lead);
  const bottleneck = sorted[0];

  if (currentLang === "ar") {
    document.getElementById("finalReport").innerHTML = `
      <h3>عنوان المشروع</h3>
      <p><strong>نظام ذكي لتخطيط الإنتاج وموازنة خط الإنتاج</strong></p>

      <h3>ملخص الحالة</h3>
      <p>
        الشركة تحتاج إلى <strong>${data.demand}</strong> وحدة شهريًا من ${data.product}.
        بعد شهر واحد، الإنتاج الفعلي هو <strong>${data.actual}</strong> وحدة.
        زمن التنفيذ مبني على <strong>${data.days}</strong> يوم عمل في الشهر،
        وفترة الدراسة هي <strong>${data.months}</strong> شهر.
      </p>

      <h3>1. خريطة العمليات</h3>
      <p>
        تبدأ خريطة العمليات باستلام المواد الخام للأجزاء والمواد الأساسية،
        ثم عمليات التصنيع، ثم التجميع، وأخيرًا الشحن.
        يقوم النظام بتجميع العمليات حسب المرحلة وعرض تدفق العمل بصريًا.
      </p>

      <h3>2. مخطط جانت</h3>
      <p>
        يوضح مخطط جانت أن أطول نشاط هو
        <strong>${displayOperation(bottleneck)}</strong>
        بزمن تنفيذ <strong>${bottleneck.lead}</strong>.
        هذه العملية تؤثر على جدول الإنتاج أكثر من عمليات التجميع والشحن القصيرة.
      </p>

      <h3>3. خطة التشغيل</h3>
      <p>
        معدل الإنتاج المطلوب يوميًا = <strong>${requiredDaily.toFixed(2)}</strong> وحدة/يوم.<br>
        معدل الإنتاج الفعلي يوميًا = <strong>${actualDaily.toFixed(2)}</strong> وحدة/يوم.<br>
        عجز الإنتاج = <strong>${gap}</strong> وحدة/شهر.<br>
        الكفاءة الحالية = <strong>${efficiency.toFixed(0)}%</strong>.
      </p>

      <h3>4. موازنة الخط والاستنتاج</h3>
      <p>
        الخط غير متوازن لأن عمليات المواد الخام والتصنيع تستغرق وقتًا أطول بكثير
        من عمليات التجميع والشحن. عنق الزجاجة الأساسي هو
        <strong>${displayLabel("events", bottleneck.event)}</strong> في <strong>${displayLabel("parts", bottleneck.part)}</strong>.
        يجب على الشركة تقليل أزمنة التنفيذ الطويلة، وتحسين أداء الموردين،
        وزيادة الطاقة في العمليات الحرجة، وتوفير مخزون أمان للأجزاء المهمة.
      </p>

      <h3>5. التنبؤ بالخطر</h3>
      <p>
        يتم حساب خطر كل عملية عن طريق قسمة زمن تنفيذ العملية على عدد أيام العمل في الشهر.
        إذا كانت النسبة أقل من نسبة الأمان المدخلة، تعتبر العملية خطر وتحتاج إلى علاج مثل تقليل زمن التنفيذ، زيادة الطاقة، أو توفير مخزون أمان.
      </p>

      <h3>التوصية النهائية</h3>
      <p>
        لتحقيق الطلب، يجب على المصنع زيادة الإنتاج من
        <strong>${data.actual}</strong> وحدة/شهر إلى
        <strong>${data.demand}</strong> وحدة/شهر، مع متابعة الإنتاج أسبوعيًا
        والتركيز أولًا على عملية عنق الزجاجة.
      </p>
    `;
  } else {
    document.getElementById("finalReport").innerHTML = `
      <h3>Project Title</h3>
      <p><strong>Smart Production Planning and Line Balancing System</strong></p>

      <h3>Case Summary</h3>
      <p>
        The company requires <strong>${data.demand}</strong> units per month of ${data.product}.
        After one month, the actual production is <strong>${data.actual}</strong> units.
        The lead time is based on <strong>${data.days}</strong> working days per month,
        and the time of study is <strong>${data.months}</strong> months.
      </p>

      <h3>1. Process Chart</h3>
      <p>
        The process chart starts with receiving raw materials for Part I, Part II, and Part III,
        then moves to manufacturing processes, then assembly operations, and finally shipment.
        The system groups all operations by stage and displays the flow of work visually.
      </p>

      <h3>2. Gantt Chart</h3>
      <p>
        The Gantt chart shows that the longest activity is
        <strong>${displayOperation(bottleneck)}</strong>
        with a lead time of <strong>${bottleneck.lead}</strong>.
        This operation controls the production schedule more than the short assembly and shipment operations.
      </p>

      <h3>3. Operation Plan</h3>
      <p>
        Required daily production = <strong>${requiredDaily.toFixed(2)}</strong> unit/day.<br>
        Actual daily production = <strong>${actualDaily.toFixed(2)}</strong> unit/day.<br>
        Production shortage = <strong>${gap}</strong> units/month.<br>
        Current efficiency = <strong>${efficiency.toFixed(0)}%</strong>.
      </p>

      <h3>4. Line Balancing and Conclusion</h3>
      <p>
        The line is not balanced because raw material and manufacturing activities take much longer
        than assembly and shipment activities. The main bottleneck is
        <strong>${bottleneck.event}</strong> in <strong>${bottleneck.part}</strong>.
        The company should reduce long lead times, improve supplier performance,
        increase capacity at critical operations, and keep safety stock for important parts.
      </p>

      <h3>5. Risk Prediction</h3>
      <p>
        The risk of each operation is calculated by dividing operation lead time by working days per month.
        If the result is less than the entered safety ratio, the operation is considered risky and needs treatment such as reducing lead time, increasing capacity, or preparing safety stock.
      </p>

      <h3>Final Recommendation</h3>
      <p>
        To meet demand, the factory must increase production from
        <strong>${data.actual}</strong> units/month to
        <strong>${data.demand}</strong> units/month, monitor production weekly,
        and focus improvement efforts on the bottleneck operation first.
      </p>
    `;
  }
}

function recalculate() {
  const data = getInputs();

  renderDashboard(data);
  renderTable();
  renderProcessChart();
  renderFlowChart();
  renderLOBChart(data);
  renderGantt();
  renderPlan(data);
  renderLineBalancing();
  renderRiskPrediction(data);
  renderReport(data);
}

document.getElementById("aboutModal").addEventListener("click", function(event) {
  if (event.target.id === "aboutModal") {
    closeAboutModal();
  }
});

applyLanguage();
recalculate();
