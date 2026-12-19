const leads = [
  { name: "Nimal", email: " NIMAL@Example.com ", score: 72, source: "website" },
  { name: "Ayesha", email: "ayesha@example.com", score: 45, source: "facebook" },
  { name: "Kamal", email: "kamal@example.com", score: 90, source: "website" }
];

// 1. Clean emails: remove spaces, make lowercase
const cleaned = leads.map(l => ({ ...l, email: l.email.trim().toLowerCase() }));

// 2. Keep hot leads (score 70 or more)
const hot = cleaned.filter(l => l.score >= 70);

// 3. Count leads per source
const perSource = cleaned.reduce((acc, l) => {
  acc[l.source] = (acc[l.source] || 0) + 1;
  return acc;
}, {});

// 4. Find the lead with the highest score
const topLead = cleaned.reduce((best, l) => (l.score > best.score ? l : best));

// 5. Add a created_at timestamp to every lead
const stamped = cleaned.map(l => ({ ...l, created_at: new Date().toISOString() }));

console.log(stamped);
console.log(hot);
console.log(perSource);
console.log(topLead);