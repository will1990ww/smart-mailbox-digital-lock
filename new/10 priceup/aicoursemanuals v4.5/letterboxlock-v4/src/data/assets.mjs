/**
 * Image manifest: every image on the site, its folder, purpose, size and sample status.
 * `docs/ASSET-GUIDE.md` is generated from this file by `npm run docs:assets`.
 *
 * Folders (all under src/assets/img/):
 *   samples/   general scene images (hero sections, guides)
 *   products/  one photo per lock, P1–P9 (product cards)
 *   projects/  completed-job photos for the "Recent jobs" gallery
 * Each image has two files: <key>-480.webp and <key>-960.webp (4:3, i.e. 480×360 and 960×720).
 *
 * To replace a photo: save your file with the SAME key name (see docs/ASSET-GUIDE.md), then set `sample: false`
 * and describe your photo in `alt` / `altZh`. Sample images always show a visible "Sample photo" label, and
 * project photos are only published once `sample: false` (a sample is never shown as completed work).
 */
/** @type {Record<string, { dir?: 'samples'|'products'|'projects', sample: boolean, widths: number[], ratio: string, alt: string, altZh?: string, usedOn: string, replaceWith: string }>} */
export const IMAGES = {
  'sample-combination-dial-lock': { sample: true, widths: [480, 960], ratio: '4:3', altZh: '示例图片：信箱门上的密码转轮锁', alt: 'Sample image: a combination dial lock on a mailbox door',
    usedOn: 'Product cards for combination locks (P2, P3, P5, P6, P8, P9) in English and Chinese; no-battery page; cam-size guide', replaceWith: 'A clear photo of each combination lock you sell, fitted on a mailbox door' },
  'sample-digital-keypad-lock': { sample: true, widths: [480, 960], ratio: '4:3', altZh: '示例图片：信箱门上的电子键盘锁', alt: 'Sample image: a digital keypad lock on a mailbox door',
    usedOn: 'Product cards for digital locks (P4, P7) in English and Chinese; digital page', replaceWith: 'Photo of the WT touch-PIN lock (P4) and the horizontal digital lock (P7)' },
  'sample-hdb-letterbox-wall': { sample: true, widths: [480, 960], ratio: '4:3', altZh: '示例图片：电梯大堂的一排住宅信箱', alt: 'Sample image: a wall of residential letterboxes in a lift lobby',
    usedOn: 'Key lock card (P1); HDB page; replacement pages (EN/ZH); about page; how-to-change and direction guides', replaceWith: 'A real HDB letterbox bank you have worked on (no unit numbers visible)' },
  'sample-corridor-at-night': { sample: true, widths: [480, 960], ratio: '4:3', altZh: '示例图片：夜间组屋走廊的信箱', alt: 'Sample image: an HDB corridor with letterboxes at night',
    usedOn: 'Lost key pages (EN/ZH); urgent page; superglued and broken-key guides', replaceWith: 'A real night job photo (no personal details visible)' },
  'sample-condo-mail-room': { sample: true, widths: [480, 960], ratio: '4:3', altZh: '示例图片：公寓信箱间里的成排信箱', alt: 'Sample image: rows of mailboxes in a condominium mail room',
    usedOn: 'Condo page; bulk / group page', replaceWith: 'A real condo mail room after a bulk job (with MCST permission)' },

  /* ------------------------------------------------ products/: one photo per lock (P1–P9) */
  'product-p1-traditional-key-lock': { dir: 'products', sample: true, widths: [480, 960], ratio: '4:3', alt: 'Sample image: a silver keyed cam lock on a letterbox door', altZh: '示例图片：信箱门上的银色钥匙锁',
    usedOn: 'P1 product card (English and Chinese pages)', replaceWith: 'Your own photo of the P1 Traditional Key Lock fitted on a letterbox door' },
  'product-p2-battery-free-combination': { dir: 'products', sample: true, widths: [480, 960], ratio: '4:3', alt: 'Sample image: a black three-dial combination lock on a letterbox door', altZh: '示例图片：信箱门上的黑色三位数密码锁',
    usedOn: 'P2 product card (English and Chinese pages)', replaceWith: 'Your own photo of the P2 Battery-Free Combination fitted on a letterbox door' },
  'product-p3-combination-backup-key': { dir: 'products', sample: true, widths: [480, 960], ratio: '4:3', alt: 'Sample image: a combination lock with a backup key on a letterbox door', altZh: '示例图片：附备用钥匙的信箱密码锁',
    usedOn: 'P3 product card (English and Chinese pages)', replaceWith: 'Your own photo of the P3 Combination + Backup Key fitted on a letterbox door' },
  'product-p4-wt-digital-touch-pin': { dir: 'products', sample: true, widths: [480, 960], ratio: '4:3', alt: 'Sample image: a black touch-keypad lock on a mailbox door', altZh: '示例图片：信箱门上的黑色触摸键盘锁',
    usedOn: 'P4 product card (English and Chinese pages)', replaceWith: 'Your own photo of the P4 WT Digital Touch-PIN Lock fitted on a letterbox door' },
  'product-p5-ergonomic-combination': { dir: 'products', sample: true, widths: [480, 960], ratio: '4:3', alt: 'Sample image: a combination lock with large easy-grip dials', altZh: '示例图片：大转轮易握密码锁',
    usedOn: 'P5 product card (English and Chinese pages)', replaceWith: 'Your own photo of the P5 Ergonomic Combination Lock fitted on a letterbox door' },
  'product-p6-zinc-alloy-combination': { dir: 'products', sample: true, widths: [480, 960], ratio: '4:3', alt: 'Sample image: a zinc-alloy combination lock on an outdoor mailbox', altZh: '示例图片：户外信箱上的锌合金密码锁',
    usedOn: 'P6 product card (English and Chinese pages)', replaceWith: 'Your own photo of the P6 Zinc Alloy Combination Lock fitted on a letterbox door' },
  'product-p7-horizontal-digital': { dir: 'products', sample: true, widths: [480, 960], ratio: '4:3', alt: 'Sample image: a compact horizontal keypad lock on a narrow mailbox door', altZh: '示例图片：窄信箱门上的横向键盘锁',
    usedOn: 'P7 product card (English and Chinese pages)', replaceWith: 'Your own photo of the P7 Horizontal Digital Lock fitted on a letterbox door' },
  'product-p8-4-digit-high-security': { dir: 'products', sample: true, widths: [480, 960], ratio: '4:3', alt: 'Sample image: a black four-dial combination lock on a letterbox door', altZh: '示例图片：信箱门上的黑色四位数密码锁',
    usedOn: 'P8 product card (English and Chinese pages)', replaceWith: 'Your own photo of the P8 4-Digit High Security fitted on a letterbox door' },
  'product-p9-4-digit-zinc-alloy': { dir: 'products', sample: true, widths: [480, 960], ratio: '4:3', alt: 'Sample image: a silver four-dial zinc-alloy combination lock', altZh: '示例图片：银色四位数锌合金密码锁',
    usedOn: 'P9 product card (English and Chinese pages)', replaceWith: 'Your own photo of the P9 4-Digit Zinc Alloy fitted on a letterbox door' },
  /* ------------------------------------------ projects/: completed jobs (shown only when sample: false) */
  'project-01-hdb-keyless-upgrade': { dir: 'projects', sample: true, widths: [480, 960], ratio: '4:3', alt: 'Sample image: keyless upgrade on an HDB letterbox', altZh: '示例图片：组屋信箱免钥匙升级',
    usedOn: 'Homepage "Recent jobs" gallery (hidden while sample)', replaceWith: 'A real job photo: keyless upgrade on an hdb letterbox (no unit numbers, names or faces)' },
  'project-02-bto-block-replacement': { dir: 'projects', sample: true, widths: [480, 960], ratio: '4:3', alt: 'Sample image: block-wide lock replacement in a BTO lift lobby', altZh: '示例图片：BTO 电梯大堂整排信箱换锁',
    usedOn: 'Homepage "Recent jobs" gallery (hidden while sample)', replaceWith: 'A real job photo: block-wide replacement in a bto lobby (no unit numbers, names or faces)' },
  'project-03-lost-key-opening': { dir: 'projects', sample: true, widths: [480, 960], ratio: '4:3', alt: 'Sample image: lost-key opening at an HDB corridor letterbox', altZh: '示例图片：组屋走廊信箱丢钥匙开锁',
    usedOn: 'Homepage "Recent jobs" gallery (hidden while sample)', replaceWith: 'A real job photo: lost-key opening and new lock (no unit numbers, names or faces)' },
  'project-04-digital-lock-install': { dir: 'projects', sample: true, widths: [480, 960], ratio: '4:3', alt: 'Sample image: digital keypad lock installed on a letterbox', altZh: '示例图片：信箱电子键盘锁安装',
    usedOn: 'Homepage "Recent jobs" gallery (hidden while sample)', replaceWith: 'A real job photo: digital lock installation (no unit numbers, names or faces)' },
  'project-05-condo-combination-upgrade': { dir: 'projects', sample: true, widths: [480, 960], ratio: '4:3', alt: 'Sample image: combination lock upgrade on a condo mailbox', altZh: '示例图片：公寓信箱密码锁升级',
    usedOn: 'Homepage "Recent jobs" gallery (hidden while sample)', replaceWith: 'A real job photo: combination upgrade on a condo mailbox (no unit numbers, names or faces)' },
  'project-06-mcst-bulk-mail-room': { dir: 'projects', sample: true, widths: [480, 960], ratio: '4:3', alt: 'Sample image: MCST bulk job in a condo mail room', altZh: '示例图片：公寓信箱间 MCST 批量工程',
    usedOn: 'Homepage "Recent jobs" gallery (hidden while sample)', replaceWith: 'A real job photo: mcst bulk job in a condo mail room (no unit numbers, names or faces)' },
  'project-07-jammed-lock-replaced': { dir: 'projects', sample: true, widths: [480, 960], ratio: '4:3', alt: 'Sample image: jammed letterbox lock replaced', altZh: '示例图片：卡住的信箱锁已更换',
    usedOn: 'Homepage "Recent jobs" gallery (hidden while sample)', replaceWith: 'A real job photo: jammed lock replaced (no unit numbers, names or faces)' },
  'project-08-landed-outdoor-lock': { dir: 'projects', sample: true, widths: [480, 960], ratio: '4:3', alt: 'Sample image: outdoor lock on a landed home mailbox', altZh: '示例图片：有地住宅户外信箱锁',
    usedOn: 'Homepage "Recent jobs" gallery (hidden while sample)', replaceWith: 'A real job photo: outdoor lock on a landed home mailbox (no unit numbers, names or faces)' },
};
/** @param {string} key */
export const imageDir = (key) => (IMAGES[key] && IMAGES[key].dir) || 'samples';
export const OG_IMAGE = { file: 'brand/og-image.jpg', width: 1200, height: 630, sample: true, usedOn: 'Link previews (WhatsApp, Facebook, LinkedIn)' };
