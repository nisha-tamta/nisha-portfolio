// Content for the personal ("life") side of nishatamta.com. Edit freely.
import { experience, profile } from '../data'

const now = experience[0]

// Photos live in public/photos as <name>-1600.webp and <name>-900.webp (web sizes only).
// Full-quality originals are deliberately NOT published.
const photo = (name, w, h, alt) => ({
  name,
  w,
  h,
  alt,
  src: `/photos/${name}-1600.webp`,
  srcSet: `/photos/${name}-900.webp 900w, /photos/${name}-1600.webp 1600w`,
})

const P = {
  me: photo('me-at-sunset', 3024, 4032, 'Nisha sitting under palm trees, watching the sunset'),
  sky: {
    ...photo('sunset-sky', 4032, 3024, 'A sunset sky full of golden rays and pink clouds'),
    // a sharper copy for the full-screen hero on big screens
    srcSet: '/photos/sunset-sky-900.webp 900w, /photos/sunset-sky-1600.webp 1600w, /photos/sunset-sky-2400.webp 2400w',
  },
  nature: photo('nature-sky', 4032, 2740, 'A tall white cloud towering over an evening sky'),
  christmas: photo('painting-pines', 2500, 3352, 'Painting "Christmas": tall Christmas trees under a blue sky with a soft sun'),
  mainHoonNa: photo('drawing-main-hoon-na', 3024, 4032, 'Hand-lettered drawing that reads "main hoon na", propped on a windowsill'),
  niece: photo('niece-painting', 1600, 1600, "Nisha's niece sitting in a cardboard box, painting, with paint on her arms and legs"),
}

export const life = {
  greeting: "hi, I'm",
  name: 'Nisha',
  tagline:
    'I paint, I chase sunsets, I keep a song on repeat and I never say no to good food. By day, I build software.',

  about: [
    'The way the light turns gold just before the sun goes down. A song that fits a moment perfectly. The colors left on my hands after a painting.',
    "I take the small things to heart, and I think that's why I care so much about everything I make, whether it's a painting or a piece of software.",
  ],
  byDay: { role: now.role, company: now.client ? `${now.company}, for ${now.client}` : now.company },

  // Hero: my sunset fills the letters of my name; a polaroid of me sits beside it.
  hero: {
    fill: P.sky,
    note: "that's my sunset in there",
    pics: [
      { photo: P.me, caption: "that's me, catching one", tilt: 5 },
    ],
  },

  // "A few of my favorite things": small photo cards. A photo card with no photo stays hidden.
  // zoom: true lets the photo open bigger in the viewer (paintings always can).
  likes: [
    { id: 'sunsets', title: 'Sunsets', note: 'Golden hour is my favorite hour of the day.', photo: P.sky, focus: '58% 50%', zoom: true },
    { id: 'music', title: 'Music', note: "There's always something playing. Right now, it's this one.", music: true },
    { id: 'nature', title: 'Nature', note: 'Trees, sky, fresh air and all the little things.', photo: P.nature, focus: '50% 55%', zoom: true },
    { id: 'food', title: 'Food', note: 'I like to eat. Simple as that.', photo: null },
  ],
  paintingNote: 'Brushes, colors, and my own hand as the palette.',

  outroKicker: "the sun's down. time to clock in?",

  nowPlaying: {
    title: 'Rainbow Connection',
    artist: 'Kermit the Frog',
    // Official audio: the original 1979 "The Muppet Movie" soundtrack version.
    videoId: '69PQuw0r3oM',
    url: 'https://www.youtube.com/watch?v=69PQuw0r3oM',
  },

  paintings: [
    { ...P.christmas, title: 'Christmas', kind: 'painting' },
    { ...P.mainHoonNa, title: 'main hoon na', kind: 'drawing' },
  ],

  niece: {
    photo: P.niece,
    kicker: 'my little artist',
    text: "My niece. Paint on her hands, her feet, even her hair, and a whole cardboard box for a studio. Just like me, she's her own palette.",
    love: "She's my baby.",
    caption: 'the next artist in the family',
  },

  email: profile.email,
  linkedin: profile.linkedin,
  github: profile.github,
}
