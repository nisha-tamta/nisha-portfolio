// Content for the personal ("life") side of nishatamta.com. Edit freely.
import { experience, profile } from '../data'

const now = experience[0]

// Photos live in public/photos as <name>.jpg (full quality) + <name>-1600.webp / -900.webp (page sizes).
const photo = (name, w, h, alt) => ({
  name,
  w,
  h,
  alt,
  full: `/photos/${name}.jpg`,
  src: `/photos/${name}-1600.webp`,
  srcSet: `/photos/${name}-900.webp 900w, /photos/${name}-1600.webp 1600w`,
})

const P = {
  me: photo('me-at-sunset', 3024, 4032, 'Nisha sitting under palm trees, watching the sunset'),
  sky: photo('sunset-sky', 4032, 3024, 'A sunset sky full of golden rays and pink clouds'),
  nature: photo('nature-sky', 4032, 2740, 'A tall white cloud towering over an evening sky'),
  desk: photo('desk-by-day', 3024, 4032, "Nisha's work desk with a Starbucks bear cup"),
  khat: photo('painting-window', 2350, 3133, 'Painting "Khat": a dark window frame with fairy lights and blue flowers on an orange glow'),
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
  byDay: { role: now.role, company: now.company },

  // Full-screen photo behind "hi, I'm Nisha."
  hero: { photo: P.sky, caption: 'golden hour, caught on my phone' },

  // "A few of my favorite things": each one is a full-screen chapter.
  // kind: 'photo' (needs a photo, otherwise hidden) | 'art' (my paintings) | 'music' (the song)
  likes: [
    { id: 'sunsets', kind: 'photo', title: 'Sunsets', note: 'Golden hour is my favorite hour of the day.', photo: P.me, focus: 'center 62%', caption: "that's me, catching one", side: 'right' },
    { id: 'painting', kind: 'art', title: 'Painting', note: 'Brushes, colors, and my own hand as the palette.' },
    { id: 'music', kind: 'music', title: 'Music', note: "There's always something playing. Right now, it's this one." },
    { id: 'food', kind: 'photo', title: 'Food', note: 'I like to eat. Simple as that.', photo: null, side: 'right' },
    { id: 'nature', kind: 'photo', title: 'Nature', note: 'Trees, sky, fresh air and all the little things.', photo: P.nature, focus: 'center 50%', side: 'left' },
  ],

  // The ending ("Want to see what I build?") sits over my desk, dimmed. Not clickable.
  outro: { photo: P.desk, kicker: "by day, you'll find me here." },

  nowPlaying: {
    title: 'Rainbow Connection',
    artist: 'Kermit the Frog',
    // Official audio: the original 1979 "The Muppet Movie" soundtrack version.
    videoId: '69PQuw0r3oM',
    url: 'https://www.youtube.com/watch?v=69PQuw0r3oM',
  },

  paintings: [
    { ...P.khat, title: 'Khat', kind: 'painting' },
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
