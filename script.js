// ---------- Data Layer ----------
// Kept as plain arrays so we can swap in Firebase/API data with minimal UI changes later.
const govtJobs = [
  {
    title: "UPSC Civil Services Preliminary 2026",
    location: "Across India",
    type: "Govt",
    link: "https://www.upsc.gov.in/"
  },
  {
    title: "SSC CGL Recruitment 2026",
    location: "Across India",
    type: "Govt",
    link: "https://ssc.nic.in/"
  },
  {
    title: "RRB NTPC Graduate Level Posts",
    location: "Zones Across India",
    type: "Govt",
    link: "https://www.rrbcdg.gov.in/"
  },
  {
    title: "IBPS PO Notification 2026",
    location: "Multiple States",
    type: "Govt",
    link: "https://www.ibps.in/"
  },
  {
    title: "State PSC Combined Exam",
    location: "State-Wise",
    type: "Govt",
    link: "https://psc.ap.gov.in/"
  },
  {
    title: "Indian Post GDS Recruitment",
    location: "All Circles, India",
    type: "Govt",
    link: "https://indiapostgdsonline.gov.in/"
  }
];

const privateJobs = [
  {
    title: "Frontend Developer - SaaS Product",
    location: "Bangalore",
    type: "Private",
    link: "https://www.naukri.com/"
  },
  {
    title: "DevOps Engineer - FinTech",
    location: "Bangalore",
    type: "Private",
    link: "https://www.linkedin.com/jobs/"
  },
  {
    title: "QA Automation Engineer - Product Team",
    location: "Chennai",
    type: "Private",
    link: "https://www.foundit.in/"
  },
  {
    title: "Business Analyst - Healthcare",
    location: "Chennai",
    type: "Private",
    link: "https://www.indeed.com/"
  },
  {
    title: "Backend Developer - Node.js",
    location: "Hyderabad",
    type: "Private",
    link: "https://www.instahyre.com/"
  },
  {
    title: "UI/UX Designer - B2B Platform",
    location: "Hyderabad",
    type: "Private",
    link: "https://www.wellfound.com/jobs"
  }
];

const remoteJobs = [
  {
    title: "Remote Full-Stack Engineer",
    location: "Global",
    type: "Remote",
    link: "https://remoteok.com/"
  },
  {
    title: "Technical Content Writer",
    location: "Global",
    type: "Remote",
    link: "https://weworkremotely.com/"
  },
  {
    title: "Customer Success Specialist",
    location: "Global",
    type: "Remote",
    link: "https://www.flexjobs.com/"
  },
  {
    title: "Remote Data Analyst",
    location: "Global",
    type: "Remote",
    link: "https://www.remoterocketship.com/"
  },
  {
    title: "Product Marketing Manager",
    location: "Global",
    type: "Remote",
    link: "https://www.workingnomads.com/jobs"
  },
  {
    title: "Community Operations Lead",
    location: "Global",
    type: "Remote",
    link: "https://jobspresso.co/"
  }
];

const JOB_STORE = {
  govtJobs,
  privateJobs,
  remoteJobs
};

// ---------- Rendering Layer ----------
function getTypeClass(type) {
  const normalized = String(type).toLowerCase();

  if (normalized === "govt") {
    return "type-govt";
  }

  if (normalized === "private") {
    return "type-private";
  }

  return "type-remote";
}

function createJobCard(job) {
  const article = document.createElement("article");
  article.className = "job-card";
  article.setAttribute("role", "listitem");

  const title = document.createElement("h3");
  title.className = "job-title";
  title.textContent = job.title;

  const meta = document.createElement("div");
  meta.className = "job-meta";

  const locationChip = document.createElement("span");
  locationChip.className = "meta-chip";
  locationChip.textContent = `Location: ${job.location}`;

  const typeChip = document.createElement("span");
  typeChip.className = `meta-chip ${getTypeClass(job.type)}`;
  typeChip.textContent = `Type: ${job.type}`;

  meta.append(locationChip, typeChip);

  const applyButton = document.createElement("a");
  applyButton.className = "apply-btn";
  applyButton.href = job.link;
  applyButton.target = "_blank";
  applyButton.rel = "noopener noreferrer";
  applyButton.textContent = "Apply Now";

  article.append(title, meta, applyButton);
  return article;
}

function renderJobs(jobs, containerId) {
  const container = document.getElementById(containerId);

  if (!container) {
    return;
  }

  container.innerHTML = "";

  if (!Array.isArray(jobs) || jobs.length === 0) {
    const emptyState = document.createElement("p");
    emptyState.className = "empty-state";
    emptyState.textContent = "No jobs available for this filter right now.";
    container.appendChild(emptyState);
    return;
  }

  const fragment = document.createDocumentFragment();
  jobs.forEach((job) => fragment.appendChild(createJobCard(job)));
  container.appendChild(fragment);
}

// ---------- Filtering Layer ----------
function filterPrivateJobsByLocation(location) {
  if (location === "All") {
    return JOB_STORE.privateJobs;
  }

  return JOB_STORE.privateJobs.filter((job) => job.location === location);
}

function setupPrivateJobFilters() {
  const filterButtons = document.querySelectorAll(".filter-btn");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const location = button.dataset.location || "All";
      const filteredJobs = filterPrivateJobsByLocation(location);

      filterButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");

      renderJobs(filteredJobs, "privateJobsContainer");
    });
  });
}

// ---------- Bootstrap ----------
function initializeHomepage() {
  renderJobs(JOB_STORE.govtJobs, "govtJobsContainer");
  renderJobs(JOB_STORE.privateJobs, "privateJobsContainer");
  renderJobs(JOB_STORE.remoteJobs, "remoteJobsContainer");
  setupPrivateJobFilters();
}

document.addEventListener("DOMContentLoaded", initializeHomepage);

// Future API/Firebase integration can hydrate JOB_STORE and call initializeHomepage() again.
