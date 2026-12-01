// Tiny, dependency-free HTML helpers.
export const esc = (s = '') => String(s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;').replace(/'/g, '&#39;');

/** Tagged template: interpolated values are escaped unless wrapped in raw(). */
class Raw { constructor(v) { this.v = v; } toString() { return this.v; } }
export const raw = v => new Raw(v);
const val = v => v == null || v === false ? '' : Array.isArray(v) ? v.map(val).join('')
  : v instanceof Raw ? v.v : esc(v);
export const html = (strings, ...vals) => raw(strings.reduce((a, s, i) => a + s + (i < vals.length ? val(vals[i]) : ''), ''));

/** Serialise JSON-LD / inline JSON safely inside <script>. */
export const jsonScript = obj => raw(JSON.stringify(obj).replace(/</g, '\\u003c'));

export const waLink = (digits, text) => `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;

const P = {
  phone: '<path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" fill="currentColor"/>',
  wa: '<path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.25-.12-1.47-.72-1.7-.8s-.39-.12-.56.12-.64.8-.78.97-.29.18-.54.06a6.7 6.7 0 0 1-3.3-2.9c-.25-.43.25-.4.71-1.33a.45.45 0 0 0 0-.42c-.06-.12-.56-1.34-.76-1.84s-.4-.42-.56-.43h-.48a.92.92 0 0 0-.66.31 2.8 2.8 0 0 0-.87 2.07 4.85 4.85 0 0 0 1 2.58 11.1 11.1 0 0 0 4.25 3.76c1.58.68 2.2.74 3 .62a2.53 2.53 0 0 0 1.66-1.17 2.05 2.05 0 0 0 .14-1.17c-.06-.1-.23-.16-.48-.28z"/>',
  check: '<path d="M9 16.2 4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4z" fill="currentColor"/>',
  star: '<path d="M12 17.3 18.2 21l-1.6-7L22 9.2l-7.2-.6L12 2 9.2 8.6 2 9.2 7.4 14l-1.6 7z" fill="currentColor"/>',
  bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z" fill="currentColor"/>',
  shield: '<path d="M12 2 4 5v6c0 5 3.4 9.7 8 11 4.6-1.3 8-6 8-11V5zm-1.2 14.2-3.5-3.5 1.4-1.4 2.1 2.1 4.9-4.9 1.4 1.4z" fill="currentColor"/>',
  video: '<path d="M17 10.5V7a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-3.5l4 4v-11z" fill="currentColor"/>',
  clock: '<path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 10.4 3.5 2.1-.8 1.3L11 13V7h2z" fill="currentColor"/>',
  lock: '<path d="M18 8h-1V6a5 5 0 0 0-10 0v2H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V10a2 2 0 0 0-2-2zm-6 9a2 2 0 1 1 0-4 2 2 0 0 1 0 4zm3.1-9H8.9V6a3.1 3.1 0 0 1 6.2 0z" fill="currentColor"/>',
  battery: '<path d="M16 4h-1.5V2h-5v2H8a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1V5a1 1 0 0 0-1-1zm-2.5 13.5h-3v-2l3-5v2.5h1.5z" fill="currentColor"/>',
  tag: '<path d="m21.4 11.6-9-9A2 2 0 0 0 11 2H4a2 2 0 0 0-2 2v7a2 2 0 0 0 .6 1.4l9 9a2 2 0 0 0 2.8 0l7-7a2 2 0 0 0 0-2.8zM6.5 8A1.5 1.5 0 1 1 8 6.5 1.5 1.5 0 0 1 6.5 8z" fill="currentColor"/>',
  route: '<path d="M18 15a3 3 0 0 0-2.8 2H9a2 2 0 0 1 0-4h6a4 4 0 0 0 0-8H8.8a3 3 0 1 0 0 2H15a2 2 0 0 1 0 4H9a4 4 0 0 0 0 8h6.2A3 3 0 1 0 18 15z" fill="currentColor"/>',
  id: '<path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zM9 8a2 2 0 1 1 0 4 2 2 0 0 1 0-4zm4 8H5v-.6C5 14 6.8 13 9 13s4 1 4 2.4zm6-2h-4v-2h4zm0-4h-4V8h4z" fill="currentColor"/>',
  van: '<path d="M3 6h11v9H3zm11 3h4l3 3v3h-7zM6.5 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4zm11 0a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" fill="currentColor"/>',
  building: '<path d="M4 21V3h10v4h6v14h-7v-4h-2v4zm3-14h2V5H7zm4 0h2V5h-2zM7 11h2V9H7zm4 0h2V9h-2zm5 0h2V9h-2zM7 15h2v-2H7zm4 0h2v-2h-2zm5 0h2v-2h-2z" fill="currentColor"/>',
  home: '<path d="M12 3 2 12h3v9h6v-6h2v6h6v-9h3z" fill="currentColor"/>',
  key: '<path d="M7 14a3 3 0 1 1 0-6 3 3 0 0 1 0 6zm5.6-4A6 6 0 1 0 12.6 14H16v3h3v-3h2v-4z" fill="currentColor"/>',
  brush: '<path d="M7 14c-1.7 0-3 1.3-3 3 0 1.3-1.2 2-2 2 .9 1.2 2.5 2 4 2a4 4 0 0 0 4-4c0-1.7-1.3-3-3-3zm13.7-9.6-1.3-1.3a1 1 0 0 0-1.4 0L9 12l3 3 9-9a1 1 0 0 0 0-1.4z" fill="currentColor"/>',
  crane: '<path d="M4 21v-2h2V6H3V4h12l6 3v2h-2l-1 2h-2l-1-2h-1v2h-2V6H8v13h2v2zm11-15 3 1.5L15 6z" fill="currentColor"/>',
  handshake: '<path d="M12.2 5.3 9.6 7.9a1 1 0 0 0 0 1.4 1 1 0 0 0 1.4 0l2-2 5.3 5.3-1 1-3.5-3.5-1.4 1.4 3.5 3.5-1 1-3.5-3.5-1.4 1.4 3.5 3.5-1 1L2 7.2 5 4.3l2.5 2.5 2.9-2.9a2 2 0 0 1 2.8 0zM22 7.2l-3 3-4.8-4.8 3-2.9z" fill="currentColor"/>',
  store: '<path d="M4 4h16l1 5a3 3 0 0 1-2 2.8V20H5v-8.2A3 3 0 0 1 3 9zm3 9v5h4v-5z" fill="currentColor"/>',
  photo: '<path d="M9 3 7.2 5H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-3.2L15 3zm3 15a5 5 0 1 1 0-10 5 5 0 0 1 0 10zm0-2a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" fill="currentColor"/>',
  google: '<path fill="#4285F4" d="M22.5 12.3c0-.8-.1-1.5-.2-2.2H12v4.2h5.9a5 5 0 0 1-2.2 3.3v2.7h3.6c2-1.9 3.2-4.7 3.2-8z"/><path fill="#34A853" d="M12 23c3 0 5.5-1 7.3-2.7l-3.6-2.7c-1 .7-2.2 1-3.7 1-2.9 0-5.3-1.9-6.2-4.5H2.1v2.8A11 11 0 0 0 12 23z"/><path fill="#FBBC05" d="M5.8 14.1a6.6 6.6 0 0 1 0-4.2V7.1H2.1a11 11 0 0 0 0 9.8z"/><path fill="#EA4335" d="M12 5.4c1.6 0 3.1.6 4.2 1.7l3.2-3.2A11 11 0 0 0 2.1 7.1l3.7 2.8C6.7 7.3 9.1 5.4 12 5.4z"/>',
  carousell: '<rect width="24" height="24" rx="6" fill="#D2232A"/><path d="M15.8 15.6a5 5 0 1 1 0-7.2l-1.6 1.5a2.8 2.8 0 1 0 0 4.2z" fill="#fff"/>',
};
export const icon = name => raw(`<svg class="i i-${name}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${P[name]}</svg>`);
export const ICON_NAMES = Object.keys(P);
