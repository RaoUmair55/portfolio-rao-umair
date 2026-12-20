// Run in the browser console, or pass this function to a browser evaluation tool.
export function checkPortfolio() {
  const assert = (condition, message) => {
    if (!condition) throw new Error(message);
  };
  const requiredSections = ['home', 'about', 'projects', 'skills', 'research', 'certifications', 'contact'];

  assert(document.documentElement.scrollWidth <= window.innerWidth, 'Page overflows horizontally');
  assert(document.querySelectorAll('h1').length === 1, 'Expected one primary heading');
  for (const id of requiredSections) {
    assert(document.getElementById(id), `Missing navigation destination: ${id}`);
  }
  assert(document.querySelectorAll('.project-filters button').length === 5, 'Expected five project filters');
  assert(document.querySelectorAll('.project-filters button[aria-pressed="true"]').length === 1, 'Expected one selected filter');
  assert(document.querySelectorAll('.project-card').length === 6, 'Expected six projects in the all-projects view');
  assert(document.querySelectorAll('.project-card__source[href^="https://github.com/RaoUmair55/"]').length === 6, 'Project repository missing');
  assert(document.querySelectorAll('.skill-card').length === 4, 'Expected four skill groups');
  assert(document.querySelector('.assistant-fab'), 'Portfolio guide entry point missing');
  assert(document.querySelector('.contact-form__foot [role="status"]')?.textContent.includes('does not send or store'), 'Contact form behavior must be explicit');

  for (const field of document.querySelectorAll('.contact-form input, .contact-form textarea')) {
    assert(field.required && field.closest('label'), 'Contact field must be required and labelled');
    assert(Number.parseFloat(getComputedStyle(field).fontSize) >= 16, 'Contact field could trigger mobile zoom');
  }
  for (const button of document.querySelectorAll('button')) {
    assert(button.textContent.trim() || button.getAttribute('aria-label'), 'Button needs an accessible name');
  }

  return 'PASS: responsive layout, portfolio sections, six repositories, project filters, skill groups, contact accessibility, and portfolio guide';
}
