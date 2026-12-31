import { z } from "zod";
export const github = "https://github.com/vivek0527";
export const linkedin = "https://www.linkedin.com/in/vivek1314/";
export const mail = "vivek97465@gmail.com";
const schema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  name: z.string(),
  repo: z.string(),
  kind: z.string(),
  when: z.string(),
  status: z.string(),
  tools: z.string(),
  intro: z.string(),
  problem: z.string(),
  flow: z.array(z.tuple([z.string(), z.string()])).min(3),
  data: z.string(),
  challenge: z.string(),
  result: z.string(),
  next: z.string(),
  sources: z.string(),
});
export type Project = z.infer<typeof schema>;
export const registry = schema.array().parse([
  {
    slug: "digital-campus",
    name: "Digital Campus",
    repo: "collegeerp",
    kind: "Enterprise software",
    when: "2026",
    status: "Implemented ERP",
    tools:
      "Next.js · React · TypeScript · Prisma · PostgreSQL · Tailwind CSS · JWT",
    intro:
      "Thirteen portals share one campus database. Follow an attendance entry from a teacher’s register to the student’s record.",
    problem:
      "Students, parents and staff need different views of the same academic record. Keeping separate copies makes corrections hard to reconcile. Digital Campus organizes people, classes and financial records around a college and checks who can act on them.",
    flow: [
      [
        "Portal",
        "React renders a role-specific workspace. Next.js groups the thirteen portal routes under one application. Tailwind supplies shared layout and type styles.",
      ],
      [
        "Identity",
        "The login handler compares the password hash with bcryptjs. A signed JWT carries user, role and college context. The proxy verifies it with jose before allowing a portal route.",
      ],
      [
        "REST handler",
        "POST /api/attendance checks the session and permits teachers, principals, vice principals and administrators. Missing class, dates or record arrays return 400. An absent session returns 401 and a disallowed role returns 403.",
      ],
      [
        "Prisma",
        "The handler maps the attendance list to create operations. Each row receives its college and marking user from the session. Prisma groups the writes in a transaction.",
      ],
      [
        "PostgreSQL",
        "Foreign keys connect attendance with the student, college, marking user and optional subject. An audit entry follows the batch. A successful API response returns success and a message.",
      ],
    ],
    data: "A College owns users and academic records. A Student links to a Class and may link to a Parent. Attendance carries a UUID, dateAD as a timestamp and dateBS as a Nepali date string. Class and college indexes support common lookups. A FeeStructure defines charges, a FeeAllocation tracks a student’s balance and Payment records a receipt against that allocation.",
    challenge:
      "A portal redirect controls navigation. API handlers must still check permissions and scope every record to the correct college. The attendance batch and its subsequent audit entry are separate operations, so the log can fail after a successful write.",
    result:
      "The route map contains 13 distinct role destinations. The schema and handlers cover attendance, exams, seating, assignments, grades, notices, salary slips and payments. Fee collection writes a payment and updates the balance in the same transaction.",
    next: "Add automated cross-college access tests, idempotent attendance retries and an atomic audit write. An offline queue would also need conflict handling before it could safely replay changes.",
    sources:
      "src/proxy.ts|src/app/api/auth/login/route.ts|src/app/api/attendance/route.ts|src/app/api/fees/route.ts|prisma/schema.prisma",
  },
  {
    slug: "travelbuddy",
    name: "TravelBuddy",
    repo: "211abhi/OrbyaTravels",
    kind: "AI travel platform",
    when: "2026",
    status: "Implemented workflows",
    tools: "Next.js · TypeScript · Prisma · PostgreSQL · RAG · Docker",
    intro:
      "Turn saved places into a Nepal itinerary using real catalogue entries. See how the planner keeps an AI suggestion connected to a bookable service.",
    problem:
      "A travel model can recommend a convincing place that a marketplace cannot locate or book. TravelBuddy, documented as Orbya Travel, uses a shared catalogue across traveller, provider, staff and administrator applications.",
    flow: [
      [
        "Save a place",
        "The traveller selects a map pin. POST /api/bucket-list creates or updates a saved item. Reordering stops or pinning a day gives the planner additional hints.",
      ],
      [
        "Retrieve",
        "POST /api/bucket-list/suggestions excludes saved places, ranks candidates by distance to their nearest saved anchor and takes up to 18 within the default 120 km radius. This is geographical retrieval. It needs no embedding index.",
      ],
      [
        "Generate",
        "The model sees the shortlisted names, categories and distances. It selects up to six and writes short explanations. The server drops selections outside the shortlist and can fall back to the distance ranking.",
      ],
      [
        "Plan",
        "POST /api/trip-plan checks usage allowance. It assembles ordered places, travel style, duration, up to 25 additional places and up to 40 approved listings. Structured output is matched back to catalogue titles.",
      ],
      [
        "Checkout",
        "An editable itinerary distinguishes places, bookable listings and custom text. POST /api/checkout selects linked services, rejects mixed currencies and creates a pending booking. Direct settlement leaves the provider responsible for remitting commission.",
      ],
    ],
    data: "Four Next.js apps share TypeScript packages in a pnpm and Turborepo workspace. Prisma describes one PostgreSQL database. BucketListItem connects a traveller to a Place. A trip has days and legs. A listing reference connects a leg to an approved provider service such as a hotel or rental. Docker supports local development.",
    challenge:
      "Ranking around the average of distant locations can put suggestions far from every planned stop. Using the closest saved place keeps each detour meaningful. Matching generated titles tolerates spelling differences but still needs validation before checkout.",
    result:
      "The suggestion route checks shortlist membership and has a distance-only fallback. The planner separates bookable services from free-text stops. The example below uses a small local dataset and makes no reservation or charge.",
    next: "Compare suggested detours against actual travel times and measure how often itinerary titles resolve to the right provider listing.",
    sources:
      "docs/02-architecture.md|docs/04-workflows.md|docs/05-money.md|docs/06-ai.md|apps/web/src/app/api/bucket-list/suggestions/route.ts|packages/types/src/geo.ts|packages/db/schema.prisma",
  },
  {
    slug: "rice-varieties",
    name: "Rice Variety Classification",
    repo: "rice-image-classification-",
    kind: "Computer vision",
    when: "NIT Rourkela · Jul – Nov 2026",
    status: "Research study",
    tools: "Python · PyTorch · VGG16 · Swin-T · Computer vision",
    intro:
      "Two models, five rice varieties and 75,000 images. The smaller transformer made 29 fewer mistakes on the held-out test set.",
    problem:
      "Several rice varieties look similar when viewed one grain at a time. I compared a convolutional network and a transformer on the same supervised task to find where model size and classification quality diverge.",
    flow: [
      [
        "Label",
        "Each RGB image has one of five labels. Arborio, Basmati, Ipsala, Jasmine and Karacadag each contribute 15,000 images.",
      ],
      [
        "Prepare",
        "Resize 250 × 250 images to 224 × 224 and normalize using ImageNet channel statistics. The training configuration includes horizontal and vertical flips, small rotations and changes in brightness and contrast.",
      ],
      [
        "Learn",
        "The VGG16 convolutional backbone learns local patterns through stacked filters. Swin-T uses shifted attention windows to connect nearby patches across layers. Both start from ImageNet weights.",
      ],
      [
        "Optimize",
        "PyTorch DataLoaders shuffle training batches. Cross-entropy penalizes incorrect class scores. Adam updates trainable weights, and validation metrics guide checkpoint selection.",
      ],
      [
        "Evaluate",
        "The model produces a score per class. The highest score gives the predicted variety. A confusion matrix compares actual labels against predictions. Its diagonal counts correct decisions and the other cells identify confusions.",
      ],
    ],
    data: "Stratified manifests assign 52,500 images to training, 11,250 to validation and 11,250 to testing. Each test class contains 2,250 images. Evaluation loaders preserve sample order and use the evaluation transform.",
    challenge:
      "An overall average hides class-level regressions. Swin improved Jasmine accuracy from 97.11% to 98.98% while Arborio fell from 98.84% to 97.51%. A smaller parameter count alone does not establish faster inference.",
    result:
      "Swin-T recorded 98.78% accuracy and macro F1 with 27,523,199 parameters. VGG16 recorded 98.52% for both metrics with 134,281,029 parameters. The respective error counts were 137 and 166 on the same test set.",
    next: "Test different cameras and lighting, inspect the Arborio misclassifications and benchmark both models on identical hardware.",
    sources: "README.md|config.yaml|src/dataset.py|src/train.py|run.py",
  },
  {
    slug: "pancreatic-ct",
    name: "Pancreatic Tumor Classification",
    repo: "pancreas_tumor",
    kind: "Medical imaging research",
    when: "GLA University · Jun 2026",
    status: "Research only",
    tools: "Python · TensorFlow · Keras · scikit-learn · ResNet-50 · KNN",
    intro:
      "A comparison of 36 pipelines for separating pancreatic ductal adenocarcinoma from normal tissue in CT images.",
    problem:
      "Multiple images can come from the same patient. A random image split risks testing a model on anatomy it has already seen. My research compared learned feature representations while keeping patients separate across partitions.",
    flow: [
      [
        "Group",
        "The comparative study removed exact duplicates with MD5 and used stratified patient-level splits. The unit of separation is the patient, even when that patient has multiple scans.",
      ],
      [
        "Extract",
        "ResNet-50, InceptionV3, MobileViT and Swin Transformer convert images into numerical feature vectors. Each backbone represents spatial patterns differently.",
      ],
      [
        "Classify",
        "Nine downstream classifiers paired with four backbones produce 36 pipelines. K-nearest neighbours votes using nearby labelled feature vectors. Its behaviour depends on feature representation and distance.",
      ],
      [
        "Evaluate",
        "The study reports accuracy and F1 on unseen patients. F1 combines precision and recall. Neither score establishes clinical safety or performance across institutions.",
      ],
    ],
    data: "The public repository documents a separate TensorFlow and Keras baseline. Its training script feeds 299 × 299 images through an Xception backbone, dropout, a 128-unit ReLU layer and a softmax output. Adamax optimizes categorical cross-entropy. The script saves a model and its class-index mapping.",
    challenge:
      "Searching many model combinations increases the risk of selecting a model that fits one dataset particularly well. Exact file deduplication cannot remove every near-duplicate. Independent patient cohorts are needed to establish generalization.",
    result:
      "The résumé reports 98.60% ± 1.30% accuracy and 98.63% ± 1.27% F1 for ResNet-50 plus KNN. These figures belong to the comparative study. The linked Xception training code is a separate experiment. This work is for research only and has no validated diagnostic use.",
    next: "Validate on an independent cohort, report patient-level sensitivity and specificity, and compare results across scanner types.",
    sources: "README.md|train.py|data_loader.py|evaluate.py",
  },
  {
    slug: "saral-biz",
    name: "Saral Biz",
    repo: "Sajilo-BIz",
    kind: "Commerce",
    when: "Software project",
    status: "Application prototype",
    tools: "Next.js · TypeScript · Supabase · PostgreSQL",
    intro:
      "A shop manager that connects itemized sales, customer credit and expenses.",
    problem:
      "A sale affects several records. A cashier needs to find products quickly and later determine what the customer has already paid.",
    flow: [
      [
        "Catalogue",
        "Products belong to categories. The data layer also manages customers and shop settings.",
      ],
      [
        "Bill",
        "A bill groups line items and tracks the customer’s payment. A payment update can settle the bill or leave a balance.",
      ],
      [
        "Storage",
        "The TypeScript adapter connects to Supabase when configured. Otherwise it stores demonstration records in browser local storage.",
      ],
    ],
    data: "The shared data module groups category, product, customer, bill, bill item and expense operations. The adapter selects the storage implementation at initialization.",
    challenge:
      "Local data persists only in that browser. It does not establish cross-device synchronization.",
    result:
      "The data layer implements bill lookup and payment updates and exposes a local demonstration mode.",
    next: "Test simultaneous payment updates and stock changes against a shared test database.",
    sources: "package.json|src/lib/db.ts|src/app/page.tsx",
  },
  {
    slug: "project-zero",
    name: "Project0",
    repo: "Project0",
    kind: "Education",
    when: "Software project",
    status: "Dashboard prototype",
    tools: "Next.js · TypeScript · Convex · Better Auth",
    intro:
      "A signed-in student dashboard with an overview of lectures, events and tasks.",
    problem:
      "Students need a quick way to see their day. The prototype organizes an academic overview behind an authenticated session.",
    flow: [
      [
        "Session",
        "The client checks the Better Auth session and distinguishes pending and signed-out states.",
      ],
      [
        "Navigation",
        "Once the session resolves, the router sends unsigned visitors to sign-in.",
      ],
      [
        "Dashboard",
        "The React page displays activity summaries and a student overview.",
      ],
    ],
    data: "The Convex user schema includes email, verification state, optional profile details and timestamps. Its email index supports lookup by address.",
    challenge:
      "A client-side redirect improves navigation. Server authorization is still required for protected records.",
    result:
      "Session handling and the dashboard UI are present. The displayed counts are interface examples.",
    next: "Connect academic events to verified course records and test access with separate accounts.",
    sources: "app/page.tsx|convex/schema.ts|package.json",
  },
  {
    slug: "sunshine",
    name: "Sunshine Cleaning",
    repo: "cleaning",
    kind: "Web design",
    when: "Website project",
    status: "Implemented website",
    tools: "Next.js · React · TypeScript",
    intro:
      "A London cleaning services website that explains what is included before visitors make an enquiry.",
    problem:
      "A service name alone rarely explains what a visit covers. The page moves from visual comparison to an explicit checklist.",
    flow: [
      [
        "Browse",
        "A service gallery and introduction organize the available options.",
      ],
      [
        "Compare",
        "The before-and-after slider helps visitors inspect the visual difference.",
      ],
      [
        "Enquire",
        "A process timeline, cleaning checklist and frequently asked questions lead into the booking call to action.",
      ],
    ],
    data: "The Next.js page composes individual React sections for the gallery, comparison, timeline and frequently asked questions.",
    challenge:
      "A media-rich page needs to preserve fast access to the checklist and booking action on small screens.",
    result:
      "The source implements the service presentation and enquiry journey. No conversion measurements are available.",
    next: "Measure gallery loading and test keyboard interaction across the comparison slider.",
    sources: "src/app/page.tsx|package.json|README.md",
  },
]);
export const featured = registry.slice(0, 4);
export const repoURL = (p: Project) =>
  p.repo.includes("/") ? "https://github.com/" + p.repo : github + "/" + p.repo;
export const roles = [
  ["Student", "Attendance history", "18 of 20 classes attended"],
  ["Parent", "Linked student", "2 assignments due"],
  ["Teacher", "Class register", "20 students enrolled"],
  ["Principal", "Academic overview", "4 classes reporting"],
  ["Vice principal", "Attendance review", "2 entries to review"],
  ["Accounts head", "Collections", "NPR 48,000 received"],
  ["Accounts officer", "Student balance", "NPR 2,000 due"],
  ["Admin", "User access", "3 accounts to review"],
  ["Chairperson", "Institution summary", "4 departments"],
  ["HR", "Monthly payroll", "8 salary slips"],
  ["Librarian", "Circulation", "3 books due"],
  ["Exam department", "Results", "24 grades entered"],
  ["Reception", "Enquiries", "2 visits scheduled"],
];
export const rice = [
  ["Arborio", 98.84, 97.51],
  ["Basmati", 97.64, 98.22],
  ["Ipsala", 99.91, 99.91],
  ["Jasmine", 97.11, 98.98],
  ["Karacadag", 99.11, 99.29],
] as const;
export const skills = [
  [
    "Programming",
    "TypeScript",
    "Typed input connects the traveller’s saved places to a structured trip request.",
    1,
  ],
  [
    "Frontend",
    "React",
    "The dashboard reacts to the current role and displays the relevant academic records.",
    0,
  ],
  [
    "Backend",
    "Next.js",
    "Route handlers validate an attendance batch before writing it.",
    0,
  ],
  [
    "Databases",
    "Prisma / PostgreSQL",
    "A payment and a balance change share a transaction.",
    0,
  ],
  [
    "AI",
    "Retrieval",
    "Nearest-place ranking limits what the language model can recommend.",
    1,
  ],
  [
    "Vision",
    "PyTorch",
    "Dataset loaders isolate training augmentation from evaluation.",
    2,
  ],
  [
    "Vision",
    "TensorFlow",
    "Keras combines a feature backbone with dropout and a classification head.",
    3,
  ],
  [
    "Deployment",
    "Docker",
    "The travel workspace documents container-based development and testing.",
    1,
  ],
  [
    "Fundamentals",
    "Algorithms",
    "KNN classifies representations using distances to labelled examples.",
    3,
  ],
  [
    "Tools",
    "Git / GitHub",
    "Source files and experiment settings accompany the benchmark results.",
    2,
  ],
] as const;
