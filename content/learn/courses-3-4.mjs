/**
 * Deep-Dive Courses 3 & 4 (Intermediate)
 *   Stage 3: Composition, Photography, Lighting & Visual Direction
 *   Stage 4: AI Video Prompting & Motion Direction
 */

export const courses34 = [
  /* ===================================================================== */
  /* STAGE 3: COMPOSITION, PHOTOGRAPHY, LIGHTING & VISUAL DIRECTION        */
  /* ===================================================================== */
  {
    slug: "photography-lighting-style",
    stage: 3,
    level: "intermediate",
    levelLabel: "Intermediate",
    roleAccent: "light",
    title: "Composition, Photography, Lighting & Style",
    tagline: "Direct composition, optics, motivated light, color, and physical art mediums.",
    description:
      "Generative models learned visual grammar from millions of real photographs, cinema frames, and fine-art books. Compiled from Google's Vertex AI Imagen guide, Midjourney documentation, OpenAI's image guide, and real PromptShare plates, this course teaches the cinematography and art-direction vocabulary that separates amateur renders from gallery-grade frames.",
    outcomes: [
      "Compose intentional frames using rule of thirds, leading lines, negative space, and foreground/background depth.",
      "Select exact shot scales, camera angles, and lens focal lengths (14mm to 200mm) for emotional impact.",
      "Direct motivated light sources, time-of-day color contrast, and disciplined 2–3 color palettes.",
      "Command non-photorealistic art mediums and solve the hardest subjects: faces, hands, and legible text.",
    ],
    modules: [
      {
        slug: "composition-and-visual-grammar",
        title: "Composition & visual grammar: framing, depth layers & negative space",
        summary: "Why some AI images feel instantly balanced and intentional while others feel cramped—mastering spatial arrangement.",
        minutes: 10,
        plateId: "seed_landscapes_q_red_mesa",
        sources: ["google-imagen-guide", "midjourney-basics", "openai-image-gen"],
        keyTakeaways: [
          "Without compositional direction, image models center your subject stiffly dead-middle every time.",
          "Explicitly cueing rule of thirds, off-center placement, leading lines, or negative space breaks boring symmetry.",
          "The 3-plane depth recipe (Foreground anchor → Midground subject → Background horizon) turns flat images into 3D windows.",
          "Figure-ground contrast (bright subject against dark backdrop, or dark silhouette against bright sky) ensures instant readability.",
        ],
        sections: [
          {
            heading: "Breaking the dead-center default",
            body: [
              "Generate ten unguided prompts ('a lone tree', 'a train', 'a portrait') and nine will place the hero dead center. Centering works beautifully for monumental architectural symmetry (like a cathedral aisle or throne hall), but for storytelling, landscapes, and editorial layouts, intentional composition transforms the entire mood.",
            ],
            table: {
              headers: ["Compositional Cue", "Visual Effect", "Prompt Phrasing Example"],
              rows: [
                ["Rule of thirds / off-center", "Dynamic tension, editorial balance, natural eye movement", "subject positioned in the right third looking left across open harbor"],
                ["Leading lines", "Pulls the viewer's eye straight to the hero subject", "wet tram rails and glowing shopfronts converging toward a lone figure"],
                ["Negative space", "Calm monumentality; leaves clean room for titles/posters", "minimalist solitary silhouette against expansive open pale-grey sky"],
                ["Foreground framing", "Voyeuristic depth and sense of 'being inside the scene'", "framed through weathered wooden doorway / out-of-focus pine branches in foreground"],
                ["Figure-ground contrast", "Instant silhouette clarity even at thumbnail size", "dark astronaut silhouette framed directly inside bright magenta nebula arch"],
              ],
            },
          },
          {
            heading: "The 3-plane depth stack",
            body: [
              "Great cinematography stacks three depth planes along the Z-axis: a Foreground element near the lens (arid desert scrub, rain-beaded window, passing ferry wake), a Midground hero (red rock mesa, commuter, illuminated mosque domes), and a Background horizon (storm clouds, distant mountain ridge, twilight sky). Naming just one element per plane gives the model unmistakable 3D spatial hierarchy.",
            ],
            callout: {
              type: "tip",
              text: "Thumbnail squint test: shrink your generated image mentally to phone-card size. If you can still read the main silhouette in 0.5 seconds, your figure-ground contrast succeeded.",
            },
          },
        ],
        activity: {
          type: "upgrade",
          title: "Composition Lab: Turn a Centered Snapshot into 3-Plane Cinema",
          basePrompt: "A train crossing a bridge in the mountains",
          steps: [
            {
              label: "Add foreground framing for depth",
              role: "detail",
              phrase: "framed past dark dew-covered pine boughs in the lower-left foreground",
              explain: "Immediately establishes a near plane that pushes the bridge backward into deep space.",
            },
            {
              label: "Use leading lines & off-center placement",
              role: "camera",
              phrase: "wide elevated three-quarter composition, curved stone viaduct arcing diagonally from lower right into the misty midground",
              explain: "Diagonal leading lines inject movement and break dull flat horizontal symmetry.",
            },
            {
              label: "Place the hero with warm-vs-cool contrast",
              role: "subject",
              phrase: "a dark vintage passenger train with warm amber lit windows crossing the stone arch",
              explain: "Warm lit windows pop immediately against cool slate mountain mist.",
            },
            {
              label: "Anchor distant atmospheric background",
              role: "light",
              phrase: "layered blue-grey alpine peaks fading into cool dawn mist behind",
              explain: "Completes the 3-plane stack with natural aerial perspective.",
            },
          ],
        },
      },
      {
        slug: "camera-angles-and-framing",
        title: "Shot scale, camera angles & lens focal length (14mm to 200mm)",
        summary: "Where you place the camera and which glass you put on it determines emotional intimacy, scale, and distortion.",
        minutes: 10,
        plateId: "seed_street_q_marrakech_souk",
        sources: ["google-imagen-guide", "midjourney-basics", "openai-image-gen"],
        keyTakeaways: [
          "Control optics through three levers: Shot Scale (distance), Camera Angle (elevation), and Focal Length (perspective compression).",
          "Wide lenses (14mm–28mm) exaggerate depth and grandeur; 35mm–50mm feels human and documentary; 85mm–200mm isolates subjects with creamy bokeh.",
          "Non-eye-level angles (low-angle, elevated overlook, top-down bird's-eye) immediately distinguish directed frames from phone snapshots.",
        ],
        sections: [
          {
            heading: "Focal length optical reference table",
            body: [
              "Because millions of training photographs carry lens EXIF captions, naming an actual focal length is one of the highest-precision levers in visual prompting:",
            ],
            table: {
              headers: ["Lens / Focal Length", "Perspective Behavior", "Best Visual Use Cases"],
              rows: [
                ["14mm–24mm Ultra-Wide", "Dramatic converging lines, vast sky/interiors, strong foreground exaggeration", "Cathedrals, sweeping cityscapes, towering cliffs, dramatic low-angle architecture"],
                ["35mm Documentary", "Natural wide context with authentic 'you are standing right here' feel", "Street photography (Marrakech souk, Tokyo crosswalk), environmental portraits, cafes"],
                ["50mm Standard", "Matches natural human field of view; zero distortion, honest restraint", "Quiet editorial scenes, workshops, tabletops, natural everyday moments"],
                ["85mm Portrait", "Flattering facial compression, soft background separation (bokeh)", "Editorial close-ups (Amber Spectacles, Freckles Soft Light), expressive character studies"],
                ["135mm–200mm Telephoto", "Flattens distance so distant mountains or moons loom huge behind the subject", "Layered mountain ridges, wildlife, compressed busy streets, dramatic silhouettes"],
                ["100mm Macro", "Razor-thin focus plane revealing invisible surface geometry", "Frost spiderwebs, water droplets, mechanical gears, eyes, botanical textures"],
              ],
            },
          },
          {
            heading: "Shot scale & vantage angle psychology",
            body: [
              "Combine focal length with vertical camera height to direct emotion: a low-angle shot looking up gives power and awe (great for leaping couriers, tall redwoods, or lighthouses); a high elevated overlook grants calm mastery and geographic clarity (Istanbul Bosphorus); a top-down bird's-eye angle transforms rain umbrellas, koi ponds, or crowded crosswalks into striking abstract geometry.",
            ],
          },
        ],
        activity: {
          type: "classify",
          title: "Dissect Optical & Framing Cues",
          instruction: "Assign each phrase from a Marrakech street brief to its exact prompt role.",
          items: [
            { phrase: "street-level 35mm documentary framing", role: "camera", explain: "Combines vertical camera height, focal length, and candid lens perspective." },
            { phrase: "Marrakech souk lane", role: "setting", explain: "Grounds the physical Place and architectural texture." },
            { phrase: "hanging pierced-brass lanterns and spice sacks", role: "detail", explain: "Foreground tactile Details creating layered depth." },
            { phrase: "warm amber lantern light against cool dusk sky", role: "light", explain: "Motivated two-tone Lighting contrast." },
          ],
        },
      },
      {
        slug: "lighting-and-color-direction",
        title: "Motivated lighting, time of day & disciplined color palettes",
        summary: "Light and color carry 70% of emotional weight. Replace generic 'cinematic lighting' with real physical sources and coherent palettes.",
        minutes: 11,
        plateId: "seed_portrait_freckles_auburn",
        sources: ["google-imagen-guide", "midjourney-basics", "openai-image-gen"],
        keyTakeaways: [
          "Specify light along three axes: Quality (soft vs. hard), Direction (side, back, top, rim), and Physical Source (window, lamp, overcast sky, low sun).",
          "Warm-vs-cool contrast (warm indoor tungsten lamps against cool blue-hour dusk) is the single most reliable recipe for dimensional separation.",
          "Naming a disciplined 2-to-3 color palette prevents 'rainbow clutter' and gives both photos and illustrations gallery-grade cohesion.",
        ],
        sections: [
          {
            heading: "Lighting setups every visual pro knows by heart",
            body: [
              "Instead of hoping 'cinematic lighting' produces what's in your head, direct the exact light physics:",
            ],
            table: {
              headers: ["Lighting Phrase", "Shadow & Contrast Character", "Emotional Mood & Best Fit"],
              rows: [
                ["Golden hour backlight", "Low warm amber sun, glowing rim edges, long soft shadows", "Nostalgic, heroic, glowing fabric/dust/hair (Scarf in Desert Wind)"],
                ["Blue hour / dusk", "Deep cobalt twilight sky + warm glowing practical lamps/windows", "Intimate, atmospheric cities & harbors (Istanbul Bosphorus, Marrakech)"],
                ["Soft overcast daylight", "Giant sky softbox; gentle wrap, zero harsh shadows, honest color", "Editorial portraits, nature macro, calm documentary realism"],
                ["North-facing window side light", "Directional soft falloff across one side of face/object into rich shadow", "Classic painterly portraits, workshops (Potter by the Window)"],
                ["Chiaroscuro / hard rim light", "Deep blacks with sharp carved highlight edges", "Dramatic noir, dance studios (Dancer in Chalk Cloud), sculpture"],
                ["Practical tungsten + neon bounce", "Multiple localized colored sources reflecting off wet floors/glass", "Night streets, cyberpunk markets, commuter train windows"],
              ],
            },
          },
          {
            heading: "Disciplined color palettes & color temperature",
            body: [
              "Watch how color grading works in cinema: almost every memorable frame restricts itself to one dominant neutral field (deep charcoal, warm parchment, slate blue, damp concrete) plus 1–2 deliberate color accents (burnt amber lanterns, muted terracotta, emerald aurora). Explicitly naming your palette—'muted slate-blue shadows with warm ochre and rust accents'—unifies clothing, architecture, and sky automatically.",
            ],
            evolution: [
              {
                tier: "Weak",
                prompt: "A portrait of a woman with freckles, nice lighting, colorful background",
                note: "Flat unmotivated light + 'colorful background' creates distracting multicolored clutter behind the face.",
              },
              {
                tier: "Better",
                prompt: "Editorial portrait of a young woman with natural freckles and auburn hair in soft daylight",
                note: "Locks soft diffused light and natural hair/skin harmony.",
              },
              {
                tier: "Expert",
                prompt: "Editorial 85mm magazine portrait of a young woman with natural freckles and soft auburn waves, gentle diffused north-facing window light wrapping across her cheek, muted sage-grey studio backdrop harmonizing with warm copper hair tones, subtle natural highlight rolloff.",
                note: "Motivated directional light + complementary muted backdrop palette keeps 100% of attention on eyes and natural skin texture.",
              },
            ],
          },
        ],
        activity: {
          type: "upgrade",
          title: "Lighting & Color Lab: Turn Flat Daylight into Motivated Cinema",
          basePrompt: "A potter working inside a wooden workshop",
          steps: [
            {
              label: "Add motivated directional light source",
              role: "light",
              phrase: "warm late-afternoon sunlight slanting through a tall dusty workshop window",
              explain: "Replaces flat even illumination with clear directional shadows and highlight modeling.",
            },
            {
              label: "Layer air & light interaction",
              role: "detail",
              phrase: "fine airborne clay dust glowing inside the angled sunbeam, cool shadowed shelves behind",
              explain: "Makes light physically visible in the air while deepening warm-vs-cool background separation.",
            },
            {
              label: "Lock earthy 2-tone palette & lens",
              role: "camera",
              phrase: "50mm natural-light editorial photograph, muted terracotta and weathered timber palette",
              explain: "Harmonizes clay, wood, and light temperature with authentic optical restraint.",
            },
          ],
        },
      },
      {
        slug: "atmosphere-mediums-and-craft",
        title: "Atmosphere, weather & non-photorealistic art direction",
        summary: "Use mist, rain, and wet reflections to sculpt 3D air—and command comics, painting, anime, and tactile craft by physical materials.",
        minutes: 11,
        plateId: "seed_comic_q_rooftop_courier",
        sources: ["midjourney-basics", "google-imagen-guide", "openai-image-gen"],
        keyTakeaways: [
          "Airborne weather (mist, haze, rain, steam, snow) creates aerial perspective that separates foreground from background.",
          "Wet surfaces (rain-slicked asphalt, calm water, beaded glass) double motivated lighting via reflections.",
          "For non-photorealistic art, put the physical medium FIRST and specify line weight, surface grain, shading technique, and palette.",
          "Never stack opposing mediums ('photoreal anime oil painting 3D render')—commit to one craft tradition.",
        ],
        sections: [
          {
            heading: "Sculpting the air with weather & reflections",
            body: [
              "Real outdoor spaces are never vacuum-clear. Humidity, distant haze, rising food-stall steam, light drizzle, or coastal spray soften distant contrast and cool far shadows—creating instant three-dimensional depth. Pair night or dusk atmosphere with one reflective surface ('wet cobblestones', 'rain-streaked glass', 'dark harbor water') and empty dark shadows come alive with stretched color reflections.",
            ],
          },
          {
            heading: "Physical craft vocabulary for illustration, comic & anime",
            body: [
              "When leaving photography behind, open the prompt within the first five words with the physical craft medium—just as PromptShare's Rooftop Courier Leap opens with 'comic book splash panel'. Then specify its real-world artistic mechanics:",
            ],
            table: {
              headers: ["Art Direction", "Physical Craft Cues Models Understand", "Common Pitfall to Avoid"],
              rows: [
                ["Comic / Graphic Novel", "bold hand-inked outlines, heavy black spot-shadows, subtle halftone print grain, limited 2-tone palette", "Adding 'photoreal' at the end (turns ink into glossy 3D plastic)"],
                ["Traditional Painting", "visible impasto oil brushwork on woven linen canvas, palette-knife texture, muted earth pigments", "Asking for 'digital art smooth finish' (erases real brush texture)"],
                ["Hand-Painted Anime", "traditional cel-shaded character linework, lush hand-painted gouache sky/clouds, warm twilight glow", "Generic 'anime girl 8k' (triggers over-saturated generic mobile-game art)"],
                ["Tactile Miniature / Craft", "stop-motion wool felt and hand-sculpted polymer clay diorama, visible fibers, macro tilt-shift lens", "Forgetting macro scale cues (loses the miniature handcrafted charm)"],
                ["Editorial Risograph / Print", "2-color risograph print on textured cream cotton paper, slight ink misregistration, stippled shading", "Requesting 8 bright colors (breaks authentic print simplicity)"],
              ],
            },
          },
        ],
        activity: {
          type: "write",
          title: "Live Prompt Coach: Direct a Non-Photorealistic Illustrated Scene",
          brief: "Write a cohesive non-photorealistic prompt (comic panel, gouache illustration, or cel anime) depicting a lantern-lit night street market in light rain. Lead with the physical medium, set camera framing, motivated light, wet reflections/detail, and a clean guardrail.",
          placeholder: "Example: Hand-painted cel animation wide street view of a quiet rain-slicked market lane...",
          targetRoles: ["style", "subject", "setting", "camera", "light", "detail", "guard"],
          reference: "Hand-painted gouache and ink graphic novel illustration, street-level wide view of a quiet rain-slicked night market lane, a hooded courier pausing beside steaming noodle stalls, warm amber paper-lantern glow reflecting across wet cobblestones in a restrained indigo and ochre palette, visible textured paper grain — no text, no watermarks.",
          referenceWhy: "Opens immediately with physical craft ('gouache and ink'), commits to one tight 2-tone palette, layers rain reflections for depth, and avoids any conflicting 'photoreal' words.",
        },
      },
      {
        slug: "portraits-hands-and-text",
        title: "Mastering the hardest image subjects: faces, hands, crowds & typography",
        summary: "Practical field recipes to eliminate uncanny faces, mangled hands, melted background crowds, and alien sign gibberish.",
        minutes: 10,
        plateId: "seed_portraits_q_amber_spectacles",
        sources: ["openai-image-gen", "google-imagen-guide", "google-gemini-image", "midjourney-basics", "bfl-flux-docs"],
        keyTakeaways: [
          "Describe real human age, authentic texture, and natural off-camera gaze to escape uncanny mannequin symmetry.",
          "Give hands simple, grounded physical jobs anchored to solid props ('hands resting on a ceramic mug', 'fingers shaping clay').",
          "Protect distant crowds with optical cues ('shallow depth of field, soft background passerby motion, no readable faces').",
          "For crisp text, quote exact short strings (1–5 words), name the physical lettering medium, and suppress unintended extra signs.",
        ],
        sections: [
          {
            heading: "Human authenticity: faces, gaze & crowds",
            body: [
              "Unprompted portraits collapse into one narrow stereotype: twenty-something symmetrical model staring blankly dead-center. Breaking that mold takes just three small specifics: realistic age ('in her sixties', 'late forties'), one grounded personal feature ('silver braids', 'amber tortoiseshell spectacles', 'weathered hands'), and an active gaze ('looking down at the ledger', 'glancing slightly off-camera toward the window').",
              "When photographing busy streets or cafés, never leave dozens of midground faces sharp—models waste capacity drawing tiny distorted eyes. Adding 'shallow depth of field, gentle motion blur on distant passersby, no readable faces' mimics authentic street photography and keeps focus razor-sharp on your hero.",
            ],
          },
          {
            heading: "Hands & legible typography playbook",
            body: [
              "Hands and text used to be AI's biggest tell; on modern models (GPT Image, Imagen, FLUX, Grok Imagine 2.0, Midjourney V8.2) both work cleanly when you follow clear physical rules:",
            ],
            table: {
              headers: ["Hard Subject", "Why It Fails", "Reliable Pro Fix"],
              rows: [
                ["Hands & fingers", "Ambiguous floating gestures or intertwined fingers between two people", "Anchor hands to one simple prop ('holding a ceramic cup with both hands', 'one hand resting on a wooden rail')."],
                ["Short signage / titles", "Unquoted vague descriptions ('a sign with the shop name')", "Quote 1–4 exact words + lettering material: painted green wooden sign reading \"HEARTH BAKERY\" in cream serif letters."],
                ["Long dense menus / body copy", "Small 40-word paragraphs still warp letterforms", "Generate clean negative space ('blank chalkboard', 'open sky third') and typeset body copy cleanly in Figma/Photoshop."],
                ["Unwanted garbled background text", "Books, storefronts, and posters spawn pseudo-letters automatically", "Add targeted guardrail: 'no readable text, no logos, no watermarks'."],
              ],
            },
          },
        ],
        activity: {
          type: "fix",
          title: "Fix Garbled Storefront Signage & Crowd Faces",
          prompt: "You prompted 'a busy historic bakery street with a detailed window menu listing 12 pastries and prices, sharp focus on all 30 shoppers'. The menu turned into gibberish and background shoppers have melted faces. What is the strongest fix?",
          options: [
            {
              text: "Quote ONE short storefront sign + name its material, and soften background crowds optically: 'Street-level 35mm photo of a historic bakery facade with a painted navy wood sign reading \"HEARTH BAKERY\" in clean gold serif letters, warm loaves glowing inside glass, shallow depth of field with soft passerby motion and no readable background faces, no other text.'",
              correct: true,
              explain: "Exact! Short quoted signage + physical lettering material + optical background blur solves both typography and crowd-face distortion in one clean pass.",
            },
            {
              text: "Type all 12 pastries, descriptions, and prices inside the prompt and add 'ultra sharp 8K focus front to back'.",
              correct: false,
              explain: "Dense small text still garbles, and front-to-back sharp focus forces the model to render dozens of tiny distorted background faces.",
            },
            {
              text: "Add 'perfect English spelling and realistic human faces' without changing the scene complexity.",
              correct: false,
              explain: "Meta-instructions like 'perfect spelling' don't tell the model what letters to draw or solve crowd resolution limits.",
            },
          ],
        },
      },
    ],
  },

  /* ===================================================================== */
  /* STAGE 4: AI VIDEO PROMPTING & MOTION DIRECTION                        */
  /* ===================================================================== */
  {
    slug: "video-prompting-fundamentals",
    stage: 4,
    level: "intermediate",
    levelLabel: "Intermediate",
    roleAccent: "motion",
    title: "AI Video Prompting & Motion Direction",
    tagline: "Direct camera paths, physical timing, focus pulls, and native sound like a filmmaker.",
    description:
      "Video prompting is cinematography over time. Synthesizing Google's Vertex AI Veo guide, Runway's Gen-3/Gen-4 prompting guides, xAI's Grok Imagine Video docs, and real 60fps PromptShare video plates, this course gives you complete mastery over single-shot structure, camera language, primary/secondary physics, rack focus, and native-audio soundscapes.",
    outcomes: [
      "Build every 5–10s clip around a clean single-shot, single-beat filmmaking formula.",
      "Command all 8 essential camera moves and speed qualifiers without conflicting trajectories.",
      "Combine restrained primary subject motion with rich directional secondary physics (wind, water, steam, rain).",
      "Direct physical weight, rack focus depth transitions, and 3-layer native-audio soundscapes cleanly.",
    ],
    modules: [
      {
        slug: "thinking-in-shots-not-scripts",
        title: "One shot, one beat: the 4-part AI video shot formula",
        summary: "Why filmmakers write camera shots instead of screenplays—and how to structure start state → smooth motion → settle.",
        minutes: 10,
        plateId: "seed_video_portraits_potter_window",
        sources: ["google-veo-guide", "runway-prompting", "xai-docs", "google-gemini-video"],
        keyTakeaways: [
          "Every video generation is ONE continuous 5–10 second camera shot, never a multi-cut scene.",
          "Use the 4-Part Video Formula: [Camera Move & Scale] + [Subject & Single Action] + [Place & Motivated Light] + [Secondary Motion & Pacing].",
          "Describe a grounded starting pose and one continuous physical evolution—avoid time-skip words like 'then suddenly' or 'cuts to'.",
        ],
        sections: [
          {
            heading: "Anatomy of a clean 6-second video shot",
            body: [
              "Across Google's Veo Prompt Guide and Runway's filmmaking documentation, successful AI clips share one disciplined blueprint: establish the camera trajectory first, anchor one subject performing one clear physical beat, place them inside motivated lighting, and layer subtle environmental motion.",
              "Inspect the Potter by the Window plate above (Grok Imagine Video 1.5). It never tries to narrate an entire afternoon of pottery. It commits to one calm, evocative beat: a gentle slow push-in as a silver-braided woman looks up from shaping wet clay toward soft window light.",
            ],
            evolution: [
              {
                tier: "Weak",
                prompt: "A potter makes a vase, puts it in a kiln, then opens a shop and sells it to a happy customer, cinematic video",
                note: "Compresses 4 separate scenes and hours of time into 6 seconds—guaranteeing chaotic morphing.",
              },
              {
                tier: "Better",
                prompt: "Slow push-in on an older woman shaping clay on a pottery wheel beside a sunny window",
                note: "Locks onto one continuous camera move and one single beat.",
              },
              {
                tier: "Expert",
                prompt: "Gentle cinematic slow push-in on a woman in her sixties with silver braids shaping wet terracotta clay on a spinning wheel beside a tall dusty workshop window; she pauses slightly and glances up toward the soft afternoon sunbeam as fine clay dust motes drift slowly through the air, natural quiet workshop ambience, no background music.",
                note: "Complete 4-part shot: smooth camera speed, restrained micro-action, motivated light, floating secondary particles, and grounded sound.",
              },
            ],
          },
          {
            heading: "Start state → continuous evolution",
            body: [
              "Think in continuous present-tense verbs ('glides', 'ripples', 'drifts', 'lifts', 'turns slowly'). Present participles tell space-time attention that motion unfolds steadily across every frame rather than snapping abruptly at second 3.",
            ],
          },
        ],
        activity: {
          type: "classify",
          title: "Dissect a PromptShare Cinematic Video Shot",
          instruction: "Classify each phrase from a library ladder video prompt into its functional role.",
          items: [
            { phrase: "Slow crane down from tall wooden shelves", role: "camera", explain: "Establishes ONE vertical Camera trajectory and gentle speed." },
            { phrase: "a reader on a rolling ladder turns a yellowed page", role: "motion", explain: "The single restrained Primary Motion beat unfolding during the shot." },
            { phrase: "quiet wood-paneled library", role: "setting", explain: "Anchors the architectural Place and acoustic space." },
            { phrase: "warm brass reading lamps", role: "light", explain: "Motivated warm practical Lighting against deep mahogany shadows." },
            { phrase: "fine dust motes drifting in amber beams", role: "detail", explain: "Secondary atmospheric Detail selling 3D parallax as the crane descends." },
          ],
        },
      },
      {
        slug: "camera-movement-language",
        title: "Directing the camera: all 8 cinema moves & speed control",
        summary: "Master exact cinematography movement terminology—and learn why pairing speed qualifiers prevents blurry whip-pans.",
        minutes: 11,
        plateId: "seed_video_portraits_violinist_backstage",
        sources: ["google-veo-guide", "runway-prompting", "xai-docs"],
        keyTakeaways: [
          "Use exact cinematography verbs (locked-off, dolly push-in, pull-back, lateral track, crane, pan, tilt, orbit)—never vague 'camera moves around'.",
          "Always qualify speed ('gentle', 'slow', 'steady', 'unhurried') to minimize motion blur and geometric distortion.",
          "Never combine two incompatible camera trajectories in one prompt.",
          "A locked-off static camera is often the highest-fidelity choice when weather, firelight, or cloth already animates the frame.",
        ],
        sections: [
          {
            heading: "The 8 essential AI video camera moves",
            body: [
              "Every modern video model understands real cinema camera verbs because film datasets are tagged with them. Keep this reference table handy:",
            ],
            table: {
              headers: ["Camera Move", "Physical Path", "Best Narrative Effect", "Example Phrasing"],
              rows: [
                ["Locked-off / Static", "Zero camera movement (tripod)", "Maximum sharpness, calm contemplation, lets weather/subject shine", "locked-off static overhead frame"],
                ["Slow Push-in (Dolly In)", "Camera glides smoothly forward", "Builds intimacy, focus, or quiet tension", "gentle cinematic slow push-in toward the subject"],
                ["Slow Pull-back (Dolly Out)", "Camera retreats backward", "Reveals wider scale, isolation, or surprise context", "slow steady pull-back revealing the vast misty valley"],
                ["Lateral Tracking / Truck", "Camera slides sideways parallel to subject", "Follows walking, cycling, trains, or layered parallax", "smooth eye-level lateral tracking shot beside the tram"],
                ["Crane Up / Crane Down", "Vertical lift or descent", "Connects grand architecture to a human moment (Library Ladder)", "slow crane down from tall shelves to the reader"],
                ["Orbit / Arc", "Camera circles around focal subject", "Heroic 3D reveal (Violinist Backstage)", "slow over-the-shoulder arc circling gently to the front"],
                ["Pan / Tilt", "Fixed tripod rotating left/right or up/down", "Surveying horizons or tall towers without moving base", "slow steady upward tilt along rain-slicked neon tower"],
                ["Subtle Handheld", "Organic gentle micro-breath", "Grounded documentary street realism", "subtle naturalistic handheld 35mm documentary camera"],
              ],
            },
          },
          {
            heading: "Avoiding the #1 camera bug: trajectory collision",
            body: [
              "Never write 'static locked-off camera with sweeping aerial orbit' or 'fast zoom in while pulling back'. Contradictory motion vectors tear the 3D scene apart, causing rubbery horizon warping. Choose ONE trajectory, ONE direction, and ONE calm speed modifier.",
            ],
          },
        ],
        activity: {
          type: "builder",
          title: "Interactive Video Director's Slate",
          instruction: "Build a conflict-free cinematic video prompt by choosing one coherent option per cinematography track.",
          slots: [
            {
              label: "Shot Scale",
              role: "camera",
              options: ["Wide establishing shot", "Medium eye-level shot", "Top-down macro view", "Low-angle portrait"],
            },
            {
              label: "Single Camera Trajectory",
              role: "motion",
              options: ["locked-off static frame", "gentle slow push-in", "smooth lateral tracking shot", "slow 90-degree arc orbit"],
            },
            {
              label: "Subject & Single Action Beat",
              role: "subject",
              options: [
                "a fisherwoman steadies a wooden oar in a misty skiff",
                "a tea master whisks steaming matcha inside a quiet tatami room",
                "mirror-chrome mechanical koi glide silently across dark stone water",
                "a commuter watches passing city reflections through a night train window",
              ],
            },
            {
              label: "Motivated Light & Air",
              role: "light",
              options: [
                "cool morning mist breaking at pale dawn",
                "warm amber paper-lantern glow against soft shadows",
                "deep blue-hour twilight with wet neon reflections",
                "golden-hour low sun backlighting drifting dust motes",
              ],
            },
          ],
        },
      },
      {
        slug: "subject-and-environmental-motion",
        title: "Primary vs. secondary motion: making shots breathe naturally",
        summary: "Why restrained human motion paired with rich environmental physics (wind, water, steam, rain) beats frantic action every time.",
        minutes: 10,
        plateId: "seed_video_portraits_desert_wind_scarf",
        sources: ["google-veo-guide", "runway-prompting", "xai-docs"],
        keyTakeaways: [
          "Primary Motion = what your hero does; Secondary Motion = how air, cloth, hair, water, rain, steam, or shadows react.",
          "Restrained primary motion keeps faces and hands rock-solid while rich secondary physics delivers unmistakable cinematic realism.",
          "Give secondary motion a clear physical cause and direction ('desert wind rippling a crimson scarf steadily left to right').",
        ],
        sections: [
          {
            heading: "The secret behind PromptShare's most lifelike video plates",
            body: [
              "Compare two video prompts: Prompt A asks for a complex kung-fu fight with spinning kicks; Prompt B (Scarf in the Desert Wind above) keeps a woman standing poised on a red dune as warm golden wind lifts her crimson scarf and sweeps fine sand grains across the ridge. Prompt A invites limb morphing and flicker; Prompt B looks like an A24 feature film shot on 65mm.",
              "Secondary motion works because wind, smoke, rain, ripples, and drifting shadows follow continuous fluid patterns that space-time transformers render extraordinarily well.",
            ],
            bullets: [
              "Fabric & hair: 'woven linen scarf rippling steadily in coastal wind', 'loose stray hairs lifting gently across her cheek'.",
              "Fluids & weather: 'raindrops beading and rolling down clear umbrella canopy', 'gentle wakes widening across glassy dark water'.",
              "Heat & particles: 'delicate steam curling upward from hot tea', 'sparks and chalk dust drifting slowly downward', 'passing headlights sweeping across train window glass'.",
            ],
          },
          {
            heading: "Locking motion direction",
            body: [
              "Without a directional cue, wind or waves sometimes slosh indecisively back and forth. Adding a subtle directional anchor ('drifting left to right', 'rising gently', 'rippling outward from the oar') aligns every moving particle along one coherent vector.",
            ],
          },
        ],
        activity: {
          type: "upgrade",
          title: "Motion Layering Lab: Add Living Physics to a Static Desert Frame",
          basePrompt: "A woman standing on a desert sand dune at sunset",
          steps: [
            {
              label: "Set low-angle framing & slow-motion timing",
              role: "camera",
              phrase: "Low-angle slow-motion portrait",
              explain: "Gives heroic composition and fluid high-frame-rate timing.",
            },
            {
              label: "Add restrained primary subject motion",
              role: "subject",
              phrase: "a woman in her twenties slowly turns her gaze toward the horizon",
              explain: "Simple, natural facial motion keeps likeness rock-solid.",
            },
            {
              label: "Layer directional secondary wind physics",
              role: "motion",
              phrase: "her crimson woven scarf ripples steadily left to right in the warm wind while fine sand grains skim across dune crests",
              explain: "Continuous directional cloth and sand physics makes every second feel alive.",
            },
            {
              label: "Motivate golden rim backlight",
              role: "light",
              phrase: "low golden-hour sun backlighting translucent fabric edges",
              explain: "Rim light makes the moving scarf and airborne sand particles glow vividly.",
            },
          ],
        },
      },
      {
        slug: "pacing-physics-and-rack-focus",
        title: "Pacing, physical contact, gravity & rack-focus depth transitions",
        summary: "Prevent weightless 'ice-skating' physics, stabilize fast action with slow-motion cues, and use optical rack focus to guide attention.",
        minutes: 10,
        plateId: "seed_video_portraits_rain_umbrella_top",
        sources: ["google-veo-guide", "runway-prompting", "xai-docs", "dit"],
        keyTakeaways: [
          "Calm speed qualifiers ('gentle', 'unhurried', 'slow-motion') shrink inter-frame displacement, yielding visibly sharper frames.",
          "Sell gravity and mass by naming observable surface interactions: splashes, ripples, footprints, fabric tension, condensation.",
          "Rack focus (shifting focus smoothly from a near object to a background subject) adds authentic cinema storytelling without destabilizing camera geometry.",
        ],
        sections: [
          {
            heading: "Eliminating weightless AI physics",
            body: [
              "Nothing breaks immersion faster than a boat gliding over mirror-flat water with zero wake, or boots walking across snow leaving no tracks. Video models don't run a rigid-body game physics engine—they render *visual evidence* of physics when you name the point of contact:",
            ],
            table: {
              headers: ["Weightless Glitches", "Observable Contact Cue That Fixes It"],
              rows: [
                ["Boat sliding like glass over water", "wooden hull parting dark water with soft widening V-shaped ripples and oar splashes"],
                ["Walking feet skating on pavement", "rain-soaked boots stepping steadily across glistening wet cobblestones, tiny puddle ripples"],
                ["Rain falling 'in front of' objects without hitting them", "raindrops pattering, beading, and streaming off a clear plastic umbrella canopy"],
                ["Chalk/smoke freezing unnaturally", "fine chalk cloud expanding outward on impact, then drifting softly downward in slow motion"],
              ],
            },
          },
          {
            heading: "Directing attention with rack focus",
            body: [
              "Instead of swinging the camera wildly to reveal a second subject, borrow a classic film-director technique: rack focus. Keep the camera locked-off or gliding slowly while shifting the focal plane from foreground to background: 'Starts in crisp focus on raindrops beading on a café window, then smoothly racks focus through the glass onto a quiet reader turning a page inside.' Because camera geometry stays calm, models execute rack focus with extraordinary elegance.",
            ],
          },
        ],
        activity: {
          type: "fix",
          title: "Fix Weightless Boat Physics & Rushed Speed",
          prompt: "Your 6-second clip of a wooden skiff crossing a foggy morning lake plays too frantically and the boat glides without disturbing the water. What is the strongest prompt rewrite?",
          options: [
            {
              text: "'Gentle slow drift beside a weathered wooden skiff gliding calmly across a misty lake at dawn; wooden oars dip steadily into glassy dark water, leaving soft widening ripples trailing behind the hull.'",
              correct: true,
              explain: "Spot on! Calm pacing stabilizes frame sharpness, while explicitly naming oar dips and trailing hull ripples locks believable water physics.",
            },
            {
              text: "Add 'realistic fluid simulation engine, 100% accurate Newton gravity' at the end.",
              correct: false,
              explain: "Video models respond to visible contact cues (ripples, splashes, wake), not engineering labels.",
            },
            {
              text: "Tell the camera to zoom in and out rapidly so viewers don't notice the flat water.",
              correct: false,
              explain: "Erratic zooming introduces blur and nausea without solving the missing water contact.",
            },
          ],
        },
      },
      {
        slug: "audio-and-soundscape-cues",
        title: "Native-audio video: directing ambience, Foley & dialogue cleanly",
        summary: "Modern video models like Veo and Grok Imagine Video generate synchronized audio. Learn the 3-layer sound formula.",
        minutes: 10,
        plateId: "seed_video_cyberpunk_hologram_tea_ceremony",
        sources: ["google-veo-guide", "google-gemini-video", "xai-docs"],
        keyTakeaways: [
          "Structure video audio in 3 deliberate layers: (1) Ambient Room/Weather Bed, (2) Visible Diegetic Foley, (3) Optional Short Spoken Dialogue.",
          "Keep spoken lines concise (~8–14 words max for a 6–8s clip) and describe vocal delivery ('speaks softly', 'calm low voice').",
          "Explicitly add 'no background music' whenever you want grounded acoustic realism instead of generic synth swells.",
        ],
        sections: [
          {
            heading: "The 3-layer soundscape formula",
            body: [
              "Google's official Veo prompting guide treats audio with the exact same discipline as camera and lighting. Never leave sound to chance when generating native-audio video—otherwise models default to generic cinematic trailer booms or muddy background chatter:",
            ],
            table: {
              headers: ["Audio Layer", "Purpose", "Clean Prompt Examples"],
              rows: [
                ["1. Ambient Bed", "Sets the physical acoustic space and quiet floor", "quiet tatami room tone; gentle steady rain pattering on glass; distant harbor foghorn"],
                ["2. Diegetic Foley", "Ties crisp sound directly to visible on-screen motion", "soft bamboo whisk tapping ceramic bowl; slow footsteps on wet gravel; turning yellowed pages"],
                ["3. Concise Dialogue (optional)", "Natural lip-synced speech without rushed cadence", "She speaks quietly without raising her eyes: \"Wait until the mist lifts.\""],
                ["4. Audio Guardrail", "Prevents unwanted music scores or crowd babble", "natural diegetic sound only, no background music, no narration"],
              ],
            },
          },
          {
            heading: "Syncing acoustic restraint with visual tone",
            body: [
              "Look at the Tea Ceremony with a Hologram plate above. Pairing minimalist tatami visuals with soft pouring tea, gentle ceramic clinks, and the faintest warm electrical hum sells quiet futuristic awe far more convincingly than loud laser sound effects.",
            ],
          },
        ],
        activity: {
          type: "write",
          title: "Live Prompt Coach: Direct a Complete Audio-Visual Video Shot",
          brief: "Write a complete 6-second native-audio video prompt for a quiet rain-soaked night train ride or harbor pier at dusk. Include Camera movement, Subject action, Place, motivated Light, secondary weather/motion Detail, AND clean diegetic audio with a 'no background music' guardrail.",
          placeholder: "Gentle locked-off eye-level shot through a rain-streaked night train window...",
          targetRoles: ["camera", "motion", "subject", "setting", "light", "detail", "guard"],
          mode: "video",
          reference: "Gentle locked-off eye-level shot through a rain-streaked commuter train window at night, a traveler in a charcoal wool coat gazes quietly outside as warm city lights glide slowly across dark glass, raindrops sliding down the pane; natural diegetic sound of steady rhythmic rail clatter and soft rain on glass, no background music.",
          referenceWhy: "One calm static camera, subtle passing-light secondary motion, tactile rain-on-glass detail, and crisp two-layer diegetic audio with zero trailer music.",
        },
      },
    ],
  },
];
