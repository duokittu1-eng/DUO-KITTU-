// Smooth scroll from hero button to login
document.getElementById("get-started-btn").addEventListener("click", () => {
  document.getElementById("login-section").scrollIntoView({ behavior: "smooth" });
});

// Helper: toggle active class on pill buttons
function setupPillGroup(groupId) {
  const group = document.getElementById(groupId);
  group.addEventListener("click", (e) => {
    if (e.target.classList.contains("pill")) {
      [...group.querySelectorAll(".pill")].forEach((p) => p.classList.remove("active"));
      e.target.classList.add("active");
    }
  });
}

["degree-group", "branch-group", "industry-group"].forEach(setupPillGroup);

// Login form logic
const loginForm = document.getElementById("login-form");
const plannerSection = document.getElementById("planner-section");
const welcomeTag = document.getElementById("welcome-tag");

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("fullName").value.trim();
  const qualification = document.getElementById("qualification").value;
  const mobile = document.getElementById("mobile").value.trim();

  if (!name || !qualification || !mobile) {
    alert("Please fill all details to continue.");
    return;
  }

  welcomeTag.textContent = `${name}, you are logged in as ${qualification}. Let's design a focused career path for you.`;
  plannerSection.classList.remove("hidden");

  document.getElementById("planner-section").scrollIntoView({ behavior: "smooth" });
});

// Domain data
const DOMAINS = [
  // SOFTWARE – ECE / CSE / Cyber etc.
  {
    id: "full-stack-dev",
    title: "Full Stack Development",
    badge: "Software",
    tagline: "Design, build and deploy modern web applications end-to-end.",
    forBranches: ["CSE", "ECE", "EEE", "Cyber Security"],
    forIndustry: "Software",
    skills: ["HTML / CSS", "JavaScript (ES6+)", "React or Angular", "Node.js & Express", "REST APIs", "Databases (SQL / MongoDB)", "Git & GitHub"],
    fundamentals: ["Data Structures & Algorithms", "Object Oriented Programming", "Database Management Systems", "Computer Networks", "Operating Systems basics"],
    basicNeeds: ["Laptop with 8GB+ RAM", "Internet & GitHub account", "VS Code or similar IDE", "Problem solving attitude"],
    scope: "Huge demand from startups and service-based MNCs due to digital transformation projects across India.",
    salary: "Average fresher: 5–12 LPA with scope to grow to 20+ LPA as senior engineer in product companies.",
    companies: ["TCS", "Infosys", "Wipro", "Accenture", "Amazon", "Flipkart", "Zomato"],
    books: [
      "Eloquent JavaScript – Marijn Haverbeke",
      "You Don't Know JS (Series) – Kyle Simpson",
      "Clean Code – Robert C. Martin",
      "Grokking Algorithms – Aditya Bhargava",
      "Designing Data-Intensive Applications – Martin Kleppmann",
      "Learning React – Alex Banks & Eve Porcello"
    ]
  },
  {
    id: "data-science-ml",
    title: "Data Science & Machine Learning",
    badge: "Software",
    tagline: "Turn raw data into intelligent decisions using statistics and algorithms.",
    forBranches: ["CSE", "ECE", "EEE"],
    forIndustry: "Software",
    skills: ["Python", "NumPy, Pandas", "Matplotlib / Seaborn", "Machine Learning with scikit-learn", "SQL", "Basics of Deep Learning", "Git & Linux"],
    fundamentals: ["Statistics & Probability", "Linear Algebra", "Calculus basics", "Data Structures & Algorithms", "Optimization fundamentals"],
    basicNeeds: ["Strong math background", "Logical thinking", "Patience for experimentation", "Curiosity for patterns in data"],
    scope: "Rapid adoption across FinTech, HealthTech, EdTech and E‑commerce sectors in India for predictive analytics and automation.",
    salary: "Average fresher: 6–15 LPA in major cities; senior ML engineers can reach 25+ LPA with experience.",
    companies: ["Google", "Microsoft", "Swiggy", "Zomato", "Razorpay", "Flipkart"],
    books: [
      "Hands‑On Machine Learning with Scikit‑Learn & TensorFlow – Aurélien Géron",
      "Python for Data Analysis – Wes McKinney",
      "Pattern Recognition and Machine Learning – Christopher Bishop",
      "Introduction to Statistical Learning – Gareth James",
      "Deep Learning – Ian Goodfellow",
      "Think Stats – Allen Downey"
    ]
  },
  {
    id: "cyber-security",
    title: "Cybersecurity & Ethical Hacking",
    badge: "Software",
    tagline: "Protect digital systems, organizations and people from cyber attacks.",
    forBranches: ["CSE", "Cyber Security", "ECE", "EEE"],
    forIndustry: "Software",
    skills: ["Ethical Hacking", "Penetration Testing", "Network Security", "Linux & Scripting", "Web App Security (OWASP)", "Cloud Security basics", "Cryptography fundamentals"],
    fundamentals: ["Computer Networks", "Operating Systems", "Information Security Principles", "Discrete Mathematics", "System Administration"],
    basicNeeds: ["Curiosity to break & secure systems", "Continuous learning mindset", "Strong ethics & legal awareness"],
    scope: "High demand due to digital payments growth and strict data privacy regulations across Indian enterprises and government projects.",
    salary: "Average fresher: 4–10 LPA; experienced security experts and consultants earn 15–45 LPA depending on certifications.",
    companies: ["Cisco", "Deloitte", "PwC", "EY", "Quick Heal", "Tata Communications"],
    books: [
      "The Web Application Hacker's Handbook – Stuttard & Pinto",
      "Hacking: The Art of Exploitation – Jon Erickson",
      "Computer Security: Principles and Practice – Stallings & Brown",
      "Metasploit: The Penetration Tester’s Guide – Kennedy et al.",
      "Network Security Essentials – William Stallings",
      "Practical Malware Analysis – Sikorski & Honig"
    ]
  },

  // HARDWARE / VLSI – ECE / EEE etc.
  {
    id: "embedded-systems",
    title: "Embedded Systems & IoT",
    badge: "Hardware",
    tagline: "Build smart gadgets using microcontrollers, sensors and connectivity.",
    forBranches: ["ECE", "EEE", "CSE"],
    forIndustry: "Hardware",
    skills: ["C / C++ for Embedded", "Microcontroller programming (Arduino, STM32, ESP32)", "Basics of RTOS", "Serial protocols (UART, I2C, SPI)", "PCB basics", "IoT cloud platforms"],
    fundamentals: ["Digital Electronics", "Analog Circuits", "Microprocessors & Microcontrollers", "Signals & Systems"],
    basicNeeds: ["Development boards like Arduino / ESP32", "Basic sensors & modules", "Soldering & prototyping tools"],
    scope: "Strong demand in consumer electronics, automotive, industrial automation and smart home startups in Indian ecosystem.",
    salary: "Average fresher: 4–9 LPA; with 3–5 years of hands‑on design experience salaries can cross 15 LPA.",
    companies: ["Bosch", "Tata Elxsi", "L&T Technology Services", "Samsung R&D", "Qualcomm India"],
    books: [
      "Embedded C – Michael J. Pont",
      "The 8051 Microcontroller – Kenneth Ayala",
      "Programming Arduino – Simon Monk",
      "Embedded Systems Design – Steve Heath",
      "Internet of Things – Vijay Madisetti",
      "Real‑Time Concepts for Embedded Systems – Qing Li"
    ]
  },
  {
    id: "vlsi-design",
    title: "VLSI Design & Verification",
    badge: "Hardware",
    tagline: "Design the chips that power smartphones, cars and data centers.",
    forBranches: ["ECE", "EEE"],
    forIndustry: "Hardware",
    skills: ["Digital Design with Verilog / VHDL", "SystemVerilog & UVM", "RTL Coding & Simulation", "Static Timing Analysis", "Scripting with Python / TCL", "EDA Tools (Cadence, Synopsys)"],
    fundamentals: ["Digital Logic Design", "CMOS VLSI Technology", "Signals & Systems", "Computer Architecture"],
    basicNeeds: ["Strong ECE fundamentals", "Hands‑on practice with HDL", "Good problem‑solving and debugging skills"],
    scope: "Growing semiconductor push in India with new fabs, design centers and government initiatives creating core VLSI roles.",
    salary: "Average fresher: 6–14 LPA; in top product companies and foreign MNCs packages may go beyond 25 LPA.",
    companies: ["Intel", "Qualcomm", "Texas Instruments", "Micron", "AMD", "Broadcom", "Samsung Semiconductor"],
    books: [
      "Digital Design – M. Morris Mano",
      "CMOS VLSI Design – Weste & Harris",
      "Digital Integrated Circuits – Rabaey",
      "Verilog HDL – Samir Palnitkar",
      "SystemVerilog for Verification – Chris Spear",
      "Principles of CMOS VLSI Design – Weste & Eshraghian"
    ]
  },
  {
    id: "power-systems",
    title: "Power Systems & Smart Grid",
    badge: "Hardware",
    tagline: "Design reliable and efficient power networks for a growing nation.",
    forBranches: ["EEE"],
    forIndustry: "Hardware",
    skills: ["Power System Analysis", "Protection & Switchgear", "Power Electronics", "SCADA basics", "MATLAB / Simulink", "Renewable Energy integration"],
    fundamentals: ["Network Theory", "Electrical Machines", "Control Systems", "High Voltage Engineering"],
    basicNeeds: ["Interest in core electrical systems", "Comfort with field work & design documentation"],
    scope: "Consistent requirements in utilities, metro projects, renewable parks and infrastructure development across India.",
    salary: "Average fresher: 3.5–8 LPA with steady growth as design or operation engineer.",
    companies: ["BHEL", "Siemens", "ABB", "Tata Power", "Adani Power"],
    books: [
      "Power System Engineering – Nagrath & Kothari",
      "Power Electronics – P. S. Bimbhra",
      "Modern Power System Analysis – Nagrath & Kothari",
      "Electrical Machines – P. S. Bimbhra",
      "Switchgear and Protection – Sunil Rao",
      "Smart Grid – James Momoh"
    ]
  }
];

// Confirm analysis -> filter and show domains
const confirmBtn = document.getElementById("confirm-analysis");
const domainsSection = document.getElementById("domains-section");
const domainsGrid = document.getElementById("domains-grid");
const domainsSubtitle = document.getElementById("domains-subtitle");

confirmBtn.addEventListener("click", () => {
  const degree = document.querySelector("#degree-group .pill.active").dataset.value;
  const branch = document.querySelector("#branch-group .pill.active")?.dataset.value;
  const industry = document.querySelector("#industry-group .pill.active")?.dataset.value;

  if (!branch || !industry) {
    alert("Please select both branch and industry.");
    return;
  }

  const matchingDomains = DOMAINS.filter(
    (d) => d.forIndustry === industry && d.forBranches.includes(branch)
  );

  domainsGrid.innerHTML = "";

  if (matchingDomains.length === 0) {
    domainsSubtitle.textContent =
      `No domains configured yet for ${branch} in ${industry}. Try a different combination.`;
  } else {
    domainsSubtitle.textContent =
      `${degree} – ${branch} · ${industry}. Choose one domain to explore full details.`;

    matchingDomains.forEach((d, index) => {
      const card = document.createElement("div");
      card.className = "domain-card";
      card.dataset.id = d.id;

      card.innerHTML = `
        <div class="domain-header">
          <h4 class="domain-title">${d.title}</h4>
          <span class="domain-badge">${d.badge}</span>
        </div>
        <p class="domain-meta">
          <span>Key skills: ${d.skills.slice(0, 3).join(", ")}...</span><br/>
          <span>Scope: ${d.scope.substring(0, 75)}...</span>
        </p>
      `;

      // subtle entrance animation delay
      card.style.animation = `fadeUp 0.35s ease-out forwards`;
      card.style.opacity = "0";
      card.style.transform = "translateY(10px)";
      card.style.animationDelay = `${index * 0.07}s`;

      domainsGrid.appendChild(card);
    });
  }

  domainsSection.classList.remove("hidden");
  domainsSection.scrollIntoView({ behavior: "smooth" });
});

// Domain modal handling
const modal = document.getElementById("domain-modal");
const modalClose = document.getElementById("modal-close");
const modalTitle = document.getElementById("modal-title");
const modalTagline = document.getElementById("modal-tagline");
const modalSkills = document.getElementById("modal-skills");
const modalFundamentals = document.getElementById("modal-fundamentals");
const modalBasic = document.getElementById("modal-basic");
const modalScope = document.getElementById("modal-scope");
const modalSalary = document.getElementById("modal-salary");
const modalCompanies = document.getElementById("modal-companies");
const modalBooks = document.getElementById("modal-books");

// Animate appearance
const style = document.createElement("style");
style.textContent = `
@keyframes fadeUp {
  from {opacity: 0; transform: translateY(10px);}
  to {opacity: 1; transform: translateY(0);}
}
`;
document.head.appendChild(style);

domainsGrid.addEventListener("click", (e) => {
  const card = e.target.closest(".domain-card");
  if (!card) return;

  const id = card.dataset.id;
  const data = DOMAINS.find((d) => d.id === id);
  if (!data) return;

  modalTitle.textContent = data.title;
  modalTagline.textContent = data.tagline;

  modalSkills.innerHTML = data.skills.map((s) => `<li>${s}</li>`).join("");
  modalFundamentals.innerHTML = data.fundamentals.map((f) => `<li>${f}</li>`).join("");
  modalBasic.innerHTML = data.basicNeeds.map((b) => `<li>${b}</li>`).join("");

  modalScope.textContent = data.scope;
  modalSalary.textContent = data.salary;
  modalCompanies.innerHTML = data.companies.map((c) => `<li>${c}</li>`).join("");
  modalBooks.innerHTML = data.books.map((b) => `<li>${b}</li>`).join("");

  modal.classList.remove("hidden");
});

modalClose.addEventListener("click", () => {
  modal.classList.add("hidden");
});

modal.addEventListener("click", (e) => {
  if (e.target === modal) modal.classList.add("hidden");
});