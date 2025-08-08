const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

// Hero Slideshow
const slides = document.querySelectorAll('.hero-slide');
let currentSlide = 0;
let slideInterval;

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.toggle('active', i === index);
  });
}

function nextSlide() {
  currentSlide = (currentSlide + 1) % slides.length;
  showSlide(currentSlide);
}

function prevSlide() {
  currentSlide = (currentSlide - 1 + slides.length) % slides.length;
  showSlide(currentSlide);
}

// Start auto-slide
function startSlideShow() {
  slideInterval = setInterval(nextSlide, 5000);
}

// Stop auto-slide
function stopSlideShow() {
  clearInterval(slideInterval);
}

// Auto-slide every 5 seconds
startSlideShow();

// Pause slideshow on arrow click and restart after a delay
document.querySelector('.slider-arrow.prev')?.addEventListener('click', () => {
  stopSlideShow();
  prevSlide();
  setTimeout(startSlideShow, 5000); // Restart after 10 seconds
});

document.querySelector('.slider-arrow.next')?.addEventListener('click', () => {
  stopSlideShow();
  nextSlide();
  setTimeout(startSlideShow, 10000); // Restart after 10 seconds
});

// Client Carousel Auto-Scroll
const carousel = document.querySelector('.client-carousel');
if (carousel) {
  let scrollAmount = 0;
  setInterval(() => {
    scrollAmount += 200;
    if (scrollAmount >= carousel.scrollWidth - carousel.clientWidth) {
      scrollAmount = 0;
    }
    carousel.scrollTo({ left: scrollAmount, behavior: 'smooth' });
  }, 3000);
}

// Job Listings Data
// const jobs = [
//   { id: 1, title: 'Software Engineer', location: 'Mumbai', type: 'Full-Time', description: 'Develop web applications.' },
//   { id: 2, title: 'Sales Executive', location: 'Delhi', type: 'Temporary', description: 'Drive sales in retail.' },
//   { id: 3, title: 'Accountant', location: 'Bangalore', type: 'Contract', description: 'Manage financial records.' },
//   { id: 4, title: 'Marketing Manager', location: 'Chennai', type: 'Full-Time', description: 'Lead marketing campaigns.' }
// ];

// Display Jobs
function displayJobs(jobsToShow) {
  const jobListings = document.getElementById('job-listings');
  if (jobListings) {
    jobListings.innerHTML = '';
    jobsToShow.forEach(job => {
      const jobCard = document.createElement('div');
      jobCard.className = 'job-card';
      jobCard.innerHTML = `
        <h3>${job.title}</h3>
        <p>Location: ${job.location}</p>
        <p>Type: ${job.type}</p>
        <p>${job.description}</p>
        <button onclick="scrollToForm()">Apply Now</button>
      `;
      jobListings.appendChild(jobCard);
    });
  }
}

// Scroll to Application Form
function scrollToForm() {
  document.querySelector('#job-application-form').scrollIntoView({ behavior: 'smooth' });
}

// Job Search
document.getElementById('job-search')?.addEventListener('input', (e) => {
  const searchTerm = e.target.value.toLowerCase();
  const filteredJobs = jobs.filter(job =>
    job.title.toLowerCase().includes(searchTerm) ||
    job.location.toLowerCase().includes(searchTerm)
  );
  displayJobs(filteredJobs);
});

// Job Application Form Submission
document.getElementById('job-application-form')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const formData = new FormData(e.target);
  const application = {
    name: formData.get('name'),
    email: formData.get('email'),
    message: formData.get('message'),
    resume: formData.get('resume') ? 'Resume Uploaded' : 'No Resume'
  };
  
  localStorage.setItem('application_' + Date.now(), JSON.stringify(application));

  emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', {
    name: formData.get('name'),
    email: formData.get('email'),
    message: formData.get('message')
  })
    .then(() => alert('Application submitted successfully!'))
    .catch(() => alert('Error submitting application.'));
  
  e.target.reset();
});

// Contact Form Submission
document.getElementById('contact-form')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const formData = new FormData(e.target);
  
  emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', {
    name: formData.get('name'),
    email: formData.get('email'),
    phone: formData.get('phone'),
    service: formData.get('service'),
    message: formData.get('message')
  })
    .then(() => alert('Message sent successfully!'))
    .catch(() => alert('Error sending message.'));
  
  e.target.reset();
});

// Initialize EmailJS
emailjs.init('YOUR_USER_ID');
if (document.getElementById('job-listings')) {
  displayJobs(jobs);
}