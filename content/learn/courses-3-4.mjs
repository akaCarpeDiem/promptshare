/**
 * Courses 3 & 4: Intermediate
 *   3. Photography, Lighting & Visual Direction
 *   4. AI Video Prompting & Motion Direction
 */

export const courses34 = [
  /* ===================================================================== */
  /* COURSE 3: PHOTOGRAPHY, LIGHTING & VISUAL DIRECTION                    */
  /* ===================================================================== */
  {
    slug: "photography-lighting-style",
    stage: 3,
    level: "intermediate",
    levelLabel: "Intermediate",
    roleAccent: "light",
    title: "Photography, Lighting & Visual Direction",
    tagline: "Speak the real visual vocabulary of cinematographers and art directors.",
    description:
      "Generative models learned from millions of real photographs, film stills, and art books—which means real camera, lens, lighting, and medium terminology gives you razor-sharp control. Synthesized from Google's Imagen guide, Midjourney docs, and OpenAI's image guide.",
    outcomes: [
      "Control composition with real shot scales, camera angles, and focal lengths.",
      "Shape emotion using motivated light sources, time of day, and color contrast.",
      "Add physical depth using weather, haze, and reflective surfaces.",
      "Direct non-photorealistic art mediums and fix hard subjects like faces, hands, and text.",
    ],
    modules: [
      {
        slug: "camera-angles-and-framing",
        title: "Shot scale, vantage point, and lens focal length",
        summary: "Where you put the camera decides how the viewer feels. Learn the exact camera phrases models respond to reliably.",
        minutes: 9,
        plateId: "seed_street_q_marrakech_souk",
        sources: ["google-imagen-guide", "midjourney-basics", "openai-image-gen"],
        keyTakeaways: [
          "Always think in three camera levers: Shot Scale (how close), Vantage Angle (how high/low), and Lens Focal Length (perspective compression).",
          "Wide lenses (24mm–35mm) immerse you in a place; telephoto lenses (85mm–200mm) isolate subjects and melt backgrounds into soft bokeh.",
          "Changing vantage point ('elevated overlook', 'low-angle', 'top-down overhead') instantly breaks boring eye-level defaults.",
        ],
        sections: [
          {
            heading: "Shot scale: how much world do we see?",
            body: [
              "If you don't name a shot scale, image models default to a medium centered frame. Explicitly naming shot distance controls the balance between subject and environment:",
            ],
            bullets: [
              "Extreme wide / establishing shot — Subject is tiny; landscape or architecture dominates.",
              "Wide shot — Full subject plus rich surrounding context (great for streets, cities, interiors).",
              "Medium shot — Waist-up or mid-scale; balances character expression with setting.",
              "Close-up / tight portrait — Face or key object fills the frame; intimacy and emotion.",
              "Extreme macro — Water droplets, frost on a spiderweb, fabric weave, tiny mechanical gears.",
            ],
          },
          {
            heading: "Focal length and optical behavior",
            body: [
              "Because photo captions routinely include lens metadata (EXIF tags like 24mm, 35mm, 50mm, 85mm, 200mm), models have deep intuition for focal lengths. Calling '35mm documentary lens' produces authentic street perspective with deep context; calling '85mm portrait lens, shallow depth of field' gently flatters facial proportions and separates the subject from soft background bokeh.",
              "Pair lens choice with camera height: a low angle looking upward makes architecture or a leaping figure feel heroic; a top-down bird's-eye angle turns crowds, umbrellas, or koi ponds into graphic patterns.",
            ],
            callout: {
              type: "example",
              text: "Compare:\n• Elevated wide 24mm panorama → monumental city scale (Istanbul Bosphorus).\n• Street-level 35mm documentary → immersive 'you are there' presence (Marrakech souk).\n• 85mm f/1.8 tight portrait → intimate human focus with creamy bokeh (Amber spectacles).",
            },
          },
        ],
        activity: {
          type: "classify",
          title: "Match Camera Phrases to Visual Jobs",
          instruction: "Inspect these framing and photography cues and assign each phrase's role.",
          items: [
            { phrase: "street-level 35mm documentary", role: "camera", explain: "Sets Camera height, focal length, and candid visual framing." },
            { phrase: "Marrakech souk lane", role: "setting", explain: "Establishes the architectural Place and cultural backdrop." },
            { phrase: "hanging lanterns and spice sacks", role: "detail", explain: "Concrete foreground Details that create depth and scale." },
            { phrase: "warm dusk glow", role: "light", explain: "Sets Light & weather—mixing twilight sky with warm lantern light." },
          ],
        },
      },
      {
        slug: "lighting-as-storytelling",
        title: "Directing light: time of day, direction, and motivation",
        summary: "Light is 70% of what makes an image look cinematic instead of flat. Learn to name light sources, direction, and contrast.",
        minutes: 9,
        plateId: "seed_portrait_freckles_auburn",
        sources: ["google-imagen-guide", "midjourney-basics", "openai-image-gen"],
        keyTakeaways: [
          "Great lighting prompts specify three things: Quality (soft vs. hard), Direction (side, back, rim, overhead), and Motivation (what real object emits the light).",
          "Warm-vs-cool contrast (warm indoor lamps against cool blue dusk) creates instant cinematic separation.",
          "'Soft overcast' and 'north-facing window light' beat generic 'cinematic lighting' for believable realism.",
        ],
        sections: [
          {
            heading: "Motivated light beats 'cinematic lighting'",
            body: [
              "Writing 'cinematic lighting' is shorthand that often triggers predictable neon-teal-and-orange drama. Instead, name the physical source of the light—what cinematographers call motivated lighting: 'warm reading lamps between tall bookshelves', 'cool overcast daylight through a tall studio window', 'golden sun shaft breaking through storm clouds'.",
              "When the model knows *where* light comes from, shadows, skin reflections, and highlights all align coherently across the entire frame.",
            ],
            bullets: [
              "Golden hour — Low, warm directional sun, long soft shadows, rich amber highlights.",
              "Blue hour / dusk — Deep twilight cobalt sky that makes warm windows, lanterns, and headlights pop.",
              "Soft overcast — Giant natural softbox; zero harsh shadows, subtle true-to-life colors (ideal for portraits and nature).",
              "Chiaroscuro / hard side light — Deep shadows and carved highlights for moody drama.",
              "Backlight / rim light — Bright glowing outline around hair, dust, fog, or silhouettes.",
            ],
          },
          {
            heading: "Using light to separate subject from background",
            body: [
              "Look at the Freckles Soft Light portrait above: soft diffused light wraps gently across the face without blown-out highlights, preserving natural skin tone and subtle hair sheen. Whenever your subject blends into the background, add a subtle rim light or place a brighter/darker light zone behind them.",
            ],
          },
        ],
        activity: {
          type: "upgrade",
          title: "Lighting Lab: Transform Flat Daylight into Cinema",
          basePrompt: "A wooden workshop with a potter shaping clay",
          steps: [
            {
              label: "Name the motivated light source",
              role: "light",
              phrase: "directional late-afternoon sunlight streaming through a tall dusty workshop window",
              explain: "Replaces flat even illumination with a clear physical beam and direction.",
            },
            {
              label: "Add shadow & air interplay",
              role: "detail",
              phrase: "floating clay dust motes caught in the sunbeam, deep warm shadows in the back shelves",
              explain: "Makes the light beam visibly tangible and creates foreground-to-background separation.",
            },
            {
              label: "Lock photographic exposure & lens",
              role: "camera",
              phrase: "50mm natural-light editorial photograph, gentle highlight rolloff",
              explain: "Prevents harsh clipped whites and anchors realistic camera response.",
            },
          ],
        },
      },
      {
        slug: "atmosphere-and-weather",
        title: "Fog, rain, reflections, and air that create depth",
        summary: "Flat images lack air between foreground and background. Weather and reflective surfaces add instant 3D dimensionality.",
        minutes: 8,
        plateId: "seed_cyberpunk_q_bio_market",
        sources: ["google-imagen-guide", "midjourney-basics", "google-veo-guide"],
        keyTakeaways: [
          "Aerial perspective (mist, haze, falling rain, rising steam) separates foreground, midground, and background planes.",
          "Wet surfaces (rain-slicked asphalt, calm harbor water, glossy stone) double your light sources through reflections.",
          "Weather should reinforce the story—not obscure your subject unless mystery is the point.",
        ],
        sections: [
          {
            heading: "Painting the air between objects",
            body: [
              "In photography and landscape painting, depth comes from aerial perspective: distant objects grow slightly lower in contrast and cooler in tone because of the air, humidity, or mist between them and the lens.",
              "Adding a single atmospheric cue—'morning lake mist', 'light drizzle', 'rising food-stall steam', 'distant heat shimmer'—immediately pushes background hills or buildings backward while snapping your foreground subject forward.",
            ],
          },
          {
            heading: "Reflections as free secondary light",
            body: [
              "Examine PromptShare's night street and cyberpunk plates (like Bio-Lamp Market and Tokyo Crosswalk): adding 'wet asphalt reflections' or 'rain-beaded glass' transforms empty dark floors and windows into colorful mirrors that tie the whole color palette together.",
            ],
            callout: {
              type: "tip",
              text: "Try pairing any dusk or night scene with one reflective surface ('wet cobblestones', 'calm dark water', 'rain-streaked train window')—it reliably doubles visual richness.",
            },
          },
        ],
        activity: {
          type: "fix",
          title: "Diagnose Flat Depth in a Night Street Scene",
          prompt: "Your night alley image looks like a flat black wall with floating bright signs and a dull grey road. Which single atmospheric addition adds the most 3D depth?",
          options: [
            {
              text: "Add 'light rain mist catching lantern glow in the air and wet asphalt mirroring the signs in stretched reflections'.",
              correct: true,
              explain: "Correct! Mist creates layered distance down the alley, and wet pavement pulls the colorful sign light down into the dark foreground.",
            },
            {
              text: "Add 'bright studio flash from the camera' to light up the whole alley evenly.",
              correct: false,
              explain: "Direct camera flash flattens depth and kills night atmosphere.",
            },
            {
              text: "Add 'very deep 3D depth effect' to the end of the prompt.",
              correct: false,
              explain: "Abstract labels like '3D depth effect' rarely work as well as real physical cues like mist, rim light, and wet reflections.",
            },
          ],
        },
      },
      {
        slug: "mediums-and-art-direction",
        title: "Beyond photorealism: comic, anime, painting, and tactile craft",
        summary: "Direct non-photorealistic art by naming physical materials, line weight, color palette, and era—not living artists.",
        minutes: 9,
        plateId: "seed_comic_q_rooftop_courier",
        sources: ["midjourney-basics", "google-imagen-guide", "openai-image-gen"],
        keyTakeaways: [
          "Put the artistic medium at the very start of the prompt so the model doesn't default to photography.",
          "Describe physical art properties: line weight, paper texture, brushwork, shading method (cel-shading, cross-hatching, halftone dots), and a 2–3 color palette.",
          "Never mix conflicting medium signals ('photoreal oil painting anime 3D render') unless you intentionally want a bizarre hybrid.",
        ],
        sections: [
          {
            heading: "Lead with the physical medium",
            body: [
              "When you want illustration, animation, or fine art, open with the medium in the first five words—just as Rooftop Courier Leap opens with 'comic book splash panel'. If you describe a scene first and tack 'watercolor' onto the very end, the model often renders a photograph with a weak watercolor filter slapped over it.",
            ],
            bullets: [
              "Graphic & Comic: 'bold ink linework, dramatic heavy black shadows, subtle halftone paper grain, limited purple and sunset-orange palette'.",
              "Traditional Painting: 'thick impasto oil brushwork on textured linen canvas, visible palette-knife edges, muted earth tones'.",
              "Anime & Animation: 'hand-painted cel animation background, soft gouache clouds, crisp character linework, warm twilight lighting'.",
              "Tactile / Craft: 'stop-motion felt and clay miniature, visible wool fibers, shallow tilt-shift macro lens'.",
            ],
          },
          {
            heading: "Locking a disciplined color palette",
            body: [
              "Amateurs let the model choose every color randomly, producing rainbow chaos. Art directors name a tight 2-to-3 color scheme: 'muted slate blue and rust ochre with small amber lantern accents'. Notice how coherent color direction immediately makes illustrated plates feel like frames from a real graphic novel or feature film.",
            ],
          },
        ],
        activity: {
          type: "upgrade",
          title: "Style Translation: Turn a Plain Subject into a Graphic Novel Panel",
          basePrompt: "A courier jumping between city rooftops at sunset",
          steps: [
            {
              label: "Lead with bold physical medium",
              role: "style",
              phrase: "Dynamic comic book splash panel, heavy black ink linework and subtle halftone grain",
              explain: "Commits the entire image to authentic printed-comic craft from token one.",
            },
            {
              label: "Specify original silhouette & action",
              role: "subject",
              phrase: "an original masked courier in a wind-whipped patchwork trench coat leaping mid-air between rooftop water towers",
              explain: "Gives unmistakable kinetic silhouette and original costume detail.",
            },
            {
              label: "Lock a 2-tone palette & backlight",
              role: "light",
              phrase: "deep violet shadows against burnt-amber sunset sky backlight",
              explain: "Creates striking figure-ground readability with cohesive art direction.",
            },
            {
              label: "Add dynamic comic camera angle",
              role: "camera",
              phrase: "dramatic low-angle diagonal tilt looking up past city rooflines",
              explain: "Amplifies height and momentum.",
            },
          ],
        },
      },
      {
        slug: "portraits-hands-and-text",
        title: "Mastering the hardest image subjects: faces, hands, and text",
        summary: "Concrete techniques to get natural human expressions, believable hands, and crisp spelled-out typography.",
        minutes: 10,
        plateId: "seed_portraits_q_amber_spectacles",
        sources: ["openai-image-gen", "google-imagen-guide", "google-gemini-image", "midjourney-basics"],
        keyTakeaways: [
          "Direct gaze, micro-expression, and age/features naturally ('woman in her sixties with silver braids, calm focus') instead of generic 'stunning person'.",
          "Give hands a clear, simple physical job ('holding a ceramic mug with both hands') rather than vague waving or complex interlocking fingers.",
          "For legible text, keep strings short (1–5 words), enclose exact words in quotation marks, and specify where and how the lettering is printed.",
        ],
        sections: [
          {
            heading: "Natural portraits without uncanny valley",
            body: [
              "Models trained on glossy beauty photography default to symmetrical twenty-something fashion models staring straight into the camera. To get human authenticity, specify age range, natural imperfections, and an active gaze direction ('looking slightly off-camera toward the window', 'glancing down at the workbench').",
              "Also keep crowd sizes realistic: if a scene has distant people, add 'soft background passerby motion' or 'no readable faces' so the model doesn't try—and fail—to draw 40 tiny crisp faces.",
            ],
          },
          {
            heading: "Solving hands and physical interaction",
            body: [
              "Hands fail when prompts leave them ambiguous or ask for awkward geometry (playing intricate chords while holding two objects). Give hands clear, common poses anchored to a simple prop: 'resting hands on a wooden table', 'holding a clear umbrella handle', 'fingers shaping clay on a wheel'.",
            ],
          },
          {
            heading: "Rendering legible typography cleanly",
            body: [
              "Modern models (GPT Image, Google Imagen/Gemini, Grok Imagine 2.0, Midjourney V8.2) can render clean English text when prompted methodically:",
            ],
            bullets: [
              "Put the exact wording in quotes: a hand-painted wooden café sign reading \"OPEN DAILY\".",
              "Keep it short—1 to 5 words render reliably; paragraphs still degrade.",
              "Specify the physical typography material ('embossed gold serif lettering on navy linen', 'weathered neon tube sign', 'chalkboard hand lettering').",
              "If you DON'T want text on books, storefronts, or posters, explicitly add 'no text, no readable signs' as a guardrail.",
            ],
          },
        ],
        activity: {
          type: "fix",
          title: "Troubleshoot Garbled Sign Text",
          prompt: "You prompted 'a cozy bakery storefront with a sign showing the shop name, menu items, hours, and phone number' and got illegible alien gibberish. How do you fix it?",
          options: [
            {
              text: "Quote one short sign string and specify its lettering style: 'a painted green wooden storefront sign reading \"HEARTH BAKERY\" in clean cream serif letters, no other text'.",
              correct: true,
              explain: "Exact! Quoting 1–3 words, naming the physical sign medium, and suppressing extra miniature text gives crisp, reliable typography.",
            },
            {
              text: "Add 'perfect English spelling, zero typos, ultra sharp font' without specifying what the sign says.",
              correct: false,
              explain: "If you don't tell the model the exact quoted words, it still has to invent fake text.",
            },
            {
              text: "Type out a full 40-word menu with 12 prices inside the prompt.",
              correct: false,
              explain: "Long dense blocks of small text still break down in image generators; keep rendered copy short and add fine body text in a design tool afterward.",
            },
          ],
        },
      },
    ],
  },

  /* ===================================================================== */
  /* COURSE 4: AI VIDEO PROMPTING & MOTION DIRECTION                       */
  /* ===================================================================== */
  {
    slug: "video-prompting-fundamentals",
    stage: 4,
    level: "intermediate",
    levelLabel: "Intermediate",
    roleAccent: "motion",
    title: "AI Video Prompting & Motion Direction",
    tagline: "Direct time, camera movement, physics, and sound like a film director.",
    description:
      "Video prompting is a distinct craft from still imagery. Synthesizing Google's Veo Prompt Guide, Runway's Gen-3/Gen-4 guides, xAI's Grok Imagine Video docs, and real PromptShare video plates, this course teaches you how to turn static ideas into smooth, physically believable cinema.",
    outcomes: [
      "Structure every 5–10 second clip around one continuous shot and one clear physical beat.",
      "Direct purposeful camera moves (dolly, tracking, crane, orbit, locked-off) without motion conflicts.",
      "Layer primary subject action with subtle environmental motion that sells realism.",
      "Control pacing, physical plausibility, and native ambient/dialogue audio cues.",
    ],
    modules: [
      {
        slug: "thinking-in-shots-not-scripts",
        title: "One shot, one clear beat: the golden rule of AI video",
        summary: "Why directors think in 5-to-8-second camera shots—and the 4-part formula that keeps clips coherent from first frame to last.",
        minutes: 9,
        plateId: "seed_video_portraits_potter_window",
        sources: ["google-veo-guide", "runway-prompting", "xai-docs", "google-gemini-video"],
        keyTakeaways: [
          "Every video generation is a single continuous camera shot lasting ~5–10 seconds, not a multi-cut scene.",
          "Use the 4-part Video Shot Formula: [Camera Move & Framing] + [Subject & Action] + [Place & Light] + [Secondary Motion / Pacing].",
          "Describe a clean beginning state and one smooth evolution ('looks up from the wheel and smiles faintly').",
        ],
        sections: [
          {
            heading: "The 4-part video shot formula",
            body: [
              "Across Google's Veo prompt guide and Runway's official prompting framework, the cleanest video prompts share one simple anatomy: Camera movement + Subject action + Setting & light + Environmental physics.",
              "Study the Potter by the Window plate above (Grok Imagine Video 1.5). It never tries to show the potter mixing clay, throwing a vase, firing a kiln, and selling it. Instead, it commits to ONE quiet cinematic beat: a gentle slow push-in as a woman in her sixties looks up from her wheel toward soft window light.",
            ],
            callout: {
              type: "example",
              text: "[Camera] Gentle cinematic slow push-in\n[Subject + Action] on a woman in her sixties with silver braids, she looks up from shaping wet clay on a wheel\n[Place + Light] beside a sunlit workshop window\n[Secondary Motion] fine dust motes drifting slowly through the sunbeam.",
            },
          },
          {
            heading: "Start state → motion → settle",
            body: [
              "Because video models predict continuous trajectories, giving a clear visual anchor for where the subject starts and what single motion unfolds across the clip prevents sudden jumps. Avoid vague time-skip verbs ('suddenly transforms', 'later that night', 'cuts to').",
            ],
          },
        ],
        activity: {
          type: "classify",
          title: "Dissect a Real PromptShare Video Shot",
          instruction: "Classify each phrase from a cinematic video shot into its functional role.",
          items: [
            { phrase: "Slow crane down from tall shelves", role: "camera", explain: "Defines the continuous Camera movement path across the shot." },
            { phrase: "a reader on a rolling ladder turns a page", role: "motion", explain: "The primary Subject Action / Motion unfolding during the clip." },
            { phrase: "quiet wooden library", role: "setting", explain: "Grounds the architectural Place and acoustic mood." },
            { phrase: "warm brass reading lamps", role: "light", explain: "Provides motivated warm practical Lighting against dark shelves." },
            { phrase: "dust motes floating in golden beams", role: "detail", explain: "Subtle secondary atmospheric Detail that makes the slow camera glide feel three-dimensional." },
          ],
        },
      },
      {
        slug: "camera-movement-language",
        title: "Directing the camera: dolly, tracking, crane, orbit, and locked-off",
        summary: "Learn real cinematography camera moves—and why combining two conflicting moves ruins clips.",
        minutes: 10,
        plateId: "seed_video_portraits_violinist_backstage",
        sources: ["google-veo-guide", "runway-prompting", "xai-docs"],
        keyTakeaways: [
          "Specify ONE clear camera trajectory per clip ('slow dolly push-in', 'lateral tracking shot', 'slow descending aerial', 'locked-off tripod').",
          "A locked-off static camera is often the strongest choice when the subject or weather provides rich internal movement.",
          "Include speed modifiers ('gentle', 'slow', 'steady')—without them, video models often whip the camera too fast and blur details.",
        ],
        sections: [
          {
            heading: "The 7 camera moves every video pro uses",
            body: [
              "Video models were trained on film clips annotated with standard cinematography terminology. Using exact camera terms gives dramatically smoother motion than saying 'camera moves around nicely':",
            ],
            bullets: [
              "Locked-off / static tripod — Camera stays completely still; ideal for portraits, rain, firelight, and calm contemplation.",
              "Slow push-in (dolly in) — Camera glides forward toward the subject; builds intimacy or tension.",
              "Slow pull-back (dolly out) — Camera retreats to reveal the wider world around a subject.",
              "Lateral tracking / trucking — Camera moves sideways parallel to a walking subject, train, or street.",
              "Crane up / crane down — Vertical sweep from high shelves down to a person (see Reader on the Library Ladder) or rising over a skyline.",
              "Orbit / arc — Camera circles smoothly around a focal subject (see Violinist Backstage: 'over-the-shoulder shot that slowly circles to the front').",
              "Handheld documentary — Subtle organic micro-shake for grounded street realism.",
            ],
          },
          {
            heading: "Never mix contradictory camera instructions",
            body: [
              "One of the most frequent video prompting bugs is asking for two incompatible moves ('locked-off tripod static shot with sweeping aerial drone orbit'). When you give conflicting motion vectors, the video warps or jitters. Pick ONE camera verb and qualify its speed ('slow', 'gentle', 'steady').",
            ],
          },
        ],
        activity: {
          type: "builder",
          title: "Interactive Video Director's Slate",
          instruction: "Assemble a conflict-free cinematic video prompt by choosing Framing, Camera Move, Subject Action, Lighting, and Pacing.",
          slots: [
            {
              label: "Shot Scale",
              role: "camera",
              options: ["Wide establishing shot", "Medium eye-level shot", "Top-down macro view", "Low-angle portrait"],
            },
            {
              label: "Camera Movement",
              role: "motion",
              options: ["locked-off static frame", "gentle slow push-in", "smooth lateral tracking shot", "slow 90-degree orbit"],
            },
            {
              label: "Subject & Primary Beat",
              role: "subject",
              options: [
                "a fisherwoman steadies an oar in a wooden skiff",
                "a tea master pours steaming matcha into a ceramic bowl",
                "mechanical chrome koi glide silently under dark water",
                "a traveler gazes out a night commuter train window",
              ],
            },
            {
              label: "Light & Atmosphere",
              role: "light",
              options: [
                "soft morning lake mist at dawn",
                "warm paper-lantern indoor light",
                "cool blue hour city neon reflections",
                "golden-hour low sun backlight",
              ],
            },
          ],
        },
      },
      {
        slug: "subject-and-environmental-motion",
        title: "Primary vs. secondary motion: making frames feel alive",
        summary: "Why tiny physical movements—wind in a scarf, steam rising, ripples on water—sell realism better than frantic action.",
        minutes: 9,
        plateId: "seed_video_portraits_desert_wind_scarf",
        sources: ["google-veo-guide", "runway-prompting", "xai-docs"],
        keyTakeaways: [
          "Separate Primary Motion (what the main subject does) from Secondary Motion (wind, cloth, hair, water, rain, steam, light flicker).",
          "Restrained primary motion + rich secondary motion delivers the highest visual fidelity and lowest morphing risk.",
          "Anchor secondary motion to a real cause ('desert wind lifting a linen scarf', 'raindrops rippling across a clear umbrella').",
        ],
        sections: [
          {
            heading: "Why subtle motion looks more cinematic than chaos",
            body: [
              "Newcomers often prompt explosive stunts—martial arts fights, juggling, fast parkour—and get rubbery limbs and flickering artifacts. Experienced AI video directors know a cinematography secret: controlled primary motion paired with lush environmental secondary motion looks indistinguishable from real cinema.",
              "Look at PromptShare's Scarf in the Desert Wind and Under a Clear Umbrella plates. In both clips, the human subject stays composed while wind, sand grains, or falling raindrops carry continuous, natural physics across the frame.",
            ],
            bullets: [
              "Cloth & hair: 'linen scarf fluttering steadily in desert wind', 'stray hairs lifting gently in harbor breeze'.",
              "Water & weather: 'raindrops sliding down clear umbrella plastic', 'gentle ripples widening across dark harbor water'.",
              "Air & light: 'steam curling upward from a fresh cup of tea', 'passing city lights gliding across train window glass'.",
            ],
          },
          {
            heading: "Giving motion a clear direction",
            body: [
              "Adding directional cues ('drifting left to right', 'rising gently', 'rippling outward') helps space-time attention stay locked to one coherent vector instead of oscillating back and forth.",
            ],
          },
        ],
        activity: {
          type: "upgrade",
          title: "Layer Primary & Secondary Motion",
          basePrompt: "A woman standing in the desert at sunset",
          steps: [
            {
              label: "Set low-angle framing & slow-motion speed",
              role: "camera",
              phrase: "Low-angle slow-motion portrait",
              explain: "Gives heroic composition and tells the video model to render graceful fluid timing.",
            },
            {
              label: "Add restrained primary subject motion",
              role: "subject",
              phrase: "a woman in her twenties slowly turns her face toward the horizon",
              explain: "One smooth, physically simple human action minimizes facial distortion.",
            },
            {
              label: "Layer vivid secondary wind physics",
              role: "motion",
              phrase: "her crimson woven scarf ripples steadily across frame in the warm wind, fine sand grains skimming dune crests",
              explain: "Continuous cloth and particle motion sells high-budget cinema realism.",
            },
            {
              label: "Motivate warm golden backlight",
              role: "light",
              phrase: "golden-hour sun backlighting the translucent fabric edge",
              explain: "Rim light makes the moving fabric and airborne sand glow.",
            },
          ],
        },
      },
      {
        slug: "pacing-physics-and-time",
        title: "Controlling speed, slow motion, and physical plausibility",
        summary: "How temporal cues ('slow motion', 'unhurried', 'steady pace') prevent jitter, unnatural acceleration, and broken gravity.",
        minutes: 8,
        plateId: "seed_video_portraits_rain_umbrella_top",
        sources: ["google-veo-guide", "runway-prompting", "xai-docs", "dit"],
        keyTakeaways: [
          "Explicitly pace the clip ('unhurried', 'slow-motion 120fps feel', 'steady calm rhythm') so the model doesn't rush movement.",
          "Anchor objects to real physical weight and contact ('boots pressing into wet snow', 'heavy wooden oars displacing water').",
          "Avoid asking for physics-breaking rapid collisions or instant transformations unless you want surreal morphing.",
        ],
        sections: [
          {
            heading: "Why pacing words stabilize video",
            body: [
              "Many video models default to slightly hurried motion to 'prove' something is happening within 5 seconds. Adding deliberate pacing language—'slow, unhurried', 'gentle drift', 'smooth slow-motion'—gives each frame smaller inter-frame displacement, which directly reduces blur, flicker, and warping.",
            ],
            callout: {
              type: "insight",
              text: "Notice how PromptShare's cleanest video plates—Potter by the Window, Fisherwoman in the Morning Mist, Ice Station on Europa—almost all open with 'Gentle cinematic slow...' or 'Slow wide push...'. Calm pacing is a cheat code for visual sharpness.",
            },
          },
          {
            heading: "Selling gravity, mass, and contact",
            body: [
              "When AI video looks fake, it's usually because objects feel weightless—feet skate across pavement or boats glide without ripples. Adding one contact cue ('water ripples trailing the wooden hull', 'chalk powder hanging then drifting downward', 'raindrops beading and rolling off clear plastic') tells the model to enforce real-world physical coupling.",
            ],
          },
        ],
        activity: {
          type: "fix",
          title: "Fix Unnatural Video Speed & Weightlessness",
          prompt: "Your clip of a wooden rowboat crossing a foggy morning lake looks rushed, and the boat seems to slide over the water like ice without disturbing the surface. What is the best prompt adjustment?",
          options: [
            {
              text: "Add explicit calm pacing and water-contact physics: 'Gentle slow drift beside a weathered wooden rowboat gliding across a misty lake at dawn, oars dipping steadily and leaving soft widening ripples across dark glassy water.'",
              correct: true,
              explain: "Yes! Slow pacing reduces abrupt motion, while naming oar contact and widening ripples anchors believable fluid physics.",
            },
            {
              text: "Add 'ultra realistic physics engine simulation' at the end of the prompt.",
              correct: false,
              explain: "Video generators respond to visible physical phenomena (ripples, wake, splash, spray), not software labels like 'physics engine'.",
            },
            {
              text: "Tell the camera to zoom in and out rapidly to distract from the water.",
              correct: false,
              explain: "Rapid camera motion introduces extra blur and instability rather than fixing surface contact.",
            },
          ],
        },
      },
      {
        slug: "audio-and-soundscape-cues",
        title: "Prompting sound, dialogue, and ambience in native-audio video",
        summary: "Modern video models like Veo and Grok Imagine Video can generate synchronized sound. Learn how to direct audio cleanly.",
        minutes: 9,
        plateId: "seed_video_cyberpunk_hologram_tea_ceremony",
        sources: ["google-veo-guide", "google-gemini-video", "xai-docs"],
        keyTakeaways: [
          "Design video audio in 3 clean layers: Ambient Bed (room/weather tone), Specific Foley (key physical sound), and Optional Short Dialogue.",
          "Keep spoken dialogue concise (under ~12–15 words per 6-second clip) so lip sync and cadence stay natural.",
          "Explicitly specify 'no background music' when you want crisp diegetic sound realism.",
        ],
        sections: [
          {
            heading: "The 3-layer soundscape formula",
            body: [
              "Just as visual clutter wrecks an image, audio clutter wrecks a video clip. Google's Veo video prompting guide recommends describing sound with the same concrete discipline as visuals—naming the exact acoustic space and physical sounds visible on screen:",
            ],
            bullets: [
              "Ambient bed — Quiet background texture: 'soft steady rain on glass', 'distant harbor foghorn and lapping water', 'quiet tatami room ambience'.",
              "Diegetic Foley — Sounds tied to visible actions: 'gentle bamboo whisk tapping ceramic bowl', 'soft footsteps on wet cobblestones', 'distant train rumble'.",
              "Spoken dialogue (optional) — Put exact short words in quotes and describe vocal tone: 'She speaks softly: \"Wait until the fog clears.\"'",
            ],
            callout: {
              type: "warning",
              text: "Unless you actually want a movie trailer soundtrack, add 'no background music' or 'natural diegetic sound only'—many native-audio models otherwise inject generic synth swells.",
            },
          },
          {
            heading: "Matching acoustic mood to visual style",
            body: [
              "Study the Tea Ceremony with a Hologram plate above: pairing minimalist quiet visuals with subtle ceramic clinks, soft pouring water, and a faint warm electronic hum sells futuristic serenity far better than loud sci-fi sound effects.",
            ],
          },
        ],
        activity: {
          type: "fix",
          title: "Fix Cluttered AI Video Audio",
          prompt: "Your 6-second native-audio video of a quiet bookstore aisle came out with booming orchestral trailer music and garbled overlapping voices. How should you refine the audio section of the prompt?",
          options: [
            {
              text: "Specify clean diegetic layers + music guardrail: 'Audio: quiet bookstore room tone, soft turning of paper pages, gentle rain against front glass, hushed distant footsteps, no background music.'",
              correct: true,
              explain: "Perfect. Naming the room tone, specific visible Foley sounds, and 'no background music' produces immersive, grounded audio.",
            },
            {
              text: "Write 'add amazing cinematic movie sound effects and epic audio'.",
              correct: false,
              explain: "'Epic' and 'cinematic movie sound' are exactly what trigger unwanted trailer booms and generic scores.",
            },
            {
              text: "Include a 50-word monologue for a background shopper to read during the 6-second clip.",
              correct: false,
              explain: "50 words cannot fit naturally into 6 seconds and causes rushed, garbled speech synthesis.",
            },
          ],
        },
      },
    ],
  },
];
