// Step 1: Verify JS integration
console.log('Hello World!');

// Step 3: Variables for user data
const name = "Brenden";
let hasDownloadedResume = false;

// Step 4: Greeting function with time-of-day bonus
function showGreeting(name) {
  const hour = new Date().getHours();
  let timeGreeting;

  if (hour < 12) {
    timeGreeting = "Good Morning";
  } else if (hour < 18) {
    timeGreeting = "Good Afternoon";
  } else {
    timeGreeting = "Good Evening";
  }

  return timeGreeting + "! My name is " + name + "! Welcome to my portfolio!";
}

// Display greeting on page load
window.addEventListener('DOMContentLoaded', () => {
  const greetingEl = document.getElementById('greeting-text');
  if (greetingEl) {
    greetingEl.textContent = showGreeting(name);
  }

  // Step 5: Calculate days until deadline for ongoing project
  const deadlineDays = daysUntilDeadline('2026-08-15');
  console.log('Days until project deadline: ' + deadlineDays);

  const deadlineEl = document.getElementById('deadline-display');
  if (deadlineEl) {
    deadlineEl.textContent = deadlineDays + ' days remaining';
  }
});

// Step 2 + Bonus: Resume download alert with setTimeout, shown only once
const resumeBtn = document.getElementById('resume-btn');
if (resumeBtn) {
  resumeBtn.addEventListener('click', () => {
    if (!hasDownloadedResume) {
      setTimeout(() => {
        alert('Your resume is downloaded successfully!');
      }, 2000);
      hasDownloadedResume = true;
    }
  });
}

// Step 5: Days until deadline function
function daysUntilDeadline(deadlineDate) {
  const today = new Date();
  const deadline = new Date(deadlineDate);
  const diffTime = deadline - today;
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
}
