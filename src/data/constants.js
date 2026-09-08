import { Landmark, Droplet, Leaf, Zap, GraduationCap, HeartPulse, Accessibility, Wallet, Building, Trees, RadioTower } from "lucide-react";

export const CATEGORIES = [
  { id: "education", name: "Education", icon: GraduationCap },
  { id: "healthcare", name: "Healthcare", icon: HeartPulse },
  { id: "agriculture", name: "Agriculture", icon: Leaf },
  { id: "water", name: "Water Management", icon: Droplet },
  { id: "sanitation", name: "Sanitation", icon: Trees },
  { id: "environment", name: "Environment", icon: Trees },
  { id: "energy", name: "Renewable Energy", icon: Zap },
  { id: "livelihood", name: "Rural Livelihood", icon: Wallet },
  { id: "accessibility", name: "Accessibility", icon: Accessibility },
  { id: "urban", name: "Urban Development", icon: Building },
  { id: "publicadmin", name: "Public Administration", icon: Landmark },
  { id: "disaster", name: "Disaster Management", icon: RadioTower },
];
export const CAT = Object.fromEntries(CATEGORIES.map(c => [c.id, c]));

export const KEYWORDS = {
  education: ["school", "teacher", "student", "classroom", "learning", "literacy", "digital learning", "books", "scholarship", "dropout"],
  healthcare: ["hospital", "disease", "doctor", "health", "medicine", "clinic", "maternal", "vaccination", "sickness", "medical", "malnutrition"],
  agriculture: ["crop", "farmer", "soil", "seed", "farming", "harvest", "pesticide", "livestock", "fertilizer", "irrigation"],
  water: ["water", "drinking water", "borewell", "handpump", "groundwater", "river", "pond", "pipeline", "tanker"],
  sanitation: ["toilet", "sewage", "drainage", "waste", "garbage", "sanitation", "open defecation", "hygiene"],
  environment: ["pollution", "deforestation", "forest", "wildlife", "air quality", "plastic", "tree felling", "mining waste"],
  energy: ["electricity", "power cut", "solar", "energy", "grid", "transformer", "blackout", "load shedding"],
  livelihood: ["income", "employment", "job", "livelihood", "wages", "artisan", "skill", "poverty", "migration"],
  accessibility: ["disability", "wheelchair", "accessible", "blind", "deaf", "ramp", "differently abled"],
  urban: ["road", "traffic", "infrastructure", "urban", "construction", "housing", "street light", "pothole"],
  publicadmin: ["corruption", "delay", "government office", "certificate", "service delivery", "bureaucracy", "ration"],
  disaster: ["flood", "landslide", "fire", "earthquake", "disaster", "cyclone", "relief", "emergency"],
};

export const UNIVERSITIES = [
  { id: 1, name: "BIT Mesra", location: "Ranchi", depts: ["Water Resources Engg.", "Environmental Engg.", "CSE", "Electronics"], incubation: "BIT Mesra TBI", patents: 34, startups: 12,
    strengths: { water: 0.95, environment: 0.85, energy: 0.8, education: 0.6, healthcare: 0.55, urban: 0.72, disaster: 0.6 } },
  { id: 2, name: "IIT (ISM) Dhanbad", location: "Dhanbad", depts: ["Mining Engg.", "Environmental Science", "Petroleum Engg.", "CSE"], incubation: "ISM Innovation Hub", patents: 52, startups: 19,
    strengths: { water: 0.9, environment: 0.92, energy: 0.86, disaster: 0.82, urban: 0.6, sanitation: 0.55 } },
  { id: 3, name: "NIFFT Ranchi", location: "Ranchi", depts: ["Foundry Technology", "Forge Technology", "Mechanical Engg."], incubation: "NIFFT Innovation Cell", patents: 8, startups: 2,
    strengths: { energy: 0.7, urban: 0.6, livelihood: 0.5, agriculture: 0.35 } },
  { id: 4, name: "Central University of Jharkhand", location: "Ranchi", depts: ["Life Sciences", "Education", "Social Work"], incubation: "CUJ Incubation Centre", patents: 5, startups: 3,
    strengths: { education: 0.9, healthcare: 0.7, livelihood: 0.78, accessibility: 0.65, publicadmin: 0.5 } },
  { id: 5, name: "Sido Kanhu Murmu University", location: "Dumka", depts: ["Agriculture Sciences", "Rural Development", "Education"], incubation: "SKMU Rural Tech Cell", patents: 3, startups: 1,
    strengths: { agriculture: 0.93, livelihood: 0.85, education: 0.65, water: 0.55 } },
  { id: 6, name: "Vinoba Bhave University", location: "Hazaribagh", depts: ["Public Administration", "Sociology", "Environmental Studies"], incubation: "VBU Civic Lab", patents: 4, startups: 2,
    strengths: { publicadmin: 0.85, environment: 0.68, disaster: 0.65, sanitation: 0.62, urban: 0.5 } },
];

export const DISTRICTS = [
  { name: "Ranchi", problems: 142, projects: 18, universities: 4, deployed: 22 },
  { name: "Dhanbad", problems: 97, projects: 12, universities: 3, deployed: 14 },
  { name: "East Singhbhum", problems: 88, projects: 9, universities: 2, deployed: 11 },
  { name: "Bokaro", problems: 64, projects: 7, universities: 2, deployed: 8 },
  { name: "Gumla", problems: 76, projects: 11, universities: 2, deployed: 9 },
  { name: "Simdega", problems: 41, projects: 5, universities: 1, deployed: 4 },
  { name: "Khunti", problems: 38, projects: 4, universities: 1, deployed: 3 },
  { name: "Palamu", problems: 59, projects: 6, universities: 2, deployed: 6 },
  { name: "Hazaribagh", problems: 53, projects: 6, universities: 2, deployed: 7 },
  { name: "Deoghar", problems: 47, projects: 5, universities: 1, deployed: 5 },
  { name: "Giridih", problems: 44, projects: 4, universities: 1, deployed: 3 },
  { name: "Godda", problems: 33, projects: 3, universities: 1, deployed: 2 },
  { name: "Dumka", problems: 56, projects: 7, universities: 2, deployed: 6 },
  { name: "Latehar", problems: 29, projects: 2, universities: 1, deployed: 1 },
];

export const INDUSTRIES = [
  { id: 1, name: "TataTech Foundation", type: "CSR", domain: "Water & Sanitation", offers: ["Funding", "Deployment support"] },
  { id: 2, name: "AgroSpark Innovations", type: "Startup", domain: "AgriTech", offers: ["IoT hardware", "Mentorship"] },
  { id: 3, name: "Jharkhand MSME Cluster", type: "MSME", domain: "Manufacturing", offers: ["Prototyping", "Manufacturing"] },
  { id: 4, name: "HealthBridge Diagnostics", type: "Industry", domain: "Healthcare", offers: ["Funding", "Technical expertise"] },
  { id: 5, name: "SunGrid Renewables", type: "Startup", domain: "Clean Energy", offers: ["Hardware", "Pilot testing"] },
  { id: 6, name: "Vedanta CSR Cell", type: "CSR", domain: "Rural Livelihood", offers: ["Funding", "Deployment support"] },
];

/* NEW 8-stage pipeline, as requested */
export const STAGES = [
  "Challenge Submitted",              // 0
  "Under AI Review",                  // 1
  "Open for University Requests",     // 2
  "Assigned to University",           // 3
  "Team Formation",                   // 4
  "Solution Submitted",               // 5
  "Industry Collaboration",           // 6
  "Problem Solved",                   // 7
];
export const MAX_STAGE = STAGES.length - 1; // 7

export const nowMinus = (days) => new Date(Date.now() - days * 864e5).toISOString();
