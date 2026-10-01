// Restored from the deployed ProcureSmart build so the UI matches it exactly.
// Names are still the minified ones; they get renamed as the code is refactored.
/* eslint-disable */
import * as J from 'react'
import { createRoot } from 'react-dom/client'
import './live.css'
import { clearApiKey, getApiKey, hasApiKey, onApiKeyChange, runAgent, saveApiKey, testApiKey } from './ai/deepseek'

import productsData from './data/products.json'

// The deployed site talks to Vercel functions. Locally these run in the browser:
// products come from a snapshot of GET /api/products, and the other calls reject
// so the app uses the same client-side fallbacks it already has.
async function iv() {
  return productsData;
}
async function cv() {
  throw new Error("Assistant API is not available locally");
}
async function Pf() {
  throw new Error("Cart API is not available locally");
}
async function uv(d, r) {
  const selected = [...productsData.products, ...Ms].filter(p => r.includes(p.id));
  const best = [...selected].sort((a, b) => b.fitScore - a.fitScore)[0];
  const summary = `${best ? best.name : "The selected product"} has the strongest available balance of fit score, peer evidence and implementation support among the selected products.`;
  return {
    approvalPack: {
      id: `approval-pack-${d}`,
      workflowId: d,
      productIds: r,
      title: "Evidence-led approval pack",
      sections: ["Need statement", "Product shortlist", "Three quotation comparison", "Peer evidence", "Recommended option", "Risk assessment", "Decision record"],
      generatedAt: new Date().toISOString(),
      summary
    }
  };
}
const Da = [{
  id: "fag1243",
  catalogueCode: "FAG1243",
  name: "Breathing system AquaNASE nasal high flow system 5mm - non returnable",
  category: "Breathing system",
  supplier: "ARMSTRONG MEDICAL LTD",
  brand: "Armstrong Medical Ltd",
  mpc: "AMNS1005",
  gtin: "05060708931223",
  unitOfIssue: "Box of 30",
  size: "5mm",
  clinicalArea: "Airway care / Respiratory support",
  returnStatus: "Non-returnable item",
  productType: "Single-use respiratory consumable",
  procurementNote: "5 days lead time. Suitable for planned respiratory stock replenishment.",
  dataSource: "NHS catalogue / supplier listing",
  leadTime: "5 days lead time",
  unitPrice: 119,
  benchmarkLow: 110,
  benchmarkHigh: 132,
  rating: 4.1,
  clinicianScore: 4.1,
  fitScore: 88,
  organisationsUsing: 87,
  verifiedReviews: 128,
  annualCost: 14280,
  warranty: "3 years",
  integration: "EMIS, SystmOne",
  implementationSupport: "Standard",
  imageTone: "blue",
  aiRationale: "Strong baseline consumable with clear catalogue identifiers and predictable lead time."
}, {
  id: "fag4212",
  catalogueCode: "FAG4212",
  name: "Tracheostomy Tube Accessories Dressing Advazorb lite 80mm x 80mm - NON RETURNABLE ITEM",
  category: "Tracheostomy care dressing",
  supplier: "INSIGHT MEDICAL PRODUCTS LIMITED",
  brand: "Advancis Medical Advazorb",
  mpc: "CR/4212",
  gtin: "05060031476118",
  unitOfIssue: "Pack of 20",
  size: "80mm x 80mm",
  clinicalArea: "Airway care / Respiratory support",
  returnStatus: "Non-returnable item",
  productType: "Single-use consumable dressing",
  procurementNote: "Suitable for routine stock management and tracheostomy site care.",
  dataSource: "NHS catalogue / supplier listing",
  unitPrice: 112,
  benchmarkLow: 108,
  benchmarkHigh: 128,
  rating: 4.7,
  clinicianScore: 4.7,
  fitScore: 92,
  organisationsUsing: 156,
  verifiedReviews: 214,
  annualCost: 13440,
  warranty: "5 years",
  integration: "EMIS, SystmOne, Vision",
  implementationSupport: "Comprehensive",
  imageTone: "teal",
  aiRationale: "Evidence-aligned, widely used and suitable for routine airway care."
}, {
  id: "fag4279",
  catalogueCode: "FAG4279",
  name: "Breathing system Air-Guard Clear",
  category: "Breathing system",
  supplier: "INTERSURGICAL LTD",
  brand: "Intersurgical",
  mpc: "1790000",
  gtin: "05030267044832",
  unitOfIssue: "Box of 50",
  size: "Standard breathing circuit",
  clinicalArea: "Airway care / Respiratory support",
  returnStatus: "Supplier return policy applies",
  productType: "Single-use breathing system",
  procurementNote: "Suitable comparator, but current quote is above peer benchmark.",
  dataSource: "NHS catalogue / supplier listing",
  unitPrice: 142,
  benchmarkLow: 118,
  benchmarkHigh: 130,
  rating: 3.6,
  clinicianScore: 3.6,
  fitScore: 74,
  organisationsUsing: 42,
  verifiedReviews: 76,
  annualCost: 15620,
  warranty: "2 years",
  integration: "EMIS",
  implementationSupport: "Standard",
  imageTone: "violet",
  aiRationale: "Suitable device, but current quote is above peer benchmark and support is lighter."
}, {
  id: "fag4128",
  catalogueCode: "FAG4128",
  name: "CPAP system AQUAVENT NEO neonatal CPAP limb for Infant Flow - NON RETURNABLE",
  category: "CPAP system",
  supplier: "ARMSTRONG MEDICAL LTD",
  brand: "Armstrong Medical Ltd",
  mpc: "AMCP1409-090",
  gtin: "25059443001944",
  unitOfIssue: "Box of 20",
  size: "Neonatal limb",
  clinicalArea: "Airway care / Respiratory support",
  returnStatus: "Non-returnable item",
  productType: "Single-use respiratory consumable",
  procurementNote: "5 days lead time. Review neonatal pathway relevance before selection.",
  dataSource: "NHS catalogue / supplier listing",
  leadTime: "5 days lead time",
  unitPrice: 136,
  benchmarkLow: 121,
  benchmarkHigh: 139,
  rating: 4,
  clinicianScore: 4,
  fitScore: 81,
  organisationsUsing: 54,
  verifiedReviews: 93,
  annualCost: 14680,
  warranty: "Supplier policy",
  integration: "NHS catalogue",
  implementationSupport: "Standard",
  imageTone: "blue",
  aiRationale: "Relevant respiratory consumable, but neonatal use case should be confirmed."
}];
const sv = [{
  id: "sarah-jenkins",
  clinician: "Dr. Sarah Jenkins",
  role: "GP Partner",
  organisation: "Central London PCN",
  rating: 4.8,
  quote: "Significantly reduced dressing changes for our community tracheostomy patients.",
  verified: true
}, {
  id: "david-thorne",
  clinician: "Mr. David Thorne",
  role: "Procurement Lead",
  organisation: "Northfield PCN",
  rating: 4.6,
  quote: "Pricing showed this was 12% below our regional average after rollout.",
  verified: true
}, {
  id: "helen-wong",
  clinician: "Dr. Helen Wong",
  role: "Clinical Safety Officer",
  organisation: "Midshire Primary Care",
  rating: 4.7,
  quote: "Training and onboarding were practical enough for four practices in one month.",
  verified: true
}, {
  id: "nisha-grant",
  clinician: "Ms. Nisha Grant",
  role: "Procurement Lead",
  organisation: "Islington PCN",
  rating: 4.5,
  quote: "The product matched our catalogue requirements and reduced the number of supplier clarifications.",
  verified: true
}, {
  id: "amina-patel",
  clinician: "Dr. Amina Patel",
  role: "Respiratory Lead",
  organisation: "Barnet Primary Care",
  rating: 4.8,
  quote: "We saw more consistent stock handling once the item was standardised across practices.",
  verified: true
}, {
  id: "oliver-reed",
  clinician: "Mr. Oliver Reed",
  role: "Primary Care Buyer",
  organisation: "Camden Health Partnership",
  rating: 4.4,
  quote: "Lead times were stable enough for routine replenishment, with clear non-returnable item handling.",
  verified: true
}, {
  id: "priya-mensah",
  clinician: "Dr. Priya Mensah",
  role: "GP Partner",
  organisation: "Westway Primary Care",
  rating: 4.7,
  quote: "The dressing was easy to justify because peer usage and cost benchmarks were visible together.",
  verified: true
}, {
  id: "claire-donovan",
  clinician: "Ms. Claire Donovan",
  role: "Practice Manager",
  organisation: "Enfield PCN",
  rating: 4.6,
  quote: "Procurement admin was simpler because the product identifiers were complete and reusable.",
  verified: true
}, {
  id: "marcus-ellis",
  clinician: "Dr. Marcus Ellis",
  role: "Clinical Governance Lead",
  organisation: "North Central London",
  rating: 4.5,
  quote: "The evidence pack gave our approval group enough peer context to make a faster decision.",
  verified: true
}, {
  id: "rhea-langford",
  clinician: "Ms. Rhea Langford",
  role: "Community Services Lead",
  organisation: "Tower Hamlets GP Care Group",
  rating: 4.6,
  quote: "Peer comments helped us compare implementation effort before moving the item into final approval.",
  verified: true
}];
const nc = {
  fag1243: {
    productId: "fag1243",
    organisationName: "North London PCN",
    evidenceTitle: "Peer evidence",
    evidenceSummary: "Verified clinician reviews, respiratory stock adoption and implementation evidence.",
    mapTitle: "London Adoption Map",
    mapSubtitle: "Live deployment tracking across London ICS",
    activeLeads: "06",
    credibilityScore: 4.3,
    credibilityReviewCount: 118,
    verifiedUsers: 87,
    pins: [{
      label: "04",
      tone: "blue",
      x: 30,
      y: 36
    }, {
      label: "02",
      tone: "teal",
      x: 66,
      y: 52
    }, {
      label: "06",
      tone: "green",
      x: 48,
      y: 72
    }],
    reviews: [{
      id: "amina-patel",
      clinician: "Dr. Amina Patel",
      role: "Respiratory Lead",
      organisation: "Barnet Primary Care",
      rating: 4.4,
      quote: "Lead time was predictable enough for planned respiratory stock replenishment.",
      verified: true
    }, {
      id: "claire-donovan",
      clinician: "Ms. Claire Donovan",
      role: "Practice Manager",
      organisation: "Enfield PCN",
      rating: 4.2,
      quote: "The catalogue identifiers made repeat ordering straightforward for our admin team.",
      verified: true
    }, {
      id: "reuben-shah",
      clinician: "Dr. Reuben Shah",
      role: "GP Partner",
      organisation: "Haringey Collaborative",
      rating: 4.3,
      quote: "A reliable baseline item, with fewer substitutions than our previous order route.",
      verified: true
    }]
  },
  fag4212: {
    productId: "fag4212",
    organisationName: "North London PCN",
    evidenceTitle: "Peer evidence",
    evidenceSummary: "Verified clinician reviews, regional adoption and implementation evidence.",
    mapTitle: "London Adoption Map",
    mapSubtitle: "Live deployment tracking across London ICS",
    activeLeads: "08",
    credibilityScore: 4.8,
    credibilityReviewCount: 142,
    verifiedUsers: 156,
    pins: [{
      label: "05",
      tone: "blue",
      x: 31,
      y: 36
    }, {
      label: "03",
      tone: "teal",
      x: 72,
      y: 58
    }, {
      label: "08",
      tone: "green",
      x: 46,
      y: 72
    }],
    reviews: sv
  },
  fag4279: {
    productId: "fag4279",
    organisationName: "North London PCN",
    evidenceTitle: "Peer evidence",
    evidenceSummary: "Verified peer benchmark data and support evidence for selected comparator review.",
    mapTitle: "London Adoption Map",
    mapSubtitle: "Comparator deployment tracking across London ICS",
    activeLeads: "04",
    credibilityScore: 3.9,
    credibilityReviewCount: 76,
    verifiedUsers: 42,
    pins: [{
      label: "01",
      tone: "blue",
      x: 38,
      y: 42
    }, {
      label: "03",
      tone: "teal",
      x: 63,
      y: 48
    }, {
      label: "04",
      tone: "green",
      x: 52,
      y: 70
    }],
    reviews: [{
      id: "helen-wong",
      clinician: "Dr. Helen Wong",
      role: "Clinical Safety Officer",
      organisation: "Midshire Primary Care",
      rating: 3.8,
      quote: "The item was suitable, but quote variation was higher than we expected.",
      verified: true
    }, {
      id: "david-thorne",
      clinician: "Mr. David Thorne",
      role: "Procurement Lead",
      organisation: "Northfield PCN",
      rating: 3.7,
      quote: "We needed extra supplier clarification before moving it into final comparison.",
      verified: true
    }, {
      id: "priya-mensah",
      clinician: "Dr. Priya Mensah",
      role: "GP Partner",
      organisation: "Westway Primary Care",
      rating: 4,
      quote: "Operationally workable, though support was lighter than the top-ranked option.",
      verified: true
    }]
  },
  fag4128: {
    productId: "fag4128",
    organisationName: "North London PCN",
    evidenceTitle: "Peer evidence",
    evidenceSummary: "Verified adoption signals and pathway-fit evidence for neonatal respiratory consumables.",
    mapTitle: "London Adoption Map",
    mapSubtitle: "Specialist pathway deployment tracking across London ICS",
    activeLeads: "05",
    credibilityScore: 4.1,
    credibilityReviewCount: 93,
    verifiedUsers: 54,
    pins: [{
      label: "02",
      tone: "blue",
      x: 34,
      y: 34
    }, {
      label: "03",
      tone: "teal",
      x: 70,
      y: 50
    }, {
      label: "05",
      tone: "green",
      x: 44,
      y: 68
    }],
    reviews: [{
      id: "leanne-morris",
      clinician: "Dr. Leanne Morris",
      role: "Respiratory GPwSI",
      organisation: "Camden Primary Care",
      rating: 4.1,
      quote: "Useful for specialist pathway stock, but the use case needs confirming up front.",
      verified: true
    }, {
      id: "nisha-grant",
      clinician: "Ms. Nisha Grant",
      role: "Procurement Lead",
      organisation: "Islington PCN",
      rating: 4,
      quote: "Catalogue clarity was good, with additional governance review for neonatal relevance.",
      verified: true
    }, {
      id: "marcus-ellis",
      clinician: "Dr. Marcus Ellis",
      role: "Clinical Governance Lead",
      organisation: "North Central London",
      rating: 4.2,
      quote: "Best handled as a pathway-specific option rather than a routine practice consumable.",
      verified: true
    }]
  }
};
const rv = [{
  label: "Products deployed",
  value: "24",
  delta: "+3 vs last 3 months"
}, {
  label: "Active practices",
  value: "47 / 50",
  delta: "+5 vs last 3 months"
}, {
  label: "Clinician satisfaction",
  value: "4.5 / 5",
  delta: "+0.3 vs last 3 months"
}, {
  label: "Reported effectiveness",
  value: "88%",
  delta: "+6% vs last 3 months"
}];
const ov = ["Need statement", "Product shortlist", "Three quotation comparison", "Peer evidence", "Recommended option", "Risk assessment", "Decision record"];
const Wf = [{
  id: "airway-care",
  label: "Respiratory & airway",
  query: "respiratory airway care",
  productTags: ["airway-care", "respiratory-support", "cpap", "tracheostomy", "asthma"]
}, {
  id: "wound-care",
  label: "Wound care",
  query: "wound care dressings",
  productTags: ["wound-care"]
}, {
  id: "diagnostics",
  label: "Diagnostics & monitoring",
  query: "diagnostic monitoring products",
  productTags: ["diagnostics"]
}, {
  id: "diabetes",
  label: "Diabetes care",
  query: "diabetes care products",
  productTags: ["diabetes"]
}, {
  id: "cardiology",
  label: "Cardiovascular care",
  query: "cardiology blood pressure products",
  productTags: ["cardiology"]
}, {
  id: "infection-control",
  label: "Infection control & PPE",
  query: "infection control PPE",
  productTags: ["infection-control", "ppe"]
}, {
  id: "medication",
  label: "Medicines & pain relief",
  query: "medicine",
  productTags: ["medicine", "pain-relief"]
}, {
  id: "vaccination",
  label: "Vaccination & injection",
  query: "vaccination supplies",
  productTags: ["vaccination"]
}, {
  id: "mobility",
  label: "Mobility & rehabilitation",
  query: "mobility rehabilitation products",
  productTags: ["mobility"]
}, {
  id: "emergency-care",
  label: "Emergency & first aid",
  query: "emergency first aid products",
  productTags: ["emergency-care"]
}];
const dv = [{
  id: "airway-care",
  label: "Airway care",
  kind: "Clinical area",
  keywords: ["airway", "breathing", "respiratory", "呼吸", "气道"],
  productTags: ["airway-care", "respiratory-support"]
}, {
  id: "tracheostomy",
  label: "Tracheostomy care",
  kind: "Clinical area",
  keywords: ["tracheostomy", "tracheal", "气管切开"],
  productTags: ["tracheostomy"]
}, {
  id: "cpap",
  label: "CPAP and sleep therapy",
  kind: "Product category",
  keywords: ["cpap", "sleep apnoea", "sleep apnea", "睡眠呼吸"],
  productTags: ["cpap"]
}, {
  id: "wound-care",
  label: "Wound care",
  kind: "Clinical area",
  keywords: ["wound", "dressing", "ulcer", "伤口", "敷料", "压疮"],
  productTags: ["wound-care"]
}, {
  id: "diabetes",
  label: "Diabetes care",
  kind: "Clinical area",
  keywords: ["diabetes", "glucose", "insulin", "diabetic", "糖尿病", "血糖", "胰岛素"],
  productTags: ["diabetes"]
}, {
  id: "cardiology",
  label: "Cardiology",
  kind: "Clinical area",
  keywords: ["cardiac", "cardiology", "ecg", "blood pressure", "hypertension", "心脏", "心电", "血压", "高血压"],
  productTags: ["cardiology"]
}, {
  id: "diagnostics",
  label: "Point-of-care diagnostics",
  kind: "Product category",
  keywords: ["diagnostic", "test kit", "screening", "检测", "诊断", "筛查"],
  productTags: ["diagnostics"]
}, {
  id: "fever-assessment",
  label: "Fever assessment and diagnostics",
  kind: "Clinical area",
  keywords: ["fever", "temperature", "thermometer", "pyrexia", "发烧", "发热", "体温"],
  productTags: ["diagnostics"]
}, {
  id: "infection-control",
  label: "Infection control",
  kind: "Clinical area",
  keywords: ["infection", "ppe", "mask", "glove", "sanitiser", "感染", "口罩", "手套", "消毒"],
  productTags: ["infection-control", "ppe"]
}, {
  id: "medication",
  label: "Medicines",
  kind: "Product type",
  keywords: ["medicine", "medication", "drug", "tablet", "capsule", "inhaler", "药品", "药物", "片剂", "胶囊"],
  productTags: ["medicine"]
}, {
  id: "pain-relief",
  label: "Pain relief",
  kind: "Therapeutic area",
  keywords: ["pain", "analgesic", "paracetamol", "ibuprofen", "疼痛", "止痛"],
  productTags: ["pain-relief"]
}, {
  id: "asthma",
  label: "Asthma and COPD",
  kind: "Therapeutic area",
  keywords: ["asthma", "copd", "salbutamol", "inhaler", "哮喘", "慢阻肺", "吸入器"],
  productTags: ["asthma", "respiratory-support"]
}, {
  id: "vaccination",
  label: "Vaccination supplies",
  kind: "Clinical area",
  keywords: ["vaccine", "vaccination", "immunisation", "疫苗", "接种"],
  productTags: ["vaccination"]
}, {
  id: "mobility",
  label: "Mobility and rehabilitation",
  kind: "Clinical area",
  keywords: ["mobility", "walking", "rehabilitation", "wheelchair", "康复", "轮椅", "助行"],
  productTags: ["mobility"]
}, {
  id: "emergency-care",
  label: "Emergency and first aid",
  kind: "Clinical area",
  keywords: ["emergency", "first aid", "anaphylaxis", "resuscitation", "急救", "紧急医疗", "过敏反应"],
  productTags: ["emergency-care"]
}, {
  id: "routine-stock",
  label: "Routine stock management",
  kind: "Procurement mode",
  keywords: ["routine", "stock", "replenishment", "regular", "常规库存", "补货", "库存"],
  productTags: ["routine-stock"]
}, {
  id: "fast-delivery",
  label: "Delivery within 5 days",
  kind: "Delivery",
  keywords: ["urgent", "fast delivery", "within 5 days", "快速交付", "紧急", "5天内"],
  productTags: []
}, {
  id: "nhs-reviewed",
  label: "NHS-reviewed evidence",
  kind: "Evidence",
  keywords: ["nhs reviewed", "nhs-approved", "evidence", "peer review", "nhs审核", "证据"],
  productTags: []
}];
const fv = {
  "airway-care": ["emergency-care", "diagnostics"],
  "wound-care": ["infection-control", "diagnostics"],
  diagnostics: ["infection-control", "emergency-care"],
  diabetes: ["diagnostics", "medication"],
  cardiology: ["diagnostics", "medication"],
  "infection-control": ["diagnostics", "medication"],
  medication: ["diagnostics", "emergency-care"],
  vaccination: ["infection-control", "emergency-care"],
  mobility: ["medication", "diagnostics"],
  "emergency-care": ["diagnostics", "medication"]
};
// Organisations that appear in peer reviews, with a position on the London
// adoption map (percent of map width/height). Replace with real ODS data later.
const ORGANISATIONS = {
  "Central London PCN": { type: "PCN", area: "Westminster", x: 58, y: 30 },
  "Northfield PCN": { type: "PCN", area: "Ealing", x: 14, y: 40 },
  "Midshire Primary Care": { type: "GP practice", area: "Hammersmith", x: 26, y: 56 },
  "Islington PCN": { type: "PCN", area: "Islington", x: 70, y: 14 },
  "Barnet Primary Care": { type: "GP practice", area: "Barnet", x: 46, y: 8 },
  "Camden Health Partnership": { type: "PCN", area: "Camden", x: 54, y: 16 },
  "Westway Primary Care": { type: "GP practice", area: "Kensington", x: 36, y: 34 },
  "Enfield PCN": { type: "PCN", area: "Enfield", x: 62, y: 6 },
  "North Central London": { type: "ICS", area: "North Central London", x: 60, y: 22 },
  "Tower Hamlets GP Care Group": { type: "GP federation", area: "Tower Hamlets", x: 86, y: 34 },
  "Haringey Collaborative": { type: "PCN", area: "Haringey", x: 66, y: 10 },
  "Camden Primary Care": { type: "GP practice", area: "Camden", x: 52, y: 20 }
};
// Synthetic reviewer pool: the curated reviewers plus generated clinicians
// spread across the organisations above. Deterministic so links stay stable.
const POOL_FIRST = ["Aisha", "Ben", "Chloe", "Daniel", "Elena", "Femi", "Grace", "Harry", "Imran", "Jade", "Kofi", "Laura", "Mohammed", "Nadia", "Owen", "Priya"];
const POOL_LAST = ["Adeyemi", "Brooks", "Chen", "Davies", "Evans", "Fraser", "Gupta", "Hughes", "Iqbal", "Jones", "Khan", "Lewis", "Murphy", "Nwosu", "O'Brien", "Patel"];
const POOL_ROLES = ["GP Partner", "Practice Nurse", "Advanced Nurse Practitioner", "Practice Manager", "Community Nurse Lead", "Clinical Pharmacist", "Procurement Lead", "Salaried GP"];
const ORG_NAMES = Object.keys(ORGANISATIONS);
const REVIEWER_POOL = [...sv, ...Array.from({ length: 48 }, (_, i) => {
  const first = POOL_FIRST[i % POOL_FIRST.length];
  const last = POOL_LAST[(i * 7 + 3) % POOL_LAST.length];
  const role = POOL_ROLES[(i * 3) % POOL_ROLES.length];
  return {
    id: `${first}-${last}-${i}`.toLowerCase().replace(/[^a-z0-9-]/g, ""),
    clinician: `${role.includes("GP") ? "Dr." : i % 2 ? "Ms." : "Mr."} ${first} ${last}`,
    role,
    organisation: ORG_NAMES[(i * 5) % ORG_NAMES.length],
    rating: 4.5,
    quote: "",
    verified: true
  };
})];
const ALL_REVIEWS = [...REVIEWER_POOL, ...Object.values(nc).flatMap(e => e.reviews)];
const CLINICIANS = Object.values(ALL_REVIEWS.reduce((acc, r) => {
  if (!acc[r.id]) {
    acc[r.id] = {
      id: r.id,
      name: r.clinician,
      role: r.role,
      organisation: r.organisation,
      verified: r.verified
    };
  }
  return acc;
}, {}));
const clinicianById = id => CLINICIANS.find(c => c.id === id);
// Every review is written after verified use, so a clinician's reviews also
// tell us which products their organisation bought.
function clinicianActivity(products, id) {
  return products.flatMap(product => evidenceFor(product).reviews.filter(r => r.id === id).map(review => ({ product, review })));
}
// Review quotes per clinical group, used when a product has no curated evidence in nc.
const REVIEW_QUOTES = [{
  tags: ["tracheostomy"],
  quotes: ["The dressing stayed in place between community nursing visits and was gentle on the stoma site.", "Our nurses could fit it around the tube quickly without disturbing it.", "Absorbency suited our tracheostomy patients, so we changed dressings less often.", "Carers found the split design easy to use after one training session.", "Skin around the stoma stayed healthier than with our previous dressing.", "Stock was consistent, which mattered for patients discharged home at short notice."]
}, {
  tags: ["cpap"],
  quotes: ["Patients adjusted to the interface quickly, with fewer mask-leak complaints.", "Fitting was straightforward for our sleep clinic nurses.", "Replacement parts arrived on time, so patients were not left without therapy.", "Comfort scores improved at the four-week review.", "The kit worked with the CPAP units we already issue.", "Cleaning guidance was clear enough to hand straight to patients."]
}, {
  tags: ["wound-care"],
  quotes: ["Wear time was long enough to cut our district nursing visits.", "Gentle on fragile skin, with less pain at dressing changes.", "Handled moderate exudate well; heavy exudate needed a secondary dressing.", "Easy to justify to the formulary group because peer usage was visible.", "Staff needed little training to switch over.", "Supply was reliable across our practices."]
}, {
  tags: ["diabetes"],
  quotes: ["Fitted our long-term conditions pathway without changing existing protocols.", "Patients found it simple to use between reviews.", "Pricing was in line with our local formulary benchmark.", "Our diabetes nurses could review results before appointments.", "Stock levels were predictable for repeat ordering.", "Supplier support answered queries within a day."]
}, {
  tags: ["cardiology"],
  quotes: ["Readings were consistent with our clinic-grade equipment.", "Patients doing home monitoring found the display easy to read.", "Cuff sizes covered our patient population.", "It supported our hypertension case-finding without extra admin.", "Batteries and consumables were easy to reorder.", "Validated device, which our governance lead required."]
}, {
  tags: ["diagnostics"],
  quotes: ["Results were quick enough to act on within the appointment.", "Staff found the test steps easy to follow.", "Quality control was simple to record.", "It reduced the number of samples we send to the lab.", "Kits had a usable shelf life for a small practice.", "Supplier training covered all our sites."]
}, {
  tags: ["infection-control", "ppe", "vaccination"],
  quotes: ["Sizes fitted our whole team, which helped compliance.", "Supply held up during our busiest vaccination weeks.", "Staff preferred it to the previous product for comfort.", "Pricing was competitive against our regional benchmark.", "It met our infection prevention audit requirements.", "Packaging made stock rotation easy."]
}, {
  tags: ["medicine"],
  quotes: ["Supply was consistent, so we avoided switching patients between brands.", "Pricing matched the benchmark our medicines team uses.", "Pack sizes suited our dispensing workflow.", "No quality issues reported across our practices.", "Delivery times were predictable for repeat stock.", "Clear product identifiers made ordering straightforward."]
}, {
  tags: ["mobility", "emergency-care"],
  quotes: ["Easy for staff to set up and adjust for each patient.", "Robust enough for daily use in community settings.", "Training time was short for new staff.", "Supplier support was responsive when we had questions.", "Pricing was fair compared with similar practices.", "Stock was available when we needed it."]
}, {
  tags: ["airway-care", "respiratory-support"],
  quotes: ["The circuit connected to our existing equipment without extra adaptors.", "Lead times were predictable for planned respiratory stock.", "Clinicians found it straightforward to set up.", "Catalogue identifiers made repeat ordering simple for our admin team.", "Fewer substitutions than our previous order route.", "Performance was consistent across our practices."]
}];
function evidenceFor(product) {
  if (nc[product.id]) {
    return nc[product.id];
  }
  const base = nc[Da[1].id];
  const group = REVIEW_QUOTES.find(g => g.tags.some(t => product.tags?.includes(t))) ?? REVIEW_QUOTES[REVIEW_QUOTES.length - 1];
  return {
    ...base,
    productId: product.id,
    evidenceSummary: `Verified clinician reviews and adoption evidence for ${product.category.toLowerCase()}.`,
    credibilityScore: product.clinicianScore,
    verifiedUsers: product.organisationsUsing,
    reviews: group.quotes.map((quote, i) => {
      // Pick reviewers by a stable hash of the product id.
      const seed = [...String(product.id)].reduce((h, ch) => h * 31 + ch.charCodeAt(0) >>> 0, 7);
      const reviewer = REVIEWER_POOL[(seed + i * 13) % REVIEWER_POOL.length];
      const rating = Math.max(1, Math.min(5, Math.round((product.clinicianScore + ((seed >> i) % 7 - 3) / 10) * 10) / 10));
      return {
        ...reviewer,
        rating,
        quote
      };
    })
  };
}
function hv(d) {
  const r = d.filter(o => o.productTags.length > 0).map(o => Wf.find(h => o.productTags.some(N => h.productTags.includes(N)))?.id).filter(o => !!o);
  return [...new Set([...r, ...r.flatMap(o => fv[o] ?? [])])].slice(0, 3).map(o => Wf.find(h => h.id === o)).filter(o => !!o);
}
function ws(d, r) {
  let p;
  for (const o of r) {
    const h = [...d.matchAll(new RegExp(o.source, "g"))];
    for (const N of h) {
      if (N[1] && (p === undefined || (N.index ?? 0) >= p.index)) {
        p = {
          index: N.index ?? 0,
          value: Number(N[1])
        };
      }
    }
  }
  return p?.value;
}
function mv(d) {
  const r = [/(?:between|from|介于|从)\s*£?\s*(\d+(?:\.\d+)?)\s*(?:and|to|与|到|-|–)\s*£?\s*(\d+(?:\.\d+)?)/, /£?\s*(\d+(?:\.\d+)?)\s*(?:-|–|to)\s*£?\s*(\d+(?:\.\d+)?)/];
  for (const p of r) {
    const o = d.match(p);
    if (o) {
      const h = Number(o[1]);
      const N = Number(o[2]);
      return {
        minPrice: Math.min(h, N),
        maxPrice: Math.max(h, N)
      };
    }
  }
  return {
    minPrice: ws(d, [/(?:at least|over|above|more than|minimum|min|至少|高于|超过)\s*£?\s*(\d+(?:\.\d+)?)/, /£\s*(\d+(?:\.\d+)?)\s*(?:or more|minimum|min|以上)/]),
    maxPrice: ws(d, [/(?:under|below|less than|max(?:imum)?|up to|no more than|not above|不超过|低于|少于)\s*£?\s*(\d+(?:\.\d+)?)/, /(?:price|budget|cost|价格|预算)\s*(?:of|is|为)?\s*£?\s*(\d+(?:\.\d+)?)\s*(?:or less|maximum|max|以下)?/, /£\s*(\d+(?:\.\d+)?)\s*(?:or less|maximum|max|以下)/])
  };
}
function pv(d) {
  const r = d.match(/(\d+(?:\.\d+)?)\s*(?:mm|cm)?\s*(?:x|×|\*|by)\s*(\d+(?:\.\d+)?)\s*(?:mm|cm)?/i);
  if (r) {
    const o = r[1];
    const h = r[2];
    return `${o}mm x ${h}mm`;
  }
  const p = d.match(/(?:size|尺寸|规格)\s*[:=]?\s*(\d+(?:\.\d+)?)\s*(mm|cm)\b/i);
  if (p) {
    return `${p[1]}${p[2].toLowerCase()}`;
  }
  if (/(?:\bstandard\b|标准尺寸|标准规格)/i.test(d)) {
    return "standard";
  }
}
function vv(d, r) {
  const p = d.size.toLowerCase().replace(/×/g, "x").replace(/\s+/g, " ").trim();
  const o = r.toLowerCase().replace(/×/g, "x").replace(/\s+/g, " ").trim();
  if (o === "standard") {
    return p.includes("standard");
  }
  const h = o.match(/(\d+(?:\.\d+)?)mm\s*x\s*(\d+(?:\.\d+)?)mm/);
  if (h) {
    const N = p.match(/(\d+(?:\.\d+)?)\s*mm\s*x\s*(\d+(?:\.\d+)?)\s*mm/);
    return !!N && N[1] === h[1] && N[2] === h[2];
  }
  return p.includes(o);
}
function Ff(d) {
  const r = d.leadTime?.match(/\d+/);
  if (r) {
    return Number(r[0]);
  } else {
    return 99;
  }
}
function fh(d) {
  const r = d.toLowerCase();
  return dv.map(p => ({
    concept: p,
    keywords: p.keywords.filter(o => r.includes(o.toLowerCase()))
  })).filter(({
    keywords: p
  }) => p.length > 0);
}
function eh(d) {
  return fh(d).some(({
    concept: r
  }) => r.productTags.length > 0);
}
function lc(d) {
  return d.trim().replace(/\s+/g, " ").toLocaleLowerCase();
}
function th(d, r) {
  const p = r.trim().replace(/\s+/g, " ");
  if (!p) {
    return d.trim();
  }
  const o = d.split(/\s+·\s+/).map(E => E.trim()).filter(Boolean);
  const h = lc(p);
  if (o.some(E => lc(E) === h)) {
    return o.join(" · ");
  } else {
    return [...(eh(p) ? o.filter(E => !eh(E)) : o), p].filter((E, w, y) => y.findIndex(_ => lc(_) === lc(E)) === w).join(" · ");
  }
}
function ah(d, r) {
  const p = r.toLowerCase();
  const o = fh(r);
  const h = o.map(({
    concept: k
  }) => k);
  const {
    minPrice: N,
    maxPrice: R
  } = mv(p);
  const E = ws(p, [/(?:within|under|less than|不超过|少于|以内)\s*(\d+)\s*(?:day|days|天)/, /(\d+)\s*(?:day|days|天)\s*(?:delivery|lead time|交付|到货)/]) ?? (h.some(k => k.id === "fast-delivery") ? 5 : undefined);
  const w = pv(p);
  const y = [...p.matchAll(/(?:exclude|without|not|排除|不要)\s+([a-z\u4e00-\u9fff-]+(?:\s+[a-z\u4e00-\u9fff-]+){0,2})/g)].map(k => k[1].trim());
  const _ = h.map(k => k.productTags).filter(k => k.length > 0);
  const D = [...new Set(_.flat())];
  const B = d.filter(k => {
    const F = `${k.name} ${k.category} ${k.productType} ${k.clinicalArea} ${k.tags.join(" ")}`.toLowerCase();
    if (y.some(te => F.includes(te)) || N !== undefined && k.unitPrice < N || R !== undefined && k.unitPrice > R || E !== undefined && Ff(k) > E || w !== undefined && !vv(k, w)) {
      return false;
    } else {
      return _.length === 0 || _.every(te => te.some(ye => k.tags.includes(ye)));
    }
  }).map(k => {
    const F = D.filter(W => k.tags.includes(W)).length;
    const te = D.length ? F / D.length * 45 : 15;
    const ye = Math.min(20, k.rating * 4);
    const X = Math.min(15, k.organisationsUsing / 10);
    const Se = k.unitPrice <= k.benchmarkHigh ? 12 : 4;
    const Q = Ff(k) <= 5 ? 8 : 3;
    return {
      product: k,
      score: te + ye + X + Se + Q
    };
  }).sort((k, F) => F.score - k.score || F.product.fitScore - k.product.fitScore).map(({
    product: k,
    score: F
  }) => ({
    ...k,
    fitScore: Math.min(99, Math.round(F))
  }));
  const P = [...new Set(o.flatMap(({
    keywords: k
  }) => k.map(F => F.toLocaleLowerCase())))];
  const G = hv(h).map(k => ({
    id: k.id,
    kind: "Recommended category",
    label: k.label,
    status: "suggested",
    confidence: 0.9,
    rationale: `Recommended from: ${P.join(", ")}`
  }));
  o.filter(({
    concept: k
  }) => k.productTags.length === 0 && k.id !== "fast-delivery").forEach(({
    concept: k,
    keywords: F
  }) => G.push({
    id: k.id,
    kind: k.kind,
    label: k.label,
    status: "suggested",
    confidence: 0.9,
    rationale: `Detected from: ${[...new Set(F.map(te => te.toLocaleLowerCase()))].join(", ")}`
  }));
  if (N !== undefined && R !== undefined) {
    G.push({
      id: `price-${N}-${R}`,
      kind: "Price",
      label: `£${N}–£${R} per unit`,
      status: "suggested",
      confidence: 0.96
    });
  } else if (R !== undefined) {
    G.push({
      id: `price-${R}`,
      kind: "Price",
      label: `Maximum £${R} per unit`,
      status: "suggested",
      confidence: 0.96
    });
  } else if (N !== undefined) {
    G.push({
      id: `price-${N}`,
      kind: "Price",
      label: `Minimum £${N} per unit`,
      status: "suggested",
      confidence: 0.96
    });
  }
  if (E !== undefined) {
    G.push({
      id: `delivery-${E}`,
      kind: "Delivery",
      label: `Delivery within ${E} days`,
      status: "suggested",
      confidence: 0.94
    });
  }
  if (w !== undefined) {
    G.push({
      id: `size-${w.replace(/\s+/g, "-")}`,
      kind: "Size",
      label: `Size: ${w}`,
      status: "suggested",
      confidence: 0.94
    });
  }
  y.forEach(k => G.push({
    id: `exclude-${k}`,
    kind: "Exclusion",
    label: `Exclude ${k}`,
    status: "suggested",
    confidence: 0.9
  }));
  if (G.length === 0) {
    G.push({
      id: "general-clinical-supplies",
      kind: "Search scope",
      label: "General clinical supplies",
      status: "suggested",
      confidence: 0.62
    });
  }
  return {
    filters: G,
    products: B,
    minPrice: N,
    maxPrice: R,
    maxDeliveryDays: E,
    sizeQuery: w,
    excludedTerms: y
  };
}
function yv(d) {
  const r = d.toLowerCase();
  return /(?:add|select|lock).*(?:top|first|best).*(?:3|three)/.test(r) || /(?:把|选择|加入).*(?:前三|三个)/.test(r);
}
function lh(d) {
  const r = d.toLocaleLowerCase();
  if (/(?:cheapest|lowest\s+price|least\s+expensive|最便宜|价格最低|价格最少)/i.test(r)) {
    return "cheapest";
  }
  if (/(?:most\s+expensive|highest\s+price|priciest|最贵|价格最高)/i.test(r)) {
    return "most-expensive";
  }
  if (/(?:highest\s+rated|best\s+rated|top\s+rated|最高评分|评分最高|评价最高)/i.test(r)) {
    return "highest-rated";
  }
  if (/(?:fastest|quickest|shortest\s+(?:delivery|lead\s*time)|最快(?:交付|到货)?|交付最快)/i.test(r)) {
    return "fastest-delivery";
  }
}
// Two-stage funnel: up to 30 first-round candidates, narrowed to a 3-8 product
// shortlist, from which 3 go into the quote comparison.
const FIRST_ROUND_SIZE = 30;
const SHORTLIST_MIN = 3;
const SHORTLIST_MAX = 8;
const COMPARE_SIZE = 3;
const gv = new Set(["shortlist.addProduct", "shortlist.removeProduct", "shortlist.setProducts", "shortlist.narrowDown", "cart.addProduct", "cart.removeProduct", "cart.updateQuantity", "compare.setProducts", "map.focusClinicPurchase", "map.panToCoordinates", "page.highlight", "report.generate", "approvalPack.generate"]);
function bv(d, r) {
  return r.reduce((p, o) => {
    if (!gv.has(o.type)) {
      return p;
    }
    switch (o.type) {
      case "shortlist.addProduct":
        if (p.shortlistIds.includes(o.productId)) {
          return p;
        } else {
          return {
            ...p,
            shortlistIds: [...p.shortlistIds, o.productId]
          };
        }
      case "shortlist.removeProduct":
        return {
          ...p,
          shortlistIds: p.shortlistIds.filter(h => h !== o.productId)
        };
      case "shortlist.setProducts":
        return {
          ...p,
          shortlistIds: [...o.productIds]
        };
      case "shortlist.narrowDown":
        return {
          ...p,
          stage: "narrowed-cart"
        };
      case "cart.addProduct":
        {
          const h = p.purchaseCart.find(N => N.productId === o.productId);
          if (!h && p.purchaseCart.length >= SHORTLIST_MAX) {
            return p;
          }
          return {
            ...p,
            purchaseCart: h ? p.purchaseCart.map(N => N.productId === o.productId ? {
              ...N,
              quantity: Math.max(1, o.quantity ?? N.quantity)
            } : N) : [...p.purchaseCart, {
              productId: o.productId,
              quantity: Math.max(1, o.quantity ?? 1)
            }]
          };
        }
      case "cart.removeProduct":
        return {
          ...p,
          purchaseCart: p.purchaseCart.filter(h => h.productId !== o.productId),
          selectedComparisonIds: p.selectedComparisonIds.filter(h => h !== o.productId)
        };
      case "cart.updateQuantity":
        return {
          ...p,
          purchaseCart: p.purchaseCart.map(h => h.productId === o.productId ? {
            ...h,
            quantity: Math.max(1, o.quantity)
          } : h)
        };
      case "compare.setProducts":
        return {
          ...p,
          stage: o.productIds.length >= 3 ? "comparison" : p.stage,
          selectedComparisonIds: o.productIds.slice(0, 3)
        };
      case "map.focusClinicPurchase":
        return {
          ...p,
          mapFocus: {
            purchaseId: o.purchaseId,
            x: o.x,
            y: o.y
          }
        };
      case "map.panToCoordinates":
        return {
          ...p,
          mapFocus: {
            x: o.x,
            y: o.y
          }
        };
      case "page.highlight":
        return {
          ...p,
          highlightTarget: o.targetId
        };
      case "report.generate":
      case "approvalPack.generate":
        return p;
    }
  }, d);
}
const hh = J.createContext(undefined);
function Sv() {
  const d = Da.map(o => ({
    ...o,
    tags: ["airway-care", "respiratory-support", o.category.toLowerCase().includes("tracheostomy") ? "tracheostomy" : "routine-stock"]
  }));
  const r = [{
    category: "Breathing system",
    name: "Respiratory breathing circuit",
    area: "Airway care / Respiratory support",
    tags: ["airway-care", "respiratory-support", "routine-stock"]
  }, {
    category: "Tracheostomy care dressing",
    name: "Tracheostomy site dressing",
    area: "Airway care / Community nursing",
    tags: ["tracheostomy", "wound-care", "routine-stock"]
  }, {
    category: "CPAP system",
    name: "CPAP patient interface kit",
    area: "Sleep therapy / Respiratory support",
    tags: ["cpap", "respiratory-support"]
  }, {
    category: "Wound dressing",
    name: "Silicone foam wound dressing",
    area: "Wound care / Community nursing",
    tags: ["wound-care", "routine-stock"]
  }, {
    category: "Blood glucose monitoring",
    name: "Blood glucose monitoring kit",
    area: "Diabetes / Long-term conditions",
    tags: ["diabetes", "diagnostics"]
  }, {
    category: "Cardiology monitoring",
    name: "Digital blood pressure monitor",
    area: "Cardiology / Hypertension",
    tags: ["cardiology", "diagnostics"]
  }, {
    category: "Point-of-care diagnostics",
    name: "Rapid diagnostic test kit",
    area: "Primary care diagnostics",
    tags: ["diagnostics", "routine-stock"]
  }, {
    category: "Infection control",
    name: "Clinical infection-control PPE pack",
    area: "Infection prevention and control",
    tags: ["infection-control", "ppe", "routine-stock"]
  }, {
    category: "Vaccination supplies",
    name: "Safety vaccination syringe pack",
    area: "Immunisation / Primary care",
    tags: ["vaccination", "routine-stock"]
  }, {
    category: "Mobility aid",
    name: "Adjustable mobility support",
    area: "Rehabilitation / Community care",
    tags: ["mobility"]
  }, {
    category: "Analgesic medicine",
    name: "Paracetamol 500mg tablets",
    area: "Pain management / Primary care",
    tags: ["medicine", "pain-relief", "routine-stock"]
  }, {
    category: "Anti-inflammatory medicine",
    name: "Ibuprofen 200mg tablets",
    area: "Pain management / Primary care",
    tags: ["medicine", "pain-relief"]
  }, {
    category: "Respiratory medicine",
    name: "Salbutamol 100mcg inhaler",
    area: "Asthma and COPD / Respiratory care",
    tags: ["medicine", "asthma", "respiratory-support"]
  }, {
    category: "Diabetes medicine",
    name: "Metformin 500mg tablets",
    area: "Diabetes / Long-term conditions",
    tags: ["medicine", "diabetes"]
  }, {
    category: "Antibiotic medicine",
    name: "Amoxicillin 500mg capsules",
    area: "Infection management / Primary care",
    tags: ["medicine", "infection-control"]
  }, {
    category: "Emergency medicine",
    name: "Adrenaline auto-injector trainer pack",
    area: "Emergency care / Anaphylaxis",
    tags: ["medicine", "diagnostics", "emergency-care"]
  }];
  const p = Array.from({
    length: 396
  }, (o, h) => {
    const N = h + 5;
    const R = 94 - h % 38;
    const E = `FAG${(5000 + N).toString()}`;
    const w = r[h % r.length];
    const y = w.tags.includes("medicine");
    // Keep supplier and brand plausible for the product group: dressings and
    // respiratory kit keep the catalogue suppliers, everything else uses
    // fictional demo suppliers.
    const isDressing = w.tags.includes("tracheostomy") || w.tags.includes("wound-care");
    const isRespiratoryKit = !y && (w.tags.includes("cpap") || w.tags.includes("airway-care"));
    const vendor = isDressing ? {
      supplier: "INSIGHT MEDICAL PRODUCTS LIMITED",
      brand: "Advancis Medical Advazorb"
    } : isRespiratoryKit ? {
      supplier: "ARMSTRONG MEDICAL LTD",
      brand: "Armstrong Medical Ltd"
    } : h % 2 === 0 ? {
      supplier: "NORTHBRIDGE MEDICAL LTD (DEMO)",
      brand: "Northbridge"
    } : {
      supplier: "CALDER HEALTHCARE LTD (DEMO)",
      brand: "CalderCare"
    };
    const benchmarkLow = y ? 3 + h % 22 : 15 + h % 100;
    const benchmarkHigh = Math.max(y ? 12 + h % 35 : 45 + h % 120, benchmarkLow + 6);
    return {
      id: `demo-${N.toString().padStart(3, "0")}`,
      catalogueCode: E,
      name: `${w.name} · demo ${N}`,
      category: w.category,
      supplier: vendor.supplier,
      brand: vendor.brand,
      mpc: `MPC-${E}`,
      gtin: `0506003${(1000000 + N).toString()}`,
      unitOfIssue: y ? h % 2 === 0 ? "Pack of 28" : "Pack of 56" : h % 2 === 0 ? "Box of 30" : "Pack of 20",
      size: y ? "Standard formulary presentation" : h % 2 === 0 ? "Standard" : "80mm x 80mm",
      clinicalArea: w.area,
      returnStatus: h % 5 === 0 ? "Supplier return policy applies" : "Non-returnable item",
      productType: y ? "Prescription medicine demo record" : "Clinical product or single-use consumable",
      procurementNote: "Synthetic catalogue record for usability testing. Verify all clinical and procurement information before use.",
      dataSource: "ProcureSmart synthetic demo catalogue",
      leadTime: `${3 + h % 6} days lead time`,
      unitPrice: y ? 4 + h % 38 : 18 + h % 130,
      benchmarkLow,
      benchmarkHigh,
      rating: Number((3.7 + h % 13 / 10).toFixed(1)),
      clinicianScore: Number((3.7 + h % 13 / 10).toFixed(1)),
      fitScore: R,
      organisationsUsing: 30 + h * 7 % 160,
      verifiedReviews: 40 + h * 11 % 220,
      annualCost: (y ? 4 + h % 38 : 18 + h % 130) * 120,
      warranty: h % 3 === 0 ? "Supplier policy" : "3 years",
      integration: h % 4 === 0 ? "NHS catalogue" : "EMIS, SystmOne",
      implementationSupport: h % 5 === 0 ? "Comprehensive" : "Standard",
      imageTone: h % 3 === 0 ? "blue" : h % 3 === 1 ? "teal" : "violet",
      aiRationale: `Demo ${w.category.toLowerCase()} item scored against clinical compatibility, price, peer evidence and implementation support.`,
      tags: [...w.tags]
    };
  });
  return [...d, ...p].sort((o, h) => h.fitScore - o.fitScore);
}
const Ms = Sv();
function _n(d) {
  const r = d.toLowerCase();
  return r.includes("narrow") || r.includes("narrowdown") || r.includes("shortlist fewer") || r.includes("reduce options");
}
function nh(d) {
  return d.toLowerCase().includes("add");
}
function ih(d) {
  const r = d.leadTime?.match(/\d+/);
  if (r) {
    return Number(r[0]);
  } else {
    return 99;
  }
}
function Es(d) {
  if (d === "cheapest") {
    return "cheapest";
  } else if (d === "most-expensive") {
    return "most expensive";
  } else if (d === "highest-rated") {
    return "highest-rated";
  } else {
    return "fastest-delivery";
  }
}
function mh(d, r, p) {
  const o = new Map(r.map(h => [h.id, h]));
  return d.map(h => o.get(h)).filter(h => !!h).sort((h, N) => p === "cheapest" ? h.unitPrice - N.unitPrice : p === "most-expensive" ? N.unitPrice - h.unitPrice : p === "highest-rated" ? N.rating - h.rating || N.verifiedReviews - h.verifiedReviews : ih(h) - ih(N) || h.unitPrice - N.unitPrice).map(h => h.id);
}
function ch(d, r, p) {
  return mh(d.map(o => o.productId), r, p).slice(0, 3);
}
// One recommendation rule for the compare page and the approval pack:
// highest fit score, then clinician score, then the lower price.
function recommendProduct(products) {
  return [...products].sort((a, b) => b.fitScore - a.fitScore || b.clinicianScore - a.clinicianScore || a.unitPrice - b.unitPrice)[0];
}
function benchmarkText(p) {
  if (p.unitPrice > p.benchmarkHigh) return `price is ${Math.round((p.unitPrice - p.benchmarkHigh) / p.benchmarkHigh * 100)}% above the peer benchmark`;
  if (p.unitPrice < p.benchmarkLow) return `price is ${Math.round((p.benchmarkLow - p.unitPrice) / p.benchmarkLow * 100)}% below the peer benchmark`;
  return "price is within the peer benchmark range";
}
function recommendationReason(p) {
  return `highest fit score of ${p.fitScore}, clinician score ${p.clinicianScore.toFixed(1)} / 5, ${benchmarkText(p)}`;
}
function perUnitLabel(p) {
  return p.unitOfIssue ? p.unitOfIssue.charAt(0).toLowerCase() + p.unitOfIssue.slice(1) : "unit";
}
// Tools DeepSeek can call. Each maps onto an existing UI action so the
// assistant changes the page the same way the user would.
const fn = (name, description, properties = {}, required = []) => ({
  type: "function",
  function: { name, description, parameters: { type: "object", properties, required } }
});
const AGENT_TOOLS = [
  fn("search_catalogue", "Search the whole catalogue with a plain-language query (clinical area, product type, max price like 'under 50', delivery like 'within 5 days', exclusions like 'without latex'). Returns matching products; it does not change the page.", { query: { type: "string" } }, ["query"]),
  fn("set_candidate_products", "Replace the first-round candidate list shown on the shortlist page (max 30). Use ids from search_catalogue or the current candidates.", { product_ids: { type: "array", items: { type: "string" } } }, ["product_ids"]),
  fn("add_to_shortlist", "Select a product for the shortlist (max 8 selected).", { product_id: { type: "string" } }, ["product_id"]),
  fn("remove_from_shortlist", "Deselect a product from the shortlist.", { product_id: { type: "string" } }, ["product_id"]),
  fn("set_comparison", "Choose exactly 3 shortlisted products for the quote comparison. Products not yet on the shortlist are added.", { product_ids: { type: "array", items: { type: "string" } } }, ["product_ids"]),
  fn("get_product_details", "Get full catalogue details for one product.", { product_id: { type: "string" } }, ["product_id"]),
  fn("get_peer_reviews", "Get the verified peer reviews, ratings and adoption for one product, to answer questions about it.", { product_id: { type: "string" } }, ["product_id"]),
  fn("get_clinician", "Get a reviewing clinician's profile, organisation and the products they reviewed.", { clinician_id: { type: "string" } }, ["clinician_id"]),
  fn("navigate", "Open a page. page is one of: need, shortlist, selected_products, compare, approval_pack, peer_evidence (needs product_id), clinician (needs clinician_id).", { page: { type: "string", enum: ["need", "shortlist", "selected_products", "compare", "approval_pack", "peer_evidence", "clinician"] }, product_id: { type: "string" }, clinician_id: { type: "string" } }, ["page"]),
  fn("highlight", "Highlight a section on the current page so the user can find it. On clinician pages use profile-summary, profile-reviews, profile-map or profile-purchases.", { target: { type: "string" } }, ["target"]),
  fn("create_approval_pack", "Choose the final product and open the approval pack for it.", { product_id: { type: "string" } }, ["product_id"])
];
function productSummary(q) {
  return { id: q.id, name: q.name, category: q.category, supplier: q.supplier, unit: q.unitOfIssue, price_gbp: q.unitPrice, peer_range_gbp: [q.benchmarkLow, q.benchmarkHigh], clinician_score: q.clinicianScore, fit_score: q.fitScore, nhs_orgs_using: q.organisationsUsing, verified_reviews: q.verifiedReviews, lead_time: q.leadTime };
}
function _Component32({
  children: d
}) {
  const [r, p] = J.useState(() => ({
    workflowId: "workflow-local",
    conversationScope: "procurement-workflow:workflow-local",
    stage: "first-round",
    need: "",
    filters: [],
    firstRoundProductIds: Ms.slice(0, FIRST_ROUND_SIZE).map(q => q.id),
    narrowedProductIds: [],
    purchaseCart: [],
    shortlistIds: ["fag4212"],
    selectedComparisonIds: [],
    messages: [],
    generatedReports: []
  }));
  const [o, h] = J.useState(Ms);
  const [N, R] = J.useState();
  const [aiBusy, setAiBusy] = J.useState(false);
  // sendMessage is memoised; the ref always points at the latest agent turn.
  const askRef = J.useRef(null);
  const busyRef = J.useRef(false);
  const [E, w] = J.useState({
    stage: "first-round",
    shortlistIds: ["fag4212"],
    narrowedProductIds: [],
    purchaseCart: [],
    selectedComparisonIds: []
  });
  J.useEffect(() => {
    iv().then(({
      products: q
    }) => {
      h(Y => {
        const ge = new Map(Y.map(pe => [pe.id, pe]));
        q.forEach(pe => ge.set(pe.id, pe));
        return [...ge.values()].sort((pe, K) => K.fitScore - pe.fitScore);
      });
    }).catch(() => h(Ms));
  }, []);
  const y = J.useMemo(() => {
    const q = new Set(r.firstRoundProductIds);
    const Y = o.filter(ge => q.has(ge.id));
    if (r.firstRoundProductIds.length) {
      return Y;
    } else if (r.need) {
      return [];
    } else {
      return o.slice(0, FIRST_ROUND_SIZE);
    }
  }, [o, r.firstRoundProductIds, r.need]);
  const _ = J.useMemo(() => {
    const q = new Set(r.narrowedProductIds);
    return o.filter(Y => q.has(Y.id));
  }, [o, r.narrowedProductIds]);
  async function askDeepSeek(route, message, opts) {
    if (busyRef.current) {
      return;
    }
    busyRef.current = true;
    const actions = [];
    let candidates = null;
    let finalId = null;
    let navigatePath = null;
    const byId = id => o.find(q => q.id === id);
    const cartIds = new Set(E.purchaseCart.map(c => c.productId));
    const executeTool = async (name, args) => {
      switch (name) {
        case "search_catalogue": {
          const res = ah(o, args.query ?? "");
          return { total_matches: res.products.length, products: res.products.slice(0, 15).map(productSummary) };
        }
        case "set_candidate_products": {
          const ids = (args.product_ids ?? []).filter(byId).slice(0, FIRST_ROUND_SIZE);
          if (!ids.length) return { error: "None of those product ids exist." };
          candidates = ids;
          return { ok: true, candidates: ids.length };
        }
        case "add_to_shortlist": {
          if (!byId(args.product_id)) return { error: "Unknown product id." };
          if (!cartIds.has(args.product_id) && cartIds.size >= SHORTLIST_MAX) return { error: `The shortlist already has ${SHORTLIST_MAX} products.` };
          cartIds.add(args.product_id);
          actions.push({ type: "cart.addProduct", productId: args.product_id });
          return { ok: true, shortlist_size: cartIds.size };
        }
        case "remove_from_shortlist":
          cartIds.delete(args.product_id);
          actions.push({ type: "cart.removeProduct", productId: args.product_id });
          return { ok: true, shortlist_size: cartIds.size };
        case "set_comparison": {
          const ids = (args.product_ids ?? []).filter(byId).slice(0, COMPARE_SIZE);
          if (ids.length < COMPARE_SIZE) return { error: `Choose ${COMPARE_SIZE} valid products.` };
          ids.forEach(id => {
            if (!cartIds.has(id)) {
              cartIds.add(id);
              actions.push({ type: "cart.addProduct", productId: id });
            }
          });
          actions.push({ type: "compare.setProducts", productIds: ids });
          return { ok: true };
        }
        case "get_product_details": {
          const q = byId(args.product_id);
          return q ? { ...productSummary(q), size: q.size, clinical_area: q.clinicalArea, product_type: q.productType, warranty: q.warranty, integration: q.integration, implementation_support: q.implementationSupport, return_status: q.returnStatus, mpc: q.mpc, gtin: q.gtin, ai_rationale: q.aiRationale } : { error: "Unknown product id." };
        }
        case "get_peer_reviews": {
          const q = byId(args.product_id);
          if (!q) return { error: "Unknown product id." };
          const ev = evidenceFor(q);
          return { product: q.name, clinician_score: q.clinicianScore, verified_reviews: q.verifiedReviews, nhs_orgs_using: q.organisationsUsing, reviews: ev.reviews.map(r => ({ clinician_id: r.id, clinician: r.clinician, role: r.role, organisation: r.organisation, rating: r.rating, quote: r.quote })) };
        }
        case "get_clinician": {
          const c = clinicianById(args.clinician_id);
          if (!c) return { error: "Unknown clinician id." };
          const activity = clinicianActivity(o, c.id);
          return { ...c, location: ORGANISATIONS[c.organisation] ?? null, reviews_written: activity.length, products: activity.slice(0, 10).map(a => ({ id: a.product.id, name: a.product.name, rating: a.review.rating })) };
        }
        case "navigate": {
          const paths = { need: "/need-definition", shortlist: "/shortlist", selected_products: "/shortlist?cart=1", compare: "/compare", approval_pack: "/approval-pack" };
          if (args.page === "peer_evidence") {
            if (!byId(args.product_id)) return { error: "peer_evidence needs a valid product_id." };
            navigatePath = Hn(args.product_id);
          } else if (args.page === "clinician") {
            if (!clinicianById(args.clinician_id)) return { error: "clinician needs a valid clinician_id." };
            navigatePath = clinicianPath(args.clinician_id);
          } else {
            navigatePath = paths[args.page];
          }
          return navigatePath ? { ok: true, path: navigatePath } : { error: "Unknown page." };
        }
        case "highlight":
          actions.push({ type: "page.highlight", targetId: args.target });
          return { ok: true };
        case "create_approval_pack":
          if (!byId(args.product_id)) return { error: "Unknown product id." };
          finalId = args.product_id;
          navigatePath = "/approval-pack";
          return { ok: true };
        default:
          return { error: `Unknown tool ${name}.` };
      }
    };

    const candidateLines = y.slice(0, FIRST_ROUND_SIZE).map(q => `${q.id} | ${q.name} | £${q.unitPrice} per ${q.unitOfIssue} | peers £${q.benchmarkLow}-£${q.benchmarkHigh} | clinician ${q.clinicianScore}/5 | fit ${q.fitScore}`).join("\n");
    const system = [
      "You are the AI procurement assistant in ProcureSmart, a demo tool that helps NHS primary care clinicians choose medical products and build an approval pack.",
      "Act on the page with tools instead of describing steps. Never invent product or clinician ids; use ids from the context or tool results.",
      "Answer in the user's language, in at most 120 words. When answering about reviews, cite the clinician and organisation. Remind users that catalogue data is a demo when prices or outcomes matter.",
      `Current page: ${route}${opts.productId ? ` (product ${opts.productId})` : ""}.`,
      `Clinical need: ${r.need || "not entered yet"}.`,
      `Funnel: up to ${FIRST_ROUND_SIZE} candidates, a shortlist of ${SHORTLIST_MIN}-${SHORTLIST_MAX}, then exactly ${COMPARE_SIZE} for comparison.`,
      `Shortlist: ${E.purchaseCart.map(c => c.productId).join(", ") || "empty"}. Comparison: ${E.selectedComparisonIds.join(", ") || "none"}. Final choice: ${N ?? "none"}.`,
      `Current candidates (id | name | price | peer range | clinician score | fit score):\n${candidateLines || "none"}`
    ].join("\n");
    const history = r.messages.slice(-10).map(m => ({ role: m.role, content: m.content }));

    p(O => ({ ...O, messages: [...O.messages, { role: "user", content: message }] }));
    setAiBusy(true);
    let reply;
    try {
      reply = await runAgent({ system, history, userMessage: message, tools: AGENT_TOOLS, executeTool });
    } catch (error) {
      reply = error instanceof Error ? error.message : "The assistant could not reply.";
    } finally {
      setAiBusy(false);
      busyRef.current = false;
    }
    p(O => ({
      ...O,
      ...(candidates ? { firstRoundProductIds: candidates, narrowedProductIds: [] } : {}),
      messages: [...O.messages, { role: "assistant", content: reply }]
    }));
    if (actions.length) {
      w(O => bv(O, actions));
    }
    if (finalId) {
      R(finalId);
    }
    if (navigatePath) {
      window.setTimeout(() => $e(navigatePath), 0);
    }
  }
  askRef.current = askDeepSeek;
  const D = J.useCallback(async q => {
    const Y = ah(o, q);
    const ge = Y.products.slice(0, FIRST_ROUND_SIZE).map(pe => pe.id);
    p(pe => ({
      ...pe,
      need: q,
      filters: Y.filters,
      firstRoundProductIds: ge,
      narrowedProductIds: [],
      purchaseCart: [],
      stage: "first-round",
      // The assistant only speaks when the user asks something.
      messages: []
    }));
    w(pe => ({
      ...pe,
      stage: "first-round",
      narrowedProductIds: [],
      purchaseCart: [],
      selectedComparisonIds: []
    }));
  }, [o]);
  const B = J.useCallback(async (q, Y, ge = {}) => {
    if (hasApiKey()) {
      await askRef.current(q, Y, ge);
      return;
    }
    if (q !== "need-definition" && q !== "shortlist") {
      p(O => ({
        ...O,
        messages: [...O.messages, { role: "user", content: Y }, { role: "assistant", content: "Connect DeepSeek in AI settings (the gear next to the assistant title) to ask questions about products, reviews and the approval pack." }]
      }));
      return;
    }
    const pe = q === "compare" ? lh(Y) : undefined;
    if (pe) {
      const K = r.selectedComparisonIds.length >= 3 ? r.selectedComparisonIds.slice(0, 3) : r.purchaseCart.slice(0, 3).map(O => O.productId);
      const be = mh(K, o, pe)[0];
      const re = o.find(O => O.id === be);
      const C = re ? `Based on your request, I recommend ${re.name} as the ${Es(pe)} option.` : "I could not identify a recommendation from the compared products. Please review them manually.";
      p(O => ({
        ...O,
        messages: [...O.messages, {
          role: "user",
          content: Y
        }, {
          role: "assistant",
          content: C
        }]
      }));
      w(O => ({
        ...O,
        comparisonRecommendationId: be,
        comparisonRecommendationReason: re ? Es(pe) : undefined
      }));
      return;
    }
    try {
      if (q === "need-definition" || q === "shortlist") {
        throw new Error("Use the shared dynamic catalogue agent for interactive filtering.");
      }
      const K = await cv({
        workflowId: r.workflowId,
        conversationScope: r.conversationScope,
        route: q,
        productId: ge.productId,
        reviewId: ge.reviewId,
        message: Y
      });
      p({
        ...K.workflow,
        messages: K.messages
      });
      w(be => {
        const re = K.workflow ? {
          ...be,
          stage: K.workflow.stage,
          shortlistIds: K.workflow.shortlistIds,
          narrowedProductIds: K.workflow.narrowedProductIds,
          purchaseCart: K.workflow.purchaseCart,
          selectedComparisonIds: K.workflow.selectedComparisonIds
        } : be;
        return bv(re, K.uiActions);
      });
    } catch {
      const K = q === "need-definition" || q === "shortlist" ? th(r.need, Y) : Y;
      const be = ah(o, K);
      const re = be.filters.some(j => j.id !== "general-clinical-supplies");
      const C = q === "shortlist" && ge.cartSelectionMode === true;
      const O = C ? lh(Y) : undefined;
      const Z = (q === "need-definition" || q === "shortlist") && re && !C;
      const xe = be.products.slice(0, FIRST_ROUND_SIZE).map(j => j.id);
      const Ne = q === "shortlist" && yv(Y);
      const v = (Z ? xe : r.firstRoundProductIds).slice(0, 3);
      p(j => {
        const U = j.firstRoundProductIds.length ? j.firstRoundProductIds : o.slice(0, FIRST_ROUND_SIZE).map(Ie => Ie.id);
        const H = Z ? xe : U;
        const ae = q === "shortlist" && _n(Y) ? H.slice(0, SHORTLIST_MAX) : Z ? [] : j.narrowedProductIds;
        const ce = O ? ch(j.purchaseCart, o, O) : [];
        const oe = ce.length === 3;
        const De = oe ? "comparison" : q === "shortlist" && _n(Y) ? "narrowed-cart" : j.stage;
        const Re = ge.productId ?? U.find(Ie => !j.shortlistIds.includes(Ie));
        const Ra = q === "shortlist" && !C && nh(Y) && Re && !j.shortlistIds.includes(Re) ? [...j.shortlistIds, Re] : j.shortlistIds;
        const Oa = Ne ? [...j.purchaseCart.filter(Ie => !v.includes(Ie.productId)), ...v.map(Ie => ({
          productId: Ie,
          quantity: 1
        }))] : j.purchaseCart;
        const ql = oe ? ce : j.selectedComparisonIds.filter(Ie => Oa.some(Hl => Hl.productId === Ie));
        const Bn = C && !O ? "This instruction cannot be applied directly here. Please add products manually based on your requirements." : O ? oe ? `I selected the three ${Es(O)} products based on your request.` : "This instruction cannot be applied directly here. Please add products manually based on your requirements." : Ne ? `I added the top ${v.length} matching products to the shortlist.` : Z ? `I regenerated the product list based on your request with ${be.filters.length} filter${be.filters.length === 1 ? "" : "s"} and ${be.products.length} matching products.` : q === "shortlist" && _n(Y) ? `I narrowed the first-round shortlist to ${SHORTLIST_MAX} displayed candidates. Keep ${SHORTLIST_MIN} to ${SHORTLIST_MAX} of them for your shortlist.` : "I understood the request, but it did not contain a supported catalogue filter. Try a clinical area, product type, maximum price, delivery time or exclusion.";
        return {
          ...j,
          need: q === "need-definition" || q === "shortlist" ? th(j.need, Y) : j.need,
          filters: Z ? be.filters : j.filters,
          firstRoundProductIds: H,
          stage: De,
          narrowedProductIds: ae,
          shortlistIds: Ra,
          purchaseCart: Oa,
          selectedComparisonIds: ql,
          messages: [...j.messages, {
            role: "user",
            content: Y
          }, {
            role: "assistant",
            content: Bn
          }]
        };
      });
      w(j => {
        const U = r.firstRoundProductIds.length ? r.firstRoundProductIds : o.slice(0, FIRST_ROUND_SIZE).map(De => De.id);
        const H = ge.productId ?? U.find(De => !j.shortlistIds.includes(De));
        const ae = Ne ? [...j.purchaseCart.filter(De => !v.includes(De.productId)), ...v.map(De => ({
          productId: De,
          quantity: 1
        }))] : j.purchaseCart;
        const ce = O ? ch(j.purchaseCart, o, O) : [];
        const oe = ce.length === 3;
        return {
          ...j,
          stage: oe ? "comparison" : q === "shortlist" && _n(Y) ? "narrowed-cart" : j.stage,
          narrowedProductIds: q === "shortlist" && _n(Y) ? (Z ? xe : U).slice(0, SHORTLIST_MAX) : Z ? [] : j.narrowedProductIds,
          shortlistIds: q === "shortlist" && !C && nh(Y) && H && !j.shortlistIds.includes(H) ? [...j.shortlistIds, H] : j.shortlistIds,
          purchaseCart: ae,
          selectedComparisonIds: oe ? ce : j.selectedComparisonIds.filter(De => ae.some(Re => Re.productId === De))
        };
      });
    }
  }, [o, r.conversationScope, r.firstRoundProductIds, r.purchaseCart, r.selectedComparisonIds, r.workflowId]);
  const P = J.useCallback(q => {
    w(Y => ({
      ...Y,
      shortlistIds: Y.shortlistIds.includes(q) ? Y.shortlistIds.filter(ge => ge !== q) : [...Y.shortlistIds, q]
    }));
  }, []);
  // Removing a suggested category drops products that only belong to it.
  // Filters the user does not review stay applied.
  const applyFilterReview = J.useCallback(decisions => {
    const current = r.firstRoundProductIds.map(id => o.find(q => q.id === id)).filter(Boolean);
    const remaining = productsAfterFilterReview(current, r.filters, decisions);
    if (!remaining.length) {
      return 0;
    }
    p(q => ({
      ...q,
      filters: q.filters.map(f => ({
        ...f,
        status: decisions[f.id] ?? "accepted"
      })).filter(f => f.status !== "rejected"),
      firstRoundProductIds: remaining.map(q => q.id)
    }));
    return remaining.length;
  }, [o, r.filters, r.firstRoundProductIds]);
  const $ = J.useCallback(() => {
    p(q => ({
      ...q,
      stage: "first-round"
    }));
    w(q => ({
      ...q,
      stage: "first-round",
      selectedComparisonIds: []
    }));
  }, []);
  const G = J.useCallback(q => {
    w(Y => ({
      ...Y,
      stage: q.length >= 3 ? "comparison" : Y.stage,
      selectedComparisonIds: q.slice(0, 3)
    }));
  }, []);
  const k = J.useCallback(q => {
    R(q);
  }, []);
  const F = J.useCallback(async q => {
    const Y = K => {
      const be = new Set([...r.firstRoundProductIds, ...r.narrowedProductIds, ...K.narrowedProductIds]);
      const re = q;
      if (re.kind === "add" && be.has(re.productId) && (K.purchaseCart.length < SHORTLIST_MAX || K.purchaseCart.some(C => C.productId === re.productId))) {
        const C = K.purchaseCart.find(O => O.productId === re.productId);
        return {
          ...K,
          purchaseCart: C ? K.purchaseCart : [...K.purchaseCart, {
            productId: re.productId,
            quantity: Math.max(1, re.quantity ?? 1)
          }]
        };
      }
      if (re.kind === "remove") {
        return {
          ...K,
          purchaseCart: K.purchaseCart.filter(C => C.productId !== re.productId),
          selectedComparisonIds: K.selectedComparisonIds.filter(C => C !== re.productId)
        };
      }
      if (re.kind === "updateQuantity") {
        return {
          ...K,
          purchaseCart: K.purchaseCart.map(C => C.productId === re.productId ? {
            ...C,
            quantity: Math.max(1, re.quantity)
          } : C)
        };
      }
      if (re.kind === "selectForComparison") {
        const C = new Set(K.purchaseCart.map(Z => Z.productId));
        const O = re.productIds.filter(Z => C.has(Z)).slice(0, 3);
        return {
          ...K,
          stage: O.length >= 3 ? "comparison" : K.stage,
          selectedComparisonIds: O
        };
      }
      return K;
    };
    const ge = Y(E);
    const pe = (K, be) => K.length === be.length && K.every((re, C) => {
      const O = be[C];
      return O?.productId === re.productId && O.quantity === re.quantity;
    });
    try {
      const K = await Pf(r.workflowId, q);
      if (!pe(K.workflow.purchaseCart, ge.purchaseCart) || K.workflow.selectedComparisonIds.join("|") !== ge.selectedComparisonIds.join("|")) {
        throw new Error("Cart response did not apply the requested action.");
      }
      p(K.workflow);
      w(re => ({
        ...re,
        stage: K.workflow.stage,
        shortlistIds: K.workflow.shortlistIds,
        narrowedProductIds: K.workflow.narrowedProductIds,
        purchaseCart: K.workflow.purchaseCart,
        selectedComparisonIds: K.workflow.selectedComparisonIds
      }));
    } catch {
      w(K => Y(K));
      p(K => {
        const be = Y({
          stage: K.stage,
          shortlistIds: K.shortlistIds,
          narrowedProductIds: K.narrowedProductIds,
          purchaseCart: K.purchaseCart,
          selectedComparisonIds: K.selectedComparisonIds
        });
        return {
          ...K,
          stage: be.stage,
          shortlistIds: be.shortlistIds,
          narrowedProductIds: be.narrowedProductIds,
          purchaseCart: be.purchaseCart,
          selectedComparisonIds: be.selectedComparisonIds
        };
      });
    }
  }, [E, r.firstRoundProductIds, r.narrowedProductIds, r.workflowId]);
  const te = J.useCallback(async (q, Y) => {
    await F({
      kind: "updateQuantity",
      productId: q,
      quantity: Y
    });
  }, [F]);
  const ye = J.useCallback(async q => {
    await F({
      kind: "add",
      productId: q,
      quantity: 1
    });
  }, [F]);
  const X = J.useCallback(async q => {
    await F({
      kind: "remove",
      productId: q
    });
  }, [F]);
  const Se = J.useCallback(async q => {
    await F({
      kind: "selectForComparison",
      productIds: q
    });
  }, [F]);
  const Q = J.useCallback(async () => {
    const q = E.selectedComparisonIds.length >= 3 ? E.selectedComparisonIds.slice(0, 3) : E.purchaseCart.slice(0, 3).map(Y => Y.productId);
    if (q.length < 3) {
      return false;
    }
    p(Y => ({
      ...Y,
      stage: "comparison",
      selectedComparisonIds: q
    }));
    w(Y => ({
      ...Y,
      stage: "comparison",
      selectedComparisonIds: q
    }));
    try {
      const Y = await Pf(r.workflowId, {
        kind: "selectForComparison",
        productIds: q
      });
      p(Y.workflow);
      w(ge => ({
        ...ge,
        stage: Y.workflow.stage,
        shortlistIds: Y.workflow.shortlistIds,
        narrowedProductIds: Y.workflow.narrowedProductIds,
        purchaseCart: Y.workflow.purchaseCart,
        selectedComparisonIds: Y.workflow.selectedComparisonIds
      }));
    } catch {}
    return true;
  }, [E.purchaseCart, E.selectedComparisonIds, r.workflowId]);
  const W = J.useCallback(async () => {
    const q = E.selectedComparisonIds.length >= 3 ? E.selectedComparisonIds : y.slice(0, 3).map(ge => ge.id);
    const Y = await uv(r.workflowId, q);
    p(ge => ({
      ...ge,
      approvalPack: Y.approvalPack
    }));
  }, [y, E.selectedComparisonIds, r.workflowId]);
  const le = J.useMemo(() => ({
    workflowId: r.workflowId,
    conversationScope: r.conversationScope,
    products: o,
    firstRoundProducts: y,
    narrowedProducts: _,
    need: r.need,
    needFilters: r.filters,
    messages: r.messages,
    approvalPack: r.approvalPack,
    stage: E.stage,
    shortlistIds: E.shortlistIds,
    narrowedProductIds: E.narrowedProductIds,
    purchaseCart: E.purchaseCart,
    selectedComparisonIds: E.selectedComparisonIds,
    comparisonRecommendationId: E.comparisonRecommendationId,
    comparisonRecommendationReason: E.comparisonRecommendationReason,
    finalApprovalProductId: N,
    mapFocus: E.mapFocus,
    highlightTarget: E.highlightTarget,
    analyseNeed: D,
    sendMessage: B,
    toggleShortlistProduct: P,
    returnToFirstRound: $,
    applyFilterReview,
    aiBusy,
    addCartProduct: ye,
    updateCartQuantity: te,
    removeCartProduct: X,
    selectComparisonProducts: Se,
    setComparisonProducts: G,
    setFinalApprovalProduct: k,
    preparePeerComparison: Q,
    generateApprovalPack: W
  }), [ye, D, N, y, W, _, Q, o, X, $, Se, B, G, k, P, E, te, r, applyFilterReview, aiBusy]);
  return <hh.Provider value={le}>{d}</hh.Provider>;
}
function na() {
  const d = J.useContext(hh);
  if (!d) {
    throw new Error("useWorkflow must be used inside WorkflowProvider");
  }
  return d;
}
const jv = d => d.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
const ph = (...d) => d.filter((r, p, o) => !!r && r.trim() !== "" && o.indexOf(r) === p).join(" ").trim();
var Cv = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round"
};
const Nv = J.forwardRef(({
  color: d = "currentColor",
  size: r = 24,
  strokeWidth: p = 2,
  absoluteStrokeWidth: o,
  className: h = "",
  children: N,
  iconNode: R,
  ...E
}, w) => J.createElement("svg", {
  ref: w,
  ...Cv,
  width: r,
  height: r,
  stroke: d,
  strokeWidth: o ? Number(p) * 24 / Number(r) : p,
  className: ph("lucide", h),
  ...E
}, [...R.map(([y, _]) => J.createElement(y, _)), ...(Array.isArray(N) ? N : [N])]));
const ne = (d, r) => {
  const p = J.forwardRef(({
    className: o,
    ...h
  }, N) => J.createElement(Nv, {
    ref: N,
    iconNode: r,
    className: ph(`lucide-${jv(d)}`, o),
    ...h
  }));
  p.displayName = `${d}`;
  return p;
};
const Av = ne("Activity", [["path", {
  d: "M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",
  key: "169zse"
}]]);
const Ds = ne("ArrowLeft", [["path", {
  d: "m12 19-7-7 7-7",
  key: "1l729n"
}], ["path", {
  d: "M19 12H5",
  key: "x3x0zl"
}]]);
const _Component16 = ne("ArrowRight", [["path", {
  d: "M5 12h14",
  key: "1ays0h"
}], ["path", {
  d: "m12 5 7 7-7 7",
  key: "xquz4c"
}]]);
const Tv = ne("BadgeCheck", [["path", {
  d: "M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z",
  key: "3c2336"
}], ["path", {
  d: "m9 12 2 2 4-4",
  key: "dzmm74"
}]]);
const _Component = ne("BadgePoundSterling", [["path", {
  d: "M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z",
  key: "3c2336"
}], ["path", {
  d: "M8 12h4",
  key: "qz6y1c"
}], ["path", {
  d: "M10 16V9.5a2.5 2.5 0 0 1 5 0",
  key: "3mlbjk"
}], ["path", {
  d: "M8 16h7",
  key: "sbedsn"
}]]);
const Rs = ne("Bot", [["path", {
  d: "M12 8V4H8",
  key: "hb8ula"
}], ["rect", {
  width: "16",
  height: "12",
  x: "4",
  y: "8",
  rx: "2",
  key: "enze0r"
}], ["path", {
  d: "M2 14h2",
  key: "vft8re"
}], ["path", {
  d: "M20 14h2",
  key: "4cs60a"
}], ["path", {
  d: "M15 13v2",
  key: "1xurst"
}], ["path", {
  d: "M9 13v2",
  key: "rq6x2g"
}]]);
const yh = ne("Building2", [["path", {
  d: "M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z",
  key: "1b4qmf"
}], ["path", {
  d: "M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2",
  key: "i71pzd"
}], ["path", {
  d: "M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2",
  key: "10jefs"
}], ["path", {
  d: "M10 6h4",
  key: "1itunk"
}], ["path", {
  d: "M10 10h4",
  key: "tcdvrf"
}], ["path", {
  d: "M10 14h4",
  key: "kelpxr"
}], ["path", {
  d: "M10 18h4",
  key: "1ulq68"
}]]);
const Mv = ne("CalendarDays", [["path", {
  d: "M8 2v4",
  key: "1cmpym"
}], ["path", {
  d: "M16 2v4",
  key: "4m81vk"
}], ["rect", {
  width: "18",
  height: "18",
  x: "3",
  y: "4",
  rx: "2",
  key: "1hopcy"
}], ["path", {
  d: "M3 10h18",
  key: "8toen8"
}], ["path", {
  d: "M8 14h.01",
  key: "6423bh"
}], ["path", {
  d: "M12 14h.01",
  key: "1etili"
}], ["path", {
  d: "M16 14h.01",
  key: "1gbofw"
}], ["path", {
  d: "M8 18h.01",
  key: "lrp35t"
}], ["path", {
  d: "M12 18h.01",
  key: "mhygvu"
}], ["path", {
  d: "M16 18h.01",
  key: "kzsmim"
}]]);
const Us = ne("ChevronLeft", [["path", {
  d: "m15 18-6-6 6-6",
  key: "1wnfg3"
}]]);
const Ev = ne("ChevronRight", [["path", {
  d: "m9 18 6-6-6-6",
  key: "mthhwq"
}]]);
const _Component5 = ne("CircleCheck", [["circle", {
  cx: "12",
  cy: "12",
  r: "10",
  key: "1mglay"
}], ["path", {
  d: "m9 12 2 2 4-4",
  key: "dzmm74"
}]]);
const _Component17 = ne("CircleX", [["circle", {
  cx: "12",
  cy: "12",
  r: "10",
  key: "1mglay"
}], ["path", {
  d: "m15 9-6 6",
  key: "1uzhvr"
}], ["path", {
  d: "m9 9 6 6",
  key: "z0biqf"
}]]);
const Dv = ne("Circle", [["circle", {
  cx: "12",
  cy: "12",
  r: "10",
  key: "1mglay"
}]]);
const _Component13 = ne("ClipboardCheck", [["rect", {
  width: "8",
  height: "4",
  x: "8",
  y: "2",
  rx: "1",
  ry: "1",
  key: "tgr4d6"
}], ["path", {
  d: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",
  key: "116196"
}], ["path", {
  d: "m9 14 2 2 4-4",
  key: "df797q"
}]]);
const Rv = ne("ClipboardList", [["rect", {
  width: "8",
  height: "4",
  x: "8",
  y: "2",
  rx: "1",
  ry: "1",
  key: "tgr4d6"
}], ["path", {
  d: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",
  key: "116196"
}], ["path", {
  d: "M12 11h4",
  key: "1jrz19"
}], ["path", {
  d: "M12 16h4",
  key: "n85exb"
}], ["path", {
  d: "M8 11h.01",
  key: "1dfujw"
}], ["path", {
  d: "M8 16h.01",
  key: "18s6g9"
}]]);
const Ov = ne("Clock3", [["circle", {
  cx: "12",
  cy: "12",
  r: "10",
  key: "1mglay"
}], ["polyline", {
  points: "12 6 12 12 16.5 12",
  key: "1aq6pp"
}]]);
const _v = ne("Cuboid", [["path", {
  d: "m21.12 6.4-6.05-4.06a2 2 0 0 0-2.17-.05L2.95 8.41a2 2 0 0 0-.95 1.7v5.82a2 2 0 0 0 .88 1.66l6.05 4.07a2 2 0 0 0 2.17.05l9.95-6.12a2 2 0 0 0 .95-1.7V8.06a2 2 0 0 0-.88-1.66Z",
  key: "1u2ovd"
}], ["path", {
  d: "M10 22v-8L2.25 9.15",
  key: "11pn4q"
}], ["path", {
  d: "m10 14 11.77-6.87",
  key: "1kt1wh"
}]]);
const kv = ne("Database", [["ellipse", {
  cx: "12",
  cy: "5",
  rx: "9",
  ry: "3",
  key: "msslwz"
}], ["path", {
  d: "M3 5V19A9 3 0 0 0 21 19V5",
  key: "1wlel7"
}], ["path", {
  d: "M3 12A9 3 0 0 0 21 12",
  key: "mv7ke4"
}]]);
const _Component11 = ne("Download", [["path", {
  d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",
  key: "ih7n3h"
}], ["polyline", {
  points: "7 10 12 15 17 10",
  key: "2ggqvy"
}], ["line", {
  x1: "12",
  x2: "12",
  y1: "15",
  y2: "3",
  key: "1vk2je"
}]]);
const Uv = ne("ExternalLink", [["path", {
  d: "M15 3h6v6",
  key: "1q9fwt"
}], ["path", {
  d: "M10 14 21 3",
  key: "gplh6r"
}], ["path", {
  d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",
  key: "a6xqqp"
}]]);
const _Component14 = ne("FileText", [["path", {
  d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",
  key: "1rqfz7"
}], ["path", {
  d: "M14 2v4a2 2 0 0 0 2 2h4",
  key: "tnqrlb"
}], ["path", {
  d: "M10 9H8",
  key: "b1mrlr"
}], ["path", {
  d: "M16 13H8",
  key: "t4e002"
}], ["path", {
  d: "M16 17H8",
  key: "z1uh3a"
}]]);
const qv = ne("Folder", [["path", {
  d: "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z",
  key: "1kt360"
}]]);
const Hv = ne("Heart", [["path", {
  d: "M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z",
  key: "c3ymky"
}]]);
const _Component20 = ne("MapPinned", [["path", {
  d: "M18 8c0 3.613-3.869 7.429-5.393 8.795a1 1 0 0 1-1.214 0C9.87 15.429 6 11.613 6 8a6 6 0 0 1 12 0",
  key: "11u0oz"
}], ["circle", {
  cx: "12",
  cy: "8",
  r: "2",
  key: "1822b1"
}], ["path", {
  d: "M8.714 14h-3.71a1 1 0 0 0-.948.683l-2.004 6A1 1 0 0 0 3 22h18a1 1 0 0 0 .948-1.316l-2-6a1 1 0 0 0-.949-.684h-3.712",
  key: "q8zwxj"
}]]);
const Bv = ne("Minus", [["path", {
  d: "M5 12h14",
  key: "1ays0h"
}]]);
const Lv = ne("Package", [["path", {
  d: "M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z",
  key: "1a0edw"
}], ["path", {
  d: "M12 22V12",
  key: "d0xqtd"
}], ["path", {
  d: "m3.3 7 7.703 4.734a2 2 0 0 0 1.994 0L20.7 7",
  key: "yx3hmr"
}], ["path", {
  d: "m7.5 4.27 9 5.15",
  key: "1c824w"
}]]);
const Yv = ne("Plus", [["path", {
  d: "M5 12h14",
  key: "1ays0h"
}], ["path", {
  d: "M12 5v14",
  key: "s699le"
}]]);
const Gv = ne("RotateCcw", [["path", {
  d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",
  key: "1357e3"
}], ["path", {
  d: "M3 3v5h5",
  key: "1xhq8a"
}]]);
const Qv = ne("Ruler", [["path", {
  d: "M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z",
  key: "icamh8"
}], ["path", {
  d: "m14.5 12.5 2-2",
  key: "inckbg"
}], ["path", {
  d: "m11.5 9.5 2-2",
  key: "fmmyf7"
}], ["path", {
  d: "m8.5 6.5 2-2",
  key: "vc6u1g"
}], ["path", {
  d: "m17.5 15.5 2-2",
  key: "wo5hmg"
}]]);
const _Component4 = ne("Send", [["path", {
  d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",
  key: "1ffxy3"
}], ["path", {
  d: "m21.854 2.147-10.94 10.939",
  key: "12cjpa"
}]]);
const Vv = ne("Share2", [["circle", {
  cx: "18",
  cy: "5",
  r: "3",
  key: "gq8acd"
}], ["circle", {
  cx: "6",
  cy: "12",
  r: "3",
  key: "w7nqdw"
}], ["circle", {
  cx: "18",
  cy: "19",
  r: "3",
  key: "1xt0gg"
}], ["line", {
  x1: "8.59",
  x2: "15.42",
  y1: "13.51",
  y2: "17.49",
  key: "47mynk"
}], ["line", {
  x1: "15.41",
  x2: "8.59",
  y1: "6.51",
  y2: "10.49",
  key: "1n3mei"
}]]);
const _Component1 = ne("ShieldCheck", [["path", {
  d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
  key: "oel41y"
}], ["path", {
  d: "m9 12 2 2 4-4",
  key: "dzmm74"
}]]);
const Xv = ne("ShoppingCart", [["circle", {
  cx: "8",
  cy: "21",
  r: "1",
  key: "jimo8o"
}], ["circle", {
  cx: "19",
  cy: "21",
  r: "1",
  key: "13723u"
}], ["path", {
  d: "M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12",
  key: "9zh506"
}]]);
const _Component3 = ne("Sparkles", [["path", {
  d: "M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",
  key: "4pj2yx"
}], ["path", {
  d: "M20 3v4",
  key: "1olli1"
}], ["path", {
  d: "M22 5h-4",
  key: "1gvqau"
}], ["path", {
  d: "M4 17v2",
  key: "vumght"
}], ["path", {
  d: "M5 18H3",
  key: "zchphs"
}]]);
const Os = ne("Star", [["path", {
  d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",
  key: "r04s7s"
}]]);
const Sh = ne("Stethoscope", [["path", {
  d: "M11 2v2",
  key: "1539x4"
}], ["path", {
  d: "M5 2v2",
  key: "1yf1q8"
}], ["path", {
  d: "M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1",
  key: "rb5t3r"
}], ["path", {
  d: "M8 15a6 6 0 0 0 12 0v-3",
  key: "x18d4x"
}], ["circle", {
  cx: "20",
  cy: "10",
  r: "2",
  key: "ts1r5v"
}]]);
const Zv = ne("Target", [["circle", {
  cx: "12",
  cy: "12",
  r: "10",
  key: "1mglay"
}], ["circle", {
  cx: "12",
  cy: "12",
  r: "6",
  key: "1vlfrh"
}], ["circle", {
  cx: "12",
  cy: "12",
  r: "2",
  key: "1c9p78"
}]]);
const Kv = ne("ThumbsDown", [["path", {
  d: "M17 14V2",
  key: "8ymqnk"
}], ["path", {
  d: "M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88Z",
  key: "m61m77"
}]]);
const Jv = ne("ThumbsUp", [["path", {
  d: "M7 10v12",
  key: "1qc93n"
}], ["path", {
  d: "M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z",
  key: "emmmcr"
}]]);
const $v = ne("Trash2", [["path", {
  d: "M3 6h18",
  key: "d0wm0j"
}], ["path", {
  d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",
  key: "4alrt4"
}], ["path", {
  d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",
  key: "v07s0e"
}], ["line", {
  x1: "10",
  x2: "10",
  y1: "11",
  y2: "17",
  key: "1uufr5"
}], ["line", {
  x1: "14",
  x2: "14",
  y1: "11",
  y2: "17",
  key: "xtxkd"
}]]);
const Iv = ne("TrendingDown", [["polyline", {
  points: "22 17 13.5 8.5 8.5 13.5 2 7",
  key: "1r2t7k"
}], ["polyline", {
  points: "16 17 22 17 22 11",
  key: "11uiuu"
}]]);
const Pv = ne("TrendingUp", [["polyline", {
  points: "22 7 13.5 15.5 8.5 10.5 2 17",
  key: "126l90"
}], ["polyline", {
  points: "16 7 22 7 22 13",
  key: "kwv8wd"
}]]);
const _Component2 = ne("TriangleAlert", [["path", {
  d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
  key: "wmoenq"
}], ["path", {
  d: "M12 9v4",
  key: "juzpu7"
}], ["path", {
  d: "M12 17h.01",
  key: "p32p05"
}]]);
const Wv = ne("Undo2", [["path", {
  d: "M9 14 4 9l5-5",
  key: "102s5s"
}], ["path", {
  d: "M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11",
  key: "f3b9sd"
}]]);
const Hs = ne("Users", [["path", {
  d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",
  key: "1yyitq"
}], ["circle", {
  cx: "9",
  cy: "7",
  r: "4",
  key: "nufk8"
}], ["path", {
  d: "M22 21v-2a4 4 0 0 0-3-3.87",
  key: "kshegd"
}], ["path", {
  d: "M16 3.13a4 4 0 0 1 0 7.75",
  key: "1da9ce"
}]]);
const Fv = ne("X", [["path", {
  d: "M18 6 6 18",
  key: "1bl5f8"
}], ["path", {
  d: "m6 6 12 12",
  key: "d8bk6v"
}]]);
function rh(d) {
  if (d.startsWith("/shortlist")) {
    return "shortlist";
  } else if (d.startsWith("/compare")) {
    return "compare";
  } else if (d.startsWith("/clinicians/")) {
    return "clinician-profile";
  } else if (d.includes("/reviews/")) {
    return "clinician-review";
  } else if (d.startsWith("/peer-evidence")) {
    return "peer-evidence";
  } else if (d.startsWith("/approval-pack")) {
    return "approval-pack";
  } else if (d.startsWith("/outcomes")) {
    return "outcomes";
  } else {
    return "need-definition";
  }
}
function Un(d) {
  const [, r, p] = d.split("/");
  if ((r === "shortlist" || r === "peer-evidence") && p) {
    return decodeURIComponent(p);
  }
}
function jh(d) {
  const [, r,, p, o] = d.split("/");
  if (r === "peer-evidence" && p === "reviews" && o) {
    return decodeURIComponent(o);
  }
}
function Hn(d, r, p) {
  const o = `/peer-evidence/${encodeURIComponent(d)}`;
  const h = new URLSearchParams();
  if (r) {
    h.set("from", r);
  }
  if (p) {
    h.set("returnProduct", p);
  }
  const N = h.toString();
  if (N) {
    return `${o}?${N}`;
  } else {
    return o;
  }
}
function clinicianPath(id, highlight) {
  return `/clinicians/${encodeURIComponent(id)}${highlight ? `?highlight=${encodeURIComponent(highlight)}` : ""}`;
}
function clinicianIdFromPath(d) {
  const [, r, p] = d.split("/");
  return r === "clinicians" && p ? decodeURIComponent(p) : undefined;
}
function ey(d, r) {
  return `/peer-evidence/${encodeURIComponent(d)}/reviews/${encodeURIComponent(r)}`;
}
// Routes live in the URL hash (#/compare?cart=1) so the app works from any
// static host path, including a GitHub Pages project site.
function appUrl() {
  const raw = window.location.hash.replace(/^#/, "") || "/";
  const i = raw.indexOf("?");
  return {
    pathname: i < 0 ? raw : raw.slice(0, i),
    search: i < 0 ? "" : raw.slice(i)
  };
}
function $e(d) {
  window.history.pushState({}, "", `#${d}`);
  window.dispatchEvent(new PopStateEvent("popstate"));
}
function Xe(d) {
  return new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
    maximumFractionDigits: 0
  }).format(d);
}
function ty(d) {
  const r = Da[1];
  const p = {
    route: d,
    conversationScope: `procurement-workflow:${d}`,
    secondaryMessages: [],
    actions: []
  };
  if (d === "clinician-review" || d === "clinician-profile") {
    return {
      ...p,
      mode: "clean"
    };
  }
  if (d === "shortlist") {
    return {
      ...p,
      mode: "standard",
      primaryMessage: "This product is evidence-aligned, widely used, and suitable for routine airway care.",
      secondaryMessages: [`${r.name} provides an easy to use airway care consumable option.`],
      actions: [{
        label: "First decision",
        kind: "button"
      }, {
        label: "Continue comparison",
        kind: "navigation",
        targetPath: "/compare"
      }, {
        label: "Generate summary",
        kind: "button"
      }, {
        label: "Ask about risks",
        kind: "button"
      }],
      productCta: {
        label: r.catalogueCode,
        productId: r.id,
        targetPath: Hn(r.id)
      },
      decisionCard: {
        title: "First decision",
        body: "Get early feedback on whether this product meets your requirements.",
        productCode: r.catalogueCode,
        targetPath: "/compare"
      }
    };
  }
  const h = {
    "need-definition": {
      primaryMessage: "Your request indicates remote monitoring, older patients and multi-practice rollout.",
      secondaryMessages: ["I will only surface NHS-reviewed options with visible evidence."],
      actions: [{
        label: "View rationale",
        kind: "button"
      }, {
        label: "Generate summary",
        kind: "button"
      }, {
        label: "Ask about risks",
        kind: "button"
      }]
    },
    compare: {
      primaryMessage: "This second-round view compares shortlisted products using quote and evidence criteria.",
      secondaryMessages: ["FAG4279 is above peer benchmark by 12% based on your current quote."],
      actions: [{
        label: "View rationale",
        kind: "button"
      }, {
        label: "Generate summary",
        kind: "button"
      }, {
        label: "Ask about risks",
        kind: "button"
      }]
    },
    "peer-evidence": {
      primaryMessage: "This evidence view is linked to the selected product detail card.",
      secondaryMessages: ["You can request a direct peer conversation before final approval."],
      actions: [{
        label: "View rationale",
        kind: "button"
      }, {
        label: "Generate summary",
        kind: "button"
      }, {
        label: "Ask about risks",
        kind: "button"
      }]
    },
    "approval-pack": {
      primaryMessage: "The pack is ready for internal review. Evidence completeness is 94%.",
      secondaryMessages: ["All required quotes and verified peer reviews are attached."],
      actions: [{
        label: "View rationale",
        kind: "button"
      }, {
        label: "Generate summary",
        kind: "button"
      }, {
        label: "Ask about risks",
        kind: "button"
      }]
    },
    outcomes: {
      primaryMessage: "Issue volume is down 28% this quarter compared to the previous period.",
      secondaryMessages: ["Your feedback will support future NHS procurement decisions."],
      actions: [{
        label: "View rationale",
        kind: "button"
      }, {
        label: "Generate summary",
        kind: "button"
      }, {
        label: "Ask about risks",
        kind: "button"
      }]
    }
  }[d];
  return {
    ...p,
    mode: "standard",
    primaryMessage: h.primaryMessage,
    secondaryMessages: h.secondaryMessages,
    actions: h.actions
  };
}
function _Component8({
  pathname: d,
  route: r
}) {
  const p = ty(r);
  const o = p.mode === "clean";
  const h = na();
  const [N, R] = J.useState("");
  const [E, w] = J.useState(null);
  const y = h.messages;
  const _ = r === "shortlist" && h.stage === "first-round" ? "Review the first-round shortlist. Ask me to narrow down when you want a smaller candidate set." : r === "shortlist" && h.stage === "narrowed-cart" ? "I have narrowed the shortlist. Add suitable products to the shortlist before choosing three for comparison." : r === "shortlist" && h.stage === "comparison" ? "Three products are selected for evidence comparison." : p.primaryMessage;
  const D = Un(d) ?? p.productCta?.productId ?? h.firstRoundProducts[0]?.id ?? "fag4212";
  const B = h.aiBusy ? [...y, { role: "assistant", content: "Thinking…" }] : y;
  const P = B.map(Q => Q.role).lastIndexOf("assistant");
  const G = (h.selectedComparisonIds.length >= 3 ? h.selectedComparisonIds.slice(0, 3) : h.purchaseCart.slice(0, 3).map(Q => Q.productId)).map(Q => h.products.find(W => W.id === Q)).filter(Q => Q !== undefined);
  const k = G.length >= 3 ? G : h.firstRoundProducts.slice(0, 3);
  const F = r === "compare" ? E ?? (k.find(Q => Q.id === h.comparisonRecommendationId) ?? recommendProduct(k))?.id ?? D : D;
  const te = k.find(Q => Q.id === E) ?? k.find(Q => Q.id === h.comparisonRecommendationId) ?? recommendProduct(k);
  const ye = te ? te.unitPrice > te.benchmarkHigh ? Math.round((te.unitPrice - te.benchmarkHigh) / te.benchmarkHigh * 100) : te.unitPrice < te.benchmarkLow ? Math.round((te.benchmarkLow - te.unitPrice) / te.benchmarkLow * 100) : 0 : 0;
  const X = te ? te.unitPrice > te.benchmarkHigh ? `Above peer benchmark by ${ye}%` : te.unitPrice < te.benchmarkLow ? `Below peer benchmark by ${ye}%` : "Within peer benchmark range" : "";
  J.useEffect(() => {
    function Q(W) {
      const le = W.detail;
      if (le?.productId) {
        w(le.productId);
      }
    }
    window.addEventListener("comparison-product-change", Q);
    return () => window.removeEventListener("comparison-product-change", Q);
  }, []);
  async function Se() {
    const Q = N.trim();
    if (Q) {
      R("");
      await h.sendMessage(r, Q, {
        productId: Un(d),
        reviewId: jh(d),
        cartSelectionMode: r === "shortlist" && appUrl().search.includes("cart=1")
      });
    }
  }
  return <aside className="ai-panel" aria-label="AI procurement assistant" data-conversation-scope={h.conversationScope}><div className="ai-card"><div className="ai-header"><div><Rs size={18} /><strong>AI Procurement Assistant</strong></div><AiStatus /></div>{r === "compare" && te ? <section className="assistant-page-content" aria-label="Comparison insights"><div className="assistant-insight-section"><_Component size={19} /><h2>Price transparency</h2><strong>{te.name}</strong><span>Your quoted price</span><b className={`price-${priceTag(te).tone}`}>{Xe(te.unitPrice)} per {perUnitLabel(te)}</b><span>Peer benchmark range</span><p>{Xe(te.benchmarkLow)} - {Xe(te.benchmarkHigh)} per {perUnitLabel(te)}</p><div className={`warning benchmark-${priceTag(te).tone}`}>{priceTag(te).tone === "above" ? <_Component2 size={16} /> : <_Component5 size={16} />}{X}</div></div><div className="assistant-insight-section recommendation"><_Component3 size={19} /><h2>AI recommendation</h2><p>{te.aiRationale}</p></div></section> : null}<div className="ai-chatflow" aria-label="Assistant chat flow">{B.map((Q, W) => <div className={`ai-chat-row ${Q.role}`} key={`${Q.role}-${W}-${Q.content}`}><div className={`ai-chat-bubble ${Q.role}`}><p>{Q.content}</p>{!o && r !== "shortlist" && Q.role === "assistant" && W === P ? <div className="ai-inline-actions" aria-label="Assistant suggested actions"><button type="button" onClick={() => $e(Hn(F, r === "compare" ? "compare" : undefined))}><Uv size={15} />Peer evidence</button></div> : null}</div></div>)}</div><label className="ai-input"><span>Ask anything</span><div><input aria-label="Ask AI assistant" onChange={Q => R(Q.target.value)} onKeyDown={Q => {
            if (Q.key === "Enter") {
              Se();
            }
          }} placeholder="Ask AI assistant..." value={N} /><button type="button" aria-label="Send question" onClick={() => {
            Se();
          }}><_Component4 size={15} /></button></div></label></div></aside>;
}
const Ch = [{
  key: "need-definition",
  label: "Need statement",
  path: "/need-definition"
}, {
  key: "shortlist",
  label: "Shortlist",
  path: "/shortlist"
}, {
  key: "compare",
  label: "Quote comparison",
  path: "/compare"
}, {
  key: "approval-pack",
  label: "Approval pack",
  path: "/approval-pack"
}];
const ly = Ch.map(d => d.key);
function _Component7({
  activeRoute: d,
  maxUnlockedIndex: r
}) {
  const p = d === "peer-evidence" || d === "clinician-review" || d === "clinician-profile" ? "shortlist" : d;
  const o = ly.indexOf(p);
  return <nav className="decision-progress" aria-label="Procurement decision progress">{Ch.map((h, N) => {
      const R = N < o;
      const E = N === o;
      const w = N > r;
      return <button aria-current={E ? "page" : undefined} aria-label={w ? `${h.label} — complete the previous step first` : h.label} className={`progress-step ${R ? "complete" : ""} ${E ? "active" : ""} ${w ? "locked" : ""}`} data-route={h.key} disabled={w} onClick={() => $e(h.path)} type="button" key={h.key}><span>{R ? <_Component5 size={15} /> : N + 1}</span><strong>{h.label}</strong></button>;
    })}</nav>;
}
function _Component6({
  activeRoute: d
}) {
  const r = d === "outcomes";
  return <header className="topbar"><div className="topbar-brand"><div className="nhs-logo">NHS</div><div><strong>ProcureSmart</strong><span>Evidence-led procurement for primary care</span></div></div><div className="topbar-mode-switch" aria-label="Workspace mode"><button aria-pressed={!r} className={r ? "" : "active"} onClick={() => $e("/need-definition")} type="button">Procurement</button><button aria-pressed={r} className={r ? "active" : ""} onClick={() => $e("/outcomes")} type="button">Review</button></div></header>;
}
function _Component31({
  activeRoute: d,
  children: r,
  needStepComplete: p,
  pathname: o,
  showAssistantPanel: h
}) {
  const N = na();
  const R = d === "need-definition" ? 0 : d === "shortlist" || d === "peer-evidence" || d === "clinician-review" ? 1 : d === "compare" ? 2 : d === "approval-pack" ? 3 : 0;
  const E = N.selectedComparisonIds.length >= 3 ? 2 : p ? 1 : 0;
  const [w, y] = J.useState(() => Math.max(R, E));
  J.useEffect(() => {
    y(_ => Math.max(_, R, E));
  }, [E, R]);
  return <div className="app-shell"><_Component6 activeRoute={d} /><main className="workspace">{d !== "outcomes" ? <_Component7 activeRoute={d} maxUnlockedIndex={w} /> : null}<div className={`workspace-grid ${h ? "" : "full-width"}`}><section className="page-surface">{r}</section>{h ? <_Component8 pathname={o} route={d} /> : null}</div></main></div>;
}
function _Component10({
  checks = [],
  product
}) {
  const done = checks.filter(c => c.done).length;
  const ready = checks.length > 0 && done === checks.length;
  const d = [{
    label: "Evidence completeness",
    value: checks.length ? `${Math.round(done / checks.length * 100)}%` : "—",
    icon: _Component1
  }, {
    label: "Quotations collected",
    value: checks[1]?.done ? "3 / 3" : "Incomplete",
    icon: _Component14
  }, {
    label: "Verified peer reviews",
    value: product ? String(product.verifiedReviews) : "—",
    icon: Hs
  }, {
    label: "Ready for internal review",
    value: ready ? "Complete" : "Action needed",
    icon: ready ? _Component5 : _Component2
  }];
  return <aside className="approval-status"><h3>Pack readiness</h3>{d.map(r => {
      const _Component9 = r.icon;
      return <div className="status-row" key={r.label}><_Component9 size={18} /><span>{r.label}</span><strong>{r.value}</strong></div>;
    })}{checks.some(c => !c.done) ? <ul className="readiness-todo">{checks.filter(c => !c.done).map(c => <li key={c.label}>{c.label}</li>)}</ul> : null}</aside>;
}
function Dt({
  icon: _Component0,
  label: r,
  value: p,
  detail: o,
  tone: h = "blue"
}) {
  return <article className={`metric-card ${h}`}>{_Component0 ? <_Component0 size={22} /> : null}<div><span>{r}</span><strong>{p}</strong>{o ? <small>{o}</small> : null}</div></article>;
}
const oh = `${import.meta.env.BASE_URL}assets/NHS_Procurement_Approval_Pack_Demo.pdf`;
function _Component28() {
  const d = na();
  const r = d.approvalPack;
  const p = r?.sections ?? ov;
  const [o, h] = J.useState(false);
  const N = d.finalApprovalProductId ?? d.selectedComparisonIds[1] ?? d.selectedComparisonIds[0];
  const R = d.products.find(_ => _.id === N);
  const E = d.purchaseCart.find(_ => _.productId === N)?.quantity ?? 1;
  const w = R ? R.unitPrice * E : 0;
  const y = R ? `Business Case for ${R.name}` : r?.title ?? "Business Case for Remote Blood Pressure Monitoring";
  // Headline and business case must describe the same product.
  const compared = d.selectedComparisonIds.map(_ => d.products.find(D => D.id === _)).filter(Boolean);
  const recommended = compared.length ? recommendProduct(compared) : undefined;
  const summary = !R ? r?.summary ?? "Your evidence has been compiled into a complete business case. Review each section or export the pack for internal approval." : !recommended || recommended.id === R.id ? `${R.name} has the strongest available balance of fit score, peer evidence and implementation support among the selected products.` : `${R.name} was chosen for this business case. The AI recommended ${recommended.name} instead, with the ${recommendationReason(recommended)}. Record why you chose differently in the decision record.`;
  const preparedDate = new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
  const choseDifferently = !!(R && recommended && recommended.id !== R.id);
  const [activeSection, setActiveSection] = J.useState(choseDifferently ? 6 : 4);
  const [decisionReason, setDecisionReason] = J.useState("");
  const needText = d.need ?? "";
  const cartProducts = d.purchaseCart.map(c => ({ ...c, product: d.products.find(q => q.id === c.productId) })).filter(c => c.product);
  const evidence = R ? evidenceFor(R) : null;
  const checks = [
    { label: "Clinical need recorded", done: !!needText },
    { label: "Three quotations compared", done: compared.length >= 3 },
    { label: "Verified peer evidence attached", done: !!R && R.verifiedReviews > 0 },
    { label: choseDifferently ? "Reason recorded for not choosing the AI recommendation" : "Recommended option selected", done: !choseDifferently || decisionReason.trim().length >= 10 }
  ];
  return <div className="page-stack"><div className="page-heading"><div><h1>{r?.title ?? "Approval Pack Ready for Review"}</h1><p>{summary}</p></div></div><div className="approval-layout"><section className="approval-sections"><h2>Document sections</h2>{p.map((_, D) => <button aria-pressed={D === activeSection} className={`approval-section-button ${D === activeSection ? "active" : ""}`} type="button" onClick={() => {
          setActiveSection(D);
          // Bring the section content into view; it sits below the cover.
          window.requestAnimationFrame(() => document.querySelector(".approval-section-preview")?.scrollIntoView({ behavior: "smooth", block: "nearest" }));
        }} key={_}><span>{D + 1}</span><strong>{_}</strong>{D === 6 && checks[3].done === false ? <_Component2 size={16} aria-label="Needs attention" /> : <_Component1 size={16} aria-hidden="true" />}</button>)}</section><section className="pack-preview"><h2>Approval pack preview</h2><div className="document-cover"><div className="nhs-logo compact">NHS</div><span>Northfield PCN</span><h3>{y}</h3><p>{R ? `${E} × ${perUnitLabel(R)} at ${Xe(R.unitPrice)} each · ${Xe(w)} total` : r?.summary ?? "Evidence-led review pack"}</p><div className="cover-meta"><span>Prepared for: Northfield PCN</span><span>Date: {preparedDate}</span></div><div className="cover-wave" /></div><div className="pack-summary"><Dt icon={_Component14} label="Total pages" value="28" detail="Including appendices" /><Dt label="Sections" value="7" detail="Complete" /><Dt label="Selected quantity" value={R ? String(E) : "—"} detail={R?.unitOfIssue ?? "Awaiting selection"} /><Dt label="Total value" value={R ? Xe(w) : "—"} detail={R ? `${Xe(R.unitPrice)} per ${perUnitLabel(R)}` : "Awaiting selection"} /></div><section className="approval-section-preview" aria-live="polite"><span className="peer-eyebrow">Section {activeSection + 1}</span><h3>{p[activeSection]}</h3><ApprovalSection index={activeSection} need={needText} filters={d.needFilters} cart={cartProducts} compared={compared} chosen={R} recommended={recommended} evidence={evidence} date={preparedDate} reason={decisionReason} onReasonChange={setDecisionReason} /></section></section><_Component10 checks={checks} product={R} /></div><div className="approval-footer-actions"><p className="approval-next-step">{checks.every(c => c.done) ? "Next: export the PDF and send it to your practice manager or PCN procurement lead for sign-off." : "Complete the items marked in Pack readiness before sending the pack for sign-off."}</p><button className="secondary" disabled={true} type="button"><Vv size={16} /> Share with procurement team · Coming soon</button><button className="primary" disabled={!checks.every(c => c.done)} type="button" onClick={() => h(true)}><_Component11 size={16} /> Export PDF</button></div>{o && <div className="pdf-modal-backdrop" role="presentation" onClick={() => h(false)}><section className="pdf-modal" aria-modal="true" aria-label="Approval pack PDF preview" role="dialog" onClick={_ => _.stopPropagation()}><div className="pdf-modal-header"><div><span className="breadcrumb">Export PDF</span><h2>Approval pack PDF preview</h2></div><button className="icon-button" type="button" aria-label="Close PDF preview" onClick={() => h(false)}><Fv size={18} /></button></div><iframe className="pdf-preview-frame" title="Approval pack PDF preview" src={oh} /><div className="pdf-modal-actions"><span>Preview the prepared approval pack PDF before downloading it for internal review.</span><a className="primary" href={oh} download="NHS_Procurement_Approval_Pack_Demo.pdf"><_Component11 size={16} /> Download PDF</a></div></section></div>}</div>;
}
function ClinicianProfile({
  pathname
}) {
  const d = na();
  const id = clinicianIdFromPath(pathname);
  const clinician = clinicianById(id);
  const activity = J.useMemo(() => clinician ? clinicianActivity(d.products, clinician.id) : [], [d.products, clinician]);
  const urlHighlight = new URLSearchParams(appUrl().search).get("highlight");
  const highlight = d.highlightTarget ?? urlHighlight;
  if (!clinician) {
    return <div className="page-stack"><div className="page-heading"><div><button className="link-button" type="button" onClick={() => history.back()}><Us size={16} />Back</button><h1>Clinician not found</h1><p>This clinician profile is not available.</p></div></div></div>;
  }
  const org = ORGANISATIONS[clinician.organisation];
  const initials = clinician.name.replace(/^(Dr|Mr|Ms|Mrs)\.?\s+/, "").split(" ").map(n => n[0]).join("");
  const avg = activity.length ? activity.reduce((sum, a) => sum + a.review.rating, 0) / activity.length : 0;
  const section = key => `clinician-section ${highlight === key ? "is-highlighted" : ""}`;
  return <div className="page-stack clinician-profile-page"><section className={section("profile-summary")} data-highlight="profile-summary"><button className="link-button" type="button" onClick={() => history.back()}><Us size={16} />Back</button><div className="clinician-identity"><span className="clinician-avatar" aria-hidden="true">{initials}</span><div><h1>{clinician.name}</h1><p>{clinician.role} · {clinician.organisation}</p><div className="clinician-tags">{clinician.verified ? <span className="soft-badge"><_Component5 size={14} aria-hidden="true" />Verified NHS clinician</span> : null}{org ? <span className="soft-badge">{org.type} · {org.area}</span> : null}</div></div><dl className="clinician-stats"><div><dt>Peer reviews</dt><dd>{activity.length}</dd></div><div><dt>Average rating given</dt><dd>{activity.length ? `${avg.toFixed(1)} / 5` : "—"}</dd></div><div><dt>Products used</dt><dd>{new Set(activity.map(a => a.product.id)).size}</dd></div></dl></div></section><div className="clinician-grid"><section className={section("profile-reviews")} data-highlight="profile-reviews" aria-labelledby="clinician-reviews-title"><h2 id="clinician-reviews-title">Peer reviews written</h2>{activity.length === 0 ? <p className="muted-note">No reviews in the current catalogue.</p> : <ul className="clinician-review-list">{activity.slice(0, 20).map(({ product, review }) => <li key={product.id}><div><strong>{product.name}</strong><span className="peer-review-rating">{review.rating.toFixed(1)} / 5</span></div><blockquote>“{review.quote}”</blockquote><div className="clinician-review-links"><button className="link-button" type="button" onClick={() => $e(ey(product.id, review.id))}>Open full review</button><button className="link-button" type="button" onClick={() => $e(Hn(product.id))}>Peer evidence for this product</button></div></li>)}</ul>}{activity.length > 20 ? <p className="muted-note">Showing 20 of {activity.length} reviews.</p> : null}</section><div className="clinician-side"><section className={section("profile-map")} data-highlight="profile-map" aria-labelledby="clinician-map-title"><h2 id="clinician-map-title">Location</h2>{org ? <J.Fragment><div className="map-canvas clinician-map" role="img" aria-label={`${clinician.organisation}, ${org.area}`}><span className="map-pin blue" style={{ left: `${org.x}%`, top: `${org.y}%` }}>{activity.length}</span></div><p className="muted-note">{clinician.organisation}, {org.area}. The pin shows how many products this organisation has reviewed.</p></J.Fragment> : <p className="muted-note">Location not recorded.</p>}</section><section className={section("profile-purchases")} data-highlight="profile-purchases" aria-labelledby="clinician-purchases-title"><h2 id="clinician-purchases-title">Bought by {clinician.organisation}</h2><ul className="clinician-purchase-list">{[...new Map(activity.map(a => [a.product.id, a.product])).values()].slice(0, 12).map(product => <li key={product.id}><button className="link-button" type="button" onClick={() => $e(Hn(product.id))}>{product.name}</button><span>{Xe(product.unitPrice)} per {perUnitLabel(product)}</span></li>)}</ul></section></div></div></div>;
}
function AiStatus() {
  const [connected, setConnected] = J.useState(hasApiKey);
  const [open, setOpen] = J.useState(false);
  J.useEffect(() => onApiKeyChange(() => setConnected(hasApiKey())), []);
  return <J.Fragment><button className={`ai-status ${connected ? "connected" : ""}`} type="button" onClick={() => setOpen(true)} aria-haspopup="dialog" title="AI settings"><span className="ai-status-dot" aria-hidden="true" />{connected ? "DeepSeek" : "Offline"}<span className="visually-hidden"> — open AI settings</span></button>{open ? <AiSettings onClose={() => setOpen(false)} /> : null}</J.Fragment>;
}
function AiSettings({
  onClose
}) {
  const [key, setKey] = J.useState("");
  const [state, setState] = J.useState({ status: hasApiKey() ? "saved" : "empty", message: "" });
  const inputRef = J.useRef(null);
  J.useEffect(() => {
    inputRef.current?.focus();
    const onKey = e => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);
  async function save() {
    if (!key.trim()) {
      setState({ status: "error", message: "Paste your DeepSeek API key first." });
      return;
    }
    setState({ status: "checking", message: "Checking the key with DeepSeek…" });
    try {
      await testApiKey(key);
      saveApiKey(key);
      setKey("");
      setState({ status: "saved", message: "Connected. The assistant now uses DeepSeek." });
    } catch (error) {
      setState({ status: "error", message: error instanceof Error ? error.message : "The key could not be checked." });
    }
  }
  return <div className="pdf-modal-backdrop" role="presentation" onClick={onClose}><section className="ai-settings" role="dialog" aria-modal="true" aria-labelledby="ai-settings-title" onClick={e => e.stopPropagation()}><div className="pdf-modal-header"><div><span className="breadcrumb">AI settings</span><h2 id="ai-settings-title">Connect DeepSeek</h2></div><button className="icon-button" type="button" aria-label="Close AI settings" onClick={onClose}><Fv size={18} /></button></div><p>The key is stored only in this browser. It is not part of the site or its code, and you can remove it at any time.</p><label className="ai-settings-field" htmlFor="deepseek-key">DeepSeek API key<input ref={inputRef} id="deepseek-key" type="password" autoComplete="off" spellCheck={false} placeholder={getApiKey() ? "A key is saved. Paste a new one to replace it." : "sk-..."} value={key} onChange={e => setKey(e.target.value)} onKeyDown={e => e.key === "Enter" && save()} aria-describedby="deepseek-key-status" /></label><p id="deepseek-key-status" className={`ai-settings-status ${state.status}`} role="status">{state.message || (state.status === "saved" ? "A key is saved in this browser." : "No key saved. The assistant uses offline demo replies.")}</p><div className="ai-settings-actions">{hasApiKey() ? <button className="secondary" type="button" onClick={() => { clearApiKey(); setState({ status: "empty", message: "Key removed from this browser." }); }}>Remove key</button> : null}<button className="primary" disabled={!key.trim() || state.status === "checking"} type="button" onClick={save}>Save and test</button></div></section></div>;
}
function ApprovalSection({
  index,
  need,
  filters,
  cart,
  compared,
  chosen,
  recommended,
  evidence,
  date,
  reason,
  onReasonChange
}) {
  if (!chosen) {
    return <p>Choose a product on the compare page to complete this section.</p>;
  }
  switch (index) {
    case 0:
      return <J.Fragment><blockquote>“{need || "No need recorded"}”</blockquote><p>Filters applied: {filters.map(f => f.label).join(", ") || "none"}.</p></J.Fragment>;
    case 1:
      return <ul>{cart.map(c => <li key={c.productId}>{c.product.name} · {Xe(c.product.unitPrice)} per {perUnitLabel(c.product)} · quantity {c.quantity}</li>)}</ul>;
    case 2:
      return <table className="approval-mini-table"><thead><tr><th scope="col">Product</th><th scope="col">Price</th><th scope="col">Clinician score</th><th scope="col">Fit score</th></tr></thead><tbody>{compared.map(q => <tr className={q.id === chosen.id ? "chosen" : ""} key={q.id}><td>{q.name}</td><td>{Xe(q.unitPrice)}</td><td>{q.clinicianScore.toFixed(1)} / 5</td><td>{q.fitScore}</td></tr>)}</tbody></table>;
    case 3:
      return <J.Fragment><p>{chosen.verifiedReviews} verified reviews, clinician score {chosen.clinicianScore.toFixed(1)} / 5, used by {chosen.organisationsUsing} NHS organisations.</p>{evidence?.reviews.slice(0, 2).map(r => <blockquote key={r.id}>“{r.quote}” <small>{r.clinician}, {r.organisation}</small></blockquote>)}</J.Fragment>;
    case 4:
      return recommended && recommended.id !== chosen.id ? <p>{chosen.name} was chosen. The AI recommended {recommended.name}, with the {recommendationReason(recommended)}.</p> : <p>{chosen.name}, with the {recommendationReason(chosen)}.</p>;
    case 5:
      return <ul><li>{chosen.leadTime ?? "Lead time to be confirmed with the supplier"}.</li><li>{chosen.returnStatus}.</li><li>The {benchmarkText(chosen)}.</li><li>Peer outcomes are self-reported, not a formal audit.</li></ul>;
    default:
      return <J.Fragment><p>Prepared {date}. Chosen product: {chosen.name}.</p>{recommended && recommended.id !== chosen.id ? <label className="decision-reason">Why was {chosen.name} chosen over the AI recommendation?<textarea value={reason} onChange={e => onReasonChange(e.target.value)} placeholder="For example, it works with equipment we already use." /></label> : <p>This matches the AI recommendation.</p>}</J.Fragment>;
  }
}
function Ul({
  product
}) {
  // The pill artwork only suits medicines; other products get a neutral package icon.
  const isMedicine = product?.tags?.includes("medicine");
  return <span className="product-placeholder" aria-hidden="true">{isMedicine ? <img alt="" src={`${import.meta.env.BASE_URL}assets/sharpicons_pill.svg`} /> : <Lv size={30} strokeWidth={1.5} />}<small>Product image</small></span>;
}
const ry = [{
  icon: yh,
  label: "Organisation",
  key: "organisation"
}, {
  icon: Sh,
  label: "Reviewer role",
  key: "role"
}, {
  icon: Hs,
  label: "Clinical setting",
  key: "clinicalSetting"
}, {
  icon: Mv,
  label: "Usage period",
  key: "usagePeriod"
}, {
  icon: _Component13,
  label: "Product use",
  key: "productUse"
}, {
  icon: _Component1,
  label: "Relevant pathway",
  key: "relevantPathway"
}];
function oy(d, r) {
  return d.detail ?? {
    confidence: "High",
    evidenceStrength: "Strong",
    usagePeriod: "6 months",
    clinicalSetting: "Primary care",
    productUse: r.category,
    relevantPathway: "Community-based respiratory and post-discharge care",
    breakdown: [{
      label: "Clinical usefulness",
      value: "4.9 / 5",
      score: 4.9
    }, {
      label: "Ease of adoption",
      value: "4.7 / 5",
      score: 4.7
    }, {
      label: "Supplier reliability",
      value: "4.6 / 5",
      score: 4.6
    }, {
      label: "Value for money",
      value: "4.8 / 5",
      score: 4.8
    }, {
      label: "Would buy again",
      value: "Yes"
    }],
    relevanceScore: 87,
    relevanceReasons: ["Same product category", "Similar primary care procurement context", "Verified product use", "Positive implementation feedback", "High clinician rating"],
    impactMetrics: [{
      label: "Diagnostic workload",
      value: "Reduced",
      tone: "green"
    }, {
      label: "Staff adoption",
      value: "High",
      tone: "green"
    }, {
      label: "Implementation time",
      value: "Under 1 month",
      tone: "green"
    }, {
      label: "Reorder likelihood",
      value: "High",
      tone: "green"
    }, {
      label: "Similar organisations using it",
      value: `${Math.max(8, Math.round(r.organisationsUsing / 18))} PCNs`,
      tone: "blue"
    }],
    limitations: ["Based on one organisation's experience", "Long-term cost data is limited", "Clinical outcome data was not formally audited", "Applicability may vary between PCNs and hospital trusts"],
    approvalEvidence: `Verified peer feedback from ${d.organisation} indicates strong usability and reported reduction in diagnostic workload. This evidence supports product suitability in similar primary care settings.`
  };
}
function dy(d, r, p) {
  if (d === "organisation") {
    return r.organisation;
  } else if (d === "role") {
    return r.role;
  } else if (d === "clinicalSetting") {
    return p.clinicalSetting;
  } else if (d === "usagePeriod") {
    return p.usagePeriod;
  } else if (d === "productUse") {
    return p.productUse;
  } else {
    return p.relevantPathway;
  }
}
function _Component27({
  pathname: d
}) {
  const r = na();
  const p = Un(d);
  const o = jh(d);
  const h = r.products.find(y => y.id === p) ?? Da.find(y => y.id === p) ?? Da[1];
  const N = evidenceFor(h);
  const [peerRequested, setPeerRequested] = J.useState(false);
  const R = N.reviews.find(y => y.id === o) ?? N.reviews[0];
  const E = oy(R, h);
  const w = R.clinician.split(" ").map(y => y[0]).join("");
  return <div className="page-stack clinician-review-page"><section className="clinician-review-header"><div><button className="link-button" type="button" onClick={() => $e(Hn(h.id))}>Back to peer evidence</button><h1>Clinician Review Detail</h1><p>Verified peer evidence from <button className="link-button clinician-link" type="button" onClick={() => $e(clinicianPath(R.id))}>{R.clinician}</button>, {R.role} at {R.organisation}.</p></div><span className="verified-review-badge"><Tv size={16} />Verified Review</span></section><section className={`clinician-profile-card ${r.highlightTarget === "clinician.profile" ? "agent-highlight" : ""}`} data-highlight-target="clinician.profile"><div className="clinician-avatar">{w}</div><div><h2>{R.clinician}</h2><p>{R.role} - {R.organisation}</p><div className="clinician-tags"><span>Verified NHS clinician</span><span>Verified purchase</span><span>Used for {E.usagePeriod}</span><span>{E.clinicalSetting} setting</span></div></div><div className="clinician-rating"><span>Overall rating</span><strong>{R.rating.toFixed(1)} / 5</strong><div aria-label={`${R.rating.toFixed(1)} out of 5 stars`}>{Array.from({
            length: 5
          }, (y, _) => <Os size={17} fill="currentColor" key={_} />)}</div><small>Review confidence: {E.confidence}</small><small>Evidence strength: {E.evidenceStrength}</small></div></section><div className="clinician-review-grid"><section className="clinician-comment-card"><h2>Clinician comment</h2><blockquote>"{R.quote}"</blockquote><p>This review was submitted after verified product use within {R.organisation}.</p></section><section className="reviewed-product-card"><h2>Reviewed product</h2><div className="reviewed-product-main"><div className="product-image"><Ul product={h} /></div><div><h3>{h.name}</h3><p>{h.category}</p><div className="clinician-tags"><span>NHS reviewed</span><span>{h.returnStatus}</span><span>Supplier quote available</span></div></div></div><div className="review-product-metrics"><Dt label="AI match" value={`${h.fitScore}%`} detail="Very strong fit" tone="green" /><Dt label="Clinician rating" value={`${h.rating} / 5`} detail={`${h.verifiedReviews} verified reviews`} tone="amber" /><Dt label="Price range" value={`${Xe(h.benchmarkLow)} - ${Xe(h.benchmarkHigh)}`} detail="Based on supplier quotes" tone="blue" /></div></section><section className="review-context-card"><h2>Use case context</h2><div className="review-context-grid">{ry.map(({
            icon: _Component12,
            key: _,
            label: D
          }) => <div key={D}><_Component12 size={18} /><span>{D}</span><strong>{dy(_, R, E)}</strong></div>)}</div><p className="review-context-note">The product was used to support clinicians managing airway-related care in a primary care environment.</p></section><section className="review-breakdown-card"><h2>Structured review breakdown</h2>{E.breakdown.map(({
          label: y,
          score: _,
          value: D
        }) => <div className="breakdown-row" key={y}><_Component13 size={17} /><span>{y}</span><div className="breakdown-score">{_ ? <span aria-hidden="true">{Array.from({
                length: 5
              }, (B, P) => <Os size={13} fill="currentColor" key={P} />)}</span> : null}<strong>{D}</strong></div></div>)}</section><section className="review-relevance-card"><h2>Relevance to current request</h2><div className="relevance-summary"><div className="relevance-ring"><strong>{E.relevanceScore}%</strong><span>Evidence relevance</span></div><ul>{E.relevanceReasons.map(y => <li key={y}><_Component5 size={15} />{y}</li>)}</ul></div><div className="evidence-gap"><_Component2 size={17} /><p><strong>Potential evidence gap</strong> The reviewer is from a PCN setting. Additional hospital-based evidence may still be useful before final approval.</p></div></section><section className="reported-impact-card"><h2>Reported impact</h2><div className="impact-grid">{E.impactMetrics.map(y => <div className={`impact-tile ${y.tone ?? "blue"}`} key={y.label}><Ov size={16} /><span>{y.label}</span><strong>{y.value}</strong></div>)}</div><p>The review indicates that the product was useful in reducing diagnostic workload and was adopted smoothly within the reviewer's primary care setting.</p></section><section className={`review-limitations-card ${r.highlightTarget === "review.limitations" ? "agent-highlight" : ""}`} data-highlight-target="review.limitations"><h2>Limitations</h2><ul>{E.limitations.map(y => <li key={y}>{y}</li>)}</ul></section><section className={`review-approval-card ${r.highlightTarget === "review.approvalEvidence" ? "agent-highlight" : ""}`} data-highlight-target="review.approvalEvidence"><h2>Suggested evidence for approval pack</h2><div><_Component14 size={20} /><p>{E.approvalEvidence}</p></div><div className="approval-support-tags"><span>Clinical suitability</span><span>Peer evidence</span><span>Implementation confidence</span><span>Staff adoption</span></div><div className="review-action-row"><button className="secondary" disabled={true} type="button">Add to Approval Pack · Coming soon</button>{peerRequested ? <p className="peer-request-sent" role="status"><_Component5 size={16} aria-hidden="true" />Request sent. {R.clinician} will receive your NHSmail contact details. (Demo: no message is sent.)</p> : <button className="primary" type="button" onClick={() => setPeerRequested(true)}>Ask {R.clinician} about their experience</button>}<button className="secondary" disabled={true} type="button">Compare with other reviews · Coming soon</button></div></section></div></div>;
}
function _Component15({
  activeIndex: d = 1,
  products: r
}) {
  const p = [{
    label: "Unit price",
    values: r.map(o => Xe(o.unitPrice)),
    raw: r.map(o => o.unitPrice),
    best: "min"
  }, {
    label: "Supplier",
    values: r.map(o => o.supplier)
  }, {
    label: "Warranty",
    values: r.map(o => o.warranty)
  }, {
    label: "Integration",
    values: r.map(o => o.integration)
  }, {
    label: "NHS organisations using it",
    values: r.map(o => String(o.organisationsUsing)),
    raw: r.map(o => o.organisationsUsing),
    best: "max"
  }, {
    label: "Verified clinician score",
    values: r.map(o => `${o.clinicianScore.toFixed(1)} / 5`),
    raw: r.map(o => o.clinicianScore),
    best: "max"
  }, {
    label: "Implementation support",
    values: r.map(o => o.implementationSupport)
  }, {
    label: "Estimated annual cost",
    hint: "Catalogue estimate for a typical practice",
    values: r.map(o => Xe(o.annualCost)),
    raw: r.map(o => o.annualCost),
    best: "min"
  }];
  // Mark the best value in rows where lower or higher is clearly better.
  const bestIndexes = row => {
    if (!row.raw) return [];
    const target = row.best === "min" ? Math.min(...row.raw) : Math.max(...row.raw);
    if (row.raw.every(v => v === target)) return [];
    return row.raw.map((v, i) => v === target ? i : -1).filter(i => i >= 0);
  };
  return <div className="comparison-table" role="table" aria-label="Product comparison"><div className="comparison-head" role="row"><span role="columnheader">Criteria</span>{r.map((o, h) => <strong className={h === d ? "active-comparison-column" : ""} role="columnheader" key={o.id}>{o.name}</strong>)}</div>{p.map(o => <div className="comparison-row" role="row" key={o.label}><span role="rowheader">{o.label}{o.hint ? <small className="comparison-row-hint">{o.hint}</small> : null}</span>{o.values.map((h, N) => <strong className={`${N === d ? "active-comparison-column" : ""} ${bestIndexes(o).includes(N) ? "is-best" : ""}`} role="cell" key={`${o.label}-${N}`}>{h}{bestIndexes(o).includes(N) ? <em className="best-flag">Best</em> : null}</strong>)}</div>)}</div>;
}
function _Component25() {
  const d = na();
  const [r, p] = J.useState(1);
  const o = d.purchaseCart.slice(0, 3).map(D => D.productId);
  const h = new Map(d.products.map(D => [D.id, D]));
  const N = d.selectedComparisonIds.map(D => h.get(D)).filter(D => D !== undefined);
  const R = o.map(D => h.get(D)).filter(D => D !== undefined);
  const E = N.length >= 3 ? N.slice(0, 3) : R.length >= 3 ? R.slice(0, 3) : d.firstRoundProducts.slice(0, 3);
  const w = E.map(D => D.id).join("|");
  const recommended = E.find(D => D.id === d.comparisonRecommendationId) ?? recommendProduct(E);
  const recId = recommended?.id;
  J.useEffect(() => {
    if (!recId) {
      return;
    }
    const D = E.findIndex(B => B.id === recId);
    if (D >= 0) {
      p(D);
    }
  }, [w, recId]);
  if (E.length < 3) {
    return <div className="page-stack"><div className="page-heading"><div><button className="link-button compare-back-link" type="button" onClick={() => $e("/shortlist?cart=1")}><Ds size={17} />Back to selected products</button><h1>Compare selected products</h1><p>Add at least three products to your shortlist before comparing them.</p></div></div></div>;
  }
  const y = E[r];
  const _ = d.purchaseCart.find(D => D.productId === y.id)?.quantity ?? 1;
  return <div className="page-stack"><div className="page-heading"><div><button className="link-button compare-back-link" type="button" onClick={() => $e("/shortlist?cart=1")}><Ds size={17} />Back to selected products</button><h1>Compare selected products</h1><p>Compare shortlisted products side by side, then choose the one to buy.</p></div></div><p className="compare-choose-hint">Choose a product:</p><section className="compare-product-row"><span className="compare-product-spacer" aria-hidden="true" />{E.map((D, B) => {
        const $ = recId === D.id;
        const G = <J.Fragment><span className="chip-radio" aria-hidden="true" /><div><strong>{D.name}</strong></div>{$ ? <em className="ai-recommended-badge"><_Component3 size={12} aria-hidden="true" /> AI recommend</em> : null}</J.Fragment>;
        return <button aria-label={`Select ${D.name} as final product${$ ? " — AI recommended" : ""}`} aria-pressed={r === B} className={`compare-chip selectable ${r === B ? "active" : ""}`} onClick={() => {
          p(B);
          window.dispatchEvent(new CustomEvent("comparison-product-change", {
            detail: {
              productId: D.id
            }
          }));
        }} type="button" key={D.id}>{G}</button>;
      })}</section><p className="compare-recommendation-note"><_Component3 size={15} aria-hidden="true" /><span>AI recommends <strong>{recommended.name}</strong>: {d.comparisonRecommendationReason && recommended.id === d.comparisonRecommendationId ? `the ${d.comparisonRecommendationReason} option you asked for` : recommendationReason(recommended)}.</span></p><div className="compare-layout"><section className="comparison-workspace-card"><_Component15 activeIndex={r} products={E} /><p className="final-selection-summary" aria-live="polite">Final selection: <strong>{y.name}</strong><span>Quantity: {_}</span><span>Price: {Xe(y.unitPrice)} per {perUnitLabel(y)}</span><span>Total: {Xe(y.unitPrice * _)}</span></p><div className="comparison-actions"><button className="primary" type="button" onClick={() => {
            d.setFinalApprovalProduct(y.id);
            d.generateApprovalPack();
            $e("/approval-pack");
          }}>Create Approval Pack</button></div></section></div></div>;
}
function _Component30({
  onConfirmScope: d,
  onSubmitNeed: r,
  submitted: p
}) {
  const o = na();
  const [h, N] = J.useState("");
  const [R, E] = J.useState("");
  const [w, y] = J.useState({});
  const [_, D] = J.useState(0);
  const B = J.useMemo(() => o.needFilters.map(X => ({
    id: X.id,
    kind: X.kind ?? "Selection criterion",
    label: X.label,
    detail: X.rationale ?? `Confidence ${Math.round((X.confidence ?? 0.8) * 100)}%`
  })), [o.needFilters]);
  J.useEffect(() => {
    if (!p) {
      D(0);
      return;
    }
    D(0);
    const X = B.map((Se, Q) => window.setTimeout(() => D(W => Math.max(W, Q + 1)), (Q + 1) * 180));
    return () => X.forEach(Se => window.clearTimeout(Se));
  }, [B, p]);
  const $ = true;
  const [needError, setNeedError] = J.useState("");
  const [filterError, setFilterError] = J.useState("");
  const removedCount = B.filter(X => w[X.id] === "rejected").length;
  const matchingCount = productsAfterFilterReview(o.firstRoundProducts, o.needFilters, w).length;
  function G() {
    if (h.trim().length < 5) {
      setNeedError(h.trim() ? "Add a bit more detail, for example what the product is for." : "Describe your clinical need to continue.");
      document.getElementById("need-input")?.focus();
      return;
    }
    setNeedError("");
    r(h);
  }
  function k(X, Se) {
    setFilterError("");
    y(Q => ({
      ...Q,
      [X]: Se
    }));
  }
  function F() {
    y({});
  }
  function te() {
    if (!o.applyFilterReview(w)) {
      setFilterError("No products are left after removing these filters. Keep at least one category.");
      return;
    }
    setFilterError("");
    d();
    o.returnToFirstRound();
    $e("/shortlist");
  }
  async function ye() {
    const X = R.trim();
    if (X) {
      E("");
      await o.sendMessage("need-definition", X);
    }
  }
  if (p) {
    return <div className="clarification-workspace"><section className="filter-panel filter-workspace" aria-label="AI extracted filters"><div className="filter-panel-heading"><div><h1>Review suggested filters</h1><p>Keep or remove the {B.length} suggested filters, then continue to matching products.</p></div></div><div className="filter-list">{B.slice(0, _).map((X, Se) => {
            const Q = w[X.id];
            return <article className={`filter-item ${Q ?? ""} filter-item-enter`} style={{
              animationDelay: `${Se * 70}ms`
            }} key={X.id}><div className="filter-icon">{Q === "accepted" ? <_Component5 size={18} /> : Q === "rejected" ? <_Component17 size={18} /> : <Dv size={18} />}</div><div><span className="filter-kind">{X.kind}</span><strong>{X.label}</strong><p>{X.detail}</p></div><div className="filter-actions" aria-label={`Review ${X.label}`}><button aria-pressed={Q === "accepted"} type="button" onClick={() => k(X.id, "accepted")}><_Component5 size={15} />Keep<span className="visually-hidden"> {X.label}</span></button><button aria-pressed={Q === "rejected"} type="button" onClick={() => k(X.id, "rejected")}><Fv size={15} />Remove<span className="visually-hidden"> {X.label}</span></button></div></article>;
          })}</div><div className="filter-panel-actions"><button className="secondary" type="button" onClick={F}><Gv size={16} />Clear selections</button><button className="primary" disabled={!B.some(X => w[X.id])} type="button" onClick={te}>Apply</button></div>{filterError ? <p className="action-helper field-error" role="alert">{filterError}</p> : <p className="action-helper" aria-live="polite"><strong>{matchingCount} matching {matchingCount === 1 ? "product" : "products"}</strong> · {B.some(X => w[X.id]) ? "Filters you don't remove stay applied." : "Keep or remove at least one filter to continue."}</p>}<p className="locked-note"><_Component1 size={15} />Filters are used only to narrow NHS-reviewed product comparison.</p></section><aside className="ai-panel clarification-ai-panel" aria-label="AI clarification assistant"><div className="ai-card clarification-chat ai-chat-compact"><div className="ai-header"><div><Rs size={18} /><strong>AI Procurement Assistant</strong></div><AiStatus /></div><div className="chat-thread">{(o.aiBusy ? [...o.messages, { role: "assistant", content: "Thinking…" }] : o.messages).map((X, Se) => <article className={`chat-bubble ${X.role}`} key={`${X.role}-${Se}-${X.content}`}>{X.role === "assistant" ? <div className="chat-avatar"><Rs size={18} /></div> : null}<div><p>{X.content}</p><span>{X.role === "assistant" ? "AI assistant" : "Dr. James Wilson"}</span></div></article>)}</div><div className="chat-composer need-main-composer"><input aria-label="Ask a need definition follow-up" onChange={X => E(X.target.value)} onKeyDown={X => {
              if (X.key === "Enter") {
                ye();
              }
            }} placeholder="Ask AI to refine these filters..." value={R} /><button aria-label="Send follow-up question" type="button" onClick={() => {
              ye();
            }}><_Component4 size={18} /></button></div><p className="ai-disclaimer">AI-generated content may be incomplete. Please confirm against clinical judgement and NHS guidance.</p></div></aside></div>;
  } else {
    return <div className={`page-stack ${p ? "" : "initial-intake"}`}><section className="intake-card"><div className="hero-panel"><div><h1>What clinical need are you solving today?</h1><p>Describe the clinical challenge or service need in plain language. Our AI will identify the scope, evidence and best-fit solutions.</p></div><div className="sparkle-field" aria-hidden="true"><span /><span /><span /></div></div><section className="need-card"><div className="section-title-row"><h2>Describe your clinical need</h2></div><p className="input-helper input-helper-top" id="need-input-helper">Enter a clinical need to continue. <span>e.g. Find tracheostomy dressings for community nursing patients</span></p>{needError ? <p className="field-error" id="need-input-error" role="alert">{needError}</p> : null}<textarea id="need-input" className={needError ? "has-error" : undefined} aria-label="Describe clinical need" aria-invalid={needError ? true : undefined} aria-describedby={needError ? "need-input-helper need-input-error" : "need-input-helper"} onChange={X => {
              N(X.target.value);
              if (needError) setNeedError("");
            }} value={h} /><div className="privacy-note"><_Component1 size={16} /><span>We do not retain identifiable data. Your input is secure and confidential.</span></div><button className="primary intake-submit" disabled={h.trim().length < 5} type="button" onClick={G}>Analyse clinical need</button></section></section></div>;
  }
}
function _Component18() {
  const [d, r] = J.useState(0);
  const [p, o] = J.useState("");
  const [h, N] = J.useState(false);
  return <section className="feedback-panel"><h3>Share your feedback</h3><p>Your insights drive better outcomes and help improve products used across the PCN.</p><div className="stars" aria-label="Rate this product">{[1, 2, 3, 4, 5].map(R => <button aria-label={`Rate ${R} stars`} className={d >= R ? "active" : ""} onClick={() => r(R)} type="button" key={R}><Os size={22} fill={d >= R ? "currentColor" : "none"} /></button>)}<span>{d} / 5</span></div><label>Add implementation note<textarea maxLength={1000} onChange={R => o(R.target.value)} placeholder="Share what is working well, challenges faced, and any tips for successful implementation." value={p} /></label><div className="feedback-actions"><button className="primary" onClick={() => N(true)} type="button"><_Component4 size={16} />Submit feedback</button><button className="secondary" type="button">Create case study</button></div>{h ? <p className="success-note">Feedback saved. The outcome record is ready for reporting.</p> : null}</section>;
}
function _Component29() {
  const d = [_v, yh, Hs, Zv];
  return <div className="page-stack"><div className="page-heading"><div><span className="breadcrumb">Deployment / Outcome tracking</span><h1>Outcome Tracking</h1><p>Insights on product performance, issue resolution and real-world impact after deployment.</p></div><button className="secondary" type="button">Feb 1 - Apr 30, 2025</button></div><section className="outcome-metrics">{rv.map((r, p) => <Dt detail={r.delta} icon={d[p]} label={r.label} tone={p === 3 ? "teal" : "blue"} value={r.value} key={r.label} />)}</section><div className="outcome-layout"><section className="chart-grid"><article className="chart-card"><h2>Usage performance</h2><strong>1,486</strong><span><Pv size={14} /> +14%</span><div className="line-chart rising" /></article><article className="chart-card"><h2>Issue feedback trend</h2><strong>78</strong><span className="good"><Iv size={14} /> -28%</span><div className="line-chart falling" /></article><article className="chart-card"><h2>Reported effectiveness over time</h2><strong>88%</strong><span><Av size={14} /> +6%</span><div className="line-chart effectiveness" /></article><article className="theme-card"><h2>Recent feedback themes</h2>{["Ease of use & workflow fit", "Time saving / Efficiency", "Training & onboarding", "Reporting & data insights"].map((r, p) => <div key={r}><span>{r}</span><strong>{42 - p * 7}</strong></div>)}</article><article className="theme-card"><h2>Common issues resolved</h2>{["Integration failures", "Access & permissions", "Data sync delays", "Report accuracy"].map((r, p) => <div key={r}><span>{r}</span><strong>{23 - p * 5}</strong></div>)}</article><article className="theme-card"><h2>Outcome summary</h2>{["Patient engagement", "Adoption rate", "Time saved per clinician", "Return on investment"].map(r => <div key={r}><span>{r}</span><strong>+8%</strong></div>)}</article></section><_Component18 /></div></div>;
}
function gy(d) {
  if (d.role.toLowerCase().includes("procurement")) {
    return ["Supplier reliability", "Value for money", "Reorder likelihood"];
  } else if (d.role.toLowerCase().includes("practice")) {
    return ["Ease of adoption", "Supplier reliability", "Clinical usefulness"];
  } else {
    return ["Clinical usefulness", "Ease of adoption", "Implementation"];
  }
}
function by(d) {
  return [{
    label: "Clinical usefulness",
    value: `${d.clinicianScore.toFixed(1)} / 5`
  }, {
    label: "Ease of adoption",
    value: d.implementationSupport === "Comprehensive" ? "4.7 / 5" : "4.4 / 5"
  }, {
    label: "Supplier reliability",
    value: d.leadTime ? "4.6 / 5" : "4.3 / 5"
  }, {
    label: "Value for money",
    value: `${Math.max(3.8, d.rating - 0.1).toFixed(1)} / 5`
  }, {
    label: "Would buy again",
    value: `${Math.round(Math.min(96, Math.max(40, 55 + (d.clinicianScore - 3) * 20)))}% of reviewers`
  }];
}
function PriceRangeBar({
  product: p
}) {
  const lo = p.benchmarkLow;
  const hi = p.benchmarkHigh;
  const min = Math.min(lo, p.unitPrice) * 0.85;
  const max = Math.max(hi, p.unitPrice) * 1.1;
  const pct = v => (v - min) / (max - min) * 100;
  const tag = priceTag(p);
  return <figure className="price-range-bar"><div className="price-range-track" aria-hidden="true"><span className="price-range-band" style={{ left: `${pct(lo)}%`, width: `${pct(hi) - pct(lo)}%` }} /><span className={`price-range-marker ${tag.tone}`} style={{ left: `${pct(p.unitPrice)}%` }} /></div><figcaption><span className={`ds-price-tag ${tag.tone}`}>{tag.label}</span> Quoted {Xe(p.unitPrice)}; similar organisations paid {Xe(lo)}–{Xe(hi)}.</figcaption></figure>;
}
function Sy({
  product: d,
  review: r
}) {
  const p = r.detail?.usagePeriod ?? "6 months";
  const [requested, setRequested] = J.useState(false);
  return <article className="peer-review-card"><div className="peer-review-card-header"><div><button className="link-button clinician-link" type="button" onClick={() => $e(clinicianPath(r.id))}>{r.clinician}</button><span>{r.role} · {r.organisation}</span></div><span className="peer-review-rating">{r.rating.toFixed(1)} / 5</span></div><div className="peer-review-meta"><span>Verified NHS clinician</span><span>Used for {p}</span></div><blockquote>“{r.quote}”</blockquote><div className="peer-review-tags">{gy(r).map(o => <span key={o}>{o}</span>)}</div><div className="peer-review-card-actions">{requested ? <span className="peer-request-sent" role="status"><_Component5 size={14} aria-hidden="true" />Request sent (demo)</span> : <button className="link-button" type="button" onClick={() => setRequested(true)}>Ask about their experience</button>}<button className="link-button peer-review-card-link" type="button" onClick={() => $e(ey(d.id, r.id))}>Open full review<span className="visually-hidden"> from {r.clinician}</span></button></div></article>;
}
function _Component26({
  pathname: d
}) {
  const r = na();
  const p = Un(d);
  const o = new URLSearchParams(appUrl().search);
  const h = o.get("from") === "compare";
  const N = o.get("returnProduct");
  const E = !h && N ? `/shortlist?returnProduct=${encodeURIComponent(N)}` : h ? "/compare" : "/shortlist";
  const w = h ? "Compare selected products" : "Back to product shortlist";
  const y = r.products.find(P => P.id === p) ?? Da.find(P => P.id === p) ?? Da[1];
  const _ = evidenceFor(y);
  const D = by(y);
  const B = y.verifiedReviews;
  return <div className="page-stack peer-evidence-page"><section className="peer-product-summary" aria-label="Product evidence summary"><button className="link-button peer-back-link" type="button" onClick={() => $e(E)}><Us size={16} />{w}</button><div className="peer-summary-heading"><h1>Peer evidence for {y.name}</h1>{r.firstRoundProducts.some(P => P.id === y.id) || r.purchaseCart.some(P => P.productId === y.id) ? r.purchaseCart.some(P => P.productId === y.id) ? <div className="peer-decision"><span className="peer-decision-state"><_Component5 size={16} aria-hidden="true" />On your shortlist</span><button className="secondary" type="button" onClick={() => r.removeCartProduct(y.id)}>Remove</button></div> : <div className="peer-decision">{r.purchaseCart.length >= SHORTLIST_MAX ? <span className="peer-decision-note">Shortlist full ({SHORTLIST_MAX}). Remove one to keep this product.</span> : <button className="primary" type="button" onClick={() => r.addCartProduct(y.id)}><_Component5 size={16} aria-hidden="true" />Keep on shortlist</button>}</div> : null}</div><div className="peer-product-identity"><div className="peer-product-image product-image"><Ul product={y} /></div><div className="peer-product-copy"><span className="soft-badge">NHS reviewed</span><h2>{y.name}</h2><p>{y.aiRationale}</p><div className="peer-category-line">{y.category} · {y.clinicalArea}</div></div><div className="peer-identity-metrics" aria-label="Product evidence metrics"><Dt label="Clinician rating" value={`${y.rating} / 5`} detail="Verified clinician score" tone="amber" /><Dt label="Verified reviews" value={`${B}`} detail="Verified peer reviews" tone="blue" /><Dt label="NHS organisations using" value={`${_.verifiedUsers}`} detail="Across PCNs and practices" tone="teal" /><Dt label="AI match" value={`${y.fitScore}%`} detail="Separate from clinical evidence" tone="green" /></div></div></section><div className="peer-evidence-content"><div className="peer-evidence-overview"><section className="peer-evidence-summary-card"><div className="peer-section-heading"><div><h2>Evidence summary</h2></div><span>{B} verified reviews</span></div><div className="peer-score-grid">{D.map(P => <div className="peer-score-row" key={P.label}><span>{P.label}</span><strong>{P.value}</strong></div>)}</div>{_.reviews[0] ? <div className="peer-key-review"><span className="peer-eyebrow">Key review</span><blockquote>“{_.reviews[0].quote}”</blockquote><small><button className="link-button clinician-link" type="button" onClick={() => $e(clinicianPath(_.reviews[0].id))}>{_.reviews[0].clinician}</button> · {_.reviews[0].organisation}</small></div> : null}<div className="peer-review-filters" aria-label="Review themes"><span>Review themes</span><span>Clinical usefulness</span><span>Ease of adoption</span><span>Supplier reliability</span><span>Value for money</span></div></section><aside className="peer-procurement-card"><div className="peer-section-heading"><div><h2>Procurement snapshot</h2></div></div><dl className="peer-procurement-fields"><div><dt>Price per unit</dt><dd>{Xe(y.unitPrice)}</dd></div><div><dt>Pack / unit</dt><dd>{y.unitOfIssue}</dd></div><div><dt>Peer benchmark</dt><dd>{Xe(y.benchmarkLow)} – {Xe(y.benchmarkHigh)}</dd></div><div className="peer-price-range"><PriceRangeBar product={y} /></div><div><dt>Estimated annual cost</dt><dd>{Xe(y.annualCost)}</dd></div><div><dt>Lead time</dt><dd>{y.leadTime ?? "Supplier confirmation required"}</dd></div><div><dt>Catalogue source</dt><dd>{y.dataSource}</dd></div></dl><div className="peer-evidence-gaps"><strong>Evidence gaps to check</strong><ul><li>Supplier quote date is not recorded in this prototype.</li><li>Clinical outcomes are based on verified peer reports, not a formal audit.</li><li>Confirm return restrictions before final approval.</li></ul></div></aside></div><details className="peer-reviews-panel" open><summary className="peer-reviews-summary"><div className="peer-reviews-summary-title"><h2>Verified peer reviews</h2></div></summary><div className="peer-reviews-content"><div className="peer-review-list">{_.reviews.map(P => <Sy product={y} review={P} key={P.id} />)}</div></div></details><details className="regional-adoption"><summary><span>Regional adoption</span></summary><div className="regional-adoption-content"><div className="regional-adoption-stats"><strong>{_.verifiedUsers}</strong><span>NHS organisations using this product</span><strong>{_.activeLeads}</strong><span>Active leads across similar settings</span></div><div className="map-canvas regional-adoption-map">{_.pins.map(P => <span className={`map-pin ${P.tone}`} style={{
              left: `${P.x}%`,
              top: `${P.y}%`
            }} key={`${y.id}-${P.label}`}>{P.label}</span>)}<div className="implementation-count"><strong>{_.activeLeads}</strong><span>Active leads</span></div></div></div></details></div></div>;
}
function _Component24({
  onToggle: d,
  product: r,
  selected: p
}) {
  return <section className="product-detail-workspace" aria-label={`${r.name} product details`}><article className="product-detail-card"><div className="detail-kicker"><span className="soft-badge"><_Component5 size={14} />NHS Reviewed</span></div><div className="detail-hero"><div className="product-image"><Ul product={r} /></div><div><h1>{r.name}</h1><dl className="detail-meta"><div><dt>MPC</dt><dd>{r.mpc}</dd></div><div><dt>GTIN</dt><dd>{r.gtin}</dd></div><div><dt>Unit of issue</dt><dd>{r.unitOfIssue}</dd></div><div><dt>Supplier</dt><dd>{r.supplier}</dd></div><div><dt>Unit price</dt><dd>{Xe(r.unitPrice)} / unit</dd></div><div><dt>Fit score</dt><dd>{r.fitScore}%</dd></div></dl></div></div><div className="detail-grid"><_Component19 icon={qv} label="Category" value={r.category} /><_Component19 icon={Sh} label="Clinical area" value={r.clinicalArea} /><_Component19 icon={Qv} label="Size" value={r.size} /><_Component19 icon={Wv} label="Return status" value={r.returnStatus} /><_Component19 icon={Lv} label="Product type" value={r.productType} /><_Component19 icon={Rv} label="Procurement note" value={r.procurementNote} /><_Component19 icon={kv} label="Data source" value={r.dataSource} /><_Component19 icon={_Component20} label="Peer adoption" value={`${r.organisationsUsing} NHS organisations`} /></div><div className="detail-actions"><button className={p ? "primary" : "secondary shortlist-toggle-unselected"} onClick={() => d(r.id)} type="button"><Hv size={17} fill={p ? "currentColor" : "none"} />{p ? "In shortlist" : "Add to shortlist"}</button><button className="secondary" onClick={() => $e(Hn(r.id, "shortlist", r.id))} type="button"><_Component20 size={17} />View peer evidence</button></div></article></section>;
}
function _Component19({
  icon: _Component21,
  label: r,
  value: p
}) {
  return <div className="detail-fact"><_Component21 size={19} /><div><strong>{r}</strong><span>{p}</span></div></div>;
}
function Cy({
  activeIndex: d,
  cartCount: r,
  onActiveIndexChange: p,
  onToggle: o,
  onViewPeerEvidence: h,
  onViewPurchasingList: N,
  products: R,
  selectedIds: E,
  primaryActionLabel: w = "Double-tap to add",
  primaryActionSubLabel: y = "Add to comparison",
  selectedActionLabel: _ = "Added to comparison",
  selectedActionSubLabel: D = "Selected for comparison"
}) {
  const [B, P] = J.useState(null);
  const $ = R[d] ?? R[0];
  if (!$) {
    return <section className="product-stack-panel" aria-label="Candidate products carousel"><div className="empty-cart-state"><strong>No products available</strong><p>Return to the need statement and confirm the scope before reviewing products.</p></div></section>;
  }
  const G = d === 0 ? R.length - 1 : d - 1;
  const k = d === R.length - 1 ? 0 : d + 1;
  const F = B !== null;
  const te = B === "exit-left" || B === "exit-right";
  function ye(X, Se) {
    if (F) {
      return;
    }
    const Q = Se === "right" ? "exit-left" : "exit-right";
    const W = Se === "right" ? "enter-right" : "enter-left";
    P(Q);
    window.setTimeout(() => {
      p(X);
      P(W);
      window.setTimeout(() => P(null), 240);
    }, 180);
  }
  return <section className="product-stack-panel" aria-busy={F} aria-label="Candidate products carousel"><div className={`product-stack ${F ? "transitioning-product" : ""}`}><_Component22 disabled={F} onSelect={() => ye(G, "left")} product={R[G]} side="left" /><Ny onViewPeerEvidence={h} product={$} transitionClass={B ?? undefined} /><_Component22 disabled={F} onSelect={() => ye(k, "right")} product={R[k]} side="right" /></div><div className="stack-action-bar"><button className={`stack-pill ${E.includes($.id) ? "primary" : "secondary stack-pill-unselected"}`} disabled={te} type="button" onClick={() => o($.id)}><span><strong>{E.includes($.id) ? _ : w}</strong><small>{E.includes($.id) ? D : y}</small></span></button><button aria-describedby={r < 3 ? "product-list-requirement" : undefined} className={`purchasing-list-entry ${r >= 3 ? "ready" : ""}`} disabled={r < 3} type="button" onClick={N}><strong>Review shortlist · {r < 3 ? `${r}/3` : `${r} selected`}</strong>{r < 3 ? <small id="product-list-requirement">Add at least three products to compare.</small> : <small>Compare selected products.</small>}<span aria-label={`${r} products selected`}>{r}</span></button></div></section>;
}
// A product is dropped when it only belongs to removed categories.
function productsAfterFilterReview(products, filters, decisions) {
  const tags = keep => new Set(filters.filter(f => (decisions[f.id] === "rejected") !== keep).flatMap(f => Wf.find(c => c.id === f.id)?.productTags ?? []));
  const removedTags = tags(false);
  const keptTags = tags(true);
  return products.filter(q => !(q.tags.some(t => removedTags.has(t)) && !q.tags.some(t => keptTags.has(t))));
}
// Screening one product at a time: every card gets an explicit Keep or Skip,
// so the first round actually narrows the list. Kept products go to the cart.
function priceTag(p) {
  if (p.unitPrice > p.benchmarkHigh) return { tone: "above", label: "Above peer range" };
  if (p.unitPrice < p.benchmarkLow) return { tone: "below", label: "Below peer range" };
  return { tone: "within", label: "Within peer range" };
}
// Browse first-round candidates one card at a time. Clicking the card (or its
// selection circle) adds it to the shortlist; the arrows move between cards.
function DecisionStack({
  products,
  index,
  onIndexChange,
  selectedIds,
  onToggle,
  onViewPeerEvidence,
  onViewPurchasingList
}) {
  const [motion, setMotion] = J.useState(null);
  const [notice, setNotice] = J.useState("");
  const total = products.length;
  const current = products[index] ?? products[0];
  const busy = motion !== null;
  const keptCount = selectedIds.length;
  const shortlistReady = keptCount >= SHORTLIST_MIN;
  const selected = current ? selectedIds.includes(current.id) : false;
  function go(direction) {
    if (busy || total < 2) {
      return;
    }
    const next = direction === "next" ? (index + 1) % total : (index - 1 + total) % total;
    setMotion(direction === "next" ? "exit-left" : "exit-right");
    setNotice("");
    window.setTimeout(() => {
      onIndexChange(next);
      setMotion(direction === "next" ? "enter-right" : "enter-left");
      window.setTimeout(() => setMotion(null), 240);
    }, 180);
  }
  function toggle() {
    if (!current) {
      return;
    }
    if (!selected && keptCount >= SHORTLIST_MAX) {
      setNotice(`Your shortlist already has ${SHORTLIST_MAX} products. Deselect one to add this product.`);
      return;
    }
    setNotice("");
    onToggle(current.id);
  }
  J.useEffect(() => {
    function onKey(event) {
      if (event.target instanceof Element && event.target.closest("input, textarea, select, [contenteditable='true']")) {
        return;
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        go("next");
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        go("previous");
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });
  if (!current) {
    return <section className="product-stack-panel ds-panel" aria-label="Candidate products"><div className="ds-done"><h2>No products to review</h2><p>Return to the need statement and confirm the scope before reviewing products.</p></div></section>;
  }
  return <section className="product-stack-panel ds-panel" aria-busy={busy} aria-label="Candidate products"><div className="ds-stage"><button aria-label="Previous product" className="preview-nav-button left ds-nav" disabled={busy || total < 2} type="button" onClick={() => go("previous")}><Us size={22} /></button><div className={`ds-stack ${total > 2 ? "has-two-behind" : total > 1 ? "has-one-behind" : ""}`} onClick={event => {
        // Clicking anywhere on the card selects it, except its own buttons.
        if (event.target instanceof Element && event.target.closest("button, a")) {
          return;
        }
        if (event.target instanceof Element && event.target.closest(".active-card")) {
          toggle();
        }
      }}><div className={`ds-card-wrap ${selected ? "is-selected" : ""}`}><button aria-label={selected ? `Remove ${current.name} from shortlist` : `Add ${current.name} to shortlist`} aria-pressed={selected} className={`ds-select ${selected ? "is-selected" : ""}`} type="button" onClick={toggle}>{selected ? <_Component5 size={18} aria-hidden="true" /> : null}</button><Ny product={current} transitionClass={motion ?? undefined} onViewPeerEvidence={onViewPeerEvidence} /></div></div><button aria-label="Next product" className="preview-nav-button right ds-nav" disabled={busy || total < 2} type="button" onClick={() => go("next")}><Ev size={22} /></button></div><p className="ds-toast" aria-live="polite">{notice ? <span className="ds-full-note">{notice}</span> : selected ? <span className="ds-selected-note"><_Component5 size={14} aria-hidden="true" />Selected for your shortlist</span> : <span>{shortlistReady ? "Click the card to add it to your shortlist." : `Click the card to select it. Select ${SHORTLIST_MIN} to ${SHORTLIST_MAX} products to continue.`}</span>}</p><div className="stack-action-bar ds-tray"><button aria-describedby={shortlistReady ? undefined : "product-list-requirement"} aria-label={`Select: review your shortlist of ${keptCount} ${keptCount === 1 ? "product" : "products"}`} className={`purchasing-list-entry ${shortlistReady ? "ready" : ""}`} disabled={!shortlistReady} type="button" onClick={onViewPurchasingList}><strong>Select</strong>{shortlistReady ? <small>Choose {COMPARE_SIZE} to compare.</small> : <small id="product-list-requirement">Select {SHORTLIST_MIN} to {SHORTLIST_MAX} products, then choose {COMPARE_SIZE} to compare.</small>}<span aria-hidden="true">{keptCount}</span></button></div></section>;
}
function Ny({
  onViewPeerEvidence: d,
  product: r,
  transitionClass: p,
  metrics,
  actions,
  facts,
  hideMeta = false
}) {
  return <article className={`catalogue-card active-card ${p ?? ""}`} aria-labelledby={`card-title-${r.id}`}><div className="catalogue-card-top"><span className="reviewed-badge">NHS Reviewed</span></div><div className="catalogue-main"><div className="catalogue-image"><Ul product={r} /></div><div className="catalogue-copy"><h2 id={`card-title-${r.id}`}>{r.name}</h2><span className="catalogue-introduction-label">Product introduction</span><p className="catalogue-fit-rationale">{r.aiRationale}</p>{hideMeta ? null : <div className="catalogue-procurement-details"><span className="catalogue-details-label">Product information</span><Nh product={r} /></div>}</div></div>{metrics}<div className="catalogue-fact-grid">{facts ?? <J.Fragment><Bt label="Category" value={r.category} /><Bt label="Clinical area" value={r.clinicalArea} /><Bt label="Size" value={r.size} /><Bt label="Product type" value={r.productType} /><Bt label="Procurement note" value={r.procurementNote} /><Bt label="Price" value={`${Xe(r.unitPrice)} / unit`} /></J.Fragment>}</div>{actions ?? <div className="catalogue-card-actions"><button className="catalogue-card-link" type="button" onClick={() => d?.(r.id)}><span>View peer review</span></button></div>}</article>;
}
function _Component22({
  disabled: d = false,
  onSelect: r,
  product: p,
  side: o = "left"
}) {
  const _Component23 = o === "left" ? Us : Ev;
  return <article className={`catalogue-card preview-card ${o}`} onClick={r}><button aria-label={`Show ${p.name}`} className="preview-select-hit-area" disabled={d} onClick={N => {
      N.stopPropagation();
      r?.();
    }} type="button" /><button aria-label={`${o === "left" ? "Previous" : "Next"} product`} className={`preview-nav-button ${o}`} disabled={d} onClick={N => {
      N.stopPropagation();
      r?.();
    }} type="button"><_Component23 size={22} /></button><div className="preview-card-top"><span className="reviewed-badge">NHS Reviewed</span></div><div className="catalogue-preview-main"><div className="catalogue-image" aria-hidden="true"><Ul product={p} /></div><div className="catalogue-copy"><h3>{p.name}</h3><Nh compact={true} product={p} /></div></div><div className="preview-facts"><Bt label="Category" value={p.category} /><Bt label="Size" value={p.size} /><Bt label="Product type" value={p.productType} /><Bt label="Data source" value={p.dataSource} /></div></article>;
}
function Nh({
  compact: d = false,
  product: r
}) {
  return <dl className={`catalogue-meta ${d ? "compact-meta" : ""}`}><div><dt>MPC:</dt><dd>{r.mpc}</dd></div><div><dt>GTIN:</dt><dd>{r.gtin}</dd></div><div><dt>Unit of issue:</dt><dd>{r.unitOfIssue}</dd></div><div><dt>Brand:</dt><dd>{r.brand}</dd></div><div><dt>Supplier:</dt><dd>{r.supplier}</dd></div></dl>;
}
function Bt({
  label: d,
  value: r
}) {
  return <div className="catalogue-fact"><div><strong>{d}</strong><span>{r}</span></div></div>;
}
function Ay({
  cart: d,
  onBack: r,
  onProceedToComparison: p,
  onQuantityChange: o,
  onRemove: h,
  onSelectForComparison: N,
  products: R,
  selectedComparisonIds: E
}) {
  const w = J.useRef(false);
  const y = new Map(R.map($ => [$.id, $]));
  const _ = d.map($ => ({
    item: $,
    product: y.get($.productId)
  })).filter($ => $.product);
  const D = new Set(E);
  const B = d.reduce(($, G) => $ + G.quantity, 0);
  J.useEffect(() => {
    if (!w.current) {
      w.current = true;
      // Pre-select the first three so users only change what they need to.
      const inCart = E.filter($ => d.some(G => G.productId === $));
      if (inCart.length === 0 && d.length >= COMPARE_SIZE) {
        N(d.slice(0, COMPARE_SIZE).map($ => $.productId));
      }
    }
  }, [d, N, E.length]);
  function P($) {
    const G = D.has($) ? E.filter(k => k !== $) : [...E, $].slice(0, 3);
    N(G);
  }
  return <section className="purchasing-list-workspace" aria-label="Selected products"><div className="purchasing-list-header"><button className="link-button" type="button" onClick={r}><Ds size={18} />Back to candidate products</button><h1>Selected products</h1><span /></div><div className="purchasing-list-note"><Xv size={18} /><p>Round 2: from your {d.length} shortlisted products, update quantities and choose {COMPARE_SIZE} to compare.</p></div><div className="cart-list">{_.length === 0 ? <div className="empty-cart-state"><strong>Your shortlist is empty.</strong><p>Go back to candidate products and add at least three suitable products to compare.</p><button className="secondary" type="button" onClick={r}>Back to candidate products</button></div> : null}{_.map(({
        item: $,
        product: G
      }) => G ? <article className={`cart-row ${D.has(G.id) ? "selected" : ""}`} key={G.id}><div className="cart-product-thumb"><Ul product={G} /></div><div className="cart-product-copy"><h2>{G.name}</h2><p>{G.size}</p><dl><div><dt>MPC:</dt><dd>{G.mpc}</dd></div><div><dt>GTIN:</dt><dd>{G.gtin}</dd></div><div><dt>Supplier:</dt><dd>{G.supplier}</dd></div></dl></div><div className="cart-price"><strong>{Xe(G.unitPrice)}</strong><span>excl. VAT</span></div><div className="cart-quantity" aria-label={`Quantity for ${G.name}`}><button type="button" onClick={() => o(G.id, $.quantity - 1)}><Bv size={16} /></button><strong>{$.quantity}</strong><button type="button" onClick={() => o(G.id, $.quantity + 1)}><Yv size={16} /></button></div><button className={D.has(G.id) ? "secondary cart-select" : "primary cart-select"} type="button" onClick={() => P(G.id)}>{D.has(G.id) ? "Remove selection" : "Select for comparison"}</button><button className="ghost icon-only cart-delete" aria-label={`Remove ${G.name}`} type="button" onClick={() => h(G.id)}><$v size={18} /></button></article> : null)}</div><div className="purchasing-list-footer"><button className="primary" disabled={E.length < 3} type="button" onClick={p}>Compare</button></div></section>;
}
function Ty({
  pathname: d
}) {
  const r = na();
  const p = r.firstRoundProducts;
  const N = (r.stage === "narrowed-cart" || r.stage === "comparison") && r.narrowedProducts.length > 0 ? r.narrowedProducts : p;
  const R = J.useMemo(() => r.purchaseCart.map(le => le.productId), [r.purchaseCart]);
  const E = Un(d);
  const w = new URLSearchParams(appUrl().search).get("returnProduct") ?? undefined;
  const y = E ?? w;
  const _ = N.find(le => le.id === y);
  const D = y ? Math.max(0, N.findIndex(le => le.id === y)) : 0;
  const B = E && _ ? "detail" : "stack";
  const [P, $] = J.useState(D);
  const [G, k] = J.useState(() => appUrl().search.includes("cart=1"));
  const F = _ ?? N[P] ?? N[0];
  J.useEffect(() => {
    const le = () => k(appUrl().search.includes("cart=1"));
    le();
    window.addEventListener("popstate", le);
    return () => window.removeEventListener("popstate", le);
  }, []);
  J.useEffect(() => {
    if (P >= N.length) {
      $(Math.max(0, N.length - 1));
    }
  }, [P, N.length]);
  function te(le) {
    if (R.includes(le)) {
      r.removeCartProduct(le);
    } else {
      r.addCartProduct(le);
    }
  }
  function ye(le) {
    $e(Hn(le, "shortlist", le));
  }
  function X() {
    if (F) {
      const le = p.findIndex(q => q.id === F.id);
      if (le >= 0) {
        $(le);
      }
    }
    $e("/shortlist");
  }
  function Se() {
    k(true);
    $e("/shortlist?cart=1");
  }
  async function Q() {
    if (await r.preparePeerComparison()) {
      $e("/compare");
    } else {
      k(true);
      $e("/shortlist?cart=1");
    }
  }
  const W = G && !_;
  return <div className="page-stack shortlist-page-stack">{W ? null : <J.Fragment><div className={`shortlist-workbench-header ${B === "detail" ? "detail-page-header" : ""}`}>{B === "detail" ? <div className="detail-page-heading"><button className="link-button" type="button" onClick={X}><Us size={16} />Back to candidate products</button><div className="shortlist-title"><h1>Product detail</h1></div></div> : <J.Fragment><div className="shortlist-title"><h1>Candidate products</h1><p className="shortlist-task">Round 1: select {SHORTLIST_MIN} to {SHORTLIST_MAX} products worth a closer look.</p></div><div className="ds-progress" aria-label="Shortlist progress"><p><span>Product <strong>{N.length ? P + 1 : 0}</strong> of {N.length}</span><span>Selected <strong>{r.purchaseCart.length}</strong> / {SHORTLIST_MIN}–{SHORTLIST_MAX}</span></p><div className="ds-progress-bar" aria-hidden="true"><span style={{ width: `${Math.min(100, r.purchaseCart.length / SHORTLIST_MAX * 100)}%` }} /></div></div></J.Fragment>}</div></J.Fragment>}<div className="shortlist-layout">{W ? <Ay cart={r.purchaseCart} onBack={() => {
        k(false);
        $e("/shortlist");
      }} onQuantityChange={(le, q) => {
        r.updateCartQuantity(le, q);
      }} onRemove={le => {
        r.removeCartProduct(le);
      }} onProceedToComparison={() => {
        Q();
      }} onSelectForComparison={le => {
        r.selectComparisonProducts(le);
      }} products={r.products} selectedComparisonIds={r.selectedComparisonIds} /> : B === "detail" && F ? <_Component24 onToggle={te} product={F} selected={R.includes(F.id)} /> : <DecisionStack products={N} index={P} onIndexChange={$} selectedIds={R} onToggle={te} onViewPeerEvidence={ye} onViewPurchasingList={Se} />}</div></div>;
}
function zy(d, r, p, o, h, N) {
  switch (d) {
    case "shortlist":
      return <Ty pathname={r} />;
    case "compare":
      return <_Component25 />;
    case "peer-evidence":
      return <_Component26 pathname={r} />;
    case "clinician-review":
      return <_Component27 pathname={r} />;
    case "clinician-profile":
      return <ClinicianProfile pathname={r} />;
    case "approval-pack":
      return <_Component28 />;
    case "outcomes":
      return <_Component29 />;
    default:
      return <_Component30 onConfirmScope={N} onSubmitNeed={p} scopeConfirmed={h} submitted={o} />;
  }
}
function My() {
  const [d, r] = J.useState(() => rh(appUrl().pathname));
  const [p, o] = J.useState(() => appUrl().pathname);
  const [h, N] = J.useState(false);
  const [R, E] = J.useState(false);
  const w = na();
  J.useEffect(() => {
    const B = () => {
      o(appUrl().pathname);
      r(rh(appUrl().pathname));
    };
    window.addEventListener("popstate", B);
    window.addEventListener("hashchange", B);
    if (appUrl().pathname === "/") {
      window.history.replaceState({}, "", "#/need-definition");
      B();
    }
    return () => {
      window.removeEventListener("popstate", B);
      window.removeEventListener("hashchange", B);
    };
  }, []);
  async function y(B) {
    N(true);
    await w.analyseNeed(B);
  }
  const D = d !== "need-definition" && (d !== "need-definition" || h);
  return <_Component31 activeRoute={d} needStepComplete={R} pathname={p} showAssistantPanel={D}>{zy(d, p, y, h, R, () => E(true))}</_Component31>;
}
createRoot(document.getElementById('root')).render(<J.StrictMode><_Component32><My /></_Component32></J.StrictMode>);
