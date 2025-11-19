// show current year in footers
document.addEventListener("DOMContentLoaded", () => {
  const y = new Date().getFullYear();
  const els = document.querySelectorAll("#year,#year2,#year3");
  els.forEach(e => { if (e) e.textContent = y; });
});