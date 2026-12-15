(() => {
  const showcase = document.querySelector('#hero-showcase');
  const template = document.querySelector('#hero-video-template');
  const toggle = showcase.querySelector('.video-toggle');
  const englishLabel = toggle.querySelector('.en');
  const chineseLabel = toggle.querySelector('.zh');
  const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
  let video;

  function setPlaying(playing) {
    toggle.dataset.playing = String(playing);
    englishLabel.textContent = playing ? 'Pause demo video' : 'Play demo video';
    chineseLabel.textContent = playing ? '暂停演示视频' : '播放演示视频';
  }

  function play() {
    if (!video) {
      video = template.content.querySelector('video').cloneNode(true);
      video.muted = true;
      video.addEventListener('playing', () => {
        showcase.dataset.showVideo = 'true';
        setPlaying(true);
      });
      video.addEventListener('pause', () => setPlaying(false));
      video.addEventListener('error', () => {
        delete showcase.dataset.showVideo;
        setPlaying(false);
      });
      showcase.insertBefore(video, toggle);
      toggle.setAttribute('aria-controls', video.id);
    }
    video.play().catch(() => setPlaying(false));
  }

  toggle.hidden = false;
  toggle.addEventListener('click', () => {
    if (video && !video.paused) video.pause();
    else play();
  });
  motionPreference.addEventListener('change', ({matches}) => {
    if (matches) {
      video?.pause();
      delete showcase.dataset.showVideo;
    }
  });

  // Leave the poster visible and avoid fetching video until explicitly requested in reduced-motion mode.
  if (!motionPreference.matches) play();
})();
