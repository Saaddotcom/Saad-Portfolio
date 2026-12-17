export const projects = [
  {
    slug: 'subdeck',
    title: 'SUBDECK',
    category: 'Interactive / Code',
    badge: 'Live app',
    year: '2026',
    image: '/SUBDECK.png',
    imageFit: 'contain',
    width: 1280,
    height: 800,
    summary: 'A browser-based 8-voice groovebox and live loop station with 16-bit stereo WAV recording.',
    role: 'Concept, interface design, audio engine development',
    tools: ['JavaScript', 'Web Audio API', 'HTML/CSS', 'Python serve.py'],
    deliverables: ['8-voice groovebox', 'Live loop station', '16-bit stereo WAV recording'],
    featured: true,
    aspectRatio: '16:10 (web)',
    liveUrl: 'https://subdeck-tau.vercel.app/',
    githubUrl: 'https://github.com/Saaddotcom',
    swatches: ['#0A0C12', '#3B52FF', '#8B5CF6', '#131722', '#F2F4F8'],
    overview:
      'SUBDECK is a browser-based music tool built around an 8-voice groovebox and live loop station. It runs client-side: engine.js handles the audio graph, app.js runs the interface, and serve.py starts a small local server. You can sequence voices, layer loops, and record takes as 16-bit stereo WAV files without opening a DAW.',
    approach: [
      'Built the audio engine in engine.js with an 8-voice synth and live loop capture.',
      'Wrote the interface across app.js, index.html, and styles.css so transport, voice, and recording controls stay close at hand.',
      'Added 16-bit stereo WAV export and a small serve.py entry point for running the app locally.'
    ],
    outcome:
      'A working browser groovebox at subdeck-tau.vercel.app for sketching beats, looping layers, and recording WAV files without desktop software.'
  },
  {
    slug: 'ascension',
    title: 'Ascension',
    category: 'Art Direction',
    badge: 'Surreal study',
    year: '2025',
    image: '/work/ascension.webp',
    width: 735,
    height: 980,
    summary: 'A vertical study of light, altitude, and suspended motion.',
    role: 'Art direction, composition, typography',
    tools: ['Canva', 'Generative synthesis'],
    deliverables: ['Key visual', 'Poster', 'Print crop'],
    featured: true,
    aspectRatio: '3:4',
    swatches: ['#0A1118', '#2D5B7A', '#89B8D0', '#E5EDF2', '#3B52FF'],
    overview:
      'Ascension looks at how far a single figure can be held above the ground before the composition feels unmoored. Negative space and a cold light source do most of the work.',
    approach: [
      'Anchored the frame along a central vertical line with room around the figure.',
      'Separated foreground, subject, and horizon with gradual haze and a cold highlight.',
      'Kept the type restrained and geometric so the still frame carries the image.'
    ],
    outcome:
      'A vertical poster with a film-still mood, built for print and screen.'
  },
  {
    slug: 'supra',
    title: 'Supra MK4',
    category: 'Automotive',
    badge: 'JDM icon',
    year: '2026',
    image: '/work/supra.webp',
    width: 1080,
    height: 1920,
    summary: 'A vertical poster built around the MK4 Supra silhouette and strong diagonal motion.',
    role: 'Graphic design, composition, color grading',
    tools: ['Canva', 'Generative synthesis'],
    deliverables: ['Story poster 9:16', 'Social feed crop', 'Wall art'],
    featured: true,
    aspectRatio: '9:16 (story)',
    swatches: ['#0D0B0E', '#E63946', '#FFB703', '#1F2430', '#F8F9FA'],
    overview:
      'Made for vertical feeds, this Supra MK4 poster uses steep diagonals, road reflections, and editorial type to translate JDM car culture into a tall format.',
    approach: [
      'Set the composition along a 45-degree line to suggest speed.',
      'Balanced amber taillight reflections against deep midnight asphalt tones.',
      'Used small technical labels and spec lines as a nod to the MK4 heritage.'
    ],
    outcome:
      'A 9:16 poster that holds up in a feed and as wall art.'
  },
  {
    slug: 'ryomen-sukuna',
    title: 'Ryomen Sukuna',
    category: 'Anime & Dark',
    badge: 'Dark fantasy',
    year: '2026',
    image: '/work/ryomen-sukuna.webp',
    width: 1003,
    height: 564,
    summary: 'A wide dark fantasy study built on asymmetry, crimson light, and negative space.',
    role: 'Art direction, poster design, typography',
    tools: ['Canva', 'Generative synthesis'],
    deliverables: ['Cinematic banner', 'Wide poster', 'Desktop wallpaper'],
    featured: true,
    aspectRatio: '16:9',
    swatches: ['#080406', '#9B111E', '#E84545', '#2B1B24', '#FAF0F2'],
    overview:
      'Inspired by Ryomen Sukuna from Jujutsu Kaisen, this wide composition uses off-center placement and crimson side light to signal danger without extra clutter.',
    approach: [
      'Placed the figure off-center so the empty shadows stay active.',
      'Used crimson rim light to pick out the facial markings and posture against a dark ground.',
      'Paired small kanji type with a clean modern sans.'
    ],
    outcome:
      'A wide key visual for banners and desktop wallpaper.'
  },
  {
    slug: 'toji',
    title: 'Toji Fushiguro',
    category: 'Anime & Dark',
    badge: 'Cinematic standoff',
    year: '2026',
    image: '/work/toji.webp',
    width: 1774,
    height: 736,
    summary: 'A panoramic standoff study built on cold grey light and negative space.',
    role: 'Art direction, poster composition',
    tools: ['Canva', 'Generative synthesis'],
    deliverables: ['Letterbox poster', 'Panoramic banner', 'Social crop'],
    featured: true,
    aspectRatio: '21:9 (ultrawide)',
    swatches: ['#0B0E14', '#202938', '#4A5B73', '#94A3B8', '#F1F5F9'],
    overview:
      'Toji uses the wide letterbox frame to hold a quiet moment before a fight. The empty space around the figure does as much work as the figure itself.',
    approach: [
      'Framed the character low and off-axis to suggest forward momentum.',
      'Graded the image in cold, desaturated steel greys with a sharp rim light.',
      'Kept the type minimal so the frame stays open.'
    ],
    outcome:
      'A panoramic poster that reads like a film frame.'
  },
  {
    slug: 'mahoraga',
    title: 'Mahoraga',
    category: 'Anime & Dark',
    badge: 'Divine dread',
    year: '2026',
    image: '/work/mahoraga.webp',
    width: 1080,
    height: 1350,
    summary: 'A dark portrait built around scale, shadow, and the eight-handled wheel.',
    role: 'Art direction, character poster',
    tools: ['Canva', 'Generative synthesis'],
    deliverables: ['Character poster 4:5', 'Print'],
    featured: false,
    aspectRatio: '4:5',
    swatches: ['#0A090C', '#2E2833', '#837A8C', '#D1CAD8', '#7C4DFF'],
    overview:
      'This piece is more about presence than movement. Mahoraga’s wheel and large frame emerge from deep shadow, with one key light picking out the silhouette.',
    approach: [
      'Kept most of the anatomy in shadow so the viewer has to look closer.',
      'Used a single key light to highlight the eight-handled wheel.',
      'Set the type in stacked vertical blocks that echo the height of the figure.'
    ],
    outcome:
      'A heavy, quiet portrait that rewards a second look.'
  },
  {
    slug: 'porsche',
    title: 'Porsche 911',
    category: 'Automotive',
    badge: 'German precision',
    year: '2026',
    image: '/work/porsche.webp',
    width: 453,
    height: 800,
    summary: 'A stripped-back 911 poster built on silhouette, reflection, and type.',
    role: 'Graphic design, layout, typography',
    tools: ['Canva'],
    deliverables: ['Editorial poster', 'Brand layout', 'Print'],
    featured: false,
    aspectRatio: '9:16',
    swatches: ['#0E1015', '#242B38', '#64748B', '#CBD5E1', '#3346E8'],
    overview:
      'An exercise in restraint: no neon or lens flares, just the 911 rear profile, clean highlights, and Swiss-influenced type.',
    approach: [
      'Built a simple vertical hierarchy so the car carries the frame.',
      'Used small, spaced technical labels for an editorial feel.',
      'Kept hard tonal contrast on the bodywork to emphasize form.'
    ],
    outcome:
      'A clean automotive poster built around the car’s shape.'
  },
  {
    slug: 'divo',
    title: 'Bugatti Divo',
    category: 'Automotive',
    badge: 'Hypercar silhouette',
    year: '2026',
    image: '/work/divo.webp',
    width: 273,
    height: 593,
    summary: 'A tall poster pairing matte carbon black with cyan aero details.',
    role: 'Graphic design, composition',
    tools: ['Canva', 'Generative synthesis'],
    deliverables: ['Vertical poster', 'Mobile wallpaper', 'Social format'],
    featured: false,
    aspectRatio: '9:19',
    swatches: ['#080A0F', '#152438', '#00B4D8', '#90E0EF', '#F0F8FF'],
    overview:
      'Built for tall mobile screens, the Bugatti Divo poster sets matte carbon against cyan aero fins and lets the center fin run through the frame.',
    approach: [
      'Kept open space on both sides so the center fin reads clearly.',
      'Used cyan highlights for contrast against the dark bodywork.',
      'Added small baseline spec type to close the composition.'
    ],
    outcome:
      'A mobile-first poster with a clear silhouette.'
  },
  {
    slug: 'lost-embrace',
    title: 'Lost Embrace',
    category: 'Art Direction',
    badge: 'Atmospheric warmth',
    year: '2025',
    image: '/work/lost-embrace.webp',
    width: 736,
    height: 920,
    summary: 'A warm, quiet composition about memory, haze, and distance.',
    role: 'Art direction, color grading',
    tools: ['Canva', 'Generative synthesis'],
    deliverables: ['Key visual', 'Poster'],
    featured: false,
    aspectRatio: '4:5',
    swatches: ['#1C1412', '#6E473B', '#BA8B73', '#E8D5C8', '#F5ECE5'],
    overview:
      'Lost Embrace works with a small warm palette rather than sharp drama. The frame stays soft and still long enough for the mood to register.',
    approach: [
      'Restricted the palette to sepia, terracotta, and a soft ambient glow.',
      'Used film grain and atmospheric blur instead of added ornament.',
      'Set the type small and quiet so the image stays in front.'
    ],
    outcome:
      'A quiet poster that feels like a half-remembered moment.'
  },
  {
    slug: 'perspective',
    title: 'Perspective',
    category: 'Art Direction',
    badge: 'Monochrome scale',
    year: '2025',
    image: '/work/perspective.webp',
    width: 471,
    height: 589,
    summary: 'A monochrome study of grid, scale, and one deliberate break.',
    role: 'Graphic design, grid system, typography',
    tools: ['Canva'],
    deliverables: ['Grid poster', 'Layout system'],
    featured: false,
    aspectRatio: '4:5',
    swatches: ['#0F0F12', '#2A2C35', '#6B6E7E', '#C2C5D6', '#FFFFFF'],
    overview:
      'Perspective locks the composition to a strict grid, then breaks it at one point. The tension comes from scale and angle rather than color.',
    approach: [
      'Built a two-tone monochrome hierarchy.',
      'Used scale and angle instead of color to create depth.',
      'Set the type as a structural element rather than a caption.'
    ],
    outcome:
      'A graphic poster that reads at thumbnail size and in print.'
  }
]

export const categories = [
  'All',
  'Anime & Dark',
  'Automotive',
  'Interactive / Code',
  'Art Direction'
]

export const featuredProjects = projects.filter((project) => project.featured)

export function getProject(slug) {
  return projects.find((project) => project.slug === slug)
}

export function getAdjacentProjects(slug) {
  const index = projects.findIndex((project) => project.slug === slug)
  if (index === -1) return { previous: null, next: null }
  return {
    previous: projects[(index - 1 + projects.length) % projects.length],
    next: projects[(index + 1) % projects.length]
  }
}
