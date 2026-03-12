document.addEventListener('DOMContentLoaded', () => {
  const yearTag = document.getElementById('year');
  if (yearTag) {
    yearTag.textContent = new Date().getFullYear();
  }
});
