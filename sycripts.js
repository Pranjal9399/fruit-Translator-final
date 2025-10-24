// Python dict -> JavaScript object
const fruits = {
  "seb": "Apple",
  "kela": "Banana",
  "aam": "Mango",
  "santra": "Orange",
  "ananas": "Pineapple",
  "papita": "Papaya",
  "amrood": "Guava",
  "angoor": "Grapes",
  "tarbooj": "Watermelon",
  "kharbooja": "Muskmelon",
  "anaar": "Pomegranate",
  "strawberry": "Strawberry",
  "neelbadri": "Blueberry",
  "lichi": "Litchi",
  "aadoo": "Peach",
  "naashpati": "Pear",
  "aalubukhara": "Plum",
  "cherry": "Cherry",
  "nariyal": "Coconut",
  "neembu": "Lemon",
  "seetaphal": "Custard Apple",
  "anjeer": "Fig",
  "kathal": "Jackfruit",
  "imli": "Tamarind",
  "khajoor": "Date",
  "khubani": "Apricot",
  "jamun": "Blackberry",
  "rasbhari": "Raspberry",
  "karmal": "Starfruit",
  "dragon phal": "Dragon Fruit",
  "kiwi": "Kiwi"
};

// prepare a lowercase-key map for case-insensitive search
const lookup = {};
Object.keys(fruits).forEach(k => lookup[k.trim().toLowerCase()] = fruits[k]);

// DOM refs
const q = document.getElementById('query');
const btn = document.getElementById('searchBtn');
const res = document.getElementById('result');
const datalist = document.getElementById('fruits-list');
const allFruitsUl = document.getElementById('allFruits');

// populate datalist and list
Object.keys(fruits).forEach(k => {
  const opt = document.createElement('option');
  opt.value = k;
  datalist.appendChild(opt);

  const li = document.createElement('li');
  li.innerHTML = `<strong>${k}</strong> <span>${fruits[k]}</span>`;
  allFruitsUl.appendChild(li);
});

// search function
function searchFruit() {
  const val = q.value.trim().toLowerCase();
  if (!val) {
    res.textContent = 'Please type a fruit name in Hindi (e.g., "seb" or "aam").';
    return;
  }

  // direct match
  if (lookup[val]) {
    res.innerHTML = `<strong>${val}</strong> → <span style="color: var(--accent); font-weight:700">${lookup[val]}</span>`;
    return;
  }

  // try small fuzzy: ignore spaces/hyphens
  const normalized = val.replace(/\s|-/g, '');
  let found = null;
  for (const k in lookup) {
    if (k.replace(/\s|-/g, '') === normalized) { found = lookup[k]; break; }
  }
  if (found) {
    res.innerHTML = `<strong>${val}</strong> → <span style="color: var(--accent); font-weight:700">${found}</span>`;
    return;
  }

  // partial match suggestions
  const suggestions = Object.keys(lookup).filter(k => k.includes(val) || lookup[k].toLowerCase().includes(val));
  if (suggestions.length) {
    res.innerHTML = `No exact match. Suggestions: <strong>${suggestions.slice(0,8).join(', ')}</strong>`;
    return;
  }

  res.textContent = 'Fruit not found';
}

// events
btn.addEventListener('click', searchFruit);
q.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); searchFruit(); } });
