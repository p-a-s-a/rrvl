/**
 * ============================================================================
 * RENRIVAL — Curated Archive Data (data.js)
 * ============================================================================
 * Edit this file to add new artworks, essays, bio details, or social links.
 * Artwork info cards intentionally display ONLY title, category, and description.
 */

window.RENRIVAL_DATA = {
  site: {
    name: "RENRIVAL",
    tagline:
      "A digital gallery and journal dedicated to brutalist monoliths, liminal thresholds, dystopian megastructures, and architectural light.",
    email: "contact@renrival.com",
    location: "Digital Archive & Studio · 2027",
    copyright: "© 2027 RENRIVAL. All rights reserved."
  },

  /* ==========================================================================
     CURATED ARTWORKS
     Homepage curation has ZERO duplicate images:
     - Hero Showcase (hero: true): Liminal Aperture, Threshold of Copper & Mist, Suspended Arcology
     - Selected Works (selected: true): Obsidian Refraction, Diagonal Atrium, Cantilever Spire, Nocturne Horizon
     - Selected Writing covers: Monolith in Slate Fog, Carbonized Form
     ========================================================================== */
  artworks: [
    {
      id: "surreal-canyon",
      title: "Threshold of Copper & Mist",
      category: "Surreal Architecture",
      ratio: "portrait",
      layout: "narrow",
      hero: true,
      heroOrder: 2,
      image: "assets/surreal-canyon.jpg",
      description:
        "Sweeping curved concrete and oxidized copper monoliths part above a veil of pale vapor, framing a solitary passage where architectural weight dissolves into weightless fog."
    },
    {
      id: "liminal-aperture",
      title: "Liminal Aperture",
      category: "Liminal Space",
      ratio: "landscape",
      layout: "wide",
      hero: true,
      heroOrder: 1,
      image: "assets/liminal-aperture.jpg",
      description:
        "A vast honed limestone chamber pierced by an immense circular portal opening onto misty colonnades—capturing the suspended stillness between interior refuge and infinite threshold."
    },
    {
      id: "dystopian-spire",
      title: "Cantilever Spire",
      category: "Dystopian Futurism",
      ratio: "landscape",
      layout: "wide",
      selected: true,
      image: "assets/dystopian-spire.jpg",
      description:
        "A monumental tiered megastructure suspended over a silent tidal basin. Weathered titanium decks and faint industrial beacons evoke an abandoned horizon of post-human scale."
    },
    {
      id: "glass-refraction",
      title: "Obsidian Refraction",
      category: "Light & Matter",
      ratio: "portrait",
      layout: "narrow",
      selected: true,
      image: "assets/glass-refraction.jpg",
      description:
        "A vertical smoked-glass prism standing alone in a darkened exhibition void, fracturing a single overhead beam of warm champagne light into quiet caustic geometry."
    },
    {
      id: "brutalist-monolith",
      title: "Monolith in Slate Fog",
      category: "Brutalist Architecture",
      ratio: "square",
      layout: "narrow",
      image: "assets/brutalist-monolith.jpg",
      description:
        "Staggered poured-concrete masses rise through cold drifting mist while a single recessed amber glow anchors the wet plaza below, contrasting monumental permanence with human fragility."
    },
    {
      id: "dystopian-viaduct",
      title: "Suspended Arcology",
      category: "Dystopian Futurism",
      ratio: "landscape",
      layout: "wide",
      hero: true,
      heroOrder: 3,
      image: "assets/dystopian-viaduct.jpg",
      description:
        "An endless concrete viaduct carrying inverted terraced habitats across a flooded obsidian plain. Atmospheric mist rises from dark mirror water beneath colossal tension cables."
    },
    {
      id: "silent-monolith",
      title: "Diagonal Atrium",
      category: "Brutalist Architecture",
      ratio: "landscape",
      layout: "third",
      selected: true,
      image: "assets/silent-monolith.jpg",
      description:
        "Afternoon sunlight cuts a razor-sharp diagonal across raw board-formed concrete walls and stairways—a meditation on geometry, silence, and the fleeting choreography of daylight."
    },
    {
      id: "nocturne-study",
      title: "Nocturne Horizon",
      category: "Light & Matter",
      ratio: "portrait",
      layout: "third",
      selected: true,
      image: "assets/nocturne-study.jpg",
      description:
        "Dense nocturnal layers of charcoal and deep obsidian broken by a solitary streak of warm ochre—exploring the thin luminous boundary where darkness yields to dusk."
    },
    {
      id: "echo-vessel",
      title: "Carbonized Form",
      category: "Light & Matter",
      ratio: "square",
      layout: "third",
      image: "assets/echo-vessel.jpg",
      description:
        "Hand-carved charred cedarwood resting on dark basalt under a focused museum spotlight. Organic ridges absorb shadow while softly catching light along their sculpted crests."
    }
  ],

  /* ==========================================================================
     ESSAYS & WRITING
     Selected homepage essays use covers distinct from Hero & Selected Works
     ========================================================================== */
  posts: [
    {
      id: "monoliths-and-mist",
      title: "Monoliths in Mist: Brutalism as Atmospheric Sculpture",
      tag: "Architecture",
      date: "Jan 2027",
      readTime: "4 min read",
      selected: true,
      featured: true,
      cover: "assets/brutalist-monolith.jpg",
      excerpt:
        "Raw concrete is often misread as cold or harsh; yet paired with fog, rain-slicked basalt, and a single warm light source, brutalism reveals an unexpectedly poetic softness.",
      quote:
        "Brutalism does not hide its weight—it lets weather, mist, and shadow complete the structure.",
      content: [
        "For decades, brutalist architecture was dismissed as austere and unforgiving. Look closer under overcast skies, however, and raw concrete behaves less like a rigid wall and more like a geological canvas. Rain darkens its seams, mist softens its sharp cantilevers, and a solitary warm doorway transforms an entire plaza.",
        "When translating brutalist mass into digital art, restraint is everything. Over-lighting ruins the mystery; oversaturating breaks the gravity. By anchoring compositions in deep charcoal and cool silver-slate while reserving warmth for a single focal accent, the structure begins to breathe.",
        "In dystopian futurism as well, the most memorable megastructures are never glossy chrome—they are weathered, lived-in monuments softened by atmosphere and distance."
      ]
    },
    {
      id: "material-silence",
      title: "Material Silence: Form, Shadow, and Tactile Minimalism",
      tag: "Materiality",
      date: "Jan 2027",
      readTime: "3 min read",
      selected: true,
      cover: "assets/echo-vessel.jpg",
      excerpt:
        "How charred cedar, raw basalt, and restrained directional lighting turn minimal forms into quiet anchors for the eye in an age of visual noise.",
      quote:
        "When color recedes, texture and shadow carry the entire emotional weight of a form.",
      content: [
        "In a saturated digital landscape, quiet materiality has become a radical gesture. A single sculpted mass of carbonized wood resting on rough basalt under focused overhead light demands a slower mode of attention.",
        "Without ornament or bright contrast, the eye traces the subtle grain of charred timber and the soft gradient where light yields to obsidian shadow. Every curve becomes architectural.",
        "Whether shaping physical matter or composing a digital archive, the same rule holds: remove everything decorative until only presence, proportion, and light remain."
      ]
    },
    {
      id: "architecture-of-silence",
      title: "The Architecture of Silence: Why Liminal Spaces Pull Us In",
      tag: "Liminal Space",
      date: "Dec 2026",
      readTime: "4 min read",
      cover: "assets/liminal-aperture.jpg",
      excerpt:
        "Between departure and arrival lies an uncanny architectural pause—monumental corridors, circular thresholds, and mist-filled halls stripped of everyday noise.",
      quote:
        "A threshold is never empty; it holds the quiet tension between the world you leave behind and the geometry waiting ahead.",
      content: [
        "Liminal spaces fascinate the contemporary eye precisely because modern visual culture leaves almost no room for stillness. Everywhere we look, surfaces are crowded with signage, notifications, and urgency. Step inside an immense concrete hall pierced by a single circular aperture, and the nervous system immediately shifts tempo.",
        "In these studies, scale becomes an emotional instrument rather than a display of power. Placing a solitary silhouette against towering travertine colonnades or weathered concrete slabs restores a sense of contemplative wonder—the feeling of standing before architecture that operates on geological time.",
        "RENRIVAL exists to collect and examine these quiet thresholds. Every frame asks the same question: what happens to perception when excess is removed and only mass, atmosphere, and light remain?"
      ]
    },
    {
      id: "impossible-geometry",
      title: "Impossible Geometry and the Sublime in Surreal Architecture",
      tag: "Digital Aesthetics",
      date: "Nov 2026",
      readTime: "3 min read",
      cover: "assets/surreal-canyon.jpg",
      excerpt:
        "How curving concrete walls, suspended overhangs, and oxidized metal textures borrow the grammar of real architecture to construct dreamlike spaces.",
      quote:
        "Surreal architecture feels most convincing when gravity is bent by just ten percent—enough to feel impossible, yet grounded enough to walk through.",
      content: [
        "The most compelling speculative spaces never abandon architectural logic completely. Even when a colossal oxidized-copper wall leans effortlessly over drifting ground mist, the presence of stone seams, wet reflections, and weathered patina anchors the image in tactile reality.",
        "That balance between plausibility and impossibility is where the modern sublime lives. We recognize the materials—concrete, steel, limestone, water—yet their proportions transcend ordinary buildings, inviting the viewer to step into a quiet mental landscape."
      ]
    }
  ],

  /* ==========================================================================
     ABOUT PAGE DATA
     ========================================================================== */
  about: {
    headline: "Visual studies in brutalism, liminal space, and speculative futures.",
    paragraphs: [
      "RENRIVAL is an independent visual archive and journal exploring the intersection of monumental architecture, atmospheric light, and digital art. Each series investigates how scale, mist, silence, and raw material shape human perception.",
      "Operating as a quiet digital museum rather than a fast-scrolling feed, RENRIVAL brings together curated high-resolution visual works alongside essays on brutalist geometry, surreal spatial design, and contemporary dark aesthetics."
    ],
    disciplines: [
      "Dystopian & Speculative Architecture",
      "Brutalist & Liminal Visual Studies",
      "Light, Atmosphere & Material Composition",
      "Editorial Essays on Spatial Aesthetics"
    ],
    archiveLog: [
      { index: "01", title: "RENRIVAL 2027 Archive Edition", note: "Curated Online Exhibition" },
      { index: "02", title: "Liminal Thresholds Series", note: "Spatial & Light Studies" },
      { index: "03", title: "Monoliths & Megastructures", note: "Dystopian Futurism Collection" },
      { index: "04", title: "Nocturnal Matter & Form", note: "Tactile & Sculptural Archive" }
    ]
  },

  /* ==========================================================================
     SOCIAL LINKS (Instagram & X only)
     ========================================================================== */
  socials: [
    { id: "instagram", name: "Instagram", handle: "renrival", url: "https://instagram.com/renrival" },
    { id: "x", name: "X", handle: "renrival", url: "https://x.com/renrival" }
  ]
};
