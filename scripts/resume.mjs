import fs from "node:fs";
const objects = [],
  links = [];
let stream = "",
  y = 758;
function text(label, x, size, bold = false, url) {
  const safe = label.replace(/[\\()]/g, "\\$&");
  stream +=
    "BT /F" +
    (bold ? 2 : 1) +
    " " +
    size +
    " Tf " +
    (url ? "0.16 0.29 0.70" : "0.07 0.11 0.19") +
    " rg " +
    x +
    " " +
    y +
    " Td (" +
    safe +
    ") Tj ET\n";
  if (url)
    links.push(
      "<< /Type /Annot /Subtype /Link /Rect [" +
        x +
        " " +
        (y - 2) +
        " " +
        (x + label.length * size * 0.54) +
        " " +
        (y + size) +
        "] /Border [0 0 0] /A << /S /URI /URI (" +
        url +
        ") >> >>",
    );
}
function section(title) {
  y -= 9;
  text(title, 38, 12, true);
  y -= 5;
  stream += "0.35 0.42 0.62 RG 0.5 w 38 " + y + " m 574 " + y + " l S\n";
  y -= 15;
}
function entry(title, date, lines, url) {
  text(title, 38, 10.8, true, url);
  text(date, 457, 9.6, true);
  y -= 14;
  for (const line of lines) {
    text(line, 38, 10);
    y -= 13;
  }
  y -= 4;
}
text("Vivek Kumar Yadav", 38, 23, true);
y -= 20;
text("Janakpur, Nepal", 38, 10);
text("vivek97465@gmail.com", 165, 10, false, "mailto:vivek97465@gmail.com");
text("LinkedIn", 360, 10, true, "https://www.linkedin.com/in/vivek1314/");
text("GitHub", 445, 10, true, "https://github.com/vivek0527");
y -= 15;
section("EDUCATION");
entry("National Institute of Technology Rourkela", "Aug 2023 - Jul 2027", [
  "B.Tech in Computer Science and Engineering, Rourkela, Odisha. Expected graduation in July 2027.",
  "Coursework: Data Structures and Algorithms, DBMS, AI, Machine Learning, Computer Networks, Operating Systems.",
]);
section("RESEARCH EXPERIENCE");
entry(
  "Rice Variety Classification | NIT Rourkela",
  "Jul - Nov 2026",
  [
    "Built a classifier on 75,000 RGB grain images across Arborio, Basmati, Ipsala, Jasmine and Karacadag.",
    "Compared ImageNet-pretrained VGG16 and Swin Transformer with a stratified 70/15/15 split.",
    "Swin achieved 98.78% accuracy and macro F1 with about 79.5% fewer parameters than VGG16.",
  ],
  "https://github.com/vivek0527/rice-image-classification-",
);
entry(
  "Pancreatic Tumor Classification | GLA University",
  "Jun 2026",
  [
    "Compared 36 pipelines for CT classification of pancreatic ductal adenocarcinoma and normal tissue.",
    "Paired ResNet-50, InceptionV3, MobileViT and Swin Transformer with nine classifiers. Used MD5 deduplication",
    "and patient-level stratified splits. ResNet-50 with KNN reached 98.60% +/- 1.30% accuracy and",
    "98.63% +/- 1.27% F1 on unseen patients.",
  ],
  "https://github.com/vivek0527/pancreas_tumor",
);
section("ENGINEERING PROJECTS");
entry(
  "TravelBuddy | Next.js, TypeScript, PostgreSQL, Prisma, Docker",
  "2026",
  [
    "Built traveller, provider, staff and admin workflows for service discovery, booking and management.",
    "Developed an LLM trip planner and retrieval-augmented recommendations grounded in destination data.",
    "Designed relational models and documented API integrations, booking flows and Docker testing workflows.",
  ],
  "https://github.com/211abhi/OrbyaTravels/tree/main/docs",
);
entry(
  "Digital Campus | Next.js, React, PostgreSQL, Prisma, Tailwind CSS",
  "2026",
  [
    "Built a multi-tenant ERP with 13 role-based portals across attendance, exams, finance and payroll.",
    "Implemented assignments, grading, report cards, fee allocations, payments, receipts and communication.",
    "Developed REST APIs with JWT authentication, bcrypt hashing, authorization middleware and Prisma.",
  ],
  "https://github.com/vivek0527/collegeerp",
);
section("TECHNICAL SKILLS");
for (const line of [
  "Languages: Python, C++, Java, JavaScript, TypeScript, SQL",
  "Frameworks: Next.js, React, Node.js, FastAPI, Tailwind CSS, Prisma ORM",
  "Databases: PostgreSQL, MySQL, MongoDB, Supabase",
  "ML / AI: TensorFlow, scikit-learn, computer vision, deep learning, machine learning",
  "Cloud and DevOps: Docker, Git, GitHub, REST APIs, JWT, Supabase Auth",
  "Tools: VS Code, Jupyter, NumPy, Pandas, Firebase",
]) {
  text(line, 38, 10);
  y -= 14;
}
section("LEADERSHIP AND ACTIVITIES");
entry("CodeQuity Hackathon | NIT Rourkela", "Jul 2025", [
  "Collaborated on digital tools for community challenges and received recognition for contributions.",
]);
entry("College Fest Volunteer | NIT Rourkela", "Spring 2024", [
  "Helped organize technical workshops and managed student registrations.",
]);
if (y < 20) throw Error("Overflow");
objects.push(
  "<< /Type /Catalog /Pages 2 0 R >>",
  "<< /Type /Pages /Count 1 /Kids [3 0 R] >>",
  "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R /Annots [" +
    links.map((_, i) => 7 + i + " 0 R").join(" ") +
    "] >>",
  "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
  "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>",
  "<< /Length " + stream.length + " >>\nstream\n" + stream + "endstream",
  ...links,
);
let pdf = "%PDF-1.4\n",
  xref = "xref\n0 " + (objects.length + 1) + "\n0000000000 65535 f \n";
objects.forEach((obj, i) => {
  xref += String(pdf.length).padStart(10, "0") + " 00000 n \n";
  pdf += i + 1 + " 0 obj\n" + obj + "\nendobj\n";
});
fs.writeFileSync(
  "public/Vivek_Kumar_Yadav.pdf",
  pdf +
    xref +
    "trailer\n<< /Size " +
    (objects.length + 1) +
    " /Root 1 0 R >>\nstartxref\n" +
    pdf.length +
    "\n%%EOF\n",
);
