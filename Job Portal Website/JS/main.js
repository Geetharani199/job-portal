// Toggle Login/Register
function toggleForm(type) {
  document.getElementById('loginForm').classList.toggle('hidden', type !== 'login');
  document.getElementById('registerForm').classList.toggle('hidden', type !== 'register');
}

// Sample Jobs
const jobs = [
  { title: "Frontend Developer", category: "IT", location: "Delhi" },
  { title: "Frontend Developer", category: "IT", location: "Mumbai" },
  { title: "Marketing Manager", category: "Marketing", location: "Mumbai" }
];

// Filter and Display Jobs
const jobList = document.getElementById('jobList');
if (jobList) {
  function renderJobs() {
    const cat = document.getElementById('categoryFilter').value;
    const loc = document.getElementById('locationFilter').value;
    jobList.innerHTML = '';
    jobs.filter(job =>
      (!cat || job.category === cat) &&
      (!loc || job.location === loc)
    ).forEach(job => {
      const card = document.createElement('div');
      card.className = 'job-card';
      card.innerHTML = `
        <h3>${job.title}</h3>
        <p>${job.category} - ${job.location}</p>
        <button onclick="saveJob('${job.title}')">Save Job</button>
      `;
      jobList.appendChild(card);
    });
  }
  document.getElementById('categoryFilter').onchange = renderJobs;
  document.getElementById('locationFilter').onchange = renderJobs;
  renderJobs();
}

// Save Job
function saveJob(title) {
  let saved = JSON.parse(localStorage.getItem('savedJobs') || '[]');
  if (!saved.includes(title)) {
    saved.push(title);
    localStorage.setItem('savedJobs', JSON.stringify(saved));
    alert(`Saved: ${title}`);
  }
}

// Resume Validation
const resumeForm = document.getElementById('resumeForm');
if (resumeForm) {
  resumeForm.onsubmit = function(e) {
    e.preventDefault();
    const file = resumeForm.resume.files[0];
    const message = document.getElementById('resumeMessage');
    if (!file) {
      message.textContent = "Please upload a resume.";
      return;
    }
    const validTypes = ['application/pdf', 'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    if (!validTypes.includes(file.type) || file.size > 2 * 1024 * 1024) {
      message.textContent = "Invalid file. Only .pdf, .doc, .docx under 2MB allowed.";
    } else {
      message.textContent = "Resume uploaded successfully!";
    }
  };
}
