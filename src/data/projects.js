export const projects = [
  {
    slug: 'subdeck',
    title: 'SUBDECK',
    category: 'Interactive / Code',
    badge: 'Live App',
    year: '2026',
    image: '/SUBDECK.png',
    imageFit: 'contain',
    width: 1280,
    height: 800,
    summary: 'A browser-based 8-voice groovebox and live loop station with 16-bit stereo .WAV recording.',
    role: 'Concept, interface design, audio engine development',
    tools: ['JavaScript', 'Web Audio API', 'HTML/CSS', 'Python serve.py'],
    deliverables: ['8-Voice Groovebox', 'Live Loop Station', '16-Bit Stereo WAV Recording'],
    featured: true,
    aspectRatio: '16:10 (Web)',
    liveUrl: 'https://subdeck-tau.vercel.app/',
    githubUrl: 'https://github.com/Saaddotcom',
    swatches: ['#0A0C12', '#3B52FF', '#8B5CF6', '#131722', '#F2F4F8'],
    overview:
      'SUBDECK is a browser-based music workstation built around an 8-voice groovebox and live loop station. It runs entirely client-side: engine.js drives the audio graph, app.js runs the interface, and serve.py provides a lightweight local server. Users can sequence voices, layer loops, and capture takes as 16-bit stereo .WAV files without installing a DAW.',
    approach: [
      'Built the audio engine in engine.js with an 8-voice synth and live loop capture.',
      'Designed the tactile interface across app.js, index.html, and styles.css so transport, voice, and recording controls stay immediate.',
      'Added 16-bit stereo .WAV export and a small serve.py entry point for running the app locally.'
    ],
    outcome:
      'A live browser groovebox at subdeck-tau.vercel.app for sketching beats, looping layers, and recording 16-bit stereo WAV files without desktop software.'
  },
  {
    slug: 'ascension',
    title: 'Ascension',
    category: 'Art Direction',
    badge: 'Surreal Study',
    year: '2025',
    image: '/work/ascension.webp',
    width: 735,
    height: 980,
    summary: 'A surreal vertical study of light, altitude, and quiet momentum.',
    role: 'Art direction, composition, typography',
    tools: ['Canva', 'Generative Synthesis'],
    deliverables: ['Key Visual', 'Fine Art Poster', 'Print Ready Crop'],
    featured: true,
    aspectRatio: '3:4',
    swatches: ['#0A1118', '#2D5B7A', '#89B8D0', '#E5EDF2', '#3B52FF'],
    overview:
      'Ascension explores vertical tension and emotional scale: how far can a single figure be suspended before the composition feels ungrounded? Negative space and a cold celestial light source create quiet, breathtaking elevation.',
    approach: [
      'Anchored the frame along a strict vertical center line with generous atmospheric breathing room.',
      'Separated foreground, subject, and horizon through graduated haze and specular illumination.',
      'Kept typography restrained and geometric so the stillness carries the narrative weight.'
    ],
    outcome:
      'A cinematic, museum-grade poster that functions like a captured film still from an unfolding epic.'
  },
  {
    slug: 'supra',
    title: 'Supra MK4',
    category: 'Automotive',
    badge: 'JDM Icon',
    year: '2026',
    image: '/work/supra.webp',
    width: 1080,
    height: 1920,
    summary: 'A high-octane vertical automotive poster celebrating the legendary MK4 silhouette.',
    role: 'Graphic design, composition, color grading',
    tools: ['Canva', 'Generative Synthesis'],
    deliverables: ['Story Poster 9:16', 'Social Feed Crop', 'Wall Art'],
    featured: true,
    aspectRatio: '9:16 (Story)',
    swatches: ['#0D0B0E', '#E63946', '#FFB703', '#1F2430', '#F8F9FA'],
    overview:
      'Built specifically for the vertical scroll. The Supra MK4 piece translates raw JDM culture into an electric, high-contrast poster with steep diagonal momentum, asphalt reflections, and aggressive editorial typography.',
    approach: [
      'Structured the composition along a 45-degree motion vector to create instant speed.',
      'Tuned rich taillight amber reflections against deep midnight asphalt tones.',
      'Layered industrial technical stamps and spec blocks to honor the MK4 heritage.'
    ],
    outcome:
      'An arresting visual that breaks through busy feeds and commands wall-art presence.'
  },
  {
    slug: 'ryomen-sukuna',
    title: 'Ryomen Sukuna',
    category: 'Anime & Dark',
    badge: 'Dark Fantasy',
    year: '2026',
    image: '/work/ryomen-sukuna.webp',
    width: 1003,
    height: 564,
    summary: 'A wide-format dark fantasy character study built on asymmetry, crimson hues, and menace.',
    role: 'Art direction, poster design, typography',
    tools: ['Canva', 'Generative Synthesis'],
    deliverables: ['Cinematic Banner', 'Wide Poster', 'Desktop Wall Art'],
    featured: true,
    aspectRatio: '16:9',
    swatches: ['#080406', '#9B111E', '#E84545', '#2B1B24', '#FAF0F2'],
    overview:
      'Inspired by Jujutsu Kaisen’s King of Curses, this wide composition balances negative space and crimson illumination to signal dread without resorting to decorative noise.',
    approach: [
      'Placed the focal figure off-center to let the empty shadows feel dangerous and active.',
      'Used stark crimson side-lighting to chisel the facial tattoos and posture against pitch darkness.',
      'Paired subtle kanji typography with razor-sharp modern sans type.'
    ],
    outcome:
      'A striking wide-format key visual that captures the intimidating energy of dark fantasy anime.'
  },
  {
    slug: 'toji',
    title: 'Toji Fushiguro',
    category: 'Anime & Dark',
    badge: 'Cinematic Standoff',
    year: '2026',
    image: '/work/toji.webp',
    width: 1774,
    height: 736,
    summary: 'A wide cinematic standoff study in contrast featuring the Sorcerer Killer.',
    role: 'Art direction, poster composition',
    tools: ['Canva', 'Generative Synthesis'],
    deliverables: ['Cinematic Letterbox Poster', 'Panoramic Banner', 'Social Crop'],
    featured: true,
    aspectRatio: '21:9 (Ultrawide)',
    swatches: ['#0B0E14', '#202938', '#4A5B73', '#94A3B8', '#F1F5F9'],
    overview:
      'Toji uses the extreme panoramic width of a film letterbox to freeze a quiet moment before an explosive clash. What is omitted from the frame carries as much tension as the subject itself.',
    approach: [
      'Framed the character low and off-axis to suggest lethal, impending forward momentum.',
      'Employed cold desaturated steel-grey grading with stark rim lighting.',
      'Kept branding and type minimal to let the cinematic staging breathe.'
    ],
    outcome:
      'A widescreen poster that looks like an unreleased frame from a high-budget animated feature.'
  },
  {
    slug: 'mahoraga',
    title: 'Mahoraga',
    category: 'Anime & Dark',
    badge: 'Divine Dread',
    year: '2026',
    image: '/work/mahoraga.webp',
    width: 1080,
    height: 1350,
    summary: 'A monumental dark portrait exploring divine dread and inescapable adaptation.',
    role: 'Art direction, character poster',
    tools: ['Canva', 'Generative Synthesis'],
    deliverables: ['Character Poster 4:5', 'Fine Art Print'],
    featured: false,
    aspectRatio: '4:5',
    swatches: ['#0A090C', '#2E2833', '#837A8C', '#D1CAD8', '#7C4DFF'],
    overview:
      'A character piece focused entirely on presence over motion. Mahoraga’s eight-handled wheel and colossal anatomy emerge deliberately from impenetrable shadow.',
    approach: [
      'Withheld explicit lighting on the anatomy to force the viewer to look closer.',
      'Used a solitary directional key light to highlight the silhouette of the dharma wheel.',
      'Stacked vertical monospaced type blocks reminiscent of ancient stone monoliths.'
    ],
    outcome:
      'A quiet, brooding, heavy composition that stays in your head.'
  },
  {
    slug: 'porsche',
    title: 'Porsche 911',
    category: 'Automotive',
    badge: 'German Precision',
    year: '2026',
    image: '/work/porsche.webp',
    width: 453,
    height: 800,
    summary: 'Stripping automotive layout back to essentials: iconic silhouette, light, and geometry.',
    role: 'Graphic design, layout, typography',
    tools: ['Canva'],
    deliverables: ['Editorial Poster', 'Brand Layout', 'Print Art'],
    featured: false,
    aspectRatio: '9:16',
    swatches: ['#0E1015', '#242B38', '#64748B', '#CBD5E1', '#3346E8'],
    overview:
      'An exercise in strict industrial design discipline. Removing neon clutter and artificial flares leaves only the iconic 911 rear profile, pristine highlights, and Swiss-influenced type.',
    approach: [
      'Established a clean vertical hierarchy that lets the car command optical gravity.',
      'Generously tracked technical headers for an understated, premium editorial feel.',
      'Used hard tonal contrast on the metallic bodywork to accentuate form.'
    ],
    outcome:
      'A refined, campaign-worthy automotive poster that honors pure industrial design.'
  },
  {
    slug: 'divo',
    title: 'Bugatti Divo',
    category: 'Automotive',
    badge: 'Hypercar Silhouette',
    year: '2026',
    image: '/work/divo.webp',
    width: 273,
    height: 593,
    summary: 'A razor-sharp vertical study of hypercar aerodynamics and menacing silhouette.',
    role: 'Graphic design, composition',
    tools: ['Canva', 'Generative Synthesis'],
    deliverables: ['Vertical Poster', 'Mobile Lockscreen Art', 'Social Format'],
    featured: false,
    aspectRatio: '9:19',
    swatches: ['#080A0F', '#152438', '#00B4D8', '#90E0EF', '#F0F8FF'],
    overview:
      'Crafted for tall mobile screens. The Bugatti Divo poster contrasts matte carbon black with French Racing cyan aero fins, capturing hyper-engineering in a razor-sharp vertical frame.',
    approach: [
      'Composed with ample lateral negative space to let the aerodynamic center fin pierce the frame.',
      'Saturated cyan accents that provide vibrant focal highlights against obsidian textures.',
      'Subtle baseline typography indicating vehicle specs and classification.'
    ],
    outcome:
      'A high-contrast mobile-native visual that commands instant attention during fast vertical scrolling.'
  },
  {
    slug: 'lost-embrace',
    title: 'Lost Embrace',
    category: 'Art Direction',
    badge: 'Atmospheric Warmth',
    year: '2025',
    image: '/work/lost-embrace.webp',
    width: 736,
    height: 920,
    summary: 'A warm, melancholic composition exploring memory, haze, and quiet distance.',
    role: 'Art direction, color grading',
    tools: ['Canva', 'Generative Synthesis'],
    deliverables: ['Key Visual', 'Fine Art Poster'],
    featured: false,
    aspectRatio: '4:5',
    swatches: ['#1C1412', '#6E473B', '#BA8B73', '#E8D5C8', '#F5ECE5'],
    overview:
      'Lost Embrace explores emotional restraint through a tight, warm palette. Rather than sharp drama, the frame holds a soft nostalgic moment long enough for quiet feeling to surface.',
    approach: [
      'Restricted the gamut to warm sepia, terracotta, and soft ambient glow.',
      'Relied on film grain and atmospheric blur rather than overt digital ornamentation.',
      'Anchored the frame with a delicate, unhurried typography system.'
    ],
    outcome:
      'A poster that feels like a cherished, half-remembered memory rather than a staged graphic.'
  },
  {
    slug: 'perspective',
    title: 'Perspective',
    category: 'Art Direction',
    badge: 'Monochrome Scale',
    year: '2025',
    image: '/work/perspective.webp',
    width: 471,
    height: 589,
    summary: 'A stark monochrome study of architectural geometry, scale, and emotional focus.',
    role: 'Graphic design, grid system, typography',
    tools: ['Canva'],
    deliverables: ['Grid Poster', 'Layout System'],
    featured: false,
    aspectRatio: '4:5',
    swatches: ['#0F0F12', '#2A2C35', '#6B6E7E', '#C2C5D6', '#FFFFFF'],
    overview:
      'A study in scale tension. By locking the design to an uncompromising geometric grid and breaking it in one deliberate coordinate, the composition pulls the viewer in with optical curiosity.',
    approach: [
      'Built a stark dual-tone monochrome contrast hierarchy.',
      'Used pure scale and angle contrast instead of color to generate depth.',
      'Integrated type as an architectural load-bearing element rather than a caption.'
    ],
    outcome:
      'A high-impact, graphic poster that rewards a second look at both thumbnail and full print dimensions.'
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
