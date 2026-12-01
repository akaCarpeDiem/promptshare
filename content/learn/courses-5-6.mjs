/**
 * Deep-Dive Courses 5 & 6 (Advanced)
 *   Stage 5: Control, Consistency & Hybrid Workflows
 *   Stage 6: Platform & Open-Weights Mastery (Midjourney, Grok, OpenAI, Google, FLUX/LoRA/ComfyUI)
 */

export const courses56 = [
  /* ===================================================================== */
  /* STAGE 5: ADVANCED CONTROL, CONSISTENCY & HYBRID WORKFLOWS             */
  /* ===================================================================== */
  {
    slug: "advanced-control-workflows",
    stage: 5,
    level: "advanced",
    levelLabel: "Advanced",
    roleAccent: "style",
    title: "Control, Consistency & Hybrid Workflows",
    tagline: "Go past text-only rolls: keyframes, consistency locks, CFG math, editing, and spatial control.",
    description:
      "Text alone hits a ceiling the moment you need the exact same character across six scenes, a surgical fix on a 95%-perfect image, or pixel-accurate architectural perspective. Compiled from ControlNet, IP-Adapter, Prompt-to-Prompt, CFG research, and official OpenAI/Google/Midjourney/xAI docs, this course teaches full production control.",
    outcomes: [
      "Run an Image-to-Video (I2V) pipeline that locks visual look-dev before animating a single frame.",
      "Hold character, wardrobe, and visual world consistency across multi-shot projects.",
      "Control aspect ratio composition, Classifier-Free Guidance (CFG), and seed-locked A/B testing.",
      "Choose accurately between regeneration, regional inpainting, first/last frame bridging, ControlNet, and IP-Adapter.",
    ],
    modules: [
      {
        slug: "image-to-video-pipeline",
        title: "Image-first video: why pros lock the keyframe before animating",
        summary: "Decoupling look development from motion direction is the single biggest reliability upgrade in AI filmmaking.",
        minutes: 10,
        plateId: "seed_video_futuristic_europa_station",
        sources: ["google-gemini-video", "google-veo-guide", "runway-prompting", "xai-docs"],
        keyTakeaways: [
          "Still image models iterate 10× faster and give finer lighting/face/layout control than pure text-to-video.",
          "Generate and polish your hero keyframe as a still first, then feed it into Image-to-Video (Veo, Grok Imagine Video, Runway, Sora).",
          "In I2V prompts, spend 80% of your words on camera movement, subject motion, and air/water physics—do NOT re-describe static details already baked into the frame.",
          "Contradicting the uploaded keyframe's angle, clothing, or lighting forces ugly mid-clip morphing.",
        ],
        sections: [
          {
            heading: "Why pros almost never start complex video with pure T2V",
            body: [
              "Pure Text-to-Video asks one model roll to solve composition, wardrobe, facial likeness, lighting color, AND temporal physics simultaneously. When 4 out of 5 are brilliant but the jacket color is wrong, rerolling throws away the motion magic too.",
              "The Image-to-Video (I2V) two-stage pipeline separates the two crafts cleanly: Stage 1 uses your favorite still-image generator (plus optional inpainting) to lock a flawless 16:9 or 9:16 keyframe. Stage 2 uploads that locked frame to a video generator and writes a tight, pure-motion director's brief.",
            ],
            evolution: [
              {
                tier: "Weak",
                prompt: "(With uploaded Europa keyframe) Photoreal 8K sci-fi movie scene of an icy moon with a glowing amber drill station, giant Jupiter sky, dramatic wide lens, ultra detailed",
                note: "Repeats static elements already in the image and gives ZERO motion direction—so the video either freezes or drifts unpredictably.",
              },
              {
                tier: "Better",
                prompt: "(With uploaded Europa keyframe) Slow forward camera push toward the drill station while ice blows across the ground.",
                note: "Directs camera path and wind motion cleanly without fighting the keyframe.",
              },
              {
                tier: "Expert",
                prompt: "(With uploaded Europa keyframe) Slow steady wide forward push across the cracked ice plain toward the glowing amber drill station; fine windblown ice crystals drift steadily left to right across the foreground while distant beacon lights pulse gently; low sub-zero wind ambience, no music.",
                note: "Pure trajectory, directional secondary physics, subtle motivated light pulse, and matching acoustic floor—zero conflict with the locked image.",
              },
            ],
          },
          {
            heading: "The 3 I2V golden checks before generating",
            body: [
              "Before clicking animate on a keyframe, verify three things: (1) Does the keyframe have clean breathing room in the direction the subject will move? (2) Does the starting pose naturally lead into your requested motion (e.g., an already mid-stride walker is easier to animate than a stiff symmetrical statue)? (3) Does your I2V prompt match the exact lens and perspective already visible in the keyframe?",
            ],
          },
        ],
        activity: {
          type: "fix",
          title: "Write a Clean I2V Prompt Without Fighting the Keyframe",
          prompt: "You already generated a crisp overhead still keyframe of a woman looking up through a clear plastic umbrella in light rain. You upload it to an Image-to-Video model. Which prompt preserves the frame cleanly?",
          options: [
            {
              text: "'Locked-off static top-down camera; raindrops patter, bead, and stream down the clear umbrella canopy as she blinks softly and shifts her gaze slightly upward; gentle steady rain on plastic sound, no music.'",
              correct: true,
              explain: "Spot on! Camera angle stays faithful to the uploaded frame while directing rain physics, restrained micro-expression, and grounded Foley audio.",
            },
            {
              text: "'Wide low-angle tracking shot of a woman in a bright yellow trench coat running down a sunny street.'",
              correct: false,
              explain: "Directly contradicting the uploaded keyframe's angle, clothing, and weather forces jarring surreal morphs.",
            },
            {
              text: "'Editorial 85mm portrait photography, crisp bokeh, ultra sharp rain texture, natural skin tones.'",
              correct: false,
              explain: "All visual styling is already present in the uploaded image—leaving out motion verbs leaves the video generator guessing.",
            },
          ],
        },
      },
      {
        slug: "character-and-style-consistency",
        title: "Character, wardrobe & world consistency across multiple shots",
        summary: "Combine locked text anchor blocks, neutral turnaround sheets, and visual references (--sref, IP-Adapter, multi-image conditioning).",
        minutes: 11,
        plateId: "seed_video_portraits_reflection_subway",
        sources: ["google-gemini-image", "midjourney-params", "openai-image-gen", "ip-adapter", "google-gemini-video"],
        keyTakeaways: [
          "Write one verbatim 'Character Anchor Block' (age, unmistakable hair silhouette, signature garment & color, 1 personal prop) and reuse it identically in every shot.",
          "Generate a clean neutral-lit 3-view 'character reference sheet' (front, 3/4, profile) before placing the character inside moody night scenes.",
          "Combine text anchors with visual reference mechanisms: Midjourney `--sref`/character refs, Gemini & GPT Image multi-image conditioning, or IP-Adapter/LoRAs in open pipelines.",
        ],
        sections: [
          {
            heading: "Why text alone drifts—and how to lock it down",
            body: [
              "If Shot 1 calls your protagonist 'a man on a night train' and Shot 2 calls him 'a commuter walking down a rainy platform', the model treats them as two unrelated people. Even with strong text discipline, subtle facial features drift slightly across angles unless you combine two layers of consistency:",
            ],
            table: {
              headers: ["Consistency Layer", "How You Build It", "What It Locks"],
              rows: [
                ["1. Character Anchor Block (Text)", "15–25 exact words pasted verbatim in every prompt: age, hair silhouette, signature coat color, distinctive prop.", "Wardrobe, silhouette, age, and instant viewer recognition across wide-to-tight cuts."],
                ["2. Neutral Reference Sheet (Image)", "Generate a plain overcast 3-view turnaround (front, 3/4, side) of your hero first.", "Facial geometry, exact coat collar/buttons, and proportions for multi-image models."],
                ["3. Style / Palette Reference", "Midjourney `--sref`, IP-Adapter style transfer, or shared World Lighting block.", "Color temperature, contrast curve, grain, and lens character across unrelated locations."],
                ["4. First/Last Frame Video Chaining", "Export the final crisp frame of Clip 1 and feed it as the starting keyframe of Clip 2.", "Seamless continuous motion and lighting across extended 12–20s sequences."],
              ],
            },
          },
          {
            heading: "Distinctive silhouettes beat microscopic facial lists",
            body: [
              "Think of iconic film characters: a mustard raincoat, amber tortoiseshell glasses, a silver braid, a crimson woven scarf. Human viewers (and diffusion models!) track silhouette and one signature color far more reliably across wide shots, over-the-shoulder shots, and close-ups than 20 adjectives about cheekbone geometry.",
            ],
          },
        ],
        activity: {
          type: "upgrade",
          title: "Consistency Lab: Build a Verbatim Character Anchor Block",
          basePrompt: "A woman exploring a rainy city at night",
          steps: [
            {
              label: "Lock age & repeatable hair silhouette",
              role: "subject",
              phrase: "a woman in her early forties with shoulder-length dark wavy hair tucked behind one ear",
              explain: "Repeatable age and hair silhouette carry clearly across front, side, and 3/4 angles.",
            },
            {
              label: "Assign one unmistakable signature garment",
              role: "detail",
              phrase: "wearing a structured mustard-ochre wool coat over a charcoal turtleneck",
              explain: "One bold signature coat color anchors instant continuity even in wide establishing shots.",
            },
            {
              label: "Attach a recurring personal prop",
              role: "detail",
              phrase: "carrying a worn brown leather satchel and a clear dome umbrella",
              explain: "Consistent props connect wide shots seamlessly to tight detail inserts.",
            },
            {
              label: "Lock shared World Lighting across all shots",
              role: "light",
              phrase: "cool slate twilight rain with warm tungsten storefront reflections",
              explain: "Shared color temperature ensures every scene cuts together like one real film.",
            },
          ],
        },
      },
      {
        slug: "parameters-seeds-and-ratios",
        title: "Aspect ratios, seeds, Classifier-Free Guidance (CFG) & stylization",
        summary: "Understand the mathematical controls behind generation so you stop guessing and run real controlled experiments.",
        minutes: 11,
        plateId: "seed_video_cyberpunk_aerial_cable_favela",
        sources: ["cfg", "hf-diffusion", "midjourney-params", "google-imagen-guide", "bfl-flux-docs"],
        keyTakeaways: [
          "Aspect ratio dictates how the model composes negative space, horizon height, and eye lines—never generate 1:1 and crop to 16:9.",
          "Classifier-Free Guidance (CFG) scales how strongly denoising obeys your text versus staying inside natural image statistics.",
          "Too-low CFG drifts off-prompt; too-high CFG produces 'deep-fried' oversaturation, crispy halos, and crushed blacks.",
          "Locking a random seed lets you run true scientific A/B tests changing one single phrase at a time.",
        ],
        sections: [
          {
            heading: "Composing intentionally for every aspect ratio",
            body: [
              "Every aspect ratio creates a different visual stage:",
            ],
            table: {
              headers: ["Aspect Ratio", "Best Visual Fit", "Compositional Habit"],
              rows: [
                ["16:9 / 21:9 Widescreen", "Cinema stills, landscapes, cityscapes, video plates, two-person scenes", "Use horizontal leading lines, rule-of-thirds offsets, and sweeping environmental depth."],
                ["3:2 / 4:3 Editorial", "Classic 35mm photography, magazine features, balanced portraits", "Versatile all-rounder with natural documentary proportions."],
                ["1:1 Square", "Icons, album covers, centered product/graphic design", "Works well for strong geometric symmetry and tight focal objects."],
                ["4:5 / 2:3 Portrait", "Editorial vertical portraits, book covers, tall doorways", "Gives breathing room above the head and integrates wardrobe naturally."],
                ["9:16 Vertical", "Mobile video, waterfalls, tall canyons, towering architecture", "Stack vertical foreground-to-sky layers; avoid wide horizontal pan moves."],
              ],
            },
          },
          {
            heading: "How Classifier-Free Guidance (CFG) works under the hood",
            body: [
              "Introduced by Ho & Salimans (2022), Classifier-Free Guidance runs two noise predictions at each step: one conditioned on your prompt and one unconditioned (empty prompt). It then extrapolates along the difference vector multiplied by the guidance scale `w`.",
              "At low guidance (`1.5–3.5` on modern flow-matching models like FLUX, or low `--stylize` in Midjourney), outputs stay restrained, photographic, and subtle. At excessive guidance (`12–20+` on older diffusion models), extrapolation overshoots realistic pixel bounds—burning saturation, creating harsh halo edges around silhouettes, and crushing shadows into muddy black.",
            ],
          },
          {
            heading: "Scientific prompt iteration with fixed seeds",
            body: [
              "Because denoising starts from a pseudo-random noise grid keyed by a `seed` integer, locking the seed holds initial layout nearly steady while you test ONE phrase change (`dusk` → `soft overcast`, or `35mm` → `85mm`). Whenever a platform exposes seed control, use it to prove whether a phrase actually helped.",
            ],
          },
        ],
        activity: {
          type: "fix",
          title: "Diagnose Deep-Fried CFG Artifacts",
          prompt: "You increased guidance scale (CFG) way above default because the model missed one minor background lamp in your prompt. Now the entire image has oversaturated neon skin, crunchy halo edges, and crushed black shadows. What happened and how do you fix it?",
          options: [
            {
              text: "Over-cranked CFG extrapolated denoising beyond natural image distributions. Return CFG to the model's balanced sweet spot, simplify competing details, and move the lamp phrase closer to the front of the prompt.",
              correct: true,
              explain: "Exact! Guidance scale cannot force an overcrowded prompt cleanly—balanced CFG plus clearer front-loaded phrasing gives both prompt obedience and natural tonal range.",
            },
            {
              text: "Switch aspect ratio from 16:9 to 1:1 square to repair color clipping.",
              correct: false,
              explain: "Aspect ratio changes composition, not CFG oversaturation.",
            },
            {
              text: "Pick a much larger random seed number like 999999999.",
              correct: false,
              explain: "Seed numbers are arbitrary random initializers—larger numbers do not reduce CFG clipping.",
            },
          ],
        },
      },
      {
        slug: "editing-inpainting-and-extension",
        title: "Surgical fixes: inpainting, outpainting & first/last frame bridging",
        summary: "Stop throwing away 95%-perfect generations. Master regional inpainting, preservation-anchored edits, and video keyframe bridging.",
        minutes: 10,
        plateId: "seed_video_cyberpunk_chrome_koi",
        sources: ["openai-image-gen", "google-gemini-image", "google-gemini-video", "xai-docs", "prompt-to-prompt"],
        keyTakeaways: [
          "Follow the 90% Rule: if composition and lighting are broken, regenerate; if 90% is great and one sign/hand/object is flawed, edit surgically.",
          "In conversational image editing (GPT Image, Gemini, Grok Imagine Edit, FLUX Kontext), explicitly state BOTH what changes AND what must stay identical.",
          "Use outpainting to rescue cramped crops cleanly instead of stretching or regenerating from scratch.",
          "First-and-last-frame video bridging lets you design exact opening and closing keyframes and have the video model interpolate the transition.",
        ],
        sections: [
          {
            heading: "Writing preservation-anchored surgical edits",
            body: [
              "When people run a conversational edit turn ('make her scarf blue'), models sometimes subtly shift facial features, camera framing, or background light at the same time. Both OpenAI's image editing guide and Google's Gemini editing docs highlight a clean safeguard: state the exact surgical change AND explicitly lock everything else:",
            ],
            callout: {
              type: "example",
              text: "Surgical Edit Formula:\n\"Replace the garbled background neon sign on the left with weathered dark brick bathed in soft out-of-focus amber bokeh. Keep the subject's face, expression, spectacles, coat, lighting direction, camera angle, and overall color grade completely unchanged.\"",
            },
          },
          {
            heading: "First + Last Frame video bridging",
            body: [
              "One of the most powerful advanced video controls (available in Veo, Runway, and modern video pipelines) is uploading BOTH a start keyframe (Frame A) and an end keyframe (Frame B). For example, Frame A is a close-up of a dark unlit stone lantern at twilight; Frame B is the exact same lantern warmly illuminated as fireflies rise around it. Your prompt then directs only the transition pace and physical lighting shift—giving near-100% control over where the shot lands.",
            ],
          },
        ],
        activity: {
          type: "fix",
          title: "Regenerate vs. Surgical Edit Decision",
          prompt: "You generated an extraordinary 16:9 still of a misty harbor pier—light, reflections, composition, and mood are 10/10—except one tiny extra sixth finger appears on the fisherman's hand gripping the rope. What is the professional next move?",
          options: [
            {
              text: "Mask only the hand/rope region for regional inpainting (or run a preservation-anchored conversational edit fixing only the hand to five natural fingers gripping the rope while locking everything else unchanged).",
              correct: true,
              explain: "Correct! Preserving a 10/10 frame with a 15-second regional fix beats rolling the dice on 20 fresh full-frame generations.",
            },
            {
              text: "Delete the image and rewrite the whole prompt from scratch.",
              correct: false,
              explain: "Full regeneration throws away rare lighting and compositional perfection over a tiny localized flaw.",
            },
            {
              text: "Apply 5 full-image img2img style transfers at high denoise strength.",
              correct: false,
              explain: "High-denoise full-image passes alter the whole scene and degrade crisp detail.",
            },
          ],
        },
      },
      {
        slug: "structural-control-and-references",
        title: "Spatial conditioning: ControlNet (depth, edge, pose) & IP-Adapter",
        summary: "When exact geometry, architectural lines, brand silhouettes, or exact poses are non-negotiable, hand the model pixels alongside words.",
        minutes: 11,
        plateId: "seed_video_cyberpunk_bioluminescent_tattoo",
        sources: ["controlnet", "ip-adapter", "hf-diffusers", "comfyui-docs", "mit-6s087"],
        keyTakeaways: [
          "Text describes *what* appears; spatial conditioning (ControlNet depth, Canny edge, lineart, OpenPose) locks *exactly where* it sits.",
          "IP-Adapter injects visual reference embeddings (style, texture, or face identity) into decoupled cross-attention without retraining a model.",
          "Match control weight carefully: too strong produces stiff, traced-looking renders; balanced strength (0.55–0.85) preserves geometry while letting light breathe.",
        ],
        sections: [
          {
            heading: "Choosing the exact spatial control map",
            body: [
              "ControlNet (Zhang, Rao & Agrawala, 2023) and IP-Adapter (Ye et al., 2023) unlocked studio-grade repeatability. Use this reference guide to match the control method to your creative constraint:",
            ],
            table: {
              headers: ["Control Method", "Input Guide", "What It Locks", "Best Real-World Use"],
              rows: [
                ["Depth Map", "Grayscale distance map (near = bright, far = dark)", "3D room layout, perspective, foreground/background volumes", "Restyling a 3D Blender clay render into 4 different lighting moods without moving furniture"],
                ["Canny / SoftEdge / Lineart", "Crisp or soft contour outline drawing", "Exact silhouettes, architectural facades, product edges, comic ink lines", "Turning rough architectural sketches or CAD linework into photoreal renderings"],
                ["OpenPose Skeleton", "Stick-figure joint/hand/face keypoints", "Exact human posture, multi-person blocking, gesture angles", "Matching specific storyboard poses across different characters or outfits"],
                ["IP-Adapter (Style / Face)", "One or more reference photos/paintings", "Brushwork, color palette, fabric feel, or facial identity", "Keeping one unified art style or protagonist identity across a 20-image deck"],
                ["Tile / Upscale Control", "Original low-res image split into tiles", "Global color and structure while hallucinating crisp micro-detail", "High-resolution 4K print upscaling without distorting faces"],
              ],
            },
          },
          {
            heading: "Avoiding the 'rigid trace' trap",
            body: [
              "A classic advanced mistake is leaving ControlNet strength at `1.0` all the way to step 100%. Doing so locks every pixel edge so rigidly that natural shadows, atmospheric fog, or painterly brushwork can't soften contours. Stopping spatial guidance around 70–85% of denoising steps (or using SoftEdge instead of razor-hard Canny) preserves exact layout while letting the final steps render organic light and surface realism.",
            ],
          },
        ],
        activity: {
          type: "fix",
          title: "Pick the Right Spatial Conditioning Tool",
          prompt: "An interior designer exports a clean grey 3D clay render of a client's café and wants to show three completely different material/lighting concepts (Scandinavian oak daylight, moody walnut dusk, industrial brick rain) without shifting a single table, window, or ceiling beam. Which approach is best?",
          options: [
            {
              text: "Extract a Depth (and light SoftEdge) control map from the 3D clay render at ~0.75 strength so every wall and chair stays locked in 3D space while varying only the Material and Lighting prompt.",
              correct: true,
              explain: "Exact! Depth conditioning locks true 3D room volume while allowing complete freedom over wood grain, reflections, and light motivation.",
            },
            {
              text: "Use only an OpenPose human skeleton map.",
              correct: false,
              explain: "OpenPose tracks human joints, not architectural furniture and room geometry.",
            },
            {
              text: "Describe the exact meter measurements of every table and beam in plain English text without passing the clay render.",
              correct: false,
              explain: "Text-only prompts cannot guarantee pixel-accurate CAD layout fidelity across multiple renders.",
            },
          ],
        },
      },
    ],
  },

  /* ===================================================================== */
  /* STAGE 6: PLATFORM & OPEN-WEIGHTS MASTERY                              */
  /* ===================================================================== */
  {
    slug: "platform-and-open-weights",
    stage: 6,
    level: "advanced",
    levelLabel: "Advanced",
    roleAccent: "setting",
    title: "Platform & Open-Weights Mastery",
    tagline: "Speak every major tool's native dialect: Midjourney, Grok, GPT Image, Imagen/Veo & FLUX/ComfyUI.",
    description:
      "True experts don't paste the exact same syntax blindly into every tool. Synthesizing official docs from Midjourney, xAI (Grok), OpenAI, Google AI/Cloud, Black Forest Labs (FLUX), Hugging Face Diffusers/PEFT, and ComfyUI, this course gives you deep hands-on fluency across both hosted frontier platforms and local open-weights pipelines.",
    outcomes: [
      "Command Midjourney's complete parameter system (--ar, --stylize, --chaos, --weird, --sref, --no, :: weights).",
      "Write native prompts for Grok Imagine 2.0 & Video 1.5, OpenAI GPT Image & Sora, and Google Imagen, Gemini & Veo.",
      "Master open-weights pro stacks: FLUX prompting, LoRA adapters, and modular ComfyUI node pipelines.",
      "Route any real creative project immediately to the exact model family that excels at it.",
    ],
    modules: [
      {
        slug: "midjourney-deep-dive",
        title: "Midjourney V7 / V8.2 mastery: syntax, weights & parameters",
        summary: "Move beyond default square aesthetics—master exact Midjourney flags, style references, multi-prompts, and documentary restraint.",
        minutes: 11,
        plateId: "seed_comic_q_rooftop_courier",
        sources: ["midjourney-basics", "midjourney-params"],
        keyTakeaways: [
          "Midjourney excels at evocative composition, lighting mood, editorial illustration, and art direction—keep phrasing dense with visual nouns and light cues.",
          "Lower `--stylize` (0–100) for literal documentary restraint; raise it (250–600) for dramatic painterly flair.",
          "Use `--sref` (Style Reference) to transfer exact lighting/palette DNA across a whole series, and `--no` to subtract unwanted tokens cleanly.",
          "Multi-prompt weights (`::`) let you balance two competing concepts mathematically instead of repeating words.",
        ],
        sections: [
          {
            heading: "Essential Midjourney parameter playbook",
            body: [
              "Flags go at the very end of your Midjourney prompt separated by spaces. Here are the high-leverage controls you will actually use in real work:",
            ],
            table: {
              headers: ["Parameter", "Range / Example", "What It Actually Controls"],
              rows: [
                ["--ar", "--ar 16:9 / --ar 4:5 / --ar 2:3", "Sets canvas aspect ratio before denoising so composition fits the frame naturally."],
                ["--stylize (-s)", "0 to 1000 (default 100)", "Low (0–50) = strict literal adherence & plain realism; High (250–750) = rich dramatic art direction."],
                ["--chaos (-c)", "0 to 100 (default 0)", "Controls variety across your 4-image grid. Use 15–30 during early ideation, 0 when locking down."],
                ["--no", "--no text, watermark, blur", "Dedicated negative subtraction—cleaner than writing 'no text' inside the positive sentence."],
                ["--sref", "--sref <url or code>", "Transfers lighting, color grade, and medium texture from a reference image without copying its subject."],
                ["--seed", "--seed 123456", "Locks initial noise grid for controlled single-phrase A/B comparisons."],
                ["--weird (-w)", "0 to 3000 (default 0)", "Pushes unconventional surreal art direction; keep 0 for commercial/editorial realism."],
                ["Multi-prompt (::)", "misty harbor::2 amber lanterns::1", "Separates concepts and assigns relative mathematical weight (preventing blending)."],
              ],
            },
          },
          {
            heading: "Taming Midjourney's 'too pretty' bias",
            body: [
              "Midjourney's aesthetic tuning naturally nudges ordinary prompts toward glamorous studio polish. When you want raw 35mm documentary grit, explicitly signal restraint: pair 'candid documentary photograph, soft overcast light, natural unretouched texture' with `--stylize 40` (or `--raw` mode where available). Look at PromptShare's Midjourney V8.2 nature and street plates—tight nouns plus restrained framing produce breathtaking realism.",
            ],
          },
        ],
        activity: {
          type: "write",
          title: "Live Prompt Coach: Craft a Native Midjourney V8.2 Prompt",
          brief: "Write a widescreen Midjourney prompt for a rain-soaked cyberpunk ramen alley at dusk with wet neon reflections, street-level 35mm framing, and native Midjourney flags (--ar 16:9, --stylize or --no).",
          placeholder: "Street-level 35mm photograph of a rain-soaked night alley... --ar 16:9 --no text, watermark",
          targetRoles: ["setting", "camera", "light", "detail", "guard"],
          mode: "midjourney",
          reference: "Street-level 35mm documentary photograph of a narrow rain-soaked cyberpunk ramen alley at dusk, steaming soup stall under warm amber paper lanterns, wet asphalt mirroring cyan and magenta storefront glow, soft background commuter blur --ar 16:9 --stylize 75 --no readable text, watermark",
          referenceWhy: "Dense concrete visual nouns upfront, motivated warm-vs-cool reflections, balanced `--stylize 75` for realism, widescreen `--ar 16:9`, and clean `--no` subtraction.",
        },
      },
      {
        slug: "grok-imagine-deep-dive",
        title: "Grok Imagine 2.0 & Video 1.5: native dialect & real plate patterns",
        summary: "Study how PromptShare's 500+ Grok Imagine image and video plates achieve crisp grounded realism and smooth 60fps camera motion.",
        minutes: 10,
        plateId: "seed_video_portraits_fisherwoman_mist",
        sources: ["xai-docs"],
        keyTakeaways: [
          "Grok Imagine 2.0 responds best to direct, plain-English descriptive sentences—skip comma-soup buzzwords and foreign CLI flags.",
          "It excels at crisp architectural geometry, candid street scenes, natural portraits, and literal spatial placement.",
          "Grok Imagine Video 1.5 shines with calm, explicit opening camera cues ('Gentle cinematic slow drift...', 'Slow crane down...', 'Top-down macro view...') paired with one clear environmental physics beat.",
        ],
        sections: [
          {
            heading: "What works best on Grok Imagine 2.0 (Images)",
            body: [
              "Because PromptShare hosts over 320 Grok Imagine 2.0 image plates and 180+ Grok Imagine Video 1.5 clips, we have extensive empirical evidence of its sweet spot. Grok Imagine 2.0 handles clear declarative clauses effortlessly: open with the medium/framing ('Photoreal...', 'Editorial magazine portrait of...'), state the grounded location and camera level ('at street level', 'from elevated distance'), attach motivated light, and close with clean plain-English guardrails ('no readable faces', 'no watermarks').",
            ],
          },
          {
            heading: "The winning Grok Imagine Video 1.5 opening cadence",
            body: [
              "Look across PromptShare's highest-rated Grok Imagine Video 1.5 clips—Fisherwoman in the Morning Mist, Potter by the Window, Reflection on the Night Train, Reader on the Library Ladder. Almost every single one follows an unmistakable three-clause rhythm:",
            ],
            callout: {
              type: "example",
              text: "Clause 1 (Camera & Pace): Gentle cinematic slow drift beside a wooden boat on a misty lake at dawn,\nClause 2 (Subject & Micro-Action): an elderly fisherwoman in a weathered wool jacket steadies her wooden oar and watches the quiet shoreline,\nClause 3 (Secondary Physics & Light): soft morning mist curling above glassy dark water catching pale rose dawn light, gentle widening ripples trailing the hull.",
            },
          },
        ],
        activity: {
          type: "upgrade",
          title: "Grok Imagine Video 1.5 Lab: Build the 3-Clause Rhythm",
          basePrompt: "A man riding a night subway train",
          steps: [
            {
              label: "Clause 1: Calm camera position & framing",
              role: "camera",
              phrase: "Gentle cinematic eye-level shot looking through a rain-streaked night commuter train window",
              explain: "Sets an intimate, grounded camera vantage with zero erratic motion.",
            },
            {
              label: "Clause 2: Concrete subject & restrained beat",
              role: "subject",
              phrase: "a man in his thirties with a short trimmed beard in a dark olive coat resting his chin lightly on his hand as he gazes out",
              explain: "Natural human posture keeps facial geometry stable across every frame.",
            },
            {
              label: "Clause 3: Passing light & reflection physics",
              role: "motion",
              phrase: "warm amber station lights and cool city reflections glide steadily across the glass over his reflection",
              explain: "Layered window reflection movement gives rich 3D depth with zero morphing risk.",
            },
          ],
        },
      },
      {
        slug: "openai-gpt-image-and-sora",
        title: "OpenAI GPT Image & Sora: instruction following, text & conversational edits",
        summary: "Leverage native multimodal reasoning for complex multi-object layouts, exact spelled typography, diagrams, and multi-turn refinement.",
        minutes: 10,
        plateId: "seed_street_q_paris_cafe",
        sources: ["openai-image-gen", "openai-prompting", "openai-cookbook"],
        keyTakeaways: [
          "GPT Image pairs visual synthesis directly with a frontier language model—making it unmatched for literal multi-object layouts, diagrams, infographics, and exact quoted text.",
          "Write structured natural-language briefs (even short numbered layout instructions work cleanly).",
          "Use conversational follow-up turns for surgical edits rather than rewriting the whole prompt—always stating what stays locked.",
          "For Sora video, direct like a DP writing a crisp shot card: lens, lighting motivation, single camera move, and natural physical pacing.",
        ],
        sections: [
          {
            heading: "Where GPT Image uniquely shines",
            body: [
              "While pure aesthetic diffusion models sometimes rearrange objects for prettiness, OpenAI's native multimodal GPT Image follows complex spatial and textual instructions with remarkable fidelity. Take advantage of that strength for:",
            ],
            bullets: [
              "Exact multi-line typography — Posters, book covers, storefront signs, UI mockups, and clean labeled educational diagrams.",
              "Complex spatial grids — 'A 2×2 four-panel storyboard showing the exact same amber ceramic lantern at dawn, noon, dusk, and midnight.'",
              "Transparent & product compositing — Clean studio product lighting on transparent or solid seamless backgrounds ready for commercial layouts.",
              "Iterative art-director dialogue — Generate Base → 'Shift light 30 degrees warmer and tighten crop slightly' → 'Change the menu price to $6, keep everything else identical.'",
            ],
          },
          {
            heading: "Sora video shot cards",
            body: [
              "When directing Sora, treat your prompt like a clean director of photography (DP) shot sheet: specify film stock or digital camera look ('shot on 35mm Kodak film, gentle organic grain'), one continuous camera move, concrete subject beat, and physical light sources. Avoid vague hype ('viral TikTok cinematic video')—concrete optical language produces far more believable footage.",
            ],
          },
        ],
        activity: {
          type: "fix",
          title: "Leverage GPT Image's Native Strengths",
          prompt: "You need a clean 3-panel botanical field-guide illustration comparing three leaves side by side with exact printed Latin names beneath each leaf. What is the best prompting strategy on GPT Image?",
          options: [
            {
              text: "Write a clear structured layout brief specifying exact left/center/right placement, cream botanical-plate watercolor/ink medium, and exact quoted Latin labels beneath each leaf.",
              correct: true,
              explain: "Exact! GPT Image's native multimodal reasoning excels at structured multi-panel layouts and exact quoted labels.",
            },
            {
              text: "Write 'botanical leaves, vintage art, 8k, --ar 16:9 --stylize 500' without naming the layout or quoting the labels.",
              correct: false,
              explain: "Midjourney flags do nothing in GPT Image, and unquoted labels produce pseudo-Latin gibberish.",
            },
            {
              text: "Generate one unlabeled leaf, then hope random rerolls produce matching typography.",
              correct: false,
              explain: "Explicit spatial structure and exact quoted copy solve it cleanly on pass 1.",
            },
          ],
        },
      },
      {
        slug: "google-imagen-and-veo",
        title: "Google Imagen, Gemini Image Editing & Veo: photography, frames & audio",
        summary: "Apply Google Cloud's official Vertex AI Imagen & Veo guides for studio-grade photorealism, multi-turn consistency, and audio-synced cinema.",
        minutes: 10,
        plateId: "seed_video_portraits_library_ladder",
        sources: ["google-imagen-guide", "google-veo-guide", "google-gemini-image", "google-gemini-video", "google-prompting"],
        keyTakeaways: [
          "Google's official Imagen formula: Subject + Context/Background + Style/Photography Modifiers (lens, lighting, film type) — keeping positive descriptions front-loaded.",
          "Gemini's native image generation/editing excels at multi-turn character continuity, restyling reference photos, and conversational scene edits.",
          "Veo pairs top-tier cinematic motion with first/last-frame interpolation AND native synchronized soundscapes (ambience + Foley + concise dialogue).",
        ],
        sections: [
          {
            heading: "Google's official photography & video grammar",
            body: [
              "Across both Vertex AI Imagen and Veo guides, Google emphasizes authentic real-world photographic and filmmaking modifiers rather than buzzwords. Notice how cleanly Google's recommended categories map onto PromptShare's 8 roles:",
            ],
            table: {
              headers: ["Google Guide Lever", "Imagen (Still Photo) Example", "Veo (Video + Audio) Example"],
              rows: [
                ["Composition & Lens", "35mm candid eye-level medium shot, shallow depth of field", "Slow crane down from towering bookshelves to eye-level medium shot"],
                ["Lighting & Color", "Warm brass reading lamps contrasting against cool twilight windows", "Soft golden window shafts illuminating drifting dust motes"],
                ["Action / Evolution", "Reader leaning forward turning a cloth-bound page", "Reader pulls a volume from the upper shelf and opens it unhurriedly"],
                ["Audio (Veo native)", "(Not applicable for stills)", "Audio: quiet library room tone, gentle creak of wooden rolling ladder, crisp page turn, no background music"],
              ],
            },
          },
          {
            heading: "Combining Gemini Image + Veo in one Google pipeline",
            body: [
              "A standout pro workflow is pairing Gemini Image (to generate and iteratively refine both the opening Frame A and closing Frame B of a shot with exact character consistency) directly into Veo first-and-last-frame video generation with a 3-layer audio prompt. You get locked identity, locked framing, smooth cinema motion, and synchronized sound from one unified workflow.",
            ],
          },
        ],
        activity: {
          type: "classify",
          title: "Map Google Veo Shot Elements to Functional Roles",
          instruction: "Classify each phrase from a Veo audio-visual prompt into its prompt role.",
          items: [
            { phrase: "Slow tracking shot along a misty stone quay", role: "camera", explain: "Directs Camera movement path and calm speed." },
            { phrase: "a wooden fishing boat glides past mooring bollards", role: "motion", explain: "Continuous primary Motion across the shot." },
            { phrase: "pale blue-hour dawn fog", role: "light", explain: "Atmospheric Light & weather setting color temperature." },
            { phrase: "Audio: gentle water lapping wooden hull, distant foghorn, no music", role: "guard", explain: "Combines diegetic audio spec with a strict no-music Guardrail." },
          ],
        },
      },
      {
        slug: "open-weights-flux-loras-comfyui",
        title: "Open-weights pro stack: FLUX, LoRAs & ComfyUI node pipelines",
        summary: "Understand the open-source studio toolkit—when to leave hosted apps for FLUX, custom LoRAs, and reproducible ComfyUI graphs.",
        minutes: 12,
        plateId: "seed_cyberpunk_q_bio_market",
        sources: ["bfl-flux-docs", "comfyui-docs", "hf-diffusers", "hf-peft", "lora", "controlnet", "ip-adapter"],
        keyTakeaways: [
          "Open-weights models (like Black Forest Labs' FLUX family) give you total local/cloud privacy, zero censorship surprises, exact seed reproducibility, and custom fine-tuning.",
          "LoRAs (Low-Rank Adaptation) are lightweight 50–300 MB adapter weights trained on 15–30 images to teach a base model a specific brand product, character, or bespoke house art style.",
          "ComfyUI turns generation into a visual node graph—chaining Prompt → Base FLUX → LoRA → ControlNet → Regional Inpaint → Tiled 4K Upscaler into one repeatable production pipeline.",
        ],
        sections: [
          {
            heading: "Prompting FLUX cleanly",
            body: [
              "Black Forest Labs' FLUX architecture combines a DiT flow-matching backbone with a rich language encoder. Unlike legacy Stable Diffusion 1.5, FLUX does NOT want `(masterpiece:1.4)` parenthesis weighting or giant negative prompts—in fact, standard distilled FLUX models rely on crisp, vivid natural English sentences, exact quoted text, and moderate guidance (~2.5–3.5).",
            ],
          },
          {
            heading: "LoRAs & ComfyUI: turning taste into a reusable studio machine",
            body: [
              "Why do creative agencies, game studios, and solo filmmakers learn ComfyUI and LoRAs even when hosted tools are great? Because hosted chat UIs are designed for one-off rolls, whereas ComfyUI is designed for deterministic, multi-stage pipelines:",
            ],
            table: {
              headers: ["Open-Weights Building Block", "What It Does", "When You Actually Need It"],
              rows: [
                ["Base Model (e.g., FLUX)", "Core flow-matching visual brain", "Local privacy, API automation, or custom node pipelines"],
                ["LoRA (Low-Rank Adapter)", "Small plug-in weight file trained on 15–30 consistent images (Hu et al., 2021)", "Exact recurring brand product, custom mascot/character, or proprietary studio illustration style"],
                ["ControlNet + IP-Adapter Nodes", "Inject depth/pose geometry + visual style references simultaneously", "Pixel-accurate architectural renders, storyboard pose locks, multi-shot series"],
                ["Regional Prompting / Latent Mask", "Assigns Prompt A strictly to left half of canvas and Prompt B to right half", "Zero attribute bleed in complex multi-character scenes"],
                ["Tiled Upscale / Detailer Nodes", "Upscales final latent cleanly in overlapping tiles with low denoise (0.2–0.35)", "Print-ready 4K–8K posters and crisp face restoration"],
              ],
            },
          },
          {
            heading: "LoRA weight discipline",
            body: [
              "When stacking LoRAs in ComfyUI or Diffusers, restraint is everything. Running a single character or style LoRA at `0.7–0.9` keeps clean prompt flexibility; stacking three LoRAs at `1.0` simultaneously usually causes 'LoRA burn' (fried textures, stiff repeated poses, and broken anatomy). Start with ONE LoRA at `0.8`, verify clean behavior, and tune upward or downward in `0.1` increments.",
            ],
          },
        ],
        activity: {
          type: "fix",
          title: "Choose the Right Open-Weights Solution",
          prompt: "A sneaker brand wants to generate 60 lifestyle campaign photos featuring their exact unreleased shoe silhouette (which no public AI model has ever seen) across different cities and lighting moods. What is the strongest technical pipeline?",
          options: [
            {
              text: "Train a small product LoRA on 20 clean multi-angle studio photos of the sneaker on FLUX (or use multi-reference conditioning + ControlNet depth/inpainting in a ComfyUI workflow) so the exact shoe geometry stays faithful across every city prompt.",
              correct: true,
              explain: "Spot on! Base models cannot guess an unreleased physical product from words alone—a dedicated product LoRA (or locked reference/inpaint pipeline) solves exact product fidelity cleanly.",
            },
            {
              text: "Describe every shoelace eyelet and sole curve in a 400-word text-only prompt.",
              correct: false,
              explain: "Text descriptions alone cannot reproduce exact unreleased industrial product geometry consistently across 60 shots.",
            },
            {
              text: "Stack five unrelated style LoRAs at weight 1.2 each and hope the sneaker appears.",
              correct: false,
              explain: "Over-stacked LoRAs burn image fidelity and still won't know what an unreleased sneaker looks like.",
            },
          ],
        },
      },
    ],
  },
];
