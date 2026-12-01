/**
 * Courses 1 & 2: Novice -> Beginner
 *   1. How Generative AI Makes Images & Video
 *   2. Prompt Anatomy: The 8-Role Framework
 */

export const courses12 = [
  /* ===================================================================== */
  /* COURSE 1: AI VISUAL FOUNDATIONS                                       */
  /* ===================================================================== */
  {
    slug: "ai-visual-foundations",
    stage: 1,
    level: "novice",
    levelLabel: "Novice",
    roleAccent: "detail",
    title: "How Generative AI Makes Images & Video",
    tagline: "Understand the engine before you steer it.",
    description:
      "Start here if AI images and video still feel like a black box. In five clear lessons compiled from MIT, Hugging Face, Google, OpenAI, and xAI resources, you will learn how diffusion, flow matching, and space-time transformers actually read your words—so every prompting technique later makes intuitive sense.",
    outcomes: [
      "Explain how diffusion and flow matching turn random noise into coherent imagery.",
      "Predict how text encoders weight word order, concreteness, and prompt length.",
      "Understand why AI video behaves differently from still image generation.",
      "Choose the right model family and navigate copyright, C2PA provenance, and safety.",
    ],
    modules: [
      {
        slug: "from-noise-to-pixels",
        title: "From noise to pixels: diffusion & flow matching",
        summary: "Generative models do not collage existing photos—they iteratively sculpt random static into a new picture guided by your words.",
        minutes: 7,
        plateId: "seed_landscapes_q_red_mesa",
        sources: ["mit-6s087", "mit-diffusion", "hf-diffusion", "ddpm", "latent-diffusion", "flow-matching"],
        keyTakeaways: [
          "Image models learn the statistical structure of visual concepts during training, then generate brand-new pixels from pure noise.",
          "Latent diffusion works inside a compressed visual map before decoding back to full resolution, making high-res generation fast.",
          "Your prompt acts as a steering force at every denoising step—vague steering leaves the model guessing the rest.",
        ],
        sections: [
          {
            heading: "Not a search engine, not a collage",
            body: [
              "A common beginner myth is that an AI image generator searches a giant hidden folder of photos and stitches pieces together. In reality, modern image models store compressed mathematical patterns learned from millions of image-caption pairs—how dusk light hits glass, how stone erodes, how a 35mm lens compresses perspective.",
              "When you submit a prompt, the model starts from a grid of random visual static (Gaussian noise) and removes that noise step by step. At each step, it asks: given this text description, which tiny adjustment makes this grid look slightly closer to a coherent image?",
            ],
            callout: {
              type: "insight",
              text: "Every word you omit is a decision the model makes by averaging its training data—which is why under-specified prompts produce generic 'default AI' pictures.",
            },
          },
          {
            heading: "Latent space and flow matching",
            body: [
              "Denoising millions of raw RGB pixels directly is slow. Latent Diffusion Models (LDMs) first compress images into a smaller mathematical space ('latent space') where edges, lighting, and shapes are represented efficiently. After denoising finishes in latent space, a decoder translates it back into crisp pixels.",
              "Newer 2024–2026 architectures pair latent space with Flow Matching and Diffusion Transformers (DiT). Instead of a noisy meandering path from static to image, flow matching learns cleaner, straighter trajectories—delivering sharper detail, better text rendering, and stronger prompt adherence in fewer steps.",
            ],
            bullets: [
              "Early steps decide the big layout: horizon line, camera distance, major shapes, and overall color palette.",
              "Middle steps resolve subjects, faces, architectural structure, and lighting direction.",
              "Final steps refine fine surface textures: rain droplets, skin pores, film grain, and specular highlights.",
            ],
          },
          {
            heading: "Why this matters for prompting",
            body: [
              "Because coarse composition locks in during the very first denoising steps, phrases that define framing and scene geometry ('wide aerial view', 'close-up portrait', 'overhead top-down') have massive leverage. If you forget to specify framing, the model picks its most common default—usually a centered eye-level medium shot.",
              "Look at the Red Mesa plate above: naming the vast red rock desert mesa, dramatic storm clouds, and a specific sun shaft on a distant butte gives the denoising process clear spatial targets from step one.",
            ],
          },
        ],
        activity: {
          type: "fix",
          title: "Concept Check: Why did the image come out generic?",
          prompt: "A beginner types: 'cool futuristic city, ultra realistic, best quality, masterpiece'. The model produces a generic shiny skyline with no clear focal point. Based on how diffusion works, why?",
          options: [
            {
              text: "Quality buzzwords like 'best quality' don't give spatial, lighting, or subject structure for early denoising steps.",
              correct: true,
              explain: "Correct. Early denoising steps lock in layout, camera position, light source, and focal subject. Replacing vague praise with concrete visual anchors (vantage point, weather, architecture, foreground detail) steers those steps directly.",
            },
            {
              text: "The model ran out of stock photos in its database that match the word 'cool'.",
              correct: false,
              explain: "Not quite—diffusion models don't pull stock photos from a database. They sculpt new pixels from noise guided by learned visual patterns.",
            },
            {
              text: "The prompt needs at least 150 words before a diffusion model can generate sharp textures.",
              correct: false,
              explain: "Length alone doesn't fix vagueness. A crisp 25-word prompt with clear framing, light, and subject consistently beats a bloated 150-word list of buzzwords.",
            },
          ],
        },
      },
      {
        slug: "how-models-read-prompts",
        title: "Text encoders, tokens, and why word order matters",
        summary: "Your English sentence becomes numerical vectors before a single pixel is drawn. Learn how models parse—and misread—your phrasing.",
        minutes: 8,
        plateId: "seed_cities_q_istanbul_bosphorus",
        sources: ["mit-6s191", "mit-6s087", "anthropic-prompting", "google-imagen-guide", "midjourney-basics"],
        keyTakeaways: [
          "Visual models use text encoders (like CLIP, T5, or multimodal LLMs) to turn your words into meaning vectors.",
          "Concepts placed earlier in a prompt typically receive stronger weight than details buried at the end.",
          "Contradictory adjectives ('minimalist cluttered street') cancel each other out into muddy compromises.",
        ],
        sections: [
          {
            heading: "From words to visual embeddings",
            body: [
              "Before generating pixels, a text encoder breaks your prompt into tokens and maps them into a shared meaning space aligned with visual concepts. Older encoders had strict 77-token limits and behaved almost like weighted keyword bags; modern T5 and multimodal LLM encoders understand full natural sentences, spatial prepositions ('under', 'behind', 'reflecting on'), and nuanced tone.",
              "Even with modern encoders, attention is a finite budget. Every unnecessary filler phrase ('I would really love it if you could please generate a beautiful picture of...') dilutes the signal of the words that actually describe visible reality.",
            ],
            callout: {
              type: "example",
              text: "Weak: Please create a really amazing and stunning picture of a city in Turkey near water during the evening.\nStrong: Wide Istanbul skyline along the Bosphorus at dusk with mosque domes and minarets among dense hills, ferry wakes on dark water, expansive strait city panorama from elevated distance — not street level.",
            },
          },
          {
            heading: "Front-loading and semantic weighting",
            body: [
              "Across Google's Imagen guide, Midjourney's prompt basics, and OpenAI's image docs, one rule shows up everywhere: put your most important visual anchor first. Starting with framing + primary subject + setting immediately sets the anchor before secondary lighting and texture notes attach to it.",
              "Be especially careful with accidental visual triggers. Words carry visual baggage from captions: writing 'no fog' can accidentally activate 'fog' in encoders that don't handle negation cleanly, and writing 'photorealistic cinematic anime painting' pulls the model in three opposing directions at once.",
            ],
            bullets: [
              "Lead with framing + main subject + setting (what the viewer sees first).",
              "Describe what IS visible rather than abstract feelings ('quiet lonely atmosphere' → 'empty wet sidewalk under one flickering streetlamp').",
              "Keep every phrase visually consistent with every other phrase.",
            ],
          },
          {
            heading: "Why concise precision beats keyword stuffing",
            body: [
              "Early 2022 prompting relied on long comma-separated tag soups ('trending on artstation, octane render, 8k, hyperdetailed, unreal engine 5'). On current models like Midjourney V8.2, Grok Imagine 2.0, GPT Image, and Imagen, those boilerplate tags often push the look toward glossy, synthetic CGI instead of genuine photography or illustration.",
              "Every word in a strong prompt should earn its seat by naming something a camera or painter could actually depict.",
            ],
          },
        ],
        activity: {
          type: "upgrade",
          title: "Interactive Lab: Replace Filler with Visual Signal",
          basePrompt: "A really cool picture of a street market in Morocco that looks awesome and very realistic",
          steps: [
            {
              label: "Cut filler & set medium",
              role: "style",
              phrase: "Photoreal",
              explain: "Replaces vague praise ('really cool', 'looks awesome') with a single concrete medium anchor.",
            },
            {
              label: "Name specific place & time",
              role: "setting",
              phrase: "Marrakech souk lane at dusk",
              explain: "Grounds architecture, materials, and natural sky tone in one concise phrase.",
            },
            {
              label: "Add concrete foreground details",
              role: "detail",
              phrase: "with hanging lanterns and spice sacks",
              explain: "Gives the encoder unmistakable warm light sources, textures, and color accents.",
            },
            {
              label: "Lock camera perspective",
              role: "camera",
              phrase: "street-level 35mm documentary framing, shallow depth of field",
              explain: "Places the viewer inside the lane rather than floating overhead.",
            },
          ],
        },
      },
      {
        slug: "image-vs-video-models",
        title: "How AI video models add time (and why motion breaks)",
        summary: "Video models aren't just 24 separate images—they denoise 3D space-time patches simultaneously. Here is what changes when you prompt video.",
        minutes: 8,
        plateId: "seed_video_portraits_dancer_chalk",
        sources: ["dit", "mit-diffusion", "google-veo-guide", "google-gemini-video", "runway-prompting", "xai-docs"],
        keyTakeaways: [
          "Modern video models use Diffusion Transformers (DiT) over space-time patches, jointly predicting appearance AND motion across frames.",
          "An image prompt describes a frozen state; a video prompt must describe a state plus a single clear physical change over 5–10 seconds.",
          "Temporal coherence breaks down when you ask for too many scene cuts, tiny moving text, or conflicting camera moves.",
        ],
        sections: [
          {
            heading: "Denoising across width, height, and time",
            body: [
              "If you generated 120 independent still images and played them back-to-back, everything would flicker wildly. Modern AI video generators (like Veo, Sora, Grok Imagine Video, and Runway) solve this by treating a video clip as a single 3D block of space-time patches—width × height × time.",
              "During denoising, attention layers link pixels not only to nearby pixels in the same frame, but to pixels in earlier and later frames. That allows smoke to rise continuously, cloth to ripple in wind, and a camera to dolly smoothly past a subject while preserving 3D parallax.",
            ],
          },
          {
            heading: "What changes when you write a video prompt",
            body: [
              "Because the model must allocate attention across both visual detail AND motion physics over time, cramming a feature-film screenplay into a 6-second prompt overwhelms it. Objects morph, limbs multiply, or the camera lurches unpredictably.",
              "Study the Dancer in a Chalk Cloud plate above: it wins because it commits to one dark studio backdrop, one crisp slow-motion action (clapping chalk-dusted hands), and clean lighting that makes the flying powder particles easy for the model to track frame by frame.",
            ],
            bullets: [
              "Images reward rich static composition; videos reward one clear beat of physical action.",
              "Always separate camera motion ('slow push-in') from subject motion ('turns head toward window').",
              "Environmental motion (wind, rain, steam, light reflections) adds realism without destabilizing main geometry.",
            ],
            callout: {
              type: "warning",
              text: "Avoid requesting hard cuts, scene transitions, or complex multi-step plots inside a single generation. Prompt one continuous shot at a time, then edit shots together.",
            },
          },
        ],
        activity: {
          type: "fix",
          title: "Diagnostic: Why did this 6-second video clip collapse?",
          prompt: "Prompt: 'A detective runs down a rainy alley, jumps into a red sports car, drives onto a bridge, escapes a helicopter, and arrives at a neon skyscraper penthouse.' Halfway through, the car morphs into a helicopter. What went wrong?",
          options: [
            {
              text: "Five separate scenes and actions were jammed into one short clip, overwhelming space-time coherence.",
              correct: true,
              explain: "Exactly right. Video models excel at one continuous shot and one primary beat of motion (5–10s). Break multi-beat stories into individual shots and edit them together.",
            },
            {
              text: "The prompt forgot to say '60fps 8K ultra HD'.",
              correct: false,
              explain: "Resolution/framerate buzzwords don't solve multi-scene narrative overload—the model still tries to compress five scenes into a few seconds.",
            },
            {
              text: "AI video models cannot render rain and cars in the same shot.",
              correct: false,
              explain: "Rain and cars work great in a single shot—as long as the prompt commits to one continuous shot (e.g., 'low tracking shot following a detective sprinting down a rain-slicked alley toward a parked red coupe').",
            },
          ],
        },
      },
      {
        slug: "model-families-2026",
        title: "Knowing your tools: Midjourney, Grok Imagine, GPT Image, Imagen & Veo",
        summary: "Every major image and video model has a different 'native dialect'. Learn what each family responds to best.",
        minutes: 8,
        plateId: "seed_comic_q_rooftop_courier",
        sources: ["midjourney-basics", "xai-docs", "openai-image-gen", "google-imagen-guide", "google-gemini-video"],
        keyTakeaways: [
          "There is no single 'best' model—each family balances aesthetic flair, literal instruction following, text rendering, and speed differently.",
          "Midjourney rewards crisp, evocative visual phrasing and photographic/artistic direction; LLM-backed models (GPT Image, Gemini, Grok) excel at full natural sentences and spatial instructions.",
          "Knowing a model's dialect saves dozens of wasted retries.",
        ],
        sections: [
          {
            heading: "Two broad prompting dialects",
            body: [
              "While visual models keep converging toward natural language, you will still notice two major dialects in practice:",
              "First, aesthetic-tuned diffusion/DiT models like Midjourney V7 / V8.2 respond extraordinarily well to tight, evocative descriptions of composition, lens, light, and physical art media. They default toward dramatic beauty, so guardrails matter when you want plain documentary realism.",
              "Second, LLM-coupled and multimodal models like GPT Image, Gemini Imagen / Nano Banana, and Grok Imagine 2.0 excel at following literal spatial relationships, multi-object layouts, exact quoted text inside signs, and conversational follow-up edits.",
            ],
            bullets: [
              "Midjourney (V7 / V8.2): Rich editorial composition, illustration, comic/concept art, atmospheric light, powerful parameters (--ar, --sref, --stylize).",
              "Grok Imagine 2.0 & Video 1.5: Fast, crisp natural-language adherence, grounded street/documentary realism, smooth camera pushes and atmospheric motion.",
              "OpenAI GPT Image: Top-tier exact typography, infographics, multi-object instruction following, and iterative conversational edits.",
              "Google Imagen & Veo: Strong photographic realism, lighting control, first/last frame video anchoring, and integrated soundscape/dialogue generation.",
            ],
          },
          {
            heading: "Match the model to the job",
            body: [
              "Experts don't fight a model's strengths—they route tasks strategically. Need a poster with crisp spelled-out typography or a diagram? Start with GPT Image or Imagen. Need dramatic comic ink composition like the Rooftop Courier plate above? Midjourney V8.2 shines. Need a slow, naturalistic camera push across mist or city dusk? Grok Imagine Video 1.5 or Veo nails it.",
            ],
            callout: {
              type: "tip",
              text: "Browse PromptShare's Images and Videos pages with the Model filter toggled to compare how Midjourney and Grok Imagine interpret similar subjects.",
            },
          },
        ],
        activity: {
          type: "fix",
          title: "Pick the Right Tool & Strategy",
          prompt: "You need an editorial coffee-shop menu board featuring three exact legible drink names and prices, followed by a quick edit changing one price from $5 to $6 without altering the rest of the image. Which approach fits best?",
          options: [
            {
              text: "Use a multimodal LLM-backed image model (like GPT Image or Gemini image editing) with exact quoted text, then run a targeted edit turn.",
              correct: true,
              explain: "Correct! Multimodal models with native instruction following and conversational editing excel at exact typography and surgical single-detail updates.",
            },
            {
              text: "Write a 200-word poetic mood description without quoting the menu text and hope the model spells it right.",
              correct: false,
              explain: "Without quoting exact short strings and choosing a strong text-rendering model, menus usually turn into garbled pseudo-letters.",
            },
            {
              text: "Generate a 10-second video and take a screenshot of one frame.",
              correct: false,
              explain: "Video models allocate capacity to motion and are much worse at crisp small typography than dedicated still image models.",
            },
          ],
        },
      },
      {
        slug: "ethics-provenance-rights",
        title: "Copyright, C2PA provenance, SynthID, and safe creative habits",
        summary: "What you can legally own, how provenance standards work, and how to prompt original styles without copying living artists.",
        minutes: 7,
        plateId: "seed_anime_q_mountain_onsen_adult",
        sources: ["us-copyright-ai", "c2pa", "deepmind-synthid", "anthropic-prompting"],
        keyTakeaways: [
          "Under current U.S. Copyright Office guidance, purely AI-generated pixels from a text prompt alone generally lack human authorship—though substantial human arrangement, editing, and selection can be protected.",
          "C2PA Content Credentials and invisible watermarks like SynthID are becoming standard across major platforms for transparent provenance.",
          "Describing visual techniques, materials, and lighting produces better—and more original—results than name-dropping living artists or trademarked IP.",
        ],
        sections: [
          {
            heading: "Human authorship and commercial use",
            body: [
              "Always check two things before using AI visuals commercially: your model provider's terms of service (most paid plans grant commercial usage rights, while some free tiers restrict them) and copyright law in your jurisdiction.",
              "The U.S. Copyright Office has consistently emphasized human authorship: typing a short prompt and accepting a raw output does not typically qualify for copyright registration on those generated pixels. However, when you combine AI assets with meaningful human creative direction—such as custom layout, illustration overpainting, editing a multi-shot film, or original writing—your human contributions remain protectable.",
            ],
          },
          {
            heading: "Provenance: C2PA and SynthID",
            body: [
              "As synthetic imagery becomes indistinguishable from camera photography, open provenance standards are stepping in. C2PA (Coalition for Content Provenance and Authenticity) embeds cryptographically signed metadata ('Content Credentials') recording which model created or edited a file.",
              "Because file metadata can be stripped by screenshots or re-compression, labs like Google DeepMind also embed imperceptible pixel and audio watermarks such as SynthID that survive cropping and social-media compression.",
            ],
          },
          {
            heading: "Prompting original worlds instead of cloning IP",
            body: [
              "Notice how PromptShare's comic and anime plates explicitly avoid trademarked characters and living artist names—writing 'an original masked courier in a patchwork trench coat' or describing brushwork, lighting, and period movement instead. Beyond legal safety, describing concrete visual ingredients gives you far finer control than using another creator's name as a crutch.",
            ],
            bullets: [
              "Describe medium, palette, brushwork, and lens instead of living artists' names.",
              "Avoid real people's likenesses without explicit consent.",
              "Keep a clean guardrail habit ('original character', 'no watermarks', 'no brand logos') for publishable work.",
            ],
          },
        ],
        activity: {
          type: "fix",
          title: "Real-World Rights & Originality Check",
          prompt: "You're creating header artwork for a client's indie sci-fi book and want a moody illustrated look. Which prompt is safest AND gives you the strongest creative control?",
          options: [
            {
              text: "Describe original world details and physical craft: 'Gouache and ink sci-fi book illustration of a lone botanist tending bioluminescent ferns inside a cracked glass dome, muted teal and ochre palette, fine linework, no text.'",
              correct: true,
              explain: "Spot on. You avoid trademark/living-artist issues while explicitly controlling medium, palette, subject, and framing.",
            },
            {
              text: "Prompt 'Star Wars Jedi standing on Tatooine in the exact style of [famous living concept artist]'.",
              correct: false,
              explain: "Using trademarked franchise IP and mimicking a specific living artist creates clear legal and ethical risk for client work.",
            },
            {
              text: "Generate an image and strip its C2PA metadata so nobody knows AI was used.",
              correct: false,
              explain: "Intentionally hiding provenance violates client trust and platform disclosure policies—and invisible watermarks may still remain.",
            },
          ],
        },
      },
    ],
  },

  /* ===================================================================== */
  /* COURSE 2: PROMPT ANATOMY (THE 8-ROLE FRAMEWORK)                       */
  /* ===================================================================== */
  {
    slug: "prompt-anatomy",
    stage: 2,
    level: "beginner",
    levelLabel: "Beginner",
    roleAccent: "subject",
    title: "Prompt Anatomy: The 8-Role Framework",
    tagline: "Break any visual prompt into the exact jobs its words perform.",
    description:
      "This course connects everything you see across PromptShare's gallery into a repeatable writing system. Synthesizing Google's Imagen guide, Midjourney's prompt basics, OpenAI's prompt guide, and Anthropic's clarity principles, you will learn how to build crystal-clear visual prompts using 8 distinct functional roles.",
    outcomes: [
      "Identify which of the 8 roles every phrase in an image or video prompt performs.",
      "Write concrete subjects and grounded places that eliminate muddy compositions.",
      "Replace generic quality buzzwords with 1–2 tactile anchor details.",
      "Use positive guardrails cleanly and refine outputs in a disciplined 3-pass loop.",
    ],
    modules: [
      {
        slug: "the-eight-roles",
        title: "The 8 jobs every visual prompt phrase can do",
        summary: "Why great prompts read like structured recipes: Subject, Place, Style, Light, Camera, Motion, Detail, and Guardrail.",
        minutes: 8,
        plateId: "seed_cities_q_istanbul_bosphorus",
        sources: ["google-imagen-guide", "midjourney-basics", "anthropic-prompting", "openai-prompting"],
        keyTakeaways: [
          "Every influential phrase on PromptShare maps to one of 8 roles—each answering a distinct visual question.",
          "You don't need all 8 roles in every prompt; 4–6 deliberate roles beat 15 competing ideas.",
          "When an output looks wrong, knowing the 8 roles immediately tells you which single lever to adjust.",
        ],
        sections: [
          {
            heading: "Anatomy beats guesswork",
            body: [
              "When beginners get a disappointing AI image, they usually rewrite the whole prompt from scratch. Experts diagnose which specific job failed: was the Subject unclear? Was the Light too flat? Was the Camera too close? Did a missing Guardrail let unwanted text creep in?",
              "PromptShare organizes visual prompting into 8 clean roles—the same 8 colors you see marking prompts across the gallery and the Words glossary:",
            ],
            bullets: [
              "Subject — Who or what is the focal point, and what are they doing?",
              "Place — Where it happens: location, architecture, landscape, or backdrop.",
              "Style — Medium and aesthetic look: photoreal, documentary, comic ink, oil painting, palette.",
              "Light & weather — Time of day, light direction, practical lamps, fog, rain, atmosphere.",
              "Camera & framing — Shot distance (wide, close-up, macro), angle (overhead, low-angle), lens behavior.",
              "Motion & time — Video movement: camera motion, subject action, speed, and pacing.",
              "Detail — The 1–2 concrete foreground/texture cues that prevent a generic output.",
              "Guardrail — Explicit boundaries keeping unwanted elements out ('no text', 'not street level').",
            ],
          },
          {
            heading: "Reading a real plate through the 8 roles",
            body: [
              "Examine the Istanbul Bosphorus plate above. In under 30 words, it hits five roles cleanly: 'Wide' + 'expansive strait city panorama from elevated distance' (Camera), 'Istanbul skyline along the Bosphorus' (Subject/Place), 'dusk' (Light), 'mosque domes and minarets among dense hills' + 'ferry wakes on dark water' (Detail), and 'not street level' (Guardrail).",
              "Notice what's missing: there is zero hype ('hyperrealistic 8k masterpiece'). The precision of the five roles does all the heavy lifting.",
            ],
          },
        ],
        activity: {
          type: "classify",
          title: "Interactive Dissector: Classify the 8 Prompt Roles",
          instruction: "Click each highlighted phrase below and assign the role job it performs in this prompt.",
          items: [
            { phrase: "Wide", role: "camera", explain: "'Wide' sets Camera & framing—pulling the lens back so the entire strait dominates the frame." },
            { phrase: "Istanbul skyline along the Bosphorus", role: "subject", explain: "Names the primary Subject and architectural focal mass." },
            { phrase: "dusk", role: "light", explain: "Sets Light & weather—balancing warm golden domes against a twilight blue sky." },
            { phrase: "ferry wakes on dark water", role: "detail", explain: "A concrete Detail that adds scale and movement to an otherwise flat water surface." },
            { phrase: "not street level", role: "guard", explain: "A Guardrail blocking the model from dropping the camera down into a street alley." },
          ],
        },
      },
      {
        slug: "subjects-and-places",
        title: "Specific subjects and grounded places",
        summary: "Concrete nouns and active verbs beat vague adjectives every single time. Learn how to anchor your scene.",
        minutes: 8,
        plateId: "seed_street_q_paris_cafe",
        sources: ["google-imagen-guide", "openai-image-gen", "midjourney-basics"],
        keyTakeaways: [
          "Swap category nouns ('a bird', 'a building', 'a person') for specific visual nouns ('a weathered wooden fishing skiff', 'wicker cafe chairs').",
          "Give subjects a clear physical posture or action—even in still images, implied action creates life.",
          "Anchor the subject spatially inside the Place ('seated beside a rain-streaked café window', not just 'in a city').",
        ],
        sections: [
          {
            heading: "The concreteness ladder",
            body: [
              "Both Google's Imagen Prompt Guide and Midjourney's documentation emphasize specificity of nouns over stacks of adjectives. Every time you step down the 'concreteness ladder', the model stops guessing:",
            ],
            callout: {
              type: "example",
              text: "Level 1 (Vague): A woman in a workshop.\nLevel 2 (Better): An older potter working in a sunlit studio.\nLevel 3 (Concrete): A woman in her sixties with silver braids shaping wet terracotta clay on a spinning wheel beside a tall dusty workshop window.",
            },
          },
          {
            heading: "Grounding Subject inside Place",
            body: [
              "A common mistake is describing a detailed subject and then tacking on a disconnected background ('a cyberpunk courier, Tokyo'). Without spatial prepositions—'leaning against', 'crossing', 'framed under', 'reflected in'—models often paste the subject awkwardly onto a blurry backdrop like a green-screen composite.",
              "Look at the Paris Cafe Terrace plate above: naming the 'sidewalk terrace at street level with wicker chairs and soft passerby motion' seamlessly fuses architecture, props, and human presence into one believable place.",
            ],
          },
        ],
        activity: {
          type: "upgrade",
          title: "Interactive Lab: Climb the Concreteness Ladder",
          basePrompt: "A person in a cool futuristic market at night",
          steps: [
            {
              label: "Specify the Place & architecture",
              role: "setting",
              phrase: "Crowded cyberpunk night market under overhead cable webs",
              explain: "Replaces 'futuristic market' with layered overhead spatial structure.",
            },
            {
              label: "Ground concrete stalls & props",
              role: "subject",
              phrase: "rows of glowing bio-lamp stalls and steaming synth-noodle counters",
              explain: "Gives the scene unmistakable foreground subjects and warm-vs-cool practical lights.",
            },
            {
              label: "Add natural human action",
              role: "detail",
              phrase: "rain-coated commuters pausing at counters, wet pavement reflections",
              explain: "Integrates people naturally into the space instead of posing them at the camera.",
            },
            {
              label: "Set framing & style",
              role: "camera",
              phrase: "street-level 35mm documentary photograph, candid depth",
              explain: "Anchors eye-level perspective and photographic realism.",
            },
          ],
        },
      },
      {
        slug: "specificity-and-detail",
        title: "Anchor details that cure the generic 'AI look'",
        summary: "One lived-in imperfection or foreground cue does more than ten 'ultra-detailed 8K' tags.",
        minutes: 8,
        plateId: "seed_portraits_q_amber_spectacles",
        sources: ["midjourney-basics", "google-imagen-guide", "openai-image-gen"],
        keyTakeaways: [
          "The 'AI look' comes from overly smooth surfaces, symmetrical staging, and unmotivated studio perfection.",
          "One or two tactile anchor details (tortoiseshell frames, chalk dust, scuffed leather, rain on glass) force believable micro-texture.",
          "Stop at 2–3 anchor details; listing 15 tiny objects causes visual clutter and ignored tokens.",
        ],
        sections: [
          {
            heading: "Why '8K hyperdetailed masterpiece' backfires",
            body: [
              "When you tell a modern generator 'ultra-detailed, hyperrealistic, HDR, masterpiece', you steer it toward heavily processed, hyper-sharpened stock-render aesthetics: plastic skin, glowing eyes, overly saturated orange-and-teal skies.",
              "What actually convinces the human eye that an image is real is localized, authentic detail: natural freckles, stray hairs catching window light, slight lens vignette, creases in fabric, condensation on a glass, or ferry wakes disturbing dark water.",
            ],
            callout: {
              type: "insight",
              text: "Think like a production designer: pick 2 physical textures the viewer could almost touch (wet basalt, brushed brass, raw linen, tortoiseshell acetate) and let everything else breathe.",
            },
          },
          {
            heading: "The rule of 2–3 details",
            body: [
              "Study the Amber Spectacles plate above. Instead of listing every eyelash and fabric stitch, it anchors on 'amber tortoiseshell spectacles and soft freckles' plus directional light. Because the model only has to solve a few focal details, it renders them with extraordinary fidelity.",
            ],
            bullets: [
              "Good detail anchors: material wear ('chipped enamel', 'salt-crusted timber'), weather traces ('beads of dew on spiderweb'), light interaction ('warm glare on tortoiseshell frames').",
              "Bad detail spam: listing exact jewelry, shoe laces, wristwatch brand, background poster text, and five props in one medium shot.",
            ],
          },
        ],
        activity: {
          type: "fix",
          title: "Kill the Plastic 'AI Look'",
          prompt: "Your portrait prompt 'beautiful woman, ultra realistic, 8k, HDR, flawless skin, symmetrical face, cinematic masterpiece' keeps returning waxy, mannequin-like portraits. What is the single highest-impact rewrite?",
          options: [
            {
              text: "Remove 'flawless/8k/HDR/masterpiece' and add natural tactile cues: 'Editorial portrait on 85mm lens, natural skin texture with light freckles, loose stray hairs catching soft overcast window light, candid gaze.'",
              correct: true,
              explain: "Yes! Replacing perfection buzzwords with real optical and tactile cues ('natural skin texture', 'stray hairs', 'soft overcast window light') immediately breaks the waxy CGI look.",
            },
            {
              text: "Add '16K, photorealistic, unreal engine 5, raytracing' to push realism higher.",
              correct: false,
              explain: "3D engine tags like 'unreal engine 5' and 'raytracing' push the model *closer* to synthetic CGI, not real photography.",
            },
            {
              text: "Keep the same prompt but repeat the word 'realistic' three times.",
              correct: false,
              explain: "Repeating abstract adjectives rarely fixes waxy texture; concrete light and surface cues do.",
            },
          ],
        },
      },
      {
        slug: "guardrails-and-negatives",
        title: "Guardrails: telling models what NOT to do",
        summary: "Why saying 'no clouds' sometimes adds clouds—and how to write guardrails that actually work across models.",
        minutes: 8,
        plateId: "seed_street_q_tokyo_crosswalk",
        sources: ["google-prompting", "google-imagen-guide", "midjourney-params", "anthropic-prompting"],
        keyTakeaways: [
          "Positive framing ('clear empty blue sky') usually outperforms negative framing ('no clouds') because encoders still activate the mentioned noun.",
          "Reserve Guardrails for persistent default failure modes: watermarks, garbled text, wrong camera elevation, or unwanted stylistic drift.",
          "Use dedicated negative parameters (like Midjourney's --no) when supported, or short explicit guardrails at the end of natural-language prompts.",
        ],
        sections: [
          {
            heading: "The pink-elephant trap",
            body: [
              "If someone says 'don't picture a pink elephant', you immediately picture one. Many diffusion text encoders behave the exact same way: writing 'a peaceful alpine lake with no boats, no hikers, no cabins, no power lines' floods the prompt's tokens with 'boats', 'hikers', 'cabins', and 'power lines'—often summoning them into the picture!",
              "Google's official Imagen and Gemini prompting guides both recommend flipping negative wishes into positive visual descriptions whenever possible: instead of 'no harsh shadows, no crowds', write 'soft overcast light, empty quiet street'.",
            ],
            callout: {
              type: "example",
              text: "Fragile negative list: A Tokyo crosswalk, no blurry faces, no weird hands, no cartoon style, no daytime, no sunny sky.\nClean positive + targeted guardrail: Photoreal Tokyo crosswalk at night from street level, wet asphalt neon reflections, candid documentary distance — no watermarks, no readable logos.",
            },
          },
          {
            heading: "When guardrails ARE essential",
            body: [
              "Guardrails earn their place when a model has a strong training bias you must explicitly override. On PromptShare, notice the recurring high-value guardrails in our Words glossary:",
            ],
            bullets: [
              "'not street level' — overrides a city prompt's strong tendency to drop the camera onto a sidewalk.",
              "'no text, no watermark' — prevents pseudo-typography on signs, books, and magazine-style layouts.",
              "'no readable faces' — keeps distant crowds natural without distorted miniature faces.",
              "Dedicated syntax: in Midjourney, `--no text, watermark, frame` mathematically subtracts those concepts instead of blending them into the positive prompt.",
            ],
          },
        ],
        activity: {
          type: "fix",
          title: "Fix the Backfiring Negative Prompt",
          prompt: "You want an empty desert highway at dawn, but your prompt 'desert highway, no cars, no trucks, no billboards, no people, no clouds' keeps spawning a rusty pickup truck and billboards. How do you fix it?",
          options: [
            {
              text: "Switch to positive description + minimal guardrail: 'Empty two-lane asphalt highway stretching straight through barren Mojave scrubland under a clear pale dawn sky, solitary stillness, no vehicles.'",
              correct: true,
              explain: "Correct! Removing the laundry list of forbidden nouns ('trucks', 'billboards', 'people', 'clouds') stops activating those tokens, while 'empty', 'barren', and 'clear pale dawn sky' paint the exact uncluttered scene.",
            },
            {
              text: "Put 'NO CARS, NO TRUCKS, NO BILLBOARDS' in ALL CAPS so the model obeys.",
              correct: false,
              explain: "ALL CAPS doesn't reliably override token activation in diffusion text encoders and can even distort tokenization.",
            },
            {
              text: "Add 10 more forbidden objects ('no motorcycles, no buses, no pedestrians...') to be thorough.",
              correct: false,
              explain: "Adding more forbidden nouns worsens the pink-elephant effect and dilutes attention on the actual landscape.",
            },
          ],
        },
      },
      {
        slug: "iterative-refinement",
        title: "The 3-pass prompt loop: block in, direct, polish",
        summary: "Nobody nails a complex shot on try #1. Borrow Anthropic's and OpenAI's disciplined iteration loop for visual work.",
        minutes: 8,
        plateId: "seed_fantasy_q_ice_throne",
        sources: ["anthropic-prompting", "openai-prompting", "google-prompting", "anthropic-courses"],
        keyTakeaways: [
          "Treat prompting as a 3-pass craft: Pass 1 blocks in Subject + Place + Framing; Pass 2 directs Light + Style; Pass 3 adds Anchor Details + Guardrails.",
          "Change ONE variable per iteration so you actually learn what caused the improvement.",
          "Save working prompts and annotate what each phrase did—building your own personal glossary.",
        ],
        sections: [
          {
            heading: "Why changing five things at once teaches nothing",
            body: [
              "When an output misses the mark, the instinct is to rewrite everything in frustration. Both Anthropic's and OpenAI's prompt engineering guides warn against this: if you alter subject, lighting, lens, and style all at once, you can't tell which change fixed the flaw and which one introduced a new artifact.",
              "Instead, work in three quick, controlled passes:",
            ],
            bullets: [
              "Pass 1 — Block In (Composition): Verify that Subject, Place, and Camera angle land the right silhouette and framing.",
              "Pass 2 — Direct Mood (Light & Style): Lock in time of day, light source, color temperature, and artistic medium.",
              "Pass 3 — Polish & Guard (Detail & Guardrails): Add 1–2 foreground anchor details and add a guardrail only for flaws you actually observed in Pass 2.",
            ],
          },
          {
            heading: "Diagnose before editing",
            body: [
              "Before touching a word between passes, ask one question: 'What is the #1 visual defect in this frame?' If the camera is too tight, touch only the Camera phrase. If the lighting feels flat, touch only Light & weather. Look at the Ice Throne Hall plate above—blocking the crystalline hall first, then adding 'aurora light' and 'frozen chandeliers', builds dramatic depth without clutter.",
            ],
            callout: {
              type: "tip",
              text: "Keep a tiny scratchpad of 'proven phrases' that consistently deliver your favorite light or lens looks—just like PromptShare's Words section.",
            },
          },
        ],
        activity: {
          type: "upgrade",
          title: "Practice the 3-Pass Loop on an Ice Hall",
          basePrompt: "Ice throne room",
          steps: [
            {
              label: "Pass 1: Block in Subject, Place & Framing",
              role: "camera",
              phrase: "Wide symmetrical view of a towering crystalline ice throne hall",
              explain: "Establishes grand scale, symmetry, and architectural structure first.",
            },
            {
              label: "Pass 2: Direct Style & Light",
              role: "light",
              phrase: "fantasy illustration, pale emerald aurora light filtering through vaulted glacial ceilings",
              explain: "Sets medium and a motivated, color-rich overhead light source.",
            },
            {
              label: "Pass 3a: Add Tactile Anchor Detail",
              role: "detail",
              phrase: "hanging frozen chandeliers and frost-veined reflections across polished ice floor",
              explain: "Adds vertical foreground/midground texture and floor bounce light.",
            },
            {
              label: "Pass 3b: Apply Targeted Guardrail",
              role: "guard",
              phrase: "empty hall, no people, no text",
              explain: "Keeps the throne room monumental and clean of distracting tiny figures.",
            },
          ],
        },
      },
    ],
  },
];
