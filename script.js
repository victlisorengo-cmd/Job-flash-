// Smooth scrolling for navigation links
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Remove active class from all links
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        
        // Add active class to clicked link
        this.classList.add('active');
        
        // Smooth scroll to section
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Update active link on scroll
window.addEventListener('scroll', () => {
    let currentSection = '';
    
    document.querySelectorAll('section').forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (pageYOffset >= sectionTop - 200) {
            currentSection = section.getAttribute('id');
        }
    });
    
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSection}`) {
            link.classList.add('active');
        }
    });
});

// CTA Button interaction
document.querySelector('.cta-button').addEventListener('click', function() {
    document.querySelector('#jobs').scrollIntoView({ behavior: 'smooth' });
});

// Apply button interactions
document.querySelectorAll('.apply-btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
        e.preventDefault();
        const jobCard = this.closest('.job-card');
        const jobTitle = jobCard.querySelector('h3').textContent;
        alert(`Thank you for your interest in the ${jobTitle} position! We'll be in touch soon.`);
    });
});

// Job posting form submission
const jobForm = document.querySelector('.job-form');
if (jobForm) {
    jobForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = {
            jobTitle: document.querySelector('#job-title').value,
            company: document.querySelector('#company').value,
            location: document.querySelector('#location').value,
            salary: document.querySelector('#salary').value,
            email: document.querySelector('#email').value
        };
        
        console.log('Job Posted:', formData);
        alert(`Thank you! Your job posting for "${formData.jobTitle}" at ${formData.company} has been submitted. We'll review it shortly!`);
        
        // Reset form
        jobForm.reset();
    });
}
