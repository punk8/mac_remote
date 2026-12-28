async function updateMacDownload() {
  try {
    const response = await fetch('https://api.github.com/repos/punk8/mac_remote/releases/latest');
    if (!response.ok) return;

    const release = await response.json();
    const tag = release.tag_name;
    const filename = 'MacHost-1.0.dmg';
    if (!/^v\d+\.\d+\.\d+$/.test(tag) || !release.assets.some(asset => asset.name === filename)) return;

    for (const link of document.querySelectorAll('[data-mac-download]')) {
      link.href = 'https://velo-dl.albu.me/releases/download/' + tag + '/' + filename;
    }
  } catch {
    // Keep the static CDN link when release metadata is unavailable.
  }
}
updateMacDownload();
