/**
 * Deep-Dive Courses 1 & 2 (Day 0 Novice -> Beginner)
 *   Stage 1: Day 0: Generative AI for Images & Video
 *   Stage 2: Prompt Anatomy: The 8-Role Framework
 */

export const courses12 = [
  /* ===================================================================== */
  /* STAGE 1: DAY 0 NOVICE FOUNDATIONS                                     */
  /* ===================================================================== */
  {
    slug: "ai-visual-foundations",
    stage: 1,
    level: "novice",
    levelLabel: "Novice",
    roleAccent: "detail",
    title: "Day 0: How Generative AI Makes Images & Video",
    tagline: "Zero prerequisites. Understand the engine from scratch before you steer it.",
    description:
      "Start here even if you have never written a single AI prompt. Compiled from MIT OpenCourseWare (6.S087 & 6.S191), MIT CSAIL's Flow Matching notes, Hugging Face's Diffusion Course, and official Google/OpenAI/xAI docs, this stage builds an intuitive mental model of how image and video models turn words into pixels—plus how to work safely and legally.",
    outcomes: [
      "Run your very first structured visual prompt and decode any PromptShare plate fluently.",
      "Explain how diffusion, latent space, and flow matching turn random noise into coherent scenes.",
      "Predict how text encoders weight word order, concreteness, and prompt length.",
      "Understand how space-time video models differ from still image models—and navigate copyright, C2PA, and SynthID.",
    ],
    modules: [
      {
        slug: "your-first-prompt",
        title: "Day 0: What a visual prompt is (and your first 5-minute test)",
        summary: "Never generated an AI image or video before? Start here to see how plain English becomes a finished frame—and how to read PromptShare like a textbook.",
        minutes: 8,
        plateId: "seed_cities_q_istanbul_bosphorus",
        sources: ["google-imagen-guide", "midjourney-basics", "anthropic-prompting", "openai-image-gen"],
        keyTakeaways: [
          "A visual prompt is not code and not a Google search query—it is a concise creative brief describing what a camera or painter would see.",
          "Think of yourself as an art director briefing a talented illustrator who cannot read your mind: whatever you leave unsaid gets filled in with generic averages.",
          "Every PromptShare plate shows the exact output beside the exact prompt with each influential phrase color-coded by the job it performed.",
        ],
        sections: [
          {
            heading: "Prompting is directing, not searching",
            body: [
              "When people open an AI image generator for the very first time, most type something like a web search ('sunset mountain lake') or a polite chatbot request ('Can you please make me a really nice picture of a cozy coffee shop?'). Both habits produce underwhelming results for the exact same reason: they tell the model almost nothing about what is actually visible inside the rectangle of the frame.",
              "A visual prompt works best when you think like a film director or photographer writing a shot description. You are answering a handful of concrete visual questions: What is the subject? Where is it? Where is the camera standing? What is the light doing? What medium is this rendered in? Even a 20-word description that answers those questions beats a vague 100-word wish list.",
            ],
            evolution: [
              {
                tier: "Weak",
                prompt: "A cool coffee shop at night, really nice and aesthetic",
                note: "Leaves framing, architecture, lighting source, weather, and medium completely up to chance—producing a bland stock render.",
              },
              {
                tier: "Better",
                prompt: "Photo of a cozy corner coffee shop in Paris at dusk with warm glowing windows and outdoor chairs",
                note: "Names medium (photo), location (Paris), time (dusk), and key props (glowing windows, outdoor chairs).",
              },
              {
                tier: "Expert",
                prompt: "Street-level 35mm documentary photograph of a quiet Paris corner café terrace at dusk, warm amber interior lamps glowing through rain-beaded windows, wicker chairs along wet cobblestones, soft passerby motion — no watermarks.",
                note: "Sets exact camera height and lens, motivated warm-against-cool lighting, tactile wet surfaces, natural life, and a clean guardrail.",
              },
            ],
          },
          {
            heading: "How to read PromptShare plates as active lessons",
            body: [
              "Across PromptShare's Images, Videos, and Words galleries, every plate pairs an output with the exact prompt that created it. Notice the colored underlines in the Istanbul Bosphorus plate above: each color represents one functional job (Camera, Subject, Light, Detail, Guardrail). Rather than copying prompts blindly, ask yourself two questions on every plate you study: 'Which phrase caused the mood?' and 'What would change if I deleted this one phrase?'",
            ],
            table: {
              headers: ["Novice Habit", "Why It Fails", "Director's Replacement"],
              rows: [
                ["Polite filler ('Please create an image of...')", "Wastes token attention on non-visual words.", "Start straight with the visual framing and subject."],
                ["Abstract praise ('stunning, epic, awesome')", "Models don't have a single pixel pattern for 'awesome'.", "Name concrete light, scale, and physical texture."],
                ["One-word prompts ('cyberpunk', 'portrait')", "Forces the model to output its most cliché training average.", "Specify who/what, where, lens, and one lived-in detail."],
                ["Quitting after one roll", "Even experts rarely nail a complex frame on attempt #1.", "Keep what works, change ONE phrase, and inspect the shift."],
              ],
            },
          },
          {
            heading: "Your first 5-minute experiment",
            body: [
              "Before moving to the next lesson, test this simple three-roll experiment in any image generator (Grok Imagine, ChatGPT, Gemini, or Midjourney): Roll 1, generate 'a wooden boat on a lake'. Roll 2, add light and weather: 'a weathered wooden rowboat on a misty mountain lake at dawn'. Roll 3, add camera and detail: 'wide eye-level 35mm photograph of a weathered wooden rowboat moored on a misty mountain lake at dawn, ripples widening around dark cedar planks, soft pale pink horizon'. Seeing those three outputs side by side teaches more in five minutes than an hour of theory.",
            ],
          },
        ],
        activity: {
          type: "upgrade",
          title: "Day 0 Lab: Turn a Search Query into Your First Directed Prompt",
          basePrompt: "boat on a lake",
          steps: [
            {
              label: "Step 1: Make the subject concrete",
              role: "subject",
              phrase: "a weathered cedar wooden rowboat with resting oars",
              explain: "Swaps a generic category noun ('boat') for specific material, age, and visible props.",
            },
            {
              label: "Step 2: Ground the place & time of day",
              role: "light",
              phrase: "drifting on a calm misty alpine lake at pale dawn",
              explain: "Establishes atmosphere, sky tone, and gentle low-contrast early morning light.",
            },
            {
              label: "Step 3: Place the camera intentionally",
              role: "camera",
              phrase: "low water-level 35mm documentary photograph",
              explain: "Drops the viewer right down near the water surface instead of a dull generic standing angle.",
            },
            {
              label: "Step 4: Add one tactile detail",
              role: "detail",
              phrase: "fine widening water ripples and mirrored pine silhouettes across glassy dark water",
              explain: "Anchors realistic light reflection and surface physics.",
            },
          ],
        },
      },
      {
        slug: "from-noise-to-pixels",
        title: "From noise to pixels: diffusion, latent space & flow matching",
        summary: "Generative models do not collage existing photos—they iteratively sculpt random static into a brand-new image steered by your words.",
        minutes: 10,
        plateId: "seed_landscapes_q_red_mesa",
        sources: ["mit-6s087", "mit-6s191", "mit-diffusion", "hf-diffusion", "ddpm", "latent-diffusion", "flow-matching"],
        keyTakeaways: [
          "Image models learn statistical visual patterns during training, then synthesize brand-new pixels from pure random Gaussian noise.",
          "Latent Diffusion Models (LDMs) denoise inside a compressed mathematical map before decoding to full resolution—making generation fast and scalable.",
          "Modern Flow Matching + Diffusion Transformers (DiT) follow straighter noise-to-image paths, producing cleaner text, hands, and lighting in fewer steps.",
          "Coarse layout locks in during early steps, subject geometry in middle steps, and fine micro-texture in final steps.",
        ],
        sections: [
          {
            heading: "Not a database, not a collage",
            body: [
              "A persistent myth is that AI image tools keep a secret warehouse of billions of photos and stitch pieces together like Photoshop. A frontier image model typically weighs only a few gigabytes—far too small to store even a tiny fraction of the images it saw during training. Instead, training compresses visual regularities into neural network weights: how sandstone strata erode under wind, how rim light catches hair, how wet cobblestones stretch neon reflections vertically.",
              "Training works in reverse. Take a clean training photo paired with a caption, gradually corrupt it with random static until it becomes pure TV snow, and train the neural network to predict the exact noise to subtract at every corruption level. At generation time, you start from brand-new random static (determined by a random seed) and run that denoising prediction loop in reverse—sculpting an original image that never existed before.",
            ],
            callout: {
              type: "insight",
              text: "Think of your prompt as a magnetic compass at every denoising step. Strong, specific visual nouns pull the noise smoothly toward one crisp image; vague or conflicting words pull in ten directions at once and leave muddy compromises.",
            },
          },
          {
            heading: "Latent space, DiT, and flow matching",
            body: [
              "Denoising every individual RGB pixel in a 1920×1080 image directly requires enormous compute. The 2021 Latent Diffusion breakthrough (Rombach et al.) solved this using a Variational Autoencoder (VAE) that compresses images into a much smaller 'latent space' where semantic shapes, lighting, and color blocks live cleanly. Denoising runs inside that compact latent grid, and the VAE decoder expands the finished latent back into crisp pixels.",
              "Two architectural leaps since 2023 reshaped modern quality: Diffusion Transformers (DiT) replaced older convolutional U-Nets with scalable transformers that attend globally across the whole frame (solving long-range perspective and symmetry issues), and Flow Matching replaced jittery curved noise schedules with cleaner straight-line trajectories from noise to data—used across modern FLUX, Imagen, Veo, and frontier generators.",
            ],
            table: {
              headers: ["Denoising Phase", "What Locks In", "Which Prompt Roles Matter Most Here"],
              rows: [
                ["Early Steps (0–25%)", "Horizon line, aspect layout, camera distance, major color blocks, silhouette placement", "Camera & framing ('wide elevated', 'top-down'), Place, major Subject mass"],
                ["Middle Steps (25–70%)", "Subject anatomy, architectural structure, light direction, shadow placement, art medium", "Subject action, Style/Medium, motivated Light & weather"],
                ["Final Steps (70–100%)", "Micro-texture: skin pores, fabric weave, rain beads, specular highlights, film grain", "Anchor Details ('tortoiseshell spectacles', 'ferry wakes', 'wet glass')"],
              ],
            },
          },
          {
            heading: "Why understanding denoising instantly improves your prompts",
            body: [
              "Look at the Red Mesa plate above. Naming 'vast red rock desert mesa' and 'dramatic storm clouds' steers early denoising steps to carve the grand horizon and heavy upper sky mass. Naming 'sun shaft on distant butte' tells middle steps exactly where to punch a warm spotlight beam across the far rock face. And 'arid scrub' gives final steps fine foreground texture so the desert floor feels grounded rather than smooth plastic.",
            ],
          },
        ],
        activity: {
          type: "fix",
          title: "Concept Check: Why Early Denoising Failed",
          prompt: "A beginner prompts 'cool futuristic city, ultra realistic, best quality, 8K masterpiece' and gets a generic glossy skyline with an awkward centered layout. Based on how diffusion denoising phases work, why did this happen?",
          options: [
            {
              text: "Quality praise ('best quality', '8K masterpiece') gives zero spatial, framing, or lighting targets for early and middle denoising steps, so the model falls back to its generic training average.",
              correct: true,
              explain: "Exact! Early denoising steps decide camera height, horizon, and layout; middle steps decide motivated light and architecture. Concrete framing, place, and light cues directly steer those steps.",
            },
            {
              text: "The model searched its photo archive for 'cool' and ran out of matching city JPEGs.",
              correct: false,
              explain: "Diffusion and flow-matching models synthesize brand-new pixels from noise; they do not retrieve stored JPEGs.",
            },
            {
              text: "Latent space cannot generate detailed architecture unless you write at least 200 words.",
              correct: false,
              explain: "Concise 25-to-45-word prompts with clear framing, light, and architectural nouns routinely produce sharper results than 200-word tag lists.",
            },
          ],
        },
      },
      {
        slug: "how-models-read-prompts",
        title: "Text encoders, tokens, attention budgets, and word order",
        summary: "Your English sentence becomes numerical vectors before a single pixel is drawn. Learn how models parse—and misread—your phrasing.",
        minutes: 10,
        plateId: "seed_street_q_marrakech_souk",
        sources: ["mit-6s191", "mit-6s087", "anthropic-prompting", "google-imagen-guide", "midjourney-basics", "prompt-to-prompt"],
        keyTakeaways: [
          "Visual models pass your text through encoders (CLIP, T5, or multimodal LLMs) that map tokens into visual meaning vectors linked to image regions via cross-attention.",
          "Attention is a finite budget: every filler word or redundant synonym steals weight from your core subject, camera, and lighting cues.",
          "Front-loading (putting framing, medium, and subject first) anchors the scene before secondary details attach.",
          "Contradictory descriptors ('minimalist cluttered neon overcast bright sunlight') cancel each other out into muddy compromises.",
        ],
        sections: [
          {
            heading: "How cross-attention connects words to pixels",
            body: [
              "Before denoising begins, a text encoder slices your prompt into tokens (roughly words or word pieces) and converts each token into a high-dimensional vector. During denoising, cross-attention layers let every region of the latent image 'look up' relevant text tokens—for instance, sky pixels attend strongly to 'dusk' and 'storm clouds', while foreground pixels attend to 'hanging lanterns' and 'spice sacks'.",
              "Older 2022 encoders (like classic CLIP-L) truncated prompts at 77 tokens and struggled with grammar and prepositions ('a red cube on top of a blue sphere' often flipped colors). Modern models pair large language encoders (T5-XXL or native multimodal LLMs) with DiTs—meaning they now genuinely understand natural English sentences, spatial relations ('under', 'behind', 'reflected in'), and nuanced editorial tone.",
            ],
          },
          {
            heading: "The finite attention budget & front-loading rule",
            body: [
              "Even when an encoder supports 500+ tokens, visual attention is still zero-sum: the more unrelated concepts you cram into one prompt, the weaker each concept's pull becomes. Putting 12 props, 5 lighting moods, and 6 camera adjectives into one prompt guarantees that half of them vanish or bleed together.",
              "Across Google's Imagen guide, Midjourney's prompt basics, and OpenAI's image docs, the single highest-leverage structural rule is front-loading: place [Medium / Framing] + [Core Subject & Action] + [Place] in the opening clause, then attach [Light & Weather], [1–2 Tactile Details], and [Guardrails].",
            ],
            evolution: [
              {
                tier: "Weak",
                prompt: "I would love an amazing, breathtaking, hyperrealistic 8k masterpiece photograph of a super cool street market somewhere in Morocco with lots of neat colorful things and great lighting",
                note: "Over 60% of the tokens are non-visual filler or hype buzzwords; the model gets almost no usable scene geometry.",
              },
              {
                tier: "Better",
                prompt: "Photoreal Marrakech souk market lane at dusk with hanging lanterns and spice sacks",
                note: "Strips all filler and names place, time, and two clear foreground anchors—already 3× cleaner.",
              },
              {
                tier: "Expert",
                prompt: "Photoreal Marrakech souk lane at dusk with hanging pierced-brass lanterns and burlap spice sacks lining narrow ochre plaster walls, street-level 35mm documentary framing, warm lantern pools against cool twilight shadows, soft distant passerby motion — no watermarks.",
                note: "Every phrase earns its token budget: concrete materials, motivated warm-vs-cool light, optical framing, and clean crowd handling.",
              },
            ],
          },
          {
            heading: "Spotting accidental token conflicts",
            body: [
              "Many frustrating outputs come from hidden contradictions inside your own prompt. Asking for 'bright noon sun' alongside 'glowing neon reflections', or 'macro close-up' alongside 'expansive sweeping mountain skyline', forces cross-attention to average mutually exclusive camera geometries. Before hitting Generate, scan your prompt for physical consistency: could a real camera actually capture every phrase in this sentence in one single exposure?",
            ],
            bullets: [
              "Conflict example 1: 'extreme macro close-up' + 'full-body portrait in a vast cathedral' → pick ONE shot distance.",
              "Conflict example 2: 'soft overcast daylight' + 'dramatic razor-sharp noir shadows' → overcast scatters light and removes hard shadows.",
              "Conflict example 3: 'photoreal 35mm documentary photo' + 'cel-shaded anime ink illustration' → commit to ONE visual medium.",
            ],
          },
        ],
        activity: {
          type: "fix",
          title: "Spot the Hidden Prompt Contradiction",
          prompt: "You prompt: 'Wide aerial drone panorama, extreme macro close-up of a frost-rimmed spiderweb on dry grass at sunrise, soft overcast fog, harsh dramatic midday shadows.' The output looks weirdly warped and muddy. Why?",
          options: [
            {
              text: "It contains two direct physical contradictions: 'wide aerial drone panorama' fights 'extreme macro close-up', and 'sunrise / soft overcast fog' fights 'harsh dramatic midday shadows'.",
              correct: true,
              explain: "Spot on! Always run the 'one real camera, one moment in time' test: pick one lens scale (macro) and one coherent light condition (golden sunrise backlight).",
            },
            {
              text: "Spiderwebs are impossible for diffusion text encoders to tokenize.",
              correct: false,
              explain: "Spiderwebs render crisply (see PromptShare's Frost Spiderweb plate!) when camera scale and lighting agree.",
            },
            {
              text: "The prompt needs more hype adjectives like 'ultra sharp 8K' to resolve the fog.",
              correct: false,
              explain: "Buzzwords cannot reconcile incompatible camera distances and contradictory times of day.",
            },
          ],
        },
      },
      {
        slug: "image-vs-video-models",
        title: "How AI video models add time (space-time patches & temporal physics)",
        summary: "Video models do not generate 24 separate pictures—they denoise 3D space-time blocks jointly. Here is what changes the moment you prompt motion.",
        minutes: 10,
        plateId: "seed_video_portraits_dancer_chalk",
        sources: ["dit", "mit-diffusion", "google-veo-guide", "google-gemini-video", "runway-prompting", "xai-docs"],
        keyTakeaways: [
          "Frontier video models (Veo, Sora, Grok Imagine Video, Runway) denoise 3D space-time patches (width × height × time) using transformer attention across frames.",
          "An image prompt describes a frozen state; a video prompt must describe a starting state plus ONE smooth physical change over 5–10 seconds.",
          "Temporal coherence breaks when you demand multiple scene cuts, rapid erratic motion, or tiny moving typography.",
          "Separating Camera Motion from Subject Motion and Environmental Motion is the foundation of pro AI video direction.",
        ],
        sections: [
          {
            heading: "From 2D patches to 3D space-time tubes",
            body: [
              "If you generated 120 independent still frames and played them at 24fps, faces, textures, and lighting would flicker violently every 40 milliseconds. Modern video generators solve this by compressing an entire video clip through a 3D spatiotemporal autoencoder into a 3D latent grid (width × height × time), then running a Diffusion Transformer (DiT) across space-time patches simultaneously.",
              "Because attention links pixels across both space and time, a chalk cloud expanding outward in frame 40 stays physically connected to the hands clapping in frame 10, and parallax shifts naturally as a camera glides past foreground objects.",
            ],
          },
          {
            heading: "Still Image Prompting vs. Video Prompting",
            body: [
              "Trying to reuse an image-prompting mindset directly on video is the #1 reason beginners get morphing, rubbery clips. Use this side-by-side mental shift:",
            ],
            table: {
              headers: ["Dimension", "Still Image Prompting", "AI Video Prompting (5–10s Clip)"],
              rows: [
                ["Core unit", "One frozen decisive moment", "One continuous camera shot + one clear physical beat"],
                ["Camera language", "Lens focal length, angle, depth of field", "Framing + ONE trajectory ('slow push-in', 'locked-off', 'lateral track') + speed"],
                ["Action density", "Implied frozen motion ('leaping mid-air')", "Smooth continuous evolution ('turns head slowly', 'steam rising steadily')"],
                ["Typography", "Short quoted signs work reliably", "Small moving text frequently warps—keep text static or add in post"],
                ["Common failure", "Flat lighting, generic plastic look, extra fingers", "Subject morphing, camera jitter, weightless sliding, multi-scene soup"],
              ],
            },
          },
          {
            heading: "Why Dancer in a Chalk Cloud works so well",
            body: [
              "Inspect the Dancer in a Chalk Cloud plate above. Notice how deliberately it protects temporal coherence: a clean black studio backdrop eliminates background clutter, slow-motion timing reduces abrupt frame-to-frame leaps, and one clear physical action (clapping chalk-dusted hands) produces an unmistakable expanding particle plume that looks breathtaking at 60fps.",
            ],
          },
        ],
        activity: {
          type: "fix",
          title: "Video Coherence Diagnostic",
          prompt: "A novice writes for a 6-second video clip: 'A detective runs down a rainy neon alley, jumps into a red sports car, races across a suspension bridge, dodges a helicopter, and steps out onto a rooftop helipad.' Halfway through, the car melts into a helicopter. Why?",
          options: [
            {
              text: "Five distinct scenes and actions were packed into one 6-second space-time latent block, exceeding temporal coherence. Prompt ONE continuous shot at a time, then edit shots together.",
              correct: true,
              explain: "Exactly right. Space-time transformers excel at one continuous shot and one primary beat. Multi-beat sequences belong in an editing timeline across separate shots.",
            },
            {
              text: "The prompt forgot to include '4K 60fps ultra crisp video'.",
              correct: false,
              explain: "Resolution buzzwords cannot fit five separate movie scenes into six continuous seconds.",
            },
            {
              text: "AI video models cannot animate vehicles and rain together.",
              correct: false,
              explain: "Vehicles in rain animate beautifully when the prompt commits to one continuous shot (e.g., 'low lateral tracking shot following a red coupe gliding down a rain-slicked alley').",
            },
          ],
        },
      },
      {
        slug: "ethics-provenance-rights",
        title: "Copyright, C2PA provenance, SynthID, and safe creative habits",
        summary: "What you can legally own, how cryptographic provenance and invisible watermarks work, and why describing visual craft beats copying living artists.",
        minutes: 9,
        plateId: "seed_anime_q_mountain_onsen_adult",
        sources: ["us-copyright-ai", "c2pa", "deepmind-synthid", "anthropic-prompting"],
        keyTakeaways: [
          "Under U.S. Copyright Office guidance, raw pixels generated purely from a text prompt lack human authorship—though substantial human creative direction, selection, editing, and arrangement remain protectable.",
          "Always check platform Terms of Service for commercial usage rights (free tiers sometimes restrict commercial distribution).",
          "C2PA Content Credentials (cryptographic metadata) and SynthID (imperceptible pixel/audio watermarks) are the twin pillars of modern media provenance.",
          "Prompting concrete craft—materials, brushwork, lens, light, and color palettes—gives better creative control and avoids living-artist and trademark traps.",
        ],
        sections: [
          {
            heading: "Commercial rights vs. copyright ownership",
            body: [
              "Creators often confuse two separate legal questions: 'Am I allowed to use this commercially?' and 'Do I hold exclusive copyright over these pixels?' The first is governed by your tool's Terms of Service—most paid plans from OpenAI, Midjourney, Google Cloud, xAI, and Runway grant broad commercial usage rights, while some free plans restrict commercial use or require attribution.",
              "The second is governed by copyright law. In its official policy guidance, the U.S. Copyright Office has repeatedly confirmed that copyright protects only the product of human authorship. Typing a prompt and publishing the raw image does not generally give you exclusive copyright over those generated pixels—meaning someone else could legally reuse that raw image. However, when you integrate AI imagery into a human-authored work (original writing, multi-shot video editing, composite graphic design, or substantial human overpainting), your human creative expression IS copyrightable.",
            ],
          },
          {
            heading: "How C2PA and SynthID track provenance",
            body: [
              "Two complementary open/industry standards are rapidly becoming universal across cameras, social platforms, and AI labs:",
            ],
            table: {
              headers: ["Technology", "How It Works", "Strengths & Limits"],
              rows: [
                ["C2PA Content Credentials", "Cryptographically signed manifest attached to file metadata recording generator, edits, and timestamps.", "Tamper-evident and open standard; can be stripped by screenshots or re-encoding if platforms don't preserve headers."],
                ["SynthID (Google DeepMind)", "Imperceptible mathematical watermark woven directly into image pixels, video frames, or audio waveforms.", "Survives cropping, filters, and social-media compression where metadata gets stripped."],
              ],
            },
          },
          {
            heading: "Prompting original craft instead of cloning IP",
            body: [
              "Notice how every comic, fantasy, and anime plate on PromptShare avoids trademarked characters and living artists' names—writing 'an original masked courier in a patchwork trench coat' or 'hand-painted cel animation, outdoor mountain onsen steam under snowy pines'. Beyond staying legally clean for client work, describing actual visual ingredients (ink weight, color palette, lens, light temperature) gives you surgical control that name-dropping another creator never can.",
            ],
            bullets: [
              "Avoid trademarked franchises, brand logos, and recognizable real-person likenesses without consent.",
              "Replace living-artist names with concrete medium, era, brushwork, lighting, and palette descriptors.",
              "Be honest with clients and publishers about AI-assisted workflows—trust compounds faster than secrecy.",
            ],
          },
        ],
        activity: {
          type: "fix",
          title: "Client-Safe Creative Direction Check",
          prompt: "A book publisher hires you to create a sci-fi novel cover with a moody painted atmosphere. Which workflow is both legally cleanest and creatively strongest?",
          options: [
            {
              text: "Prompt original world details and physical media ('Gouache and fine-ink sci-fi book illustration of a lone botanist tending bioluminescent ferns under a cracked glass dome, muted teal and warm ochre palette, no text'), then add professional typography and paint refinements in your design tool.",
              correct: true,
              explain: "Exact! You avoid trademark/artist-likeness traps, direct exact physical craft, and add genuine human design authorship in layout and finishing.",
            },
            {
              text: "Prompt a famous trademarked movie character 'in the exact style of [living concept artist]' and deliver the raw unedited file.",
              correct: false,
              explain: "Using trademarked IP and cloning a living artist creates serious legal liability for a commercial publisher.",
            },
            {
              text: "Strip C2PA metadata and tell the publisher you hand-painted every pixel from scratch in oil.",
              correct: false,
              explain: "Misrepresenting AI-generated work breaches client contracts and publisher policies.",
            },
          ],
        },
      },
    ],
  },

  /* ===================================================================== */
  /* STAGE 2: PROMPT ANATOMY (THE 8-ROLE FRAMEWORK)                        */
  /* ===================================================================== */
  {
    slug: "prompt-anatomy",
    stage: 2,
    level: "beginner",
    levelLabel: "Beginner",
    roleAccent: "subject",
    title: "Prompt Anatomy: The 8-Role Framework",
    tagline: "Break every visual prompt into the 8 exact jobs its words perform.",
    description:
      "This course unifies PromptShare's gallery marking system with official prompt structure guides from Google Vertex AI, Midjourney, OpenAI, and Anthropic. You will learn how to construct crisp visual briefs across 8 distinct roles, kill generic AI defaults with tactile details, write guardrails that don't backfire, and refine prompts in a disciplined 3-pass loop.",
    outcomes: [
      "Classify and balance all 8 functional visual prompt roles deliberately.",
      "Climb the concreteness ladder to ground subjects spatially inside believable places.",
      "Cure the glossy 'AI look' using 1–3 tactile anchor details instead of quality buzzwords.",
      "Write conflict-free guardrails and iterate systematically using the 3-pass prompt loop.",
    ],
    modules: [
      {
        slug: "the-eight-roles",
        title: "The 8 jobs every visual prompt phrase can do",
        summary: "Why expert prompts read like structured visual recipes: Subject, Place, Style, Light, Camera, Motion, Detail, and Guardrail.",
        minutes: 9,
        plateId: "seed_cities_q_istanbul_bosphorus",
        sources: ["google-imagen-guide", "midjourney-basics", "anthropic-prompting", "openai-prompting"],
        keyTakeaways: [
          "Every influential phrase in an image or video prompt serves one of 8 functional jobs.",
          "You rarely need all 8 roles in one prompt—choosing 4 to 6 intentional roles produces cleaner, sharper images than cramming 15 ideas.",
          "Knowing the 8 roles turns debugging into a checklist: when an image fails, you immediately know which single role to adjust.",
        ],
        sections: [
          {
            heading: "Anatomy replaces lucky guessing",
            body: [
              "Beginners treat prompts as magic spells—when a generation looks off, they delete the whole sentence and roll the dice again. Experts treat prompts like modular architecture. Every phrase answers one specific visual question, and when something misses the mark, you adjust ONLY the role responsible.",
            ],
            table: {
              headers: ["Role", "Visual Question Answered", "High-Leverage Examples"],
              rows: [
                ["1. Subject", "Who or what is the hero, and what are they doing?", "a woman in her sixties with silver braids shaping wet clay; masked courier leaping"],
                ["2. Place", "Where does this happen (architecture, terrain, backdrop)?", "Istanbul skyline along the Bosphorus; narrow Marrakech souk lane; tatami room"],
                ["3. Style", "What physical medium, photographic look, or palette?", "35mm documentary photo; comic book splash panel; gouache illustration"],
                ["4. Light & weather", "What time of day, light source, and atmosphere?", "dusk; soft overcast daylight; warm reading lamps; morning lake mist"],
                ["5. Camera & framing", "How close, how high, and through what lens?", "wide elevated panorama; 85mm tight portrait; top-down overhead; extreme macro"],
                ["6. Motion & time", "How do camera, subject, and air move over time? (Video)", "gentle slow push-in; scarf fluttering in wind; slow-motion chalk cloud"],
                ["7. Detail", "What 1–3 tactile textures kill the generic AI default?", "ferry wakes on dark water; amber tortoiseshell spectacles; wet cobblestones"],
                ["8. Guardrail", "What persistent default flaw must be kept out?", "not street level; no text, no watermarks; no readable faces; no background music"],
              ],
            },
          },
          {
            heading: "How the roles work together in a 28-word prompt",
            body: [
              "Look closely at the Istanbul Bosphorus plate above. In just 28 words it deploys five roles with surgical precision: Camera ('Wide', 'expansive strait city panorama from elevated distance'), Subject/Place ('Istanbul skyline along the Bosphorus'), Light ('dusk'), Detail ('mosque domes and minarets among dense hills', 'ferry wakes on dark water'), and Guardrail ('not street level'). Zero hype words, zero bloat, 100% signal.",
            ],
          },
        ],
        activity: {
          type: "classify",
          title: "Interactive Role Dissector: Istanbul Bosphorus",
          instruction: "Click each highlighted phrase and match it to the exact role it performs.",
          items: [
            { phrase: "Wide", role: "camera", explain: "'Wide' sets Camera & framing—pulling back to encompass the whole strait." },
            { phrase: "Istanbul skyline along the Bosphorus", role: "subject", explain: "Names the primary Subject and unmistakable waterfront silhouette." },
            { phrase: "dusk", role: "light", explain: "Sets Light & weather—balancing twilight cobalt sky against illuminated golden domes." },
            { phrase: "ferry wakes on dark water", role: "detail", explain: "Concrete tactile Detail adding foreground scale and living movement." },
            { phrase: "not street level", role: "guard", explain: "Guardrail overriding a city prompt's strong tendency to drop onto a sidewalk." },
          ],
        },
      },
      {
        slug: "subjects-and-places",
        title: "Specific subjects and grounded places (the concreteness ladder)",
        summary: "Concrete nouns, active posture, and spatial prepositions beat stacks of vague adjectives every single time.",
        minutes: 10,
        plateId: "seed_street_q_paris_cafe",
        sources: ["google-imagen-guide", "openai-image-gen", "midjourney-basics"],
        keyTakeaways: [
          "Climb down the concreteness ladder: replace category nouns ('a person', 'a building', 'a tree') with specific visual nouns ('a weathered stone bridge', 'an elderly botanist in a linen apron').",
          "Give subjects a clear physical posture or micro-action even in still images so they don't stand stiffly staring at the lens.",
          "Fuse Subject and Place with spatial prepositions ('leaning over', 'framed beneath', 'seated beside') to avoid pasted-on green-screen backgrounds.",
        ],
        sections: [
          {
            heading: "Climbing the concreteness ladder",
            body: [
              "Both Google's Imagen guide and Midjourney's documentation emphasize noun precision above almost everything else. Adjectives like 'beautiful' or 'interesting' are subjective—every viewer pictures something different. Concrete nouns carry built-in geometry, material, color, and cultural context.",
            ],
            evolution: [
              {
                tier: "Weak",
                prompt: "A woman sitting at a nice cafe in a European city",
                note: "Generic subject ('woman'), generic prop ('nice cafe'), vague location ('European city').",
              },
              {
                tier: "Better",
                prompt: "A woman reading a newspaper at a sidewalk cafe terrace in Paris with wicker chairs",
                note: "Adds a natural micro-action (reading), exact city architecture (Paris), and tactile furniture (wicker chairs).",
              },
              {
                tier: "Expert",
                prompt: "Street-level 35mm candid photograph of a Paris sidewalk café terrace in soft overcast morning light, weathered woven wicker chairs around small marble bistro tables, an adult reader turning a newspaper beside a steaming porcelain espresso cup, gentle passerby blur in the background — no watermarks.",
                note: "Fuses Subject, Place, tactile materials (wicker, marble, porcelain), natural unposed action, and optical depth.",
              },
            ],
          },
          {
            heading: "Spatial prepositions prevent 'green-screen' pasting",
            body: [
              "Notice what happens when you write 'an astronaut, a stone arch, a nebula' as disconnected comma chunks versus 'an astronaut silhouette standing beneath a weathered natural stone arch on an alien ridge with a magenta nebula glowing behind'. Spatial prepositions ('beneath', 'leaning against', 'peering through', 'reflected in') force the diffusion transformer to calculate true shared lighting, cast shadows, and perspective between subject and environment.",
            ],
          },
        ],
        activity: {
          type: "write",
          title: "Live Prompt Coach: Ground a Subject Inside a Believable Place",
          brief: "Write a clean still-image prompt for a quiet late-night bookstore or craft workshop. Include a concrete Subject, grounded Place, Camera framing, motivated Light, and at least 1 tactile Detail—with zero hype buzzwords.",
          placeholder: "Example start: Eye-level 35mm documentary photograph of a quiet wooden workshop...",
          targetRoles: ["subject", "setting", "camera", "light", "detail"],
          reference: "Eye-level 35mm documentary photograph of an elderly watchmaker leaning over a cluttered oak workbench inside a quiet wood-paneled shop at dusk, warm brass desk lamp illuminating tiny gears and brass tweezers, rain-beaded storefront glass behind — no watermarks.",
          referenceWhy: "Notice how spatial verbs ('leaning over', 'inside', 'behind'), motivated light ('warm brass desk lamp'), and tactile surfaces ('oak', 'brass', 'rain-beaded glass') fuse subject and place effortlessly.",
        },
      },
      {
        slug: "specificity-and-detail",
        title: "Anchor details that cure the generic 'AI look'",
        summary: "One lived-in imperfection or foreground material cue does more than ten 'ultra-detailed 8K masterpiece' buzzwords.",
        minutes: 9,
        plateId: "seed_portraits_q_amber_spectacles",
        sources: ["midjourney-basics", "google-imagen-guide", "openai-image-gen"],
        keyTakeaways: [
          "The unmistakable 'AI look' comes from plastic-smooth skin, hyper-symmetrical staging, and over-sharpened HDR buzzwords.",
          "Pick 1 to 3 tactile anchor details—surfaces the viewer could almost feel—to trigger authentic micro-texture across the entire frame.",
          "Listing 15 tiny props backfires: attention fragments and the model invents visual clutter.",
        ],
        sections: [
          {
            heading: "Why quality buzzwords make images look MORE fake",
            body: [
              "In 2022, tags like 'octane render, unreal engine 5, hyperdetailed, 8k, HDR, trending on artstation' rescued blurry early models. On 2025–2026 models, those exact tags steer straight into synthetic 3D-render territory: airbrushed mannequin skin, glowing neon eyes, and garish over-processed skies.",
              "Real photographs and great illustrations earn believability through localized imperfection and physical materiality: stray hairs catching backlight, light freckles across the bridge of the nose, scuffed leather edges, condensation rings on a cold glass, slight wool pilling, or damp footprints on stone.",
            ],
            table: {
              headers: ["Avoid (Synthetic Trigger)", "Use Instead (Authentic Physical Cue)"],
              rows: [
                ["flawless skin, airbrushed, symmetrical beauty", "natural skin texture, fine freckles, subtle laugh lines, loose stray hairs"],
                ["8K hyperdetailed, ultra sharp HDR", "35mm natural-light editorial photograph, gentle highlight rolloff, subtle film grain"],
                ["epic glowing magical atmosphere", "fine dust motes drifting in late-afternoon window sunbeam"],
                ["realistic water texture", "widening ferry wakes across dark harbor water reflecting warm shoreline lamps"],
              ],
            },
          },
          {
            heading: "The Rule of 2–3 Anchor Details",
            body: [
              "Study the Amber Spectacles plate above. It does not dictate earring design, collar stitching, wallpaper pattern, and background bookshelves. It anchors tightly on 'amber tortoiseshell spectacles and soft freckles' under directional light. Because the model concentrates detail capacity on two focal cues, they look astonishingly real.",
            ],
          },
        ],
        activity: {
          type: "fix",
          title: "Cure the Waxy CGI Portrait Look",
          prompt: "Your prompt 'portrait of a gorgeous man, flawless skin, 8K, HDR, unreal engine 5, ultra detailed, symmetrical face, cinematic masterpiece' keeps generating waxy video-game renders. Which rewrite fixes it?",
          options: [
            {
              text: "Drop every CGI/perfection buzzword and write: 'Editorial 85mm portrait of a man in his late thirties with natural skin texture, light stubble, and weathered wool coat collar, soft overcast window light from the left, candid off-camera gaze.'",
              correct: true,
              explain: "Spot on! Real lens cues (85mm), motivated natural light (overcast window), and two lived-in tactile textures (stubble, wool collar) erase the plastic CGI look immediately.",
            },
            {
              text: "Add '16K, raytracing, photorealistic render, maximum sharpness' to force higher realism.",
              correct: false,
              explain: "3D engine terms like 'raytracing' and 'render' push the generator even deeper into CGI aesthetics.",
            },
            {
              text: "Describe 18 separate background props behind him so the viewer doesn't notice his skin.",
              correct: false,
              explain: "Background prop spam fragments attention and never fixes plastic skin texture.",
            },
          ],
        },
      },
      {
        slug: "guardrails-and-negatives",
        title: "Guardrails: telling models what NOT to do without backfiring",
        summary: "Understand the pink-elephant trap in text encoders—and master positive flips, targeted guardrails, and native negative parameters.",
        minutes: 9,
        plateId: "seed_street_q_tokyo_crosswalk",
        sources: ["google-prompting", "google-imagen-guide", "midjourney-params", "anthropic-prompting"],
        keyTakeaways: [
          "Positive framing ('empty barren desert road under clear sky') beats negative laundry lists ('no cars, no clouds, no trees, no signs').",
          "The pink-elephant effect occurs when forbidden nouns inside plain text still activate those visual concepts in the encoder.",
          "Reserve Guardrails for strong model defaults: 'no text', 'no watermarks', 'not street level', 'no readable faces', 'no background music'.",
          "Use dedicated negative parameters (Midjourney `--no`, API `negative_prompt` where supported) when mathematically subtracting concepts.",
        ],
        sections: [
          {
            heading: "Why 'no clouds, no cars, no people' often summons them",
            body: [
              "Text encoders were trained primarily on captions describing what IS inside photographs—almost nobody captions a photo 'a beach with no elephants, no helicopters, and no snowmen'. Because of that, negation words ('no', 'without', 'avoid') have weaker binding than concrete nouns in many diffusion encoders. Stuffing five forbidden nouns into a prompt can literally inject those objects into your scene.",
              "Both Google's Imagen/Gemini guides and Anthropic's prompting best practices advise flipping constraints into positive descriptions first: describe the visual state you WANT, then add at most 1–2 concise guardrails at the end for persistent failure modes.",
            ],
            table: {
              headers: ["Fragile Negative Wish", "Strong Positive Flip (+ Targeted Guardrail)"],
              rows: [
                ["no harsh shadows, no sunny glare", "soft overcast diffused daylight"],
                ["no messy crowded background", "minimalist plaster wall, shallow 85mm depth of field"],
                ["no blurry distorted crowd faces", "soft background passerby motion, no readable faces"],
                ["no cartoon, no anime, no painting", "35mm documentary photograph on natural color film"],
                ["no logos or weird alien letters on signs", "weathered blank painted timber facade — no text, no watermarks"],
              ],
            },
          },
          {
            heading: "When native negative parameters shine",
            body: [
              "When a platform provides a dedicated negative channel—such as Midjourney's `--no text, watermark, frame` or open-weights negative conditioning in FLUX/SDXL/ComfyUI—the engine applies Classifier-Free Guidance *away* from those tokens mathematically instead of blending them into the positive prompt. Even there, keep negative lists tight (3–6 concrete terms); giant copied-and-pasted 40-word negative templates often degrade composition and lighting.",
            ],
          },
        ],
        activity: {
          type: "fix",
          title: "Fix a Pink-Elephant Negative Prompt",
          prompt: "You want a solitary snowy pine trail at twilight, but your prompt 'snowy pine forest trail, no hikers, no dogs, no cabins, no streetlights, no footprints, no text' keeps generating a hiker with a dog beside a cabin. What is the clean fix?",
          options: [
            {
              text: "Replace the forbidden-noun list with positive visual stillness: 'Untouched fresh snow covering a quiet winding pine forest trail at deep blue-hour twilight, solitary stillness, snow-laden spruce branches, no people.'",
              correct: true,
              explain: "Yes! 'Untouched fresh snow' and 'solitary stillness' paint the exact empty visual state without filling the encoder with 'dogs', 'cabins', and 'streetlights'.",
            },
            {
              text: "Write 'ABSOLUTELY NO HIKERS, ZERO DOGS, ZERO CABINS' in uppercase letters.",
              correct: false,
              explain: "Uppercase emphasis still injects those exact nouns into the text encoder.",
            },
            {
              text: "Add ten more forbidden nouns ('no cars, no tents, no deer, no fences...') so nothing slips through.",
              correct: false,
              explain: "Longer negative lists amplify the pink-elephant trap and dilute the actual forest description.",
            },
          ],
        },
      },
      {
        slug: "iterative-refinement",
        title: "The 3-pass prompt loop: block in, direct, polish",
        summary: "Stop rewriting prompts from scratch. Apply Anthropic's and OpenAI's controlled single-variable iteration discipline to visuals.",
        minutes: 10,
        plateId: "seed_fantasy_q_ice_throne",
        sources: ["anthropic-prompting", "openai-prompting", "google-prompting", "anthropic-courses"],
        keyTakeaways: [
          "Build complex visual prompts in 3 controlled passes: Pass 1 (Composition) → Pass 2 (Light & Style) → Pass 3 (Details & Guardrails).",
          "Change ONE role per iteration so you know with certainty which phrase created each visual improvement.",
          "Log your winning phrases and build a personal glossary of proven camera, lighting, and material tokens.",
        ],
        sections: [
          {
            heading: "Why single-variable iteration beats blind rerolling",
            body: [
              "When beginners dislike an output, they scramble five things at once—changing the lens, swapping dusk for sunrise, rewriting the subject, and adding three style words. Even if the new roll looks better, they have no idea *which* edit worked, so they never build reliable intuition.",
              "Both Anthropic's and OpenAI's engineering guides teach disciplined iteration: isolate one defect, adjust only the matching lever, compare before and after, and lock in what worked.",
            ],
            bullets: [
              "Pass 1 — Block In (Subject + Place + Camera): Verify silhouette, scale, perspective, and aspect ratio. Ignore micro-texture for now.",
              "Pass 2 — Direct Mood (Style + Light & Weather): Lock the physical medium, light motivation, shadow contrast, and 2–3 color palette.",
              "Pass 3 — Polish & Guard (Detail + Guardrail): Add 1–2 tactile foreground anchors and add a guardrail ONLY for an actual flaw you observed in Pass 2.",
            ],
          },
          {
            heading: "Seeing the 3-pass loop in action",
            body: [
              "Watch how the Ice Throne Hall plate above evolves cleanly across three passes—each pass adding one deliberate layer without disturbing the previous layer:",
            ],
            evolution: [
              {
                tier: "Weak",
                prompt: "Cool fantasy ice throne room",
                note: "Pass 0: No scale, no camera height, flat generic blue lighting.",
              },
              {
                tier: "Better",
                prompt: "Wide symmetrical view of a towering crystalline ice throne hall, fantasy illustration, pale emerald aurora light shining through vaulted glacial arches",
                note: "Passes 1 + 2: Locks monumental scale, illustration medium, and a motivated overhead emerald light source.",
              },
              {
                tier: "Expert",
                prompt: "Wide symmetrical view of a towering crystalline ice throne hall, richly painted fantasy illustration, pale emerald and violet aurora light filtering through vaulted glacial ceilings, hanging frozen chandeliers and frost-veined reflections across polished ice floor — empty hall, no people, no text.",
                note: "Pass 3: Adds vertical chandelier detail, floor reflections, and a clean guardrail keeping scale monumental.",
              },
            ],
          },
        ],
        activity: {
          type: "write",
          title: "Live Prompt Coach: Complete a Full 3-Pass Prompt From Scratch",
          brief: "Write a complete, polished image prompt for a solitary coastal lighthouse during an approaching storm. Hit all 6 target roles cleanly (Subject, Place, Style, Camera, Light & weather, Detail, plus a Guardrail) with zero buzzwords.",
          placeholder: "Wide low-angle documentary photograph of a weathered stone lighthouse...",
          targetRoles: ["subject", "setting", "camera", "light", "detail", "guard"],
          reference: "Wide low-angle 35mm documentary photograph of a weathered whitewashed stone lighthouse perched on jagged dark basalt sea cliffs during an approaching storm at dusk, warm rotating amber lantern beam cutting through sea spray and slate-blue rain clouds, foaming waves crashing below — no text, no watermarks.",
          referenceWhy: "All roles reinforce each other cleanly: low-angle wide framing gives monumental height, warm amber beam contrasts against cool storm clouds, and sea spray adds tactile atmosphere.",
        },
      },
    ],
  },
];
