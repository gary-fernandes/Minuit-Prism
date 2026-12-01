(() => {
  const selector = '.QlR9EFwTdUNm_J5vx54_Z img';
  const root = document.documentElement;
  const cache = new Map();
  let active = '';
  function hue(image) {
    const canvas = document.createElement('canvas');
    canvas.width = 48;
    canvas.height = 24;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(image, 0, 0, 48, 24);
    const pixels = ctx.getImageData(0, 0, 48, 24).data;
    const bins = new Float64Array(24);
    for (let i = 0; i < pixels.length; i += 4) {
      const [r, g, b] = pixels.subarray(i, i + 3);
      const max = Math.max(r, g, b);
      const chroma = max - Math.min(r, g, b);
      if (chroma < 17 || pixels[i + 3] < 128) continue;
      const sector = max === r ? (g - b) / chroma :
        max === g ? 2 + (b - r) / chroma : 4 + (r - g) / chroma;
      bins[Math.floor(((sector + 6) % 6) * 4)] += chroma;
    }
    let best = 0, score = 255;
    for (let i = 0; i < 24; i++) {
      const weight = bins[i] + 0.45 * (bins[(i + 23) % 24] + bins[(i + 1) % 24]);
      if (weight > score) { best = i; score = weight; }
    }
    return score === 255 ? 205 : best * 15 + 7;
  }
  const localHues = {"2794590":337,"526870":37,"1422450":22,"340":52,"4704690":7,"10090":217,"2767030":37,"1638720":187,"2479810":202,"4465480":217,"304050":202,"562810":22,"219":22,"2696030":52,"420":172,"2073850":352,"534380":217,"1274570":7,"4809930":37,"300080":37,"380600":22,"945360":37,"730":37,"1867240":37,"2807960":232,"231390":22,"431960":217,"2507950":22,"613220":67,"1085660":22,"1070910":205,"304390":37,"202970":205,"466240":7,"2642680":22,"407530":52,"433340":187,"3081410":7,"289070":37,"1874900":187,"2427520":7,"513650":7,"440":22,"346110":37,"439700":217,"220":22,"1263850":262,"1435790":7,"2709570":37,"623990":217,"3127680":205,"311210":7,"4333400":205,"2567870":22,"1623730":37,"320":202,"1245620":172,"2780980":7,"4555110":7,"229950":22,"482920":202,"813820":217,"2676230":205,"967050":7,"1840":7,"397900":187,"3321460":7,"2694490":217,"250820":232,"231350":217,"3097560":22,"4000":217,"1172470":157,"4262460":37,"1808500":7,"1201240":202,"3764200":202,"380":37,"386360":22,"3432970":247,"218620":22,"2138720":247,"1263860":262,"252490":7,"714010":22,"444090":67,"1276390":37,"879160":217,"858460":22,"359550":217,"233860":67,"570":187,"641990":22,"739630":217,"590830":217,"1938090":37,"3029110":205,"421810":37,"294420":352,"360":37,"3028330":22,"504370":7,"1943950":52,"433850":37,"228980":205,"108600":202};
  function apply(image) {
    if (!image?.matches?.(selector) || !image.complete || !image.naturalWidth) return;
    const url = image.currentSrc || image.src;
    if (active === url) return;
    if (!cache.has(url)) {
      try { cache.set(url, hue(image)); }
      catch {
        const id = url.split('/').find(part => Object.hasOwn(localHues, part));
        cache.set(url, localHues[id] ?? 202);
      }
    }
    active = url;
    root.style.setProperty('--minuit-game-hue', String(cache.get(url)));
  }
  const onLoad = event => apply(event.target);
  // Steam mounts the web address row while switching tabs. Only a pointer
  // gesture that began on that row should invoke its native copy handler.
  const addressSelector = '.UkR3sY319PuaUNuUWks2K ._2m_orETo6AghzAnc0sISCt';
  let pressedAddress = null;
  const onPointerDown = event => {
    pressedAddress = event.target.closest?.(addressSelector) ?? null;
  };
  const onClick = event => {
    const address = event.target.closest?.(addressSelector);
    if (address && event.detail > 0 && address !== pressedAddress) {
      event.stopImmediatePropagation();
    }
    pressedAddress = null;
  };
  window.__minuitPaletteCleanup?.();
  window.addEventListener('pointerdown', onPointerDown, true);
  window.addEventListener('click', onClick, true);
  document.addEventListener('load', onLoad, true);
  apply(document.querySelector(selector));
  window.__minuitPaletteCleanup = () => {
    window.removeEventListener('pointerdown', onPointerDown, true);
    window.removeEventListener('click', onClick, true);
    document.removeEventListener('load', onLoad, true);
    root.style.removeProperty('--minuit-game-hue');
  };
})();