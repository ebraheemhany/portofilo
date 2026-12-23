import type { StaticImageData } from "next/image";
import type { IconType } from "react-icons";
import {
  SiCloudinary,
  SiCss,
  SiDocker,
  SiExpress,
  SiFirebase,
  SiGit,
  SiGithub,
  SiGithubactions,
  SiGoogle,
  SiGooglegemini,
  SiHtml5,
  SiJavascript,
  SiJsonwebtokens,
  SiMui,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPostman,
  SiRailway,
  SiReact,
  SiReacthookform,
  SiReactquery,
  SiRedux,
  SiShadcnui,
  SiSocketdotio,
  SiStyledcomponents,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
  SiZod,
} from "react-icons/si";

import mizanImage from "@/public/mizan_image.png";
import yallaImage from "@/public/yalla_image.png";
import masarImage from "@/public/masar_image.png";
import solarImage from "@/public/dash_image.png";
import hospitalImage from "@/public/hospitall_image.png";
import storeImage from "@/public/reda_image.png";

export type Locale = "en" | "ar";
export type Localized = { en: string; ar: string };
export type Text = string | Localized;

export function pick(value: Text, locale: Locale): string {
  return typeof value === "string" ? value : value[locale];
}

export const profile = {
  name: "Ebraheem Hany",
  email: "ebraheemhany2004@gmail.com",
  emailCompose:
    "https://mail.google.com/mail/?view=cm&fs=1&to=ebraheemhany2004@gmail.com",
  phone: "+20 105 093 1447",
  phoneHref: "tel:+201050931447",
  github: "https://github.com/ebraheemhany",
  githubLabel: "github.com/ebraheemhany",
  linkedin: "https://www.linkedin.com/in/ebraheem-hany2004",
  linkedinLabel: "linkedin.com/in/ebraheem-hany2004",
  cv: "/Ebraheem_Hany_CV.pdf",
  siteUrl: "https://portofilo-six.vercel.app",
};

/* ------------------------------------------------------------------ */
/* Projects                                                            */
/* ------------------------------------------------------------------ */

export type Project = {
  slug: string;
  title: Text;
  kind: Localized;
  summary: Localized;
  highlights?: { en: string[]; ar: string[] };
  stack: Text[];
  image: StaticImageData;
  link: string;
};

export const projects: Project[] = [
  {
    slug: "mizan",
    title: "Mizan",
    kind: {
      en: "Multi-tenant SaaS · CRM & accounting",
      ar: "منصة SaaS متعددة الشركات · إدارة العملاء والمحاسبة",
    },
    summary: {
      en: "A CRM and accounting SaaS that helps small companies manage clients, deals, invoices and their books. I took it from database design to deployment.",
      ar: "نظام CRM ومحاسبة يساعد الشركات الصغيرة على إدارة العملاء والصفقات والفواتير وحساباتها. بنيته من تصميم قاعدة البيانات حتى النشر.",
    },
    highlights: {
      en: [
        "Designed and built the PostgreSQL schema, the REST API in Node.js and Express, and the Next.js front end, deployed on Railway.",
        "Four user roles (Owner, Accountant, Sales, Viewer) checked on both the API and the UI, plus email verification, team invitations and secure password reset.",
        "CRM module: client list with CSV import, a drag-and-drop sales pipeline with conversion rates and lost-deal reasons, and tasks with a calendar.",
        "Clients accept quotes from a public link, and a quote becomes an invoice in one click. Invoices export to PDF and send payment reminders.",
        "Every invoice, payment and expense creates its journal entry automatically (double-entry), with month-end closing and a trial balance.",
        "P&L, balance sheet, cash flow, receivables aging and VAT reports, exported to PDF or Excel. Recurring invoices and subscription renewals run as scheduled jobs.",
      ],
      ar: [
        "صمّمت وبنيت قاعدة بيانات PostgreSQL والـ REST API بـ Node.js و Express وواجهة Next.js، ونشرتها على Railway.",
        "أربعة أدوار للمستخدمين (مالك، محاسب، مبيعات، مشاهد) يتم التحقق منها في الـ API والواجهة معًا، مع تأكيد البريد الإلكتروني ودعوات الفريق واستعادة آمنة لكلمة المرور.",
        "وحدة CRM: قائمة عملاء مع استيراد CSV، ومسار مبيعات بالسحب والإفلات يعرض معدلات التحويل وأسباب خسارة الصفقات، ومهام مع تقويم.",
        "يقبل العميل عرض السعر من رابط عام، ويتحوّل العرض إلى فاتورة بضغطة واحدة. تُصدَّر الفواتير بصيغة PDF وتُرسَل تذكيرات الدفع.",
        "كل فاتورة ودفعة ومصروف يُنشئ قيده المحاسبي تلقائيًا (قيد مزدوج)، مع إقفال نهاية الشهر وميزان المراجعة.",
        "تقارير الأرباح والخسائر والميزانية والتدفقات النقدية وأعمار الديون وضريبة القيمة المضافة، بتصدير PDF أو Excel. والفواتير المتكررة وتجديد الاشتراكات تعمل كمهام مجدولة.",
      ],
    },
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "REST API",
      { en: "i18n (Arabic/English, RTL)", ar: "i18n (عربي/إنجليزي، RTL)" },
      "Railway",
    ],
    image: mizanImage,
    link: "https://mizanfront-production.up.railway.app/en",
  },
  {
    slug: "yalla-book",
    title: "Yalla Book",
    kind: { en: "Social media platform", ar: "منصة تواصل اجتماعي" },
    summary: {
      en: "A social app built from scratch: posts, likes, comments, follows and stories, with real-time chat.",
      ar: "تطبيق تواصل اجتماعي مبني من الصفر: منشورات وإعجابات وتعليقات ومتابعات وقصص، مع محادثات لحظية.",
    },
    highlights: {
      en: [
        "Wrote the REST API in Node.js and PostgreSQL, organized into repository, service and controller layers.",
        "Added real-time chat with Socket.io and a notifications system.",
        "Sign-in with email and password or Google, plus password reset through a one-time code sent by email.",
        "Front end in Next.js and Tailwind CSS with TanStack Query; images and videos are uploaded through Cloudinary.",
      ],
      ar: [
        "كتبت الـ REST API بـ Node.js و PostgreSQL مقسّمًا إلى طبقات repository و service و controller.",
        "أضفت محادثات لحظية بـ Socket.io ونظامًا للإشعارات.",
        "تسجيل الدخول بالبريد الإلكتروني وكلمة المرور أو بحساب Google، واستعادة كلمة المرور برمز لمرة واحدة يُرسَل بالبريد.",
        "الواجهة بـ Next.js و Tailwind CSS مع TanStack Query، ورفع الصور والفيديوهات عبر Cloudinary.",
      ],
    },
    stack: [
      "Next.js",
      "Tailwind CSS",
      "TanStack Query",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Socket.io",
      "Cloudinary",
    ],
    image: yallaImage,
    link: "https://social-app-8jsk.vercel.app",
  },
  {
    slug: "masar",
    title: "Masar",
    kind: {
      en: "Travel and transport booking platform",
      ar: "منصة حجز رحلات ونقل",
    },
    summary: {
      en: "Limousine and fast-track airport booking, guided by an AI assistant built on the Gemini API.",
      ar: "حجز الليموزين وخدمة المطار السريعة، مع مساعد ذكي مبني على Gemini API يرشد المستخدم خلال الحجز.",
    },
    highlights: {
      en: [
        "Integrated the Gemini API into an AI assistant that guides users through bookings, answers questions about services, points them to current offers and displays routes on a map.",
        "Built the limousine and fast-track airport booking flows, with airport search by trip type and a step-by-step trip details form.",
        "Shared trip details across booking pages with Redux Toolkit.",
        "Sign-in with email and password, Google, and one-time codes sent by email.",
      ],
      ar: [
        "دمجت Gemini API في مساعد ذكي يرشد المستخدم خلال الحجز، ويجيب عن أسئلة الخدمات، ويعرض العروض الحالية والمسارات على الخريطة.",
        "بنيت مسارات حجز الليموزين وخدمة المطار السريعة، مع بحث عن المطارات حسب نوع الرحلة ونموذج لتفاصيل الرحلة على خطوات.",
        "مشاركة تفاصيل الرحلة بين صفحات الحجز باستخدام Redux Toolkit.",
        "تسجيل الدخول بالبريد الإلكتروني وكلمة المرور أو Google أو برموز لمرة واحدة تُرسَل بالبريد.",
      ],
    },
    stack: ["Next.js", "Redux Toolkit", "Tailwind CSS", "shadcn/ui", "Gemini API"],
    image: masarImage,
    link: "https://masar-olive.vercel.app/en",
  },
  {
    slug: "solar-gis",
    title: {
      en: "GIS Smart Solar Energy Management",
      ar: "نظام GIS الذكي لإدارة الطاقة الشمسية",
    },
    kind: {
      en: "Decision support system · Graduation project, Ain Shams University, 2025",
      ar: "نظام دعم قرار · مشروع تخرّج، جامعة عين شمس، 2025",
    },
    summary: {
      en: "A solar energy dashboard I designed and built from scratch as part of a team graduation project.",
      ar: "لوحة تحكم للطاقة الشمسية صمّمتها وبنيتها من الصفر ضمن مشروع تخرّج جماعي.",
    },
    highlights: {
      en: [
        "Interactive charts for energy production, solar irradiance, weather impact and battery storage.",
        "A layered GIS map (solar farms, rooftop panels, substations, storage, transmission lines) combined with a station monitoring table.",
        "A decision-support section that ranks candidate zones for new solar farms, and a simulation tool for testing weather, demand and storage scenarios.",
      ],
      ar: [
        "رسوم بيانية تفاعلية لإنتاج الطاقة والإشعاع الشمسي وتأثير الطقس وتخزين البطاريات.",
        "خريطة GIS متعددة الطبقات (مزارع شمسية، ألواح أسطح، محطات فرعية، تخزين، خطوط نقل) مع جدول لمراقبة المحطات.",
        "قسم لدعم القرار يرتّب المناطق المرشّحة لمزارع شمسية جديدة، وأداة محاكاة لاختبار سيناريوهات الطقس والطلب والتخزين.",
      ],
    },
    stack: ["React", { en: "Charting libraries", ar: "مكتبات الرسوم البيانية" }],
    image: solarImage,
    link: "https://solar-two-lovat.vercel.app",
  },
];

export const otherProjects: Project[] = [
  {
    slug: "hospital",
    title: { en: "Hospital Management", ar: "نظام إدارة مستشفى" },
    kind: { en: "Clinic operations system", ar: "نظام تشغيل عيادة" },
    summary: {
      en: "A system for managing a clinic's day-to-day operations.",
      ar: "نظام لإدارة العمليات اليومية لعيادة طبية.",
    },
    stack: ["React", "TypeScript", "Tailwind CSS"],
    image: hospitalImage,
    link: "https://hospitall-eo6m.vercel.app",
  },
  {
    slug: "smart-store",
    title: { en: "Smart Devices Store", ar: "متجر الأجهزة الذكية" },
    kind: { en: "E-commerce", ar: "تجارة إلكترونية" },
    summary: {
      en: "An online store for smart devices and phones, with a full cart and checkout through Stripe and Paymob.",
      ar: "متجر إلكتروني للأجهزة الذكية والهواتف، بعربة تسوق كاملة ودفع عبر Stripe و Paymob.",
    },
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Stripe"],
    image: storeImage,
    link: "https://reda-e-commerce.vercel.app",
  },
];

/* ------------------------------------------------------------------ */
/* Experience & education                                              */
/* ------------------------------------------------------------------ */

export type Job = {
  company: string;
  role: Localized;
  /** null means the role is current */
  period: Localized | null;
  product?: Localized;
  points: { en: string[]; ar: string[] };
};

export const experience: Job[] = [
  {
    company: "Branspect",
    role: { en: "Full Stack Developer", ar: "مطوّر Full Stack" },
    period: null,
    product: {
      en: "Overa: multi-tenant SaaS business platform (CRM, HR, ATS, Tasks, Chat, Meetings)",
      ar: "Overa: منصة أعمال SaaS متعددة الشركات (CRM، الموارد البشرية، التوظيف، المهام، المحادثات، الاجتماعات)",
    },
    points: {
      en: [
        "Work on both the front end and the back end of Overa, a multi-tenant platform that combines CRM, HR, recruitment, time tracking, tasks and projects, performance KPIs, team chat and meetings.",
        "Build features with company-level data isolation and role-based permissions for admins, HR managers, team leads and employees.",
        "Contributed to Overa Jobs, the public job board where candidates search and apply for openings from every company on the platform.",
        "Implement Arabic and English (RTL) screens with light and dark themes based on the team's design system.",
        "Pick up tickets with clear acceptance criteria and ship them after code review and testing.",
      ],
      ar: [
        "أعمل على الواجهة الأمامية والخلفية لـ Overa، منصة متعددة الشركات تجمع إدارة العملاء والموارد البشرية والتوظيف وتتبّع الوقت والمهام والمشاريع ومؤشرات الأداء ومحادثات الفريق والاجتماعات.",
        "أبني ميزات تعزل بيانات كل شركة وتطبّق صلاحيات حسب الدور للمديرين ومديري الموارد البشرية وقادة الفرق والموظفين.",
        "ساهمت في Overa Jobs، لوحة الوظائف العامة التي يبحث فيها المرشحون عن الوظائف المتاحة في كل شركات المنصة ويتقدّمون لها.",
        "أنفّذ شاشات بالعربية والإنجليزية (RTL) بوضعين فاتح وداكن وفق نظام التصميم الخاص بالفريق.",
        "أستلم المهام بمعايير قبول واضحة وأسلّمها بعد مراجعة الكود والاختبار.",
      ],
    },
  },
  {
    company: "Blitz Armada",
    role: { en: "Front-End Developer", ar: "مطوّر واجهات أمامية" },
    period: { en: "Jun 2025 – Jul 2026", ar: "يونيو 2025 – يوليو 2026" },
    product: {
      en: "Layaly El Qahera: large-scale car and hotel booking platform",
      ar: "Layaly El Qahera: منصة كبيرة لحجز السيارات والفنادق",
    },
    points: {
      en: [
        "Worked with the team on every feature of Layaly El Qahera, a large-scale car and hotel booking platform.",
        "Contributed to live production products as part of a professional development team.",
      ],
      ar: [
        "عملت مع الفريق على كل ميزات Layaly El Qahera، منصة كبيرة لحجز السيارات والفنادق.",
        "ساهمت في منتجات تعمل فعليًا في بيئة الإنتاج ضمن فريق تطوير محترف.",
      ],
    },
  },
];

export const education = {
  institution: { en: "Ain Shams University", ar: "جامعة عين شمس" },
  detail: {
    en: "Faculty of Arts, Department of Geographic Information Systems (GIS)",
    ar: "كلية الآداب، قسم نظم المعلومات الجغرافية (GIS)",
  },
};

/* ------------------------------------------------------------------ */
/* Skills                                                              */
/* ------------------------------------------------------------------ */

export type Skill = { name: Text; icon?: IconType };

export const skillGroups: { key: string; items: Skill[] }[] = [
  {
    key: "languages",
    items: [
      { name: "JavaScript (ES6+)", icon: SiJavascript },
      { name: "TypeScript", icon: SiTypescript },
      { name: "SQL" },
      { name: "HTML5", icon: SiHtml5 },
      { name: "CSS3", icon: SiCss },
    ],
  },
  {
    key: "frontend",
    items: [
      { name: "React.js", icon: SiReact },
      { name: "Next.js 15 (App Router)", icon: SiNextdotjs },
      { name: "Redux Toolkit", icon: SiRedux },
      { name: "TanStack Query v5", icon: SiReactquery },
      { name: "Context API" },
      { name: "React Hook Form", icon: SiReacthookform },
      { name: "Zod", icon: SiZod },
      { name: { en: "Responsive Design", ar: "التصميم المتجاوب" } },
      { name: "i18n / RTL" },
    ],
  },
  {
    key: "backend",
    items: [
      { name: "Node.js", icon: SiNodedotjs },
      { name: "Express.js", icon: SiExpress },
      { name: "RESTful APIs" },
      { name: "Socket.io", icon: SiSocketdotio },
      { name: { en: "Background Jobs", ar: "المهام الخلفية (Background Jobs)" } },
      { name: { en: "PDF and Excel Generation", ar: "توليد ملفات PDF و Excel" } },
    ],
  },
  {
    key: "databases",
    items: [
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: { en: "Database Design", ar: "تصميم قواعد البيانات" } },
      { name: "pgAdmin" },
      { name: "Firebase", icon: SiFirebase },
    ],
  },
  {
    key: "auth",
    items: [
      { name: "JWT", icon: SiJsonwebtokens },
      { name: "Refresh Tokens" },
      { name: "Google OAuth", icon: SiGoogle },
      { name: "bcrypt" },
      {
        name: {
          en: "Role-Based Access Control (RBAC)",
          ar: "الصلاحيات حسب الدور (RBAC)",
        },
      },
      { name: { en: "Multi-tenancy", ar: "تعدد الشركات (Multi-tenancy)" } },
    ],
  },
  {
    key: "styling",
    items: [
      { name: "Tailwind CSS", icon: SiTailwindcss },
      { name: "shadcn/ui", icon: SiShadcnui },
      { name: "Material UI", icon: SiMui },
      { name: "Styled Components", icon: SiStyledcomponents },
    ],
  },
  {
    key: "devops",
    items: [
      { name: "Docker", icon: SiDocker },
      { name: "CI/CD (GitHub Actions)", icon: SiGithubactions },
      { name: "Git", icon: SiGit },
      { name: "GitHub", icon: SiGithub },
      { name: "Vercel", icon: SiVercel },
      { name: "Railway", icon: SiRailway },
      { name: "Postman", icon: SiPostman },
      { name: "Cloudinary", icon: SiCloudinary },
      { name: "VS Code" },
    ],
  },
  {
    key: "practices",
    items: [
      { name: "Agile / Scrum" },
      { name: { en: "Code Review", ar: "مراجعة الكود" } },
      {
        name: {
          en: "Layered Architecture (Controller, Service, Repository)",
          ar: "معمارية الطبقات (Controller، Service، Repository)",
        },
      },
      { name: { en: "API Integration", ar: "ربط الـ APIs" } },
    ],
  },
  {
    key: "domains",
    items: [
      { name: "SaaS" },
      { name: "CRM" },
      { name: { en: "Sales Pipeline", ar: "مسار المبيعات" } },
      { name: { en: "Invoicing and Accounting", ar: "الفواتير والمحاسبة" } },
      {
        name: {
          en: "HR and Recruitment (ATS)",
          ar: "الموارد البشرية والتوظيف (ATS)",
        },
      },
      { name: { en: "Subscription Billing", ar: "فوترة الاشتراكات" } },
    ],
  },
  {
    key: "ai",
    items: [{ name: "Gemini API", icon: SiGooglegemini }],
  },
];

/** The short list shown on the home page. */
export const coreStack: Skill[] = [
  { name: "Next.js", icon: SiNextdotjs },
  { name: "React", icon: SiReact },
  { name: "TypeScript", icon: SiTypescript },
  { name: "Node.js", icon: SiNodedotjs },
  { name: "Express", icon: SiExpress },
  { name: "PostgreSQL", icon: SiPostgresql },
  { name: "Socket.io", icon: SiSocketdotio },
  { name: "Tailwind CSS", icon: SiTailwindcss },
];
