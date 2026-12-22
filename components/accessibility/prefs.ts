export const A11Y_STORAGE_KEY = "bshop_a11y";

export type A11yPrefs = {
  text: 0 | 1 | 2 | 3;
  contrast: boolean;
  links: boolean;
  spacing: boolean;
  font: boolean;
  motion: boolean;
};

export const DEFAULT_PREFS: A11yPrefs = {
  text: 0,
  contrast: false,
  links: false,
  spacing: false,
  font: false,
  motion: false,
};

export function readPrefs(): A11yPrefs {
  try {
    const raw = localStorage.getItem(A11Y_STORAGE_KEY);
    if (!raw) return DEFAULT_PREFS;
    const p = JSON.parse(raw) as Partial<A11yPrefs>;
    const text = p.text === 1 || p.text === 2 || p.text === 3 ? p.text : 0;
    return {
      text,
      contrast: !!p.contrast,
      links: !!p.links,
      spacing: !!p.spacing,
      font: !!p.font,
      motion: !!p.motion,
    };
  } catch {
    return DEFAULT_PREFS;
  }
}

export function writePrefs(p: A11yPrefs) {
  try {
    localStorage.setItem(A11Y_STORAGE_KEY, JSON.stringify(p));
  } catch {}
}

export function applyPrefs(p: A11yPrefs) {
  const el = document.documentElement;
  for (const c of Array.from(el.classList)) {
    if (c.startsWith("a11y-")) el.classList.remove(c);
  }
  if (p.text > 0) el.classList.add(`a11y-text-${p.text}`);
  if (p.contrast) el.classList.add("a11y-contrast");
  if (p.links) el.classList.add("a11y-links");
  if (p.spacing) el.classList.add("a11y-spacing");
  if (p.font) el.classList.add("a11y-font");
  if (p.motion) el.classList.add("a11y-no-motion");
}

export const PRE_PAINT_SCRIPT = `(function(){try{var r=localStorage.getItem("${A11Y_STORAGE_KEY}");if(!r)return;var p=JSON.parse(r),e=document.documentElement;if(p.text>0&&p.text<4)e.classList.add("a11y-text-"+p.text);if(p.contrast)e.classList.add("a11y-contrast");if(p.links)e.classList.add("a11y-links");if(p.spacing)e.classList.add("a11y-spacing");if(p.font)e.classList.add("a11y-font");if(p.motion)e.classList.add("a11y-no-motion")}catch(x){}})()`;
