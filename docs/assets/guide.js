(() => {
  const links = Array.from(document.querySelectorAll('#contents a'));
  const sections = links.map(link => document.getElementById(link.hash.slice(1)));
  let current;

  function updateContents() {
    const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 1;
    const visible = sections.filter(section => section.getBoundingClientRect().top <= 64);
    const index = atEnd ? sections.length - 1 : Math.max(0, visible.length - 1);
    if (current === links[index]) return;
    current?.removeAttribute('aria-current');
    current = links[index];
    current.setAttribute('aria-current', 'location');
  }

  window.addEventListener('scroll', updateContents, { passive: true });
  new ResizeObserver(updateContents).observe(document.body);
  updateContents();
})();
