const menu = document.querySelector('.nav-toggle');
const navigation = document.querySelector('nav');
const links = [...navigation.querySelectorAll('a[href^="#"]')];
const sections = links.map(link => document.querySelector(link.hash));

function toggleMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
}
menu.hidden = false;
menu.addEventListener('click', () => toggleMenu(menu.getAttribute('aria-expanded') === 'false'));
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) toggleMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    toggleMenu(false);
    menu.focus();
  }
});
document.addEventListener('focusin', event => {
  if (!event.target.closest('.masthead')) toggleMenu(false);
});
window.matchMedia('(max-width: 875px)').addEventListener('change', () => toggleMenu(false));

function highlightSection() {
  const last = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  const destination = links.findIndex(link => link.hash === location.hash);
  const atAnchor = destination >= 0 && sections[destination].getBoundingClientRect().top >= menu.parentNode.offsetHeight - 2;
  const index = last ? (atAnchor ? destination : sections.length - 1) : sections.reduce((current, section, i) =>
    section.getBoundingClientRect().top <= 115 ? i : current, 0);
  if (links[index].hasAttribute('aria-current')) return;
  links.forEach(link => link.removeAttribute('aria-current'));
  links[index].setAttribute('aria-current', 'location');
}
window.addEventListener('scroll', highlightSection, {passive: true});
window.addEventListener('resize', highlightSection);
window.addEventListener('hashchange', highlightSection);
highlightSection();

// The original ISO timestamps in the page stay in Busan time.
const controls = document.querySelector('.zone-controls');
const times = [...document.querySelectorAll('.sessions time, #end')];
const instants = times.map(time => new Date(time.dateTime));
const day = document.querySelector('#program-day');
const localZone = Intl.DateTimeFormat().resolvedOptions().timeZone;

function displaySchedule(zone) {
  const local = zone === 'local';
  const timeZone = local ? localZone : zone;
  const clock = new Intl.DateTimeFormat('en-GB', {timeZone, hour: '2-digit', minute: '2-digit', hourCycle: 'h23'});
  const calendar = new Intl.DateTimeFormat('en-US', {timeZone, dateStyle: 'full'});
  const shortDate = new Intl.DateTimeFormat('en-US', {timeZone, month: 'short', day: 'numeric'});
  const startDate = calendar.format(instants[0]);
  const label = document.createElement('span');
  const zoneName = new Intl.DateTimeFormat('en-US', {timeZone, timeZoneName:'short'})
    .formatToParts(instants[0]).find(part => part.type === 'timeZoneName').value;
  label.textContent = local ? localZone.split('/').pop().replaceAll('_', ' ') + ' (' + zoneName + ')' : 'KST (UTC+9)';
  day.replaceChildren(startDate + ' ', label);
  times.slice(0, -1).forEach((time, i) => {
    const start = instants[i], end = instants[i+1];
    time.textContent = clock.format(start) + '–' + clock.format(end);
    if (calendar.format(end) !== startDate) {
      const rollover = document.createElement('span');
      rollover.textContent = (calendar.format(start) === startDate ? 'Ends ' : '') + shortDate.format(end);
      time.append(rollover);
    }
  });
  controls.querySelectorAll('button').forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.zone === zone));
  });
}
if (localZone && localZone !== 'Asia/Seoul') {
  controls.hidden = false;
  controls.addEventListener('click', event => {
    const zone = event.target.closest('button')?.dataset.zone;
    if (zone) displaySchedule(zone);
  });
}
