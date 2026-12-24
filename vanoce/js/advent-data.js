const ADVENT_DAYS = {
  1: {
    unlocked: true,
    title: 'Den 1',
    desc: 'Začínáme...',
    icon: '/vanoce/img/christmas-robux-icon-filled-full-300x300.webp',
    audio: '/vanoce/audio/drz-picu-uz-tomass.mp3'
  },
  2: {
    unlocked: true,
    title: 'Den 2',
    desc: 'Klikni <a href="https://www.youtube.com/watch?v=dQw4w9WgXcQ" target="_blank">sem</a>',
    icon: '/vanoce/img/christmas-robux-icon-filled-full-300x300.webp'
  },
  3: {
    unlocked: true,
    title: 'Den 3',
    desc: 'Jsi připraven na odhalení kódu pro vyzvednutí odznaku?',
    icon: '/vanoce/img/christmas-robux-icon-filled-full-300x300.webp',
    audio: '/vanoce/audio/a-ted-grg-tomass.mp3'
  },
  4: {
    unlocked: true,
    title: 'Den 4',
    desc: 'A X',
    icon: '/vanoce/img/christmas-robux-icon-filled-full-300x300.webp',
    audio: '/vanoce/audio/popovej-ptak-tomass.mp3'
  },
  5: {
    unlocked: true,
    title: 'Den 5',
    desc: 'B M',
    icon: '/vanoce/img/christmas-robux-icon-filled-full-300x300.webp',
    audio: '/vanoce/audio/citat-od-srdce-tomass.mp3'
  },
  6: {
    unlocked: true,
    title: 'Den 6',
    desc: 'C A',
    icon: '/vanoce/img/christmas-robux-icon-filled-full-300x300.webp',
    audio: '/vanoce/audio/mne-se-to-zas-domrdalo-ja.mp3'
  },
  7: {
    unlocked: true,
    title: 'Den 7',
    desc: 'D S',
    icon: '/vanoce/img/christmas-robux-icon-filled-full-300x300.webp',
    audio: '/vanoce/audio/mastil-mliko-dusan.mp3'
  },
  8: {
    unlocked: true,
    title: 'Den 8',
    desc: 'E R',
    icon: '/vanoce/img/christmas-robux-icon-filled-full-300x300.webp',
    audio: '/vanoce/audio/more-tunak-ja.mp3'
  },
  9: {
    unlocked: true,
    title: 'Den 9',
    desc: 'F 0',
    icon: '/vanoce/img/christmas-robux-icon-filled-full-300x300.webp',
    audio: '/vanoce/audio/ja-chci-delat-vrrr-houska.mp3'
  },
  10: {
    unlocked: true,
    title: 'Den 10',
    desc: 'G B',
    icon: '/vanoce/img/christmas-robux-icon-filled-full-300x300.webp',
    audio: '/vanoce/audio/vlci-mliko-ja.mp3'
  },
  11: {
    unlocked: true,
    title: 'Den 11',
    desc: 'H U',
    icon: '/vanoce/img/christmas-robux-icon-filled-full-300x300.webp',
    audio: '/vanoce/audio/bliti-tomass.mp3'
  },
  12: {
    unlocked: true,
    title: 'Den 12',
    desc: 'I X',
    icon: '/vanoce/img/christmas-robux-icon-filled-full-300x300.webp',
    audio: '/vanoce/audio/nasledne-ogrilujeme-tomass.mp3'
  },
  13: {
    unlocked: true,
    title: 'Den 13',
    desc: 'J 2',
    icon: '/vanoce/img/christmas-robux-icon-filled-full-300x300.webp',
    audio: '/vanoce/audio/yees-ja.mp3'
  },
  14: {
    unlocked: true,
    title: 'Den 14',
    desc: 'K 0',
    icon: '/vanoce/img/christmas-robux-icon-filled-full-300x300.webp',
    audio: '/vanoce/audio/tak-to-pockej-houska.mp3'
  },
  15: {
    unlocked: true,
    title: 'Den 15',
    desc: 'L 2',
    icon: '/vanoce/img/christmas-robux-icon-filled-full-300x300.webp',
    audio: '/vanoce/audio/skoc-ze-schodu-dusan.mp3'
  },
  16: {
    unlocked: true,
    title: 'Den 16',
    desc: 'M 6',
    icon: '/vanoce/img/christmas-robux-icon-filled-full-300x300.webp',
    audio: '/vanoce/audio/zaraz-mi-ho-tam-tomass.mp3'
  },
  17: {
    unlocked: true,
    title: 'Den 17',
    desc: 'N C',
    icon: '/vanoce/img/christmas-robux-icon-filled-full-300x300.webp',
    audio: '/vanoce/audio/gloglo-ja.mp3'
  },
  18: {
    unlocked: true,
    title: 'Den 18',
    desc: 'O 0',
    icon: '/vanoce/img/christmas-robux-icon-filled-full-300x300.webp',
    audio: '/vanoce/audio/picoo-tomass.mp3'
  },
  19: {
    unlocked: true,
    title: 'Den 19',
    desc: 'P M',
    icon: '/vanoce/img/christmas-robux-icon-filled-full-300x300.webp',
    audio: '/vanoce/audio/ne-i-ten-talir-jsem-snedla-natka.mp3'
  },
  20: {
    unlocked: true,
    title: 'Den 20',
    desc: 'Q P',
    icon: '/vanoce/img/christmas-robux-icon-filled-full-300x300.webp',
    audio: '/vanoce/audio/explozivni-koule-dusan.mp3'
  },
  21: {
    unlocked: true,
    title: 'Den 21',
    desc: 'R A',
    icon: '/vanoce/img/christmas-robux-icon-filled-full-300x300.webp',
    audio: '/vanoce/audio/pico-osminozec-ja.mp3'
  },
  22: {
    unlocked: true,
    title: 'Den 22',
    desc: 'S N',
    icon: '/vanoce/img/christmas-robux-icon-filled-full-300x300.webp',
    audio: '/vanoce/audio/jarvis-remove-his-balls-tomass.mp3'
  },
  23: {
    unlocked: true,
    title: 'Den 23',
    desc: 'T Y',
    icon: '/vanoce/img/christmas-robux-icon-filled-full-300x300.webp',
    audio: '/vanoce/audio/tak-mi-je-z-toho-na-bliti-tomass.mp3'
  },
  24: {
    unlocked: true,
    title: 'Den 24',
    desc: 'U *<br><br><a href="https://forms.gle/uzHCjsvsm6CvPR9g9">Vyzvedni si odznak zde</a>',
    icon: '/vanoce/img/christmas-robux-icon-filled-full-300x300.webp',
    audio: '/vanoce/audio/eueuh-tomass.mp3'
  },
};
