(() => {
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const heroTrack = document.querySelector('.hero-track');
  const story = document.querySelector('.story-track');
  const stage = story.querySelector('.story-stage');
  const hardware = stage.querySelector('.hardware');
  const chapters = [...stage.querySelectorAll('.chapter')];
  const rail = [...stage.querySelectorAll('.chapter-rail a')];
  const steps = [...document.querySelectorAll('.setup .steps li')];
  const root = document.documentElement;
  const clamp = value => Math.max(0, Math.min(1, value));
  const lerp = (a, b, t) => a + (b - a) * t;
  const ramp = (value, start, end) => clamp((value - start) / (end - start));
  const ease = (value, start, end) => {
    const t = ramp(value, start, end);
    return t * t * (3 - 2 * t);
  };

  function apply(element, properties) {
    for (const [name, value] of Object.entries(properties)) {
      const next = typeof value === 'number' ? value.toFixed(4) : value;
      if (element.style.getPropertyValue(`--${name}`) !== next) element.style.setProperty(`--${name}`, next);
    }
  }

  function drawHero(value) {
    const progress = ease(value, 0, 1);
    apply(heroTrack, {
      'hero-fade': 1 - progress * .72,
      'hero-rise': `${-35 * progress}px`,
      'hero-scale': lerp(.94, 1.02, progress),
      'hero-tilt': `${lerp(3.5, -1.75, progress)}deg`,
      'hero-shadow': lerp(.25, .85, progress),
    });
  }

  let activeChapter = -1;
  function drawStory(progress) {
    const gesture = ramp(progress, 0, .25);
    const focus = ease(progress, .24, .40) * (1 - ease(progress, .47, .55));
    const loupeTravel = ease(progress, .29, .43);
    const click = ease(progress, .405, .429) * (1 - ease(progress, .448, .478));
    const press = ease(progress, .413, .433) * (1 - ease(progress, .435, .46));
    const rotation = ease(progress, .48, .69);
    const landscape = ease(progress, .61, .695);
    const scroll = ramp(progress, .59, .78);
    const dark = ease(progress, .745, .86);
    const connection = ease(progress, .775, .86);
    const verified = ease(progress, .885, .953);
    const highContrast = dark > .52;

    apply(stage, {
      'studio-dark': dark,
      'studio-ink': highContrast ? '245 245 247' : '10 10 12',
      'studio-muted': highContrast ? '199 199 213' : dark > .31 ? '31 31 38' : '78 78 89',
      'studio-line': highContrast ? '214 214 229' : '170 170 184',
      'rail-progress': progress,
    });
    // One normalized coordinate drives both the phone touch and the Mac display cursor.
    const cursorX = 23 + 56 * gesture;
    const cursorY = 46 + Math.sin(gesture * Math.PI * 1.75) * 22;
    apply(hardware, {
      'cursor-x': `${cursorX}%`, 'cursor-y': `${cursorY}%`,
      'cursor-alpha': 1 - ease(progress, .25, .32),
      'laptop-x': `${-1.5 * focus - 10 * dark}%`,
      'laptop-y': `${-3 * focus + 6 * dark}%`,
      'laptop-scale': 1 + focus * .14 - rotation * .19 - dark * .085,
      'laptop-alpha': (1 - rotation * .87) + .11 * dark,
      'toolbar-alpha': focus,
      'loupe-x': `${lerp(45, 81.3, loupeTravel)}%`,
      'loupe-y': `${lerp(47, 29, loupeTravel)}%`,
      'loupe-alpha': ease(progress, .255, .335) * (1 - ease(progress, .47, .52)),
      'loupe-scale': .80 + .20 * loupeTravel - .1 * press,
      click,
      'phone-x': `${-155 * rotation + 20 * focus + 116 * dark}%`,
      'phone-y': `${9 * rotation - 6 * dark}%`,
      'phone-angle': `${90 * rotation}deg`,
      'phone-scale': 1 + .85 * rotation - .75 * dark,
      'phone-alpha': 1 - .64 * dark - .84 * focus,
      'portrait-alpha': 1 - landscape,
      'landscape-alpha': landscape,
      'controls-alpha': ease(progress, .63, .715),
      'desktop-scroll': `${-80 * scroll}%`,
      'wall-scroll': `${-9 * scroll}%`,
      'rail-thumb': `${260 * scroll}%`,
      'connection-alpha': connection,
      'path-alpha': ease(progress, .81, .91),
      'first-pill': ease(progress, .77, .815) * (1 - .48 * ease(progress, .85, .9)),
      'second-pill': ease(progress, .815, .87),
      'third-pill': ease(progress, .855, .925),
      'identity-scale': .75 + .25 * connection,
      'verified-alpha': verified,
      'face-scale': 1 - .24 * verified,
      'check-scale': .55 + .45 * verified,
    });

    const current = Math.min(chapters.length - 1, Math.floor(progress * 4));
    chapters.forEach((chapter, index) => {
      const start = index / 4;
      const end = (index + 1) / 4;
      const enter = index === 0 ? 1 : ease(progress, start - .003, start + .035);
      const exit = index === chapters.length - 1 ? 0 : ease(progress, end - .043, end - .003);
      chapter.style.opacity = (enter * (1 - exit)).toFixed(4);
      chapter.style.transform = `translate3d(0,${(1 - enter - exit) * 10}px,0)`;
      if (current !== activeChapter) {
        chapter.setAttribute('aria-hidden', String(index !== current));
        if (index === current) rail[index].setAttribute('aria-current', 'step');
        else rail[index].removeAttribute('aria-current');
      }
    });
    activeChapter = current;
  }

  let frame = 0;
  let previousTime = 0;
  let rendered = {hero: NaN, story: NaN};
  let metrics;
  const pageTop = element => element.getBoundingClientRect().top + scrollY;
  function measure() {
    if (motion.matches) return;
    const height = innerHeight;
    metrics = {
      heroTop: pageTop(heroTrack), heroDistance: heroTrack.offsetHeight - heroTrack.firstElementChild.offsetHeight,
      storyTop: pageTop(story), storyDistance: Math.max(1, story.offsetHeight - stage.offsetHeight),
      stepTops: steps.map(step => pageTop(step) - (parseFloat(step.style.getPropertyValue('--step-y')) || 0)), height,
    };
    schedule();
  }

  function tick(time) {
    frame = 0;
    if (motion.matches || !metrics) return;
    const elapsed = previousTime ? Math.min(50, time - previousTime) : 16.67;
    previousTime = time;
    const weight = 1 - Math.exp(-elapsed / 53);
    const y = scrollY;
    const target = {
      hero: ramp(y, metrics.heroTop, metrics.heroTop + Math.max(1, metrics.heroDistance)),
      story: ramp(y, metrics.storyTop, metrics.storyTop + metrics.storyDistance),
    };
    let moving = false;
    for (const [key, draw] of [['hero', drawHero], ['story', drawStory]]) {
      const prior = rendered[key];
      const next = Number.isNaN(prior) || Math.abs(target[key] - prior) < .00035 ? target[key] : lerp(prior, target[key], weight);
      if (prior !== next) draw(next);
      rendered[key] = next;
      moving ||= target[key] !== next;
    }
    steps.forEach((step, index) => {
      const top = metrics.stepTops[index];
      const start = top - metrics.height * (.98 - index * .035);
      const reveal = ease(y, start, start + metrics.height * .27);
      apply(step, {'step-y': `${(1 - reveal) * 24}px`, 'step-alpha': .44 + .56 * reveal});
    });
    if (moving) schedule();
    else previousTime = 0;
  }

  function schedule() {
    if (!frame && !motion.matches) frame = requestAnimationFrame(tick);
  }

  function configure() {
    root.classList.toggle('motion-story', !motion.matches);
    if (motion.matches) {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      previousTime = 0;
      activeChapter = -1;
      rendered = {hero: NaN, story: NaN};
      for (const chapter of chapters) {
        chapter.removeAttribute('aria-hidden');
        chapter.style.removeProperty('opacity');
        chapter.style.removeProperty('transform');
      }
      stage.removeAttribute('style');
      hardware.removeAttribute('style');
    } else measure();
  }

  rail.forEach((link, index) => link.addEventListener('click', event => {
    if (motion.matches || !metrics || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    scrollTo({top: metrics.storyTop + metrics.storyDistance * ((index + .32) / 4), behavior: 'smooth'});
  }));

  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    for (const step of steps) {
      step.addEventListener('pointermove', event => {
        if (motion.matches) return;
        const bounds = step.getBoundingClientRect();
        apply(step, {'sheen-x': `${event.clientX - bounds.left}px`, 'sheen-y': `${event.clientY - bounds.top}px`});
      });
    }
  }
  function syncMotionPreference() {
    if (root.classList.contains('motion-story') === motion.matches) configure();
  }
  addEventListener('scroll', schedule, {passive: true});
  addEventListener('resize', () => { syncMotionPreference(); measure(); }, {passive: true});
  addEventListener('pageshow', syncMotionPreference);
  addEventListener('load', measure, {once: true});
  motion.addEventListener('change', configure);
  // Language changes can wrap the hero and setup at different heights.
  new ResizeObserver(measure).observe(document.body);
  configure();
})();
