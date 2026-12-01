/**
 * Courses 5 & 6: Advanced -> Expert
 *   5. Advanced Control, Consistency & Hybrid Workflows
 *   6. Expert Craft: Debugging, Multi-Shot Directing & Systems
 */

export const courses56 = [
  /* ===================================================================== */
  /* COURSE 5: ADVANCED CONTROL, CONSISTENCY & HYBRID WORKFLOWS            */
  /* ===================================================================== */
  {
    slug: "advanced-control-workflows",
    stage: 5,
    level: "advanced",
    levelLabel: "Advanced",
    roleAccent: "style",
    title: "Advanced Control, Consistency & Hybrid Workflows",
    tagline: "Go beyond text-only rolls: keyframes, consistency, parameters, and surgical edits.",
    description:
      "Text prompting alone hits a ceiling when you need the exact same character across six shots, a pixel-accurate keyframe, or a surgical edit. Synthesizing ControlNet research, Midjourney parameter docs, OpenAI image editing, Google Veo Image-to-Video, and xAI Imagine editing workflows, this course teaches production-grade control.",
    outcomes: [
      "Master the Image-to-Video (I2V) workflow so you lock look-dev before animating motion.",
      "Maintain consistent characters, wardrobes, and visual worlds across multiple outputs.",
      "Tune aspect ratios, seeds, guidance scale (CFG), and stylization deliberately.",
      "Decide cleanly between full regeneration, regional inpainting, first/last frame bridging, and spatial references.",
    ],
    modules: [
      {
        slug: "image-to-video-pipeline",
        title: "Image-first video: why pros generate the keyframe before animating",
        summary: "Separating visual look development from motion direction is the #1 workflow upgrade in AI filmmaking.",
        minutes: 9,
        plateId: "seed_video_futuristic_europa_station",
        sources: ["google-gemini-video", "google-veo-guide", "runway-prompting", "xai-docs"],
        keyTakeaways: [
          "Generating a still image first lets you nail composition, lighting, face, and wardrobe cheaply—then feed that locked frame into Image-to-Video (I2V).",
          "In I2V prompts, DO NOT re-describe every visual detail already in the image; focus 80% of the prompt on camera motion, subject action, and environmental physics.",
          "Re-describing static details slightly differently from the keyframe causes the video to morph or fight the starting frame.",
        ],
        sections: [
          {
            heading: "Why text-to-video alone is the hard way",
            body: [
              "When you prompt text-to-video directly, the model has to solve two hard problems simultaneously on every roll: designing an appealing frame AND animating smooth physics. If the lighting is great but the character's jacket looks wrong, you lose the motion when you reroll.",
              "Professional AI filmmakers split the job into two stages: Stage 1 uses a top still-image model to lock the exact composition, lighting, and character design as a keyframe. Stage 2 feeds that locked frame into Image-to-Video (Veo, Grok Imagine Video, Runway, Sora) and writes a clean, motion-focused prompt.",
            ],
          },
          {
            heading: "How an I2V prompt differs from a T2V prompt",
            body: [
              "Runway's and Google Veo's official guides stress the exact same rule: the input image already supplies the subject's face, clothes, colors, and architecture. Repeating all of those adjectives in text wastes attention—and if your wording contradicts a tiny detail in the image, the video hallucinates morphing transitions.",
            ],
            callout: {
              type: "example",
              text: "T2V prompt: Slow wide push across the cracked ice plains of Europa, an amber-lit drill station glows on the horizon beneath Jupiter's swirling bands, windblown ice crystals...\nClean I2V prompt (given that exact Europa keyframe): Slow steady forward camera push toward the glowing drill station; fine ice crystals drift left-to-right across the cracked ice plain while warm amber beacon lights pulse gently.",
            },
          },
        ],
        activity: {
          type: "fix",
          title: "Convert a Redundant I2V Prompt into a Clean Motion Prompt",
          prompt: "You already generated a perfect still keyframe of a woman holding a clear umbrella in the rain from directly overhead. You upload it to an Image-to-Video model. Which prompt will preserve the frame cleanest?",
          options: [
            {
              text: "'Static top-down camera; raindrops patter and stream down the clear umbrella canopy as she shifts her gaze slightly upward and blinks softly.'",
              correct: true,
              explain: "Exact! It keeps the camera aligned with the keyframe's angle and directs only the physics and subtle subject motion.",
            },
            {
              text: "'Wide low-angle shot of a woman in a red raincoat on a sunny street pulling out an umbrella.'",
              correct: false,
              explain: "Contradicting the uploaded keyframe's angle, weather, and clothing forces jarring morphs and melts the starting frame.",
            },
            {
              text: "'Ultra-detailed 8K masterpiece photo of a woman with an umbrella, DSLR 85mm, bokeh, cinematic color grade.'",
              correct: false,
              explain: "All style/camera static descriptors are already baked into the keyframe—leaving zero motion direction causes either a frozen clip or random unpredictable drift.",
            },
          ],
        },
      },
      {
        slug: "character-and-style-consistency",
        title: "Keeping characters, outfits, and worlds consistent across shots",
        summary: "Combine repeatable visual anchors, reference images, and palette locks so Shot 4 looks like it belongs with Shot 1.",
        minutes: 10,
        plateId: "seed_video_portraits_reflection_subway",
        sources: ["google-gemini-image", "midjourney-params", "openai-image-gen", "google-gemini-video"],
        keyTakeaways: [
          "Define a reusable 'Character Anchor Block' (3–5 unmistakable traits: age, hair silhouette, signature jacket/color, glasses/scarf) and paste it verbatim across shots.",
          "Combine text anchors with visual references—style references (--sref), character references, or multi-image conditioning in Gemini/GPT Image.",
          "Distinctive silhouettes and signature props hold consistency far better than subtle facial descriptors alone.",
        ],
        sections: [
          {
            heading: "Build a reusable Character Anchor Block",
            body: [
              "If Shot 1 calls your protagonist 'a man on a train' and Shot 2 calls him 'a young commuter in a dark coat', the model will generate two completely different people. Write a locked 15-to-25-word Character Anchor Block and keep it identical in every shot:",
            ],
            callout: {
              type: "example",
              text: "Locked Character Anchor: 'a man in his thirties with a short trimmed beard, dark olive wool overcoat, and a worn charcoal knit scarf'\nShot 1: Gentle shot through a night train window of [Anchor] gazing at passing city reflections...\nShot 2: Wide platform shot as [Anchor] steps off a commuter train onto rain-slicked concrete...",
            },
          },
          {
            heading: "Reference-driven consistency (style & character)",
            body: [
              "Modern platforms give you direct visual locks beyond text: Midjourney's Style Reference (`--sref`) transfers lighting and palette DNA across unrelated scenes; OpenAI GPT Image and Gemini multimodal generation accept 1–3 reference images of your character (e.g., a neutral turnaround sheet showing front, side, and 3/4 view) and place them reliably into brand-new angles and settings.",
            ],
            bullets: [
              "Generate a clean neutral-lit 'character sheet' first before placing the character in dramatic night lighting.",
              "Give each character one unmistakable color/prop anchor (amber tortoiseshell glasses, olive wool coat, silver braids).",
              "Keep lighting language and lens focal length consistent across all shots in the same scene.",
            ],
          },
        ],
        activity: {
          type: "upgrade",
          title: "Build a Reusable Character Consistency Anchor",
          basePrompt: "A woman exploring a rainy city",
          steps: [
            {
              label: "Lock clear age & hair silhouette",
              role: "subject",
              phrase: "a woman in her early forties with shoulder-length dark wavy hair tucked behind one ear",
              explain: "Gives repeatable age and hair geometry across camera angles.",
            },
            {
              label: "Add an unmistakable signature garment",
              role: "detail",
              phrase: "wearing a structured mustard-ochre raincoat over a charcoal turtleneck",
              explain: "A bold signature coat color anchors continuity instantaneously from wide shots to close-ups.",
            },
            {
              label: "Add a consistent personal prop",
              role: "detail",
              phrase: "carrying a worn brown leather satchel and a clear dome umbrella",
              explain: "Consistent props bridge wide establishing frames and tight detail inserts.",
            },
            {
              label: "Lock recurring scene palette",
              role: "light",
              phrase: "cool slate twilight rain with warm tungsten storefront reflections",
              explain: "Keeping light temperature consistent ensures shots cut together seamlessly.",
            },
          ],
        },
      },
      {
        slug: "parameters-seeds-and-ratios",
        title: "Aspect ratios, seeds, guidance scale (CFG), and stylization",
        summary: "Understand the hidden knobs under the hood—so you compose for the frame and balance prompt strictness against polish.",
        minutes: 10,
        plateId: "seed_video_cyberpunk_aerial_cable_favela",
        sources: ["cfg", "hf-diffusion", "midjourney-params", "google-imagen-guide"],
        keyTakeaways: [
          "Aspect ratio changes composition—never generate a square 1:1 image and crop it to 16:9 cinema.",
          "Classifier-Free Guidance (CFG) controls how tightly the model obeys your prompt versus staying natural; too low drifts off-topic, too high burns colors and contrast.",
          "Seeds fix the starting noise pattern so you can run controlled A/B tests changing one single phrase at a time.",
        ],
        sections: [
          {
            heading: "Composing for aspect ratio",
            body: [
              "A 16:9 widescreen frame invites sweeping horizontal motion, wide skylines, and two-person dialogue blocking. A 9:16 vertical frame favors towering architecture, tall waterfalls, and full-body portraits. Always pick the target aspect ratio BEFORE generating so the model arranges negative space, horizon lines, and eye lines for that exact canvas.",
            ],
          },
          {
            heading: "Classifier-Free Guidance (CFG) and stylization",
            body: [
              "Under the hood of diffusion models lies Classifier-Free Guidance (Ho & Salimans, 2022). During denoising, the model predicts the image *with* your prompt and *without* your prompt, then pushes further in the prompt's direction multiplied by the guidance scale:",
            ],
            bullets: [
              "Low guidance (or low --stylize) — Natural, subtle, restrained, faithful to literal wording (great for documentary realism).",
              "Balanced guidance — Clean alignment with crisp lighting and coherent anatomy (best default for 90% of work).",
              "Over-cranked guidance — 'Deep-fried' look: oversaturated neon edges, harsh clipped shadows, and brittle textures.",
            ],
          },
          {
            heading: "Using seeds for scientific prompt testing",
            body: [
              "Remember Course 1: generation starts from random noise. A seed number locks that exact initial static grid. On models supporting seeds (Midjourney `--seed`, Imagen/FLUX/open diffusion APIs), locking the seed while swapping ONE phrase (`dusk` → `soft overcast`) shows you the exact isolated effect of that word.",
            ],
          },
        ],
        activity: {
          type: "fix",
          title: "Parameter Troubleshooting",
          prompt: "You cranked the guidance scale (CFG) to maximum trying to force a model to include every detail of your prompt, and now the image has crunchy oversaturated halos and harsh fried shadows. Why?",
          options: [
            {
              text: "Excessive Classifier-Free Guidance overshoots the natural image distribution, creating contrast clipping and oversaturated color artifacts. Lower CFG back into the balanced zone and simplify the prompt.",
              correct: true,
              explain: "Spot on! High CFG pushes denoising trajectories outside natural pixel statistics. Simplifying competing details + using moderate guidance gives far cleaner fidelity.",
            },
            {
              text: "The aspect ratio needs to be changed to 1:1 square.",
              correct: false,
              explain: "Aspect ratio affects composition, not CFG oversaturation artifacts.",
            },
            {
              text: "The seed number was too small—picking a 9-digit seed fixes color clipping.",
              correct: false,
              explain: "Seed numbers are just random-number initializers; larger numbers aren't higher quality.",
            },
          ],
        },
      },
      {
        slug: "editing-inpainting-and-extension",
        title: "Surgical fixes: inpainting, outpainting, and first/last frame bridging",
        summary: "Stop throwing away 95%-perfect outputs. Learn when to regenerate versus when to apply surgical edits.",
        minutes: 9,
        plateId: "seed_video_cyberpunk_chrome_koi",
        sources: ["openai-image-gen", "google-gemini-image", "google-gemini-video", "xai-docs"],
        keyTakeaways: [
          "If composition or lighting is broken, regenerate from scratch; if 90% is great and one object/hand/sign is flawed, use targeted editing or inpainting.",
          "In conversational image editing (GPT Image, Gemini, Grok Imagine Edit), state BOTH what changes AND what must stay untouched.",
          "First-and-last-frame video bridging lets you specify exact start and end keyframes so the model interpolates a controlled visual transition.",
        ],
        sections: [
          {
            heading: "The 90% rule: regenerate vs. edit",
            body: [
              "Beginners burn dozens of rolls regenerating an entire scene just to remove one awkward coffee cup or fix a crooked hand. Once composition, subject pose, and lighting hit 90% of your vision, switch to surgical editing:",
            ],
            bullets: [
              "Inpainting / region edit — Mask or specify only the flawed area ('replace the garbled background poster with plain weathered brick matching the dim warm shadow').",
              "Outpainting / expand — Extend a tight frame horizontally or vertically when you need room for headlines or a wider cinema crop.",
              "First + Last Frame video — Upload Frame A (closed lantern) and Frame B (glowing open lantern) to Veo or modern video tools, then prompt only the physical transition between them.",
            ],
            callout: {
              type: "tip",
              text: "When writing a conversational edit prompt, explicitly anchor preservation: 'Change the scarf color from red to deep slate blue; keep her pose, expression, lighting, camera angle, and background identical.'",
            },
          },
        ],
        activity: {
          type: "fix",
          title: "Decision Lab: Regenerate or Edit?",
          prompt: "You generated an editorial portrait where lighting, framing, freckles, and lens bokeh are extraordinary—but one background neon sign has misspelled letters. What is the smartest move?",
          options: [
            {
              text: "Run a targeted inpaint/edit instructing the model to replace the background sign with soft out-of-focus warm amber bokeh while keeping the subject and lighting identical.",
              correct: true,
              explain: "Correct! Preserving a 95%-great image with one clean regional edit beats gambling on a brand-new full regeneration.",
            },
            {
              text: "Discard the image completely and rewrite the entire prompt from zero.",
              correct: false,
              explain: "Full regeneration throws away lighting and expression magic that's already solved.",
            },
            {
              text: "Run the image through 6 consecutive full-image style transfers.",
              correct: false,
              explain: "Chaining full-image passes degrades sharpness and alters facial likeness.",
            },
          ],
        },
      },
      {
        slug: "structural-control-and-references",
        title: "Depth maps, pose references, ControlNet, and layout control",
        summary: "When exact geometry matters—architecture, product placement, specific human poses—text alone isn't enough.",
        minutes: 10,
        plateId: "seed_video_cyberpunk_bioluminescent_tattoo",
        sources: ["controlnet", "hf-diffusion", "mit-6s087", "openai-image-gen"],
        keyTakeaways: [
          "Text describes *what* should appear; spatial conditioning (ControlNet, depth maps, pose skeletons, rough sketches) locks *exactly where* it sits in pixels.",
          "Depth maps preserve 3D room/scene geometry while letting you completely restyle materials and lighting.",
          "Even without local ControlNet pipelines, sketching a rough block-in layout or using reference photos in multimodal models gives massive spatial control.",
        ],
        sections: [
          {
            heading: "How spatial conditioning works (ControlNet & beyond)",
            body: [
              "Introduced by Zhang, Rao & Agrawala (2023), ControlNet showed how to attach a lightweight spatial guide alongside text conditioning during diffusion. Instead of hoping words like 'arm raised slightly left at a 45-degree angle' land accurately, you hand the model a geometric map:",
            ],
            bullets: [
              "Pose (OpenPose skeleton) — Locks exact human body posture, head tilt, and limb placement across different outfits and styles.",
              "Depth map — Encodes distance from camera (near = bright, far = dark); ideal for restyling an interior room or 3D blockout without shifting walls.",
              "Edge / Canny / Lineart — Turns a clean architectural drawing, comic ink sketch, or product wireframe directly into fully lit rendered imagery.",
              "Multimodal reference sketches — Modern hosted models (GPT Image, Gemini) can read a rough hand-drawn box layout or reference photo alongside your text instructions.",
            ],
          },
          {
            heading: "Choosing the lightest tool that solves the problem",
            body: [
              "Don't over-engineer simple explorations with heavy multi-ControlNet stacks—text alone is faster for ideation. Reach for structural control the moment exact camera perspective, brand product silhouette, or multi-character blocking becomes non-negotiable.",
            ],
          },
        ],
        activity: {
          type: "fix",
          title: "Pick the Right Spatial Control",
          prompt: "An architect has a clean grey 3D clay render of a living room and wants to explore three lighting moods (morning sun, stormy dusk, warm evening lamps) without moving a single chair or window. Which method is ideal?",
          options: [
            {
              text: "Condition on the 3D render's Depth/Edge structure (or pass the clay render as an exact layout reference) while varying only the Lighting and Material prompt.",
              correct: true,
              explain: "Exact! Depth/edge conditioning locks every wall, window, and chair in 3D space while giving the model freedom to render realistic light, textures, and reflections.",
            },
            {
              text: "Try to describe the exact X/Y pixel coordinates of every chair in plain English text.",
              correct: false,
              explain: "Text prompts cannot reliably reproduce exact architectural CAD coordinates.",
            },
            {
              text: "Use only a Pose skeleton map.",
              correct: false,
              explain: "Pose maps track human joints, not room architecture and furniture depth.",
            },
          ],
        },
      },
    ],
  },

  /* ===================================================================== */
  /* COURSE 6: EXPERT PROMPT CRAFT                                         */
  /* ===================================================================== */
  {
    slug: "expert-prompt-craft",
    stage: 6,
    level: "expert",
    levelLabel: "Expert",
    roleAccent: "camera",
    title: "Expert Craft: Debugging, Multi-Shot Directing & Systems",
    tagline: "Think like a visual director and prompt systems engineer.",
    description:
      "The final stage turns good instincts into repeatable mastery. Drawing on Anthropic's evaluation and structured prompting principles, OpenAI's systematic debugging practices, Google's filmmaking frameworks, and MIT's foundation-model insights, you will debug tricky failure modes, prevent attribute bleed, translate briefs across models, direct cohesive multi-shot sequences, and build LLM prompt co-pilots.",
    outcomes: [
      "Diagnose and surgically fix the 10 most common image and video artifacts.",
      "Eliminate color and attribute bleed in complex multi-subject scenes.",
      "Translate one visual brief cleanly across Midjourney, Grok Imagine, GPT Image, Imagen, and Veo.",
      "Storyboard cohesive multi-shot AI sequences and use LLMs as structured visual prompt co-pilots.",
    ],
    modules: [
      {
        slug: "systematic-debugging",
        title: "Diagnostic playbook: fixing the 10 most common image & video flaws",
        summary: "When an output fails, map the symptom straight to its root cause—and change only the exact lever that fixes it.",
        minutes: 10,
        plateId: "seed_video_portraits_fisherwoman_mist",
        sources: ["anthropic-prompting", "openai-prompting", "google-veo-guide", "runway-prompting"],
        keyTakeaways: [
          "Every visual artifact has a predictable cause: plastic skin → quality buzzwords; jitter → conflicting camera moves; morphing → too many actions in one clip; muddy mood → unmotivated lighting.",
          "Treat debugging like engineering: isolate one failure symptom, form one hypothesis, change one phrase, compare side by side.",
          "Knowing when a prompt is *fighting itself* saves 80% of wasted generations.",
        ],
        sections: [
          {
            heading: "The Symptom → Root Cause → Surgical Fix matrix",
            body: [
              "Keep this field-tested diagnostic table in your head whenever an output falls short:",
            ],
            bullets: [
              "Waxy / plastic skin → Cause: 'flawless, 8k, HDR, hyperrealistic'. Fix: Replace with 'natural skin texture, soft overcast window light, 85mm candid photo'.",
              "Flat, lifeless lighting → Cause: Missing light source/time of day. Fix: Name one motivated light + shadow direction ('warm bedside lamp against cool dusk window').",
              "Subject cut off awkwardly → Cause: Wrong aspect ratio or missing shot scale. Fix: Match aspect ratio to subject + state shot scale first ('full-body wide shot').",
              "Crowds with melted faces → Cause: Too many mid-distance people. Fix: Add 'shallow depth of field, soft background passerby motion, no readable faces'.",
              "Video subject morphs mid-clip → Cause: Multi-beat script or abrupt action. Fix: Strip to ONE continuous physical motion + calm pacing ('slow, steady').",
              "Video camera jitters/warps → Cause: Two conflicting camera verbs or missing speed cue. Fix: Keep ONE slow trajectory ('gentle locked-off' or 'slow dolly push-in').",
              "Garbled unintended text → Cause: Storefronts/books/posters without a guardrail. Fix: Add 'no readable text, no watermarks' or quote 1–3 exact words.",
              "Background collapses into generic mush → Cause: Over-crowded prompt ignoring Place. Fix: Cut minor props and specify 1 clear foreground + 1 background landmark.",
            ],
          },
        ],
        activity: {
          type: "fix",
          title: "Expert Debugger: Isolate the Root Cause",
          prompt: "A video prompt reads: 'Epic drone sweep zooming fast through a bustling cyberpunk street while a courier backflips off a billboard reading \"FUTURE CITY 2099\", handheld shaky cam, 8K hyperrealistic.' The clip flickers wildly, the billboard text melts, and the courier's legs blur into sparks. What is the root cause?",
          options: [
            {
              text: "Three compounded failures: contradictory camera instructions (drone sweep + handheld shaky cam), fast acrobatic motion, and moving small typography inside one short clip.",
              correct: true,
              explain: "Master-level diagnosis! Fixing it requires committing to ONE smooth camera path (e.g., slow lateral tracking), one controlled motion beat, and either removing readable moving text or locking it on a slow still keyframe.",
            },
            {
              text: "Cyberpunk scenes cannot be generated in video models.",
              correct: false,
              explain: "PromptShare's own cyberpunk video plates (Chrome Koi, Hillside of Light Cables, Tea Ceremony) prove cyberpunk renders cleanly when camera and motion are disciplined.",
            },
            {
              text: "The prompt needs '120fps ultra smooth anti-flicker' appended to the end.",
              correct: false,
              explain: "Appending buzzwords can't resolve contradictory camera physics and moving-text overload.",
            },
          ],
        },
      },
      {
        slug: "attribute-binding-and-multi-subject",
        title: "Preventing color bleed and controlling multi-subject scenes",
        summary: "Why 'a woman in a red coat beside a man in a blue hat' turns into two people wearing purple—and how experts partition scenes.",
        minutes: 10,
        plateId: "seed_street_q_tokyo_crosswalk",
        sources: ["mit-6s087", "latent-diffusion", "openai-image-gen", "google-imagen-guide"],
        keyTakeaways: [
          "Attribute binding failure happens when cross-attention leaks colors or textures from Subject A onto Subject B.",
          "Partition multi-subject frames explicitly using spatial zones ('on the left', 'in the right foreground', 'further back').",
          "Limit distinct hero subjects in a single text-only prompt to 2–3 max; for complex casts, generate elements or use regional editing.",
        ],
        sections: [
          {
            heading: "Why attribute bleed happens",
            body: [
              "In cross-attention layers, every pixel attends to tokens across your whole prompt. When you write 'a tall chef in a red apron handing a green ceramic bowl to a baker in a yellow hat', strong color tokens ('red', 'green', 'yellow') often leak across adjacent objects—giving the baker a red hat or painting the bowl yellow.",
            ],
          },
          {
            heading: "4 techniques to lock attribute binding",
            body: [
              "Use clear spatial separation and disciplined color budgets:",
            ],
            bullets: [
              "Spatial anchoring — Assign explicit screen zones: 'On the left side of the frame, ... On the right side, ...'.",
              "Keep modifiers attached tightly — Write 'a dark-green glass bottle' instead of separating 'a bottle ... colored dark green'.",
              "Limit bold competing colors — One bold accent color against neutral tones rarely bleeds; four bright primaries almost always bleed.",
              "Use multimodal/LLM-backed models (GPT Image, Gemini) or regional inpainting when exact multi-subject color separation is mission-critical.",
            ],
            callout: {
              type: "example",
              text: "Bleed-prone: A man in a crimson coat and a woman in an emerald coat holding a yellow umbrella and blue bag.\nBleed-proof: Two commuters waiting at a dusk tram stop: on the left, a man in a charcoal wool coat holding a single warm-amber umbrella; on the right, a woman in a pale cream trench coat glancing down the tracks.",
            },
          },
        ],
        activity: {
          type: "fix",
          title: "Eliminate Multi-Subject Color Bleed",
          prompt: "Your prompt 'a golden retriever and a black cat wearing a red collar and blue bandana sitting together' keeps putting a red bandana on the cat and turning the dog partly black. How do you rewrite it?",
          options: [
            {
              text: "Partition left/right cleanly and simplify competing bright color modifiers: 'On the left, a golden retriever wearing a plain red leather collar; on the right, a sleek black cat sitting quietly on a wooden porch step, soft afternoon light.'",
              correct: true,
              explain: "Yes! Spatial left/right separation plus cutting redundant competing color accessories stops cross-attention color bleed immediately.",
            },
            {
              text: "List five more colors for their eyes, ears, and background pillows so every detail is nailed down.",
              correct: false,
              explain: "Adding more color words increases cross-attention leakage between nearby subjects.",
            },
            {
              text: "Keep the same wording and add 'strictly no color bleeding' at the end.",
              correct: false,
              explain: "Models don't interpret meta-instructions like 'no color bleeding' reliably—spatial partitioning and simpler color budgets solve the underlying attention overlap.",
            },
          ],
        },
      },
      {
        slug: "cross-model-translation",
        title: "Cross-model translation: adapting one brief across model families",
        summary: "Take a single creative concept and translate it fluently into Midjourney, Grok Imagine, GPT Image, Imagen, and Veo dialects.",
        minutes: 10,
        plateId: "seed_cities_q_istanbul_bosphorus",
        sources: ["midjourney-basics", "midjourney-params", "xai-docs", "openai-image-gen", "google-imagen-guide", "google-veo-guide"],
        keyTakeaways: [
          "Keep a model-agnostic 'Creative Brief' (your 8 roles) first, then adapt syntax and density to the specific model you're running.",
          "Midjourney thrives on concise visual nouns + parameters (--ar, --no, --stylize); GPT Image / Imagen / Grok thrive on clean complete sentences with explicit spatial relations.",
          "Video translation requires stripping static adjective clutter and inserting one camera path + one primary motion beat.",
        ],
        sections: [
          {
            heading: "One creative brief, four native translations",
            body: [
              "Suppose your creative brief is: an elevated twilight harbor view of Istanbul with glowing domes, a crossing ferry leaving a wake, calm cinematic mood, widescreen. Watch how an expert adapts that single brief per engine:",
            ],
            callout: {
              type: "example",
              text: "• Midjourney V8.2: Wide elevated panorama of Istanbul skyline along the Bosphorus at dusk, illuminated mosque domes on dense hills, ferry wakes cutting dark blue water --ar 16:9 --no street level, text\n• Grok Imagine 2.0 / Imagen: Wide editorial photograph from an elevated vantage point across the Bosphorus at dusk, showing Istanbul's hillside skyline with warm illuminated mosque domes and a lit commuter ferry leaving a pale wake on dark water. Not street level, no watermarks.\n• GPT Image (with title layout): Same scene above, plus: 'Leave clean open twilight sky in the upper-left third for editorial headline space; no text rendered in the image.'\n• Veo / Grok Imagine Video 1.5: Slow wide aerial drift above the Bosphorus at dusk; warm lights shimmer on Istanbul's hillside domes while a lit ferry glides steadily across dark water, leaving widening silver wakes. Quiet harbor ambience, distant gentle water lapping, no music.",
            },
          },
          {
            heading: "Why translation beats copy-pasting blindly",
            body: [
              "Pasting Midjourney `--ar 16:9 --s 250 --v 8.2` flags raw into Veo or Grok wastes tokens or confuses the parser. Conversely, pasting a 120-word conversational ChatGPT paragraph into Midjourney dilutes its sharpest visual anchors. Translating cleanly takes 15 seconds and doubles first-try hit rate.",
            ],
          },
        ],
        activity: {
          type: "classify",
          title: "Match Each Translation Move to Its Role",
          instruction: "Review how the Istanbul brief was adapted into a Veo / Grok Video prompt and classify each adapted phrase.",
          items: [
            { phrase: "Slow wide aerial drift above the Bosphorus", role: "camera", explain: "Replaces static 'elevated panorama' with a smooth continuous Camera trajectory." },
            { phrase: "a lit ferry glides steadily across dark water, leaving widening silver wakes", role: "motion", explain: "Turns static 'ferry wakes' into live continuous Motion & fluid physics over time." },
            { phrase: "warm lights shimmer on Istanbul's hillside domes at dusk", role: "light", explain: "Preserves the warm-against-cool dusk Lighting signature." },
            { phrase: "no background music, quiet harbor ambience", role: "guard", explain: "Audio Guardrail keeping the soundscape naturalistic instead of injecting trailer music." },
          ],
        },
      },
      {
        slug: "directing-multi-shot-sequences",
        title: "Storyboarding a cohesive 4-shot AI sequence",
        summary: "Single clips impress for 5 seconds; sequenced shots tell stories. Learn continuity, shot variety, and visual rhythm.",
        minutes: 10,
        plateId: "seed_video_portraits_library_ladder",
        sources: ["google-veo-guide", "runway-prompting", "google-gemini-video"],
        keyTakeaways: [
          "A classic 4-shot micro-film rhythm: (1) Wide Establishing → (2) Medium Character Action → (3) Tight Detail Insert → (4) Emotional/Reveal Payoff.",
          "Lock a shared 'World Bible' across all 4 prompts: same time of day, same color palette, same lens character, same Character Anchor.",
          "Vary shot scale and camera angle between consecutive cuts so edits feel purposeful rather than jarring jump-cuts.",
        ],
        sections: [
          {
            heading: "The 4-shot narrative arc",
            body: [
              "Instead of trying to squeeze a whole story into one overloaded 8-second generation, plan 4 focused 5-second shots that cut together like a real film:",
            ],
            bullets: [
              "Shot 1 — Wide Establishing (Where are we?): Slow crane down a towering wood-paneled library illuminated by warm brass desk lamps.",
              "Shot 2 — Medium Action (Who is here?): Eye-level slow push-in on a young reader perched on a rolling ladder pulling a cloth-bound volume.",
              "Shot 3 — Tight Insert (Tactile detail): Macro locked-off shot of fingers opening yellowed pages as dust motes drift through amber lamp light.",
              "Shot 4 — Payoff / Reaction (Why it matters): Soft close-up as warm page glow lifts across his eyes and he pauses in quiet surprise.",
            ],
            callout: {
              type: "insight",
              text: "Notice what stays locked across all 4 shots: warm brass lamp lighting, mahogany shelves, drifting dust motes, natural filmic grain, and calm slow pacing. Continuity lives in shared Light, Palette, and Pacing.",
            },
          },
        ],
        activity: {
          type: "builder",
          title: "Storyboard a Cohesive 4-Shot Scene",
          instruction: "Assemble a matching 'World Bible' + opening establishing shot for a 4-shot short film.",
          slots: [
            {
              label: "Shot 1 (Establishing)",
              role: "camera",
              options: [
                "Slow wide aerial drift over rain-slicked harbor piers",
                "Slow crane down through towering wooden library stacks",
                "Wide locked-off dusk view across misty desert red mesas",
              ],
            },
            {
              label: "Locked World Lighting",
              role: "light",
              options: [
                "cool blue-hour twilight against warm amber window lamps",
                "soft golden dawn sun shafts piercing low morning fog",
                "quiet overcast daylight through tall north-facing glass",
              ],
            },
            {
              label: "Shared Tactile Continuity Cue",
              role: "detail",
              options: [
                "fine rain droplets and shimmering wet reflections",
                "slowly drifting dust motes in warm light beams",
                "gentle wind rippling fabric and grass edges",
              ],
            },
            {
              label: "Pacing & Sound Bed",
              role: "motion",
              options: [
                "unhurried steady rhythm, natural room/weather ambience only, no music",
                "gentle slow-motion cadence, soft distant Foley, no soundtrack",
              ],
            },
          ],
        },
      },
      {
        slug: "llms-as-prompt-copilots",
        title: "Using LLMs as visual prompt co-pilots & reusable systems",
        summary: "Combine Claude, GPT, Gemini, or Grok with your 8-role mastery to critique, expand, and templatize production prompts.",
        minutes: 10,
        plateId: "seed_video_cyberpunk_hologram_tea_ceremony",
        sources: ["anthropic-prompting", "anthropic-courses", "openai-prompting", "openai-cookbook", "google-prompting", "mit-6s087"],
        keyTakeaways: [
          "Never just tell a chatbot 'write me a great Midjourney prompt'—give it your 8-role rubric, target model dialect, and anti-buzzword rules.",
          "LLMs are even stronger as prompt *critics* than raw writers: ask them to spot missing roles, conflicting camera verbs, or attribute-bleed risks.",
          "Turn your best visual workflows into reusable parameterized templates so you can generate cohesive series consistently.",
        ],
        sections: [
          {
            heading: "Giving an LLM your 8-role visual rubric",
            body: [
              "If you ask a general LLM to 'write an amazing AI image prompt', it often falls back on cliché 2022 tag soup ('ultra realistic 8K octane render masterpiece'). Instead, hand the LLM a crisp system instruction built directly on everything you mastered in Courses 1–6:",
            ],
            callout: {
              type: "example",
              text: "Visual Prompt Co-Pilot Template:\n\"You are a visual prompt director. Rewrite my rough idea into a concise prompt for [TARGET MODEL: e.g. Grok Imagine Video 1.5 / Midjourney V8.2].\nRules:\n1. Structure clearly using: Camera/Framing, Subject & Action, Place, Light & Weather, 1–2 Tactile Details, and 1 targeted Guardrail.\n2. Ban empty buzzwords ('8K', 'masterpiece', 'hyperrealistic', 'trending on artstation').\n3. Use motivated physical lighting and ONE clean camera move (for video).\n4. Flag any attribute-bleed risks or contradictory cues before giving the final prompt.\"",
            },
          },
          {
            heading: "The expert workflow: you direct, the system scales",
            body: [
              "At the expert level, you are no longer typing lucky guesses into a prompt box. You understand how diffusion and space-time transformers interpret your tokens; you diagnose defects by role; you lock keyframes before animating; you maintain visual continuity across shots; and you use LLMs to systematize your taste into repeatable creative pipelines.",
              "Congratulations—once you complete the final quiz below, take your skills straight back into PromptShare's Images, Videos, and Words galleries and see how differently you read every single plate.",
            ],
          },
        ],
        activity: {
          type: "fix",
          title: "Expert Capstone Audit: Critique a Co-Pilot Output",
          prompt: "An LLM co-pilot drafts this prompt for a 6-second video: 'Hyperrealistic 8K masterpiece cinematic drone zoom AND static tripod shot of a bustling neon Tokyo street where a chef in a blue jacket and a courier in a red coat fight aliens, cut to a peaceful tea ceremony, epic booming trailer music.' Which critique identifies ALL core issues?",
          options: [
            {
              text: "Strip empty buzzwords (8K/masterpiece), remove contradictory camera moves (drone zoom vs. static tripod), cut multi-scene cuts & chaotic action down to one calm beat, prevent red/blue attribute bleed, and replace trailer music with grounded diegetic audio.",
              correct: true,
              explain: "Flawless capstone audit! You caught every single flaw across all 6 courses—from buzzwords and encoder dilution to camera conflicts, multi-beat video collapse, attribute bleed, and audio clutter.",
            },
            {
              text: "The prompt looks great—just add '--ar 16:9' at the end and run it in Veo.",
              correct: false,
              explain: "Pasting Midjourney flags won't fix contradictory camera moves, multi-scene cuts, or buzzword clutter.",
            },
            {
              text: "Only remove the word '8K' and leave the rest untouched.",
              correct: false,
              explain: "Removing one buzzword leaves contradictory cameras, a hard scene cut, chaotic fighting, and attribute bleed intact.",
            },
          ],
        },
      },
    ],
  },
];
