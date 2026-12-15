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

  // Keep compressed frames, not 120 full-size RGBA surfaces. Decode a moving
  // window around the playhead, giving the destination priority on a fast fling.
  const canvas = hardware.querySelector('canvas');
  const context = canvas.getContext('2d', {alpha: false});
  const last = 119;
  const indices = Array.from({length: last + 1}, (_, i) => i);
  const anchors = [0, 45, 73, 105, 117, 52, 86, 119];
  const source = new Map(), ready = new Map(), pending = new Set(), decoding = new Set();
  const attempts = new Map();
  const economical = navigator.connection?.saveData;
  const radius = matchMedia('(pointer: coarse)').matches ? 5 : 8;
  let activeChapter = -1, wanted = 0, painted = -1, direction = 1;
  let nearby = false, paintFrame = 0;
  function around(index) {
    const order = [index];
    for (let gap = 1; gap <= radius; gap++) {
      order.push(index + gap * direction, index - gap * direction);
    }
    return order.filter(i => i >= 0 && i <= last);
  }

  function resetFrames() {
    ready.forEach(image => image.close?.());
    ready.clear();
    painted = -1;
    if (paintFrame) cancelAnimationFrame(paintFrame);
    paintFrame = 0;
  }

  function paint() {
    paintFrame = 0;
    if (motion.matches || !context || !nearby || !ready.size) return;
    const i = around(wanted).find(index => ready.has(index));
    if (i == null || painted === i) return;
    context.drawImage(ready.get(i), 0, 0, canvas.width, canvas.height);
    painted = i;
    canvas.dataset.frame = String(i + 1);
    hardware.classList.add('is-painted');
    // Match each change of lighting in the rendered cyclorama.
    const level = 245 - Math.round(235 * (ease(i, 29, 39) - ease(i, 60, 72) + ease(i, 91, 103)));
    const dark = level < 120;
    stage.style.setProperty('--ground', 'rgb(' + level + ' ' + level + ' ' + (level + 2) + ')');
    stage.style.setProperty('--type', dark ? '#fff' : '#101012');
    stage.style.setProperty('--sub', level < 64 ? '#c2c2c9' : dark ? '#fff' : level < 189 ? '#09090b' : '#53535b');
  }

  function invalidate() {
    if (!paintFrame && nearby && !motion.matches) paintFrame = requestAnimationFrame(paint);
  }

  async function unpack(i) {
    decoding.add(i);
    try {
      const data = source.get(i);
      let bitmap;
      if ('createImageBitmap' in window) bitmap = await createImageBitmap(data);
      else {
        const url = URL.createObjectURL(data);
        try {
          bitmap = new Image();
          bitmap.src = url;
          await bitmap.decode();
        } finally { URL.revokeObjectURL(url); }
      }
      if (motion.matches || !nearby || Math.abs(i - wanted) > radius) bitmap.close?.();
      else {
        ready.set(i, bitmap);
        invalidate();
      }
    } catch {
      source.delete(i);
    } finally {
      decoding.delete(i);
      preload();
    }
  }

  async function load(i) {
    pending.add(i);
    const cancel = new AbortController();
    const timer = setTimeout(() => cancel.abort(), 10000);
    attempts.set(i, (attempts.get(i) || 0) + 1);
    try {
      const path = './assets/scroll/' + String(i + 1).padStart(3, '0') + '.webp';
      const response = await fetch(path, {signal: cancel.signal, priority: i === wanted ? 'auto' : 'low'});
      if (response.ok) source.set(i, await response.blob());
    } catch {
      // Keep the previous drawing or the HTML poster until another frame arrives.
    } finally {
      clearTimeout(timer);
      pending.delete(i);
      preload();
    }
  }

  function preload() {
    if (!nearby || !context || motion.matches) return;
    const queue = around(wanted);
    for (const [i, bitmap] of ready) {
      if (Math.abs(wanted - i) > radius) {
        ready.delete(i);
        bitmap.close?.();
      }
    }
    for (const i of queue) {
      if (decoding.size >= 3) break;
      if (source.has(i) && !decoding.has(i) && !ready.has(i)) unpack(i);
    }
    const order = economical ? queue : [wanted, ...anchors, ...queue, ...indices];
    for (const i of order) {
      if (pending.size >= (economical ? 2 : 6)) break;
      if (!pending.has(i) && !source.has(i) && !(attempts.get(i) >= 3)) load(i);
    }
  }

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      nearby = entry.isIntersecting;
      if (nearby) { preload(); invalidate(); }
      else resetFrames();
    }, {rootMargin: '85% 0px'}).observe(story);
  } else nearby = true;

  // Put the settled product poses at the quarter stops. Spend more scroll
  // distance on precise gestures, less on the drifts between them.
  const poses = [[0, 1], [.14, 22], [.18, 30], [.25, 46], [.35, 53],
    [.40, 59], [.50, 74], [.61, 83], [.66, 90], [.75, 106], [.98, 118], [1, 120]];
  function frameAt(progress) {
    const i = poses.findIndex(([stop]) => progress <= stop);
    if (i <= 0) return 0;
    const [start, a] = poses[i - 1], [end, b] = poses[i];
    return Math.round(lerp(a, b, (progress - start) / (end - start))) - 1;
  }

  function drawStory(progress) {
    const next = frameAt(progress);
    if (next !== wanted) direction = Math.sign(next - wanted);
    wanted = next;
    preload();
    if (painted !== wanted && nearby) paint();
    const current = Math.floor(wanted / 30);
    if (activeChapter === current) return;
    chapters.forEach((chapter, i) => {
      chapter.setAttribute('aria-hidden', String(i !== current));
      if (i === current) rail[i].setAttribute('aria-current', 'step');
      else rail[i].removeAttribute('aria-current');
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
      hardware.classList.remove('is-painted');
      rail.forEach(link => link.removeAttribute('aria-current'));
      resetFrames();
    } else {
      measure();
      if (nearby) preload();
    }
  }

  rail.forEach((link, index) => link.addEventListener('click', event => {
    if (motion.matches || !metrics || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    scrollTo({top: metrics.storyTop + metrics.storyDistance * ([.08, .35, .61, .987][index]), behavior: 'smooth'});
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
