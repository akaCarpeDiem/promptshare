/**
 * Deep-Dive Courses 7 & 8 (Expert)
 *   Stage 7: Finishing, Post-Production & Real-World Pipelines
 *   Stage 8: Expert Craft: Debugging, Multi-Shot Directing & Systems
 */

export const courses78 = [
  /* ===================================================================== */
  /* STAGE 7: FINISHING, POST-PRODUCTION & REAL-WORLD PIPELINES            */
  /* ===================================================================== */
  {
    slug: "post-production-and-pipelines",
    stage: 7,
    level: "expert",
    levelLabel: "Expert",
    roleAccent: "detail",
    title: "Finishing, Post-Production & Client Pipelines",
    tagline: "Raw generations are rough footage—here is how pros finish, grade, mix, and ship.",
    description:
      "The difference between an obvious 'AI demo' and work that holds up on a cinema screen or client campaign happens in finishing. Synthesizing open-weights upscaling docs, video post-production best practices, C2PA provenance standards, and commercial production discipline, this course bridges raw generation to polished delivery.",
    outcomes: [
      "Upscale images cleanly without introducing plastic skin or hallucinated facial artifacts.",
      "Stabilize video flicker, manage native frame rates vs. interpolation, and composite fixes cleanly.",
      "Color-match and edit 4–8 separate AI video clips into one seamless film using real editing rhythm.",
      "Build professional layered sound mixes and run client-safe, documented commercial workflows.",
    ],
    modules: [
      {
        slug: "upscaling-and-detail-recovery",
        title: "Upscaling & detail recovery without hallucinated artifacts",
        summary: "Why naive 4× upscaling ruins faces and textures—and how to choose pixel upscalers vs. low-denoise latent refinement.",
        minutes: 10,
        plateId: "seed_portraits_q_amber_spectacles",
        sources: ["comfyui-docs", "hf-diffusers", "openai-image-gen"],
        keyTakeaways: [
          "Pixel upscalers (ESRGAN / Lanczos / Topaz-style) enlarge cleanly without altering likeness, while diffusion/tiled upscalers invent crisp new micro-texture.",
          "Denoise strength is the critical dial on diffusion upscaling: 0.15–0.30 sharpens real grain safely; above 0.45 starts mutating eyes, teeth, and lettering.",
          "Always inspect upscales at 100% zoom on eyes, hands, text, and straight architectural lines before exporting.",
        ],
        sections: [
          {
            heading: "Pixel upscaling vs. diffusion (latent) upscaling",
            body: [
              "Most image models output natively around 1024px–1536px on the long edge—plenty for web cards, too soft for 4K hero banners or large print posters. Knowing which upscaling method to reach for saves you from rubbery over-sharpened ruins:",
            ],
            table: {
              headers: ["Upscale Method", "How It Works", "Strengths", "Danger Zone"],
              rows: [
                ["Pixel / GAN Upscaler (e.g., 4x-UltraSharp, Real-ESRGAN)", "Predicts sharp pixel edges directly without re-running diffusion", "100% faithful to faces, typography, logos, and exact linework; very fast", "Can look slightly waxy/vectorized on soft film grain if over-applied"],
                ["Low-Denoise Diffusion / Tiled Upscaler", "Enlarges image, adds subtle noise (0.18–0.30), re-denoises in tiles", "Recovers genuine woven fabric, stone pores, foliage, and fine hair strands", "Denoise > 0.45 hallucinates extra eyes, warped teeth, or seams between tiles"],
                ["Hybrid Pro Pass (Best of Both)", "2× clean pixel upscale → gentle 0.22 tiled diffusion polish → subtle film grain pass", "Razor-sharp organic texture while keeping facial identity 100% locked", "Requires checking tile overlap & blending mask around typography"],
              ],
            },
          },
          {
            heading: "The subtle film-grain finishing trick",
            body: [
              "Even great upscales can look slightly too clinically smooth compared to real cinema cameras. Adding a whisper of fine monochromatic film grain (2–4% opacity) at final resolution ties slightly different micro-textures together and makes editorial stills feel authentically photographed.",
            ],
          },
        ],
        activity: {
          type: "fix",
          title: "Rescue an Over-Hallucinated Diffusion Upscale",
          prompt: "You ran a 4× tiled diffusion upscale at denoise strength `0.65` on a portrait wearing tortoiseshell glasses. The glasses frame warped into weird organic ridges and the eyes changed identity. How do you fix the upscale?",
          options: [
            {
              text: "Drop diffusion upscale denoise strength to `0.20–0.28` (or use a clean 2× pixel upscaler first followed by a very light 0.20 detail pass) so original facial geometry and eyeglass frames remain locked.",
              correct: true,
              explain: "Spot on! Denoise 0.65 lets the diffusion model redraw half the image from scratch. Keeping denoise at 0.20–0.28 enhances natural micro-texture while locking likeness and glasses geometry.",
            },
            {
              text: "Raise denoise strength to `0.95` so the model has full freedom to redraw better glasses.",
              correct: false,
              explain: "0.95 practically ignores the original image and generates a brand-new person.",
            },
            {
              text: "Run a sharpening filter 6 times in a row until the ridges turn crisp.",
              correct: false,
              explain: "Sharpening warped geometry just creates harsh glowing artifacts.",
            },
          ],
        },
      },
      {
        slug: "fixing-video-flicker-and-artifacts",
        title: "Fixing video flicker, frame rates & localized temporal glitches",
        summary: "How pro editors rescue great AI video shots that have 1 second of morphing, 24fps judder, or a shimmering background edge.",
        minutes: 10,
        plateId: "seed_video_cyberpunk_chrome_koi",
        sources: ["google-veo-guide", "runway-prompting", "xai-docs"],
        keyTakeaways: [
          "Trim ruthlessly: real film shots average 2 to 4 seconds—cutting out the last 1.5 seconds where a 6s AI clip drifts turns a 'B-' generation into an 'A+' shot.",
          "Prefer native 30fps–60fps clips over heavy artificial frame interpolation when fine particles (rain, chalk, ripples) are present.",
          "Speed ramps (subtle 85% slow-down) and masked static patches effortlessly hide isolated background shimmer.",
        ],
        sections: [
          {
            heading: "The editor's golden secret: trim to the cleanest 2.5–4 seconds",
            body: [
              "Beginners insist on using all 6 or 10 seconds of every generated clip—even when seconds 0–4 are cinema perfection and second 5.2 has a hand flicker. Watch any real commercial, trailer, or movie scene: most shots last 1.8 to 4.0 seconds before cutting! Trimming every AI clip down to its cleanest middle beats instantly doubles perceived quality.",
            ],
            table: {
              headers: ["Common Video Defect", "Fast Post-Production Fix"],
              rows: [
                ["End-of-clip drift or morph (last 1.5s)", "Cut cleanly on motion at second 3.5–4.2 before drift begins."],
                ["Subtle lighting/exposure flicker", "Apply gentle temporal deflicker filter in DaVinci Resolve / Premiere / After Effects."],
                ["One warped static background sign", "Track a single clean painted frame (planar tracker) and patch over the sign."],
                ["Slightly rushed motion feel", "Slow clip to 80–85% using optical-flow retiming (works cleanest on 60fps masters)."],
                ["Abrupt motion jump on first 3 frames", "Trim first 4–6 frames so the cut enters cleanly inside established motion."],
              ],
            },
          },
          {
            heading: "Native high frame rate vs. interpolation",
            body: [
              "Notice PromptShare's own production rule documented in our repository: publish smooth >=30fps (preferably 60fps) masters rather than choppy 16–24fps clips stretched with naive optical-flow interpolation. Artificial interpolation smears thin moving lines like rain streaks, guitar strings, and cables—clean native frame pacing always looks crisper.",
            ],
          },
        ],
        activity: {
          type: "fix",
          title: "Rescue a 6-Second Shot with Late-Clip Drift",
          prompt: "You generated a breathtaking 6-second tracking clip of a cyclist crossing a rainy bridge. Seconds 0.4 to 4.1 are razor-sharp and lifelike, but at second 4.8 the rear bicycle wheel briefly warps. What should you do?",
          options: [
            {
              text: "Trim the clip cleanly to seconds 0.4–4.0 (a natural 3.6-second cinema shot) and cut directly to your next medium/insert shot.",
              correct: true,
              explain: "Exactly how pro editors work! Real films cut every 2–4 seconds anyway—trimming before the artifact delivers a flawless shot without wasting 20 rerolls.",
            },
            {
              text: "Leave the warped wheel in the final edit because viewers probably won't notice.",
              correct: false,
              explain: "Even one 0.5-second AI morph instantly shatters immersion for viewers.",
            },
            {
              text: "Apply 4× artificial frame interpolation across the warped wheel.",
              correct: false,
              explain: "Interpolating over a warped wheel just makes the glitch last four times longer.",
            },
          ],
        },
      },
      {
        slug: "color-matching-and-editing-cuts",
        title: "Color-matching & cutting multiple AI clips into one cohesive film",
        summary: "Why stitching raw AI clips looks like a random montage—and the 4 color & editing techniques that fuse them into cinema.",
        minutes: 10,
        plateId: "seed_video_portraits_violinist_backstage",
        sources: ["google-veo-guide", "runway-prompting"],
        keyTakeaways: [
          "Raw generations from separate rolls always differ slightly in black-level lift, white balance, and saturation—grade all clips under ONE unified look LUT / color pass.",
          "Use J-cuts and L-cuts (overlapping ambient audio across visual cuts) so separate AI shots feel glued together inside one physical room.",
          "Alternate shot scale (Wide → Medium → Tight Insert → Reaction) and match motion direction across cuts.",
        ],
        sections: [
          {
            heading: "Unifying separate clips in color grading",
            body: [
              "Even when you copy-paste the exact same World Lighting text across 6 clips, Shot 2 might come out 8% warmer or have slightly deeper blacks than Shot 3. Dropping them raw onto a timeline immediately screams 'stitched AI clips'.",
              "Fix it in 3 quick grading steps inside DaVinci Resolve (free!), Premiere, or CapCut: (1) Balance exposure and black levels across all shots so shadows sit at the same depth; (2) Match white balance/tint so skin tones and highlights share one color temperature; (3) Apply ONE shared finishing LUT + light organic film grain across an adjustment layer over the entire timeline.",
            ],
          },
          {
            heading: "Cutting rhythm: J-cuts, L-cuts & motion matching",
            body: [
              "Cinema editing hides seams through sound and eye-line rhythm:",
            ],
            bullets: [
              "L-cut — Let Shot 1's rain/harbor/voice sound continue 1.5 seconds OVER the start of Shot 2.",
              "J-cut — Bring Shot 2's sound (e.g., train rumble or tea pouring) in 1 second BEFORE cutting visually to Shot 2.",
              "Match-on-action — Cut right in the middle of a physical gesture (lifting a cup, stepping through a doorway, turning a head) so the viewer's eye bridges the cut seamlessly.",
              "Screen-direction continuity — If a ferry or runner moves left-to-right in Shot 1, keep them moving left-to-right in Shot 2 unless you show them turn.",
            ],
          },
        ],
        activity: {
          type: "builder",
          title: "Assemble a Cohesive 4-Shot Edit & Finishing Plan",
          instruction: "Choose matching shot scales, transitions, color unification, and audio glue for a seamless 16-second short film.",
          slots: [
            {
              label: "Shot Sequence Rhythm",
              role: "camera",
              options: [
                "Wide Establishing (3.5s) → Medium Action (3.5s) → Tight Detail Insert (2.5s) → Close-Up Payoff (3.5s)",
                "Slow Aerial Drift (4s) → Over-the-Shoulder Arc (3.5s) → Macro Texture Beat (2.5s) → Wide Pull-Back (4s)",
              ],
            },
            {
              label: "Color Unification Pass",
              role: "light",
              options: [
                "Match black levels & white balance per clip + shared subtle film LUT & 3% grain overlay",
                "Normalize shadow lift across cuts + unified warm-tungsten / cool-slate grade",
              ],
            },
            {
              label: "Audio Glue Across Cuts",
              role: "motion",
              options: [
                "Continuous shared room/weather bed underneath all 4 clips with 1.5s J-cuts & L-cuts",
                "Overlapping Foley transitions + quiet uninterrupted harbor/rain ambience across every cut",
              ],
            },
          ],
        },
      },
      {
        slug: "sound-design-and-final-mix",
        title: "Sound design & final audio mix: making AI video feel 10× more real",
        summary: "Sound is half of cinema. Even if you generate silent clips—or native-audio clips—layering one continuous ambient bed transforms everything.",
        minutes: 9,
        plateId: "seed_video_cyberpunk_hologram_tea_ceremony",
        sources: ["google-veo-guide", "google-gemini-video"],
        keyTakeaways: [
          "Native AI clip audio stops abruptly at every cut; layering ONE continuous ambient room/weather track underneath the whole edit erases audio seams.",
          "Mix sound in 4 balanced stems: Continuous Room Tone / Ambience → Crisp Synced Foley → Clear Dialogue (if any) → Optional Restrained Music.",
          "Avoid loud cliché trailer risers—subtle quiet space makes viewers lean in and believe the world is physical.",
        ],
        sections: [
          {
            heading: "Why continuous room tone is the fastest realism upgrade",
            body: [
              "When you stitch four 4-second native-audio Veo or Grok Video clips together, the room hiss and rain texture subtly change timbre at every cut point—subconsciously alerting the viewer's brain that these are disconnected clips. Ducking native audio slightly at cut boundaries (using 150ms audio crossfades) and laying ONE uninterrupted 20-second stereo ambient recording (soft rain, harbor wind, quiet café murmur) underneath the entire sequence instantly convinces the ear that all four shots happened in the exact same room.",
            ],
          },
          {
            heading: "Simple 4-stem mix checklist",
            body: [
              "You don't need a Hollywood dub stage—just four clean volume tiers:",
            ],
            bullets: [
              "Stem 1 — Continuous Ambience (-24 dB to -18 dB): gentle rain, wind, city hum, room tone running unbroken under all cuts.",
              "Stem 2 — Synced Foley (-16 dB to -10 dB): footsteps, pouring tea, turning pages, oar dips timed cleanly to visual peaks.",
              "Stem 3 — Voice / Dialogue (-12 dB to -6 dB): clean, dry, unhurried—lightly duck ambience by 3 dB underneath speech.",
              "Stem 4 — Optional Minimal Score (-22 dB to -16 dB): leave breathing room; silence and quiet natural sound often hit harder than wall-to-wall music.",
            ],
          },
        ],
        activity: {
          type: "upgrade",
          title: "Sound Mix Lab: Upgrade a Silent 4-Shot Tea Ceremony Edit",
          basePrompt: "4 silent AI video clips stitched together with hard cuts",
          steps: [
            {
              label: "Layer 1: Unbroken ambient room bed",
              role: "setting",
              phrase: "continuous quiet tatami room tone with distant soft rain outside sliding shoji screens (-22 dB)",
              explain: "Immediately erases hard-cut audio silence and locks all 4 shots into one physical room.",
            },
            {
              label: "Layer 2: Tactile synced Foley beats",
              role: "detail",
              phrase: "crisp pouring hot water, gentle bamboo whisk stirring ceramic bowl, faint warm holographic shimmer (-14 dB)",
              explain: "Gives physical weight and tangibility to every visual motion.",
            },
            {
              label: "Layer 3: Crossfade seams & restrained space",
              role: "guard",
              phrase: "150ms audio crossfades across visual cuts, subtle J-cut water pour leading Shot 3, no booming trailer music",
              explain: "Hides cut transitions smoothly while keeping serene cinematic restraint.",
            },
          ],
        },
      },
      {
        slug: "commercial-client-workflows",
        title: "Commercial client workflows: briefs, versioning, disclosure & delivery",
        summary: "Run AI visual projects with professional discipline: reproducible seed logs, moodboard approvals, rights checks, and clean handoff.",
        minutes: 10,
        plateId: "seed_street_q_tokyo_crosswalk",
        sources: ["us-copyright-ai", "c2pa", "deepmind-synthid", "anthropic-prompting", "openai-prompting"],
        keyTakeaways: [
          "Always align with clients on moodboards (Pass 1–2 rough stills) BEFORE burning time and budget on final upscaling or video animation.",
          "Maintain a simple Shot Log (Shot ID, Model + Version, Exact Prompt, Seed, Reference Files, Aspect Ratio) so any client revision takes minutes instead of hours.",
          "Deliver clean commercial packages: master resolution + web/social crops, C2PA/disclosure transparency, and cleared fonts/audio licenses.",
        ],
        sections: [
          {
            heading: "The 5-stage client delivery pipeline",
            body: [
              "Moving from hobbyist experimentation to reliable paid creative work is mostly about structured checkpoints so clients never get surprised at delivery:",
            ],
            table: {
              headers: ["Stage", "Deliverable", "Why It Saves Hours"],
              rows: [
                ["1. Creative Brief & World Bible", "1-page brief: target aspect ratios, 3-color palette, Character Anchor, lighting mood, rights/AI disclosure agreement", "Prevents mid-project style pivots and legal misunderstandings."],
                ["2. Style & Keyframe Moodboard", "6–12 rough still explorations (fast models, low cost) showing lighting & framing options", "Client signs off on look-dev BEFORE expensive video animation or 4K upscaling."],
                ["3. Locked Keyframes & Edits", "Approved final stills with surgical inpainting/typography/product accuracy", "Gives video models rock-solid I2V starting frames."],
                ["4. Motion Generation & Edit", "Trimmed 2.5–4s clips cut together with unified color grade and layered sound mix", "Delivers broadcast-clean rhythm with zero morphing tails."],
                ["5. Master Handoff & Shot Log", "Final exports (ProRes/H.264/WebP) + Shot Log CSV (prompts, models, seeds, refs)", "Allows painless future campaign sequels and transparent provenance."],
              ],
            },
          },
          {
            heading: "Why keeping a Shot Log separates pros from amateurs",
            body: [
              "Two months after delivering a campaign, a client will inevitably email: 'We love Shot 3—can we make a winter version of that exact same café?' If you saved your Shot Log (model version, exact prompt, seed, `--sref` code, and character sheet), you can produce a matching winter sequel in 10 minutes instead of starting blind from zero.",
            ],
          },
        ],
        activity: {
          type: "fix",
          title: "Professional Client Workflow Check",
          prompt: "A client asks for a 30-second AI brand film (8 shots). What is the smartest order of operations to avoid wasting time and budget?",
          options: [
            {
              text: "Agree on World Bible & AI disclosure → get client sign-off on all 8 locked still keyframes first (logging prompts/seeds/refs) → animate via I2V → trim, color-match, and mix unified audio.",
              correct: true,
              explain: "Textbook pro workflow! Signing off on still keyframes before animating eliminates costly video redos and guarantees cohesive look-dev.",
            },
            {
              text: "Immediately generate 100 random text-to-video clips without a storyboard and hope 8 of them match.",
              correct: false,
              explain: "Blind T2V rolling burns budget and produces mismatched characters, lighting, and lenses.",
            },
            {
              text: "Skip logging prompts, models, or seeds so the workflow stays secret.",
              correct: false,
              explain: "Without a Shot Log, any minor client revision forces you to start completely over.",
            },
          ],
        },
      },
    ],
  },

  /* ===================================================================== */
  /* STAGE 8: EXPERT PROMPT CRAFT & SYSTEMS                                */
  /* ===================================================================== */
  {
    slug: "expert-prompt-craft",
    stage: 8,
    level: "expert",
    levelLabel: "Expert",
    roleAccent: "camera",
    title: "Expert Craft: Debugging, Multi-Shot Directing & Systems",
    tagline: "Think like a visual director and prompt systems engineer.",
    description:
      "The final mastery stage ties every skill together into systematic engineering. Drawing on Anthropic's evaluation and structured prompting principles, OpenAI's debugging practices, Prompt-to-Prompt cross-attention research, and MIT's foundation-model insights, you will master the 12-flaw diagnostic matrix, multi-subject attribute binding, cross-model translation, 6-shot storyboarding, and LLM visual prompt co-pilots.",
    outcomes: [
      "Diagnose and surgically fix the 12 most common image and video failure modes on sight.",
      "Eliminate cross-attention color and attribute bleed in complex multi-subject compositions.",
      "Translate a single creative brief fluently across Midjourney, Grok Imagine, GPT Image, Imagen/Veo, and FLUX.",
      "Direct cohesive multi-shot visual stories and build reusable LLM visual prompt co-pilot pipelines.",
    ],
    modules: [
      {
        slug: "systematic-debugging",
        title: "The 12-flaw diagnostic playbook for images & video",
        summary: "Map every visual failure straight from observable symptom to exact root cause and single-lever fix.",
        minutes: 11,
        plateId: "seed_video_portraits_fisherwoman_mist",
        sources: ["anthropic-prompting", "openai-prompting", "google-veo-guide", "runway-prompting", "prompt-to-prompt"],
        keyTakeaways: [
          "Never rewrite a whole prompt blindly—name the #1 visual defect, identify its root cause, and edit ONLY that single lever.",
          "Almost every image or video artifact belongs to 1 of 12 repeatable failure modes with a known surgical fix.",
          "Learning to recognize when a prompt is fighting itself eliminates 80% of wasted rolls.",
        ],
        sections: [
          {
            heading: "The complete Symptom → Root Cause → Surgical Fix matrix",
            body: [
              "Bookmark this diagnostic reference—every recurring image and video flaw maps cleanly to one root cause:",
            ],
            table: {
              headers: ["Observed Symptom", "Root Cause", "Exact Surgical Fix"],
              rows: [
                ["1. Waxy / plastic skin", "Perfection & CGI buzzwords ('8K, HDR, flawless, unreal engine')", "Delete buzzwords; add 'natural skin texture, soft overcast window light, 85mm candid photo'."],
                ["2. Flat, lifeless mood", "Missing light source or time of day", "Name ONE motivated physical source + shadow direction ('warm brass lamp against cool dusk window')."],
                ["3. Dead-center awkward crop", "Unspecified composition or mismatched aspect ratio", "Set target ratio first + add 'subject in right third', 'wide elevated', or 'negative space'."],
                ["4. Melted distant crowd faces", "Sharp focus requested across dozens of tiny midground figures", "Add 'shallow depth of field, soft background passerby motion, no readable faces'."],
                ["5. Alien garbled signage", "Unquoted signs or dense paragraphs of small text", "Quote 1–4 exact words + lettering medium, OR add guardrail 'no readable text, no watermarks'."],
                ["6. Forbidden object keeps appearing", "Pink-elephant negative laundry list ('no cars, no dogs...')", "Flip into positive scene description ('empty untouched trail') + native `--no` if supported."],
                ["7. Oversaturated 'deep-fried' look", "Excessive CFG guidance scale or stacked LoRAs", "Return CFG to balanced default; lower LoRA weight to 0.7–0.85."],
                ["8. Colors leaking across characters", "Multi-subject cross-attention attribute bleed", "Partition left/right explicitly and restrict bold colors to 1–2 accents."],
                ["9. Video subject morphs mid-clip", "Multi-scene script or frantic acrobatic action in 5–8s", "Commit to ONE continuous shot + ONE calm physical beat; trim clip to cleanest 3–4s."],
                ["10. Video camera warps or jitters", "Two conflicting camera verbs or missing speed modifier", "Keep ONE slow trajectory ('gentle slow push-in' or 'locked-off static frame')."],
                ["11. Weightless floating/sliding physics", "No observable surface-contact cue in prompt", "Name physical contact ('widening hull ripples', 'boots pressing into wet snow')."],
                ["12. Generic trailer music / messy audio", "Left audio open or used 'epic cinematic' wording", "Specify ambient bed + visible Foley + 'natural diegetic sound only, no background music'."],
              ],
            },
          },
        ],
        activity: {
          type: "fix",
          title: "Expert Debugger: Diagnose a Multi-Failure Video Prompt",
          prompt: "A video prompt reads: 'Hyperrealistic 8K masterpiece drone sweep zooming fast AND static tripod shot through a bustling cyberpunk street where a chef in a blue jacket and courier in a red coat fight robots beneath a billboard with a 20-word ad, cut to a calm library, epic trailer audio.' The clip flickers wildly, text melts, jackets turn purple, and limbs blur. What is the complete root-cause diagnosis?",
          options: [
            {
              text: "Five stacked failures: CGI buzzwords, contradictory camera verbs (drone sweep vs. static tripod), multi-scene hard cut + frantic combat in one clip, moving dense text, red/blue attribute bleed, and trailer-audio phrasing.",
              correct: true,
              explain: "Complete expert diagnosis! Solving it means splitting into separate single-beat shots, locking one smooth camera move, simplifying colors, dropping dense moving text, and writing clean diegetic audio.",
            },
            {
              text: "Video models cannot render cyberpunk streets or blue jackets.",
              correct: false,
              explain: "PromptShare's cyberpunk video plates prove the genre renders cleanly once camera, pacing, and complexity are disciplined.",
            },
            {
              text: "Only the word '8K' caused all the flickering and color bleeding.",
              correct: false,
              explain: "Removing '8K' alone leaves contradictory camera trajectories, a hard scene cut, frantic combat, dense text, and attribute bleed.",
            },
          ],
        },
      },
      {
        slug: "attribute-binding-and-multi-subject",
        title: "Attribute binding: stopping color & texture bleed in complex scenes",
        summary: "Understand cross-attention leakage from Prompt-to-Prompt research—and master spatial partitioning, color budgeting, and regional masking.",
        minutes: 10,
        plateId: "seed_street_q_tokyo_crosswalk",
        sources: ["prompt-to-prompt", "mit-6s087", "latent-diffusion", "openai-image-gen", "google-imagen-guide"],
        keyTakeaways: [
          "Attribute binding failure happens when cross-attention maps let color or material adjectives from Subject A leak onto Subject B.",
          "Partition multi-subject scenes into explicit spatial zones ('On the left...', 'On the right...', 'In the foreground...').",
          "Keep competing bright colors disciplined (1 bold accent + neutrals beats 4 bright primaries).",
          "For 3+ strictly specified subjects, switch to multimodal LLM-backed models (GPT Image/Gemini), regional prompting in ComfyUI, or surgical inpainting.",
        ],
        sections: [
          {
            heading: "Why cross-attention bleeds adjectives across subjects",
            body: [
              "Prompt-to-Prompt research (Hertz et al., 2022) visualized how every word casts a spatial attention map across the image during denoising. Strong visual adjectives like 'crimson', 'emerald', 'golden', or 'striped' cast wide clouds of attention—when two subjects stand close together, their attention maps overlap, bleeding a red coat onto a neighboring hat or mixing blue and red into purple.",
            ],
            evolution: [
              {
                tier: "Weak",
                prompt: "A chef in a red apron and green hat talking to a baker in a blue vest and yellow scarf holding a purple tray",
                note: "Five bright primary/secondary color adjectives competing across two adjacent people—guaranteed color soup.",
              },
              {
                tier: "Better",
                prompt: "On the left, a chef in a dark red canvas apron; on the right, a baker in a cream linen shirt holding a wooden tray",
                note: "Spatial left/right partitioning + one bold color (dark red) balanced against quiet neutrals (cream, wood).",
              },
              {
                tier: "Expert",
                prompt: "Eye-level 35mm documentary photograph inside a warm morning bakery: on the left side of the frame, an older chef in a dark burgundy canvas apron dusting flour across a timber counter; on the right side, a young baker in a plain cream linen shirt lifting a tray of golden sourdough loaves; soft overcast window light from behind, shallow depth of field.",
                note: "Clean spatial zones, tight adjective attachment, restrained color budget (burgundy + neutral cream/wood/gold), and natural action.",
              },
            ],
          },
          {
            heading: "When to graduate from text to regional control",
            body: [
              "Text-only prompting handles 1–2 distinct hero subjects cleanly. The moment a brief requires 4 distinct characters each wearing exact brand colors, stop fighting attention bleed in plain text: either generate the scene on GPT Image/Gemini with numbered spatial instructions, use regional latent masking in ComfyUI, or generate neutral outfits first and recolor each subject cleanly via regional inpainting.",
            ],
          },
        ],
        activity: {
          type: "fix",
          title: "Eliminate Cross-Attention Color Bleed",
          prompt: "Your prompt 'a golden retriever and a black cat wearing a red collar and blue bandana sitting together on a green bench' keeps giving the cat a red bandana and tinting the dog partly black. Which rewrite cleanly stops the bleed?",
          options: [
            {
              text: "'On the left, a golden retriever wearing a plain red leather collar; on the right, a sleek black cat resting quietly beside it on a weathered cedar porch bench, soft afternoon light.'",
              correct: true,
              explain: "Yes! Explicit left/right spatial partitioning plus cutting redundant competing color modifiers ('blue bandana', 'green bench' → weathered cedar) eliminates cross-attention bleed cleanly.",
            },
            {
              text: "Add 'strictly zero color bleeding between animals' to the end of the original prompt.",
              correct: false,
              explain: "Negative meta-instructions don't separate overlapping cross-attention maps.",
            },
            {
              text: "Add three more bright colors for the eyes, leash, and porch pillows.",
              correct: false,
              explain: "More competing bright color tokens increase attribute leakage.",
            },
          ],
        },
      },
      {
        slug: "cross-model-translation",
        title: "Cross-model translation: one creative brief, five native dialects",
        summary: "Master translating a single 8-role creative brief fluently across Midjourney, Grok Imagine, GPT Image, Imagen/Veo, and FLUX.",
        minutes: 11,
        plateId: "seed_cities_q_istanbul_bosphorus",
        sources: ["midjourney-basics", "midjourney-params", "xai-docs", "openai-image-gen", "google-imagen-guide", "google-veo-guide", "bfl-flux-docs"],
        keyTakeaways: [
          "Author your creative intent as a model-agnostic 8-Role Brief first—never lock your ideas into one vendor's syntax.",
          "Adapt density, sentence structure, and parameters to the target model's native dialect in 15 seconds.",
          "Never paste Midjourney `--flags` into Grok, GPT Image, Imagen, Veo, or FLUX—and never paste bloated 150-word prose into Midjourney.",
        ],
        sections: [
          {
            heading: "One brief translated natively across 5 engines",
            body: [
              "Take one clean creative brief — elevated twilight Istanbul Bosphorus skyline, warm illuminated domes, ferry crossing dark water, widescreen — and study how an expert translates it natively for each engine:",
            ],
            table: {
              headers: ["Target Model", "Native Translated Prompt", "Why Adapted This Way"],
              rows: [
                ["Midjourney V8.2", "Wide elevated panorama of Istanbul skyline along the Bosphorus at dusk, illuminated mosque domes on dense hills, ferry wakes cutting dark blue water --ar 16:9 --stylize 80 --no street level, text", "Dense concrete visual nouns + native `--ar`, `--stylize`, and `--no` flags."],
                ["Grok Imagine 2.0", "Wide Istanbul skyline along the Bosphorus at dusk with mosque domes and minarets among dense hills, ferry wakes on dark water, expansive strait city panorama from elevated distance — not street level, no watermarks.", "Direct declarative English clause with explicit elevation guardrail."],
                ["OpenAI GPT Image", "Wide 16:9 editorial photograph taken from an elevated vantage point overlooking the Istanbul skyline across the Bosphorus at dusk. Warm illuminated mosque domes rise over hillside neighborhoods while a lit ferry leaves a pale wake across dark water. Leave clean open twilight sky in the upper-left third for title placement; no text rendered in the image.", "Leverages GPT Image's literal layout instruction following for negative space."],
                ["Black Forest Labs FLUX", "An elevated wide-angle 35mm twilight photograph overlooking the Bosphorus strait toward the Istanbul skyline. Warm golden lights glow across hillside mosque domes and minarets beneath a deep cobalt-to-amber dusk sky, while a commuter ferry crosses the foreground leaving crisp pale wakes on dark reflective water.", "Rich natural-language photographic description tailored to FLUX's language encoder."],
                ["Veo / Grok Video 1.5", "Slow wide aerial drift above the Bosphorus at dusk; warm golden lights shimmer across Istanbul's hillside domes while a lit commuter ferry glides steadily left to right across dark water, leaving widening silver wakes. Audio: quiet evening harbor ambience and distant gentle lapping water, no background music.", "Replaces static panorama with smooth aerial drift, live ferry motion, and diegetic audio."],
              ],
            },
          },
        ],
        activity: {
          type: "classify",
          title: "Audit a Still-to-Video Cross-Model Translation",
          instruction: "Classify each adapted phrase from the Istanbul Veo / Grok Video translation above.",
          items: [
            { phrase: "Slow wide aerial drift above the Bosphorus", role: "camera", explain: "Converts static 'elevated panorama' into one smooth continuous Camera path." },
            { phrase: "a lit commuter ferry glides steadily left to right leaving widening silver wakes", role: "motion", explain: "Turns static wake lines into directional fluid Motion over time." },
            { phrase: "warm golden lights shimmer across hillside domes at dusk", role: "light", explain: "Preserves the warm-against-cool dusk Lighting signature." },
            { phrase: "no background music, quiet harbor ambience", role: "guard", explain: "Audio Guardrail ensuring grounded acoustic realism." },
          ],
        },
      },
      {
        slug: "directing-multi-shot-sequences",
        title: "Storyboarding cohesive multi-shot AI films (World Bibles & continuity)",
        summary: "Move from impressive 5-second clips to real visual storytelling—designing a 6-shot narrative sequence with ironclad continuity.",
        minutes: 11,
        plateId: "seed_video_portraits_library_ladder",
        sources: ["google-veo-guide", "runway-prompting", "google-gemini-video"],
        keyTakeaways: [
          "Lock a reusable World Bible (Time of Day, Motivated Light, 2–3 Color Palette, Lens Feel, Character Anchor, Pacing) before writing Shot 1.",
          "Follow a balanced 6-shot visual arc: Establishing → Approach → Medium Action → Tight Tactile Insert → Reaction Close-Up → Wide Resolution.",
          "Vary shot scale and angle on every cut while preserving screen direction, light temperature, and continuous room tone.",
        ],
        sections: [
          {
            heading: "Anatomy of a cohesive 6-shot micro-film",
            body: [
              "Here is how a real director breaks one 22-second story into 6 disciplined, high-coherence shots sharing one locked World Bible (*mahogany library, warm brass desk lamps against cool twilight windows, drifting dust motes, calm 35mm filmic pacing, quiet room ambience*):",
            ],
            table: {
              headers: ["Shot", "Scale & Camera Move", "Single Physical Beat", "Trim Target"],
              rows: [
                ["1. Establishing", "Wide slow crane down from tall upper shelves", "Establishes towering mahogany stacks and warm amber desk lamp pools", "3.8s"],
                ["2. Approach", "Medium lateral tracking along quiet wooden aisle", "Character Anchor (young reader in olive cardigan) wheels a wooden rolling ladder", "3.2s"],
                ["3. Medium Action", "Eye-level gentle slow push-in", "Climbs two rungs and pulls a worn cloth-bound volume from a high shelf", "3.5s"],
                ["4. Detail Insert", "Locked-off macro close-up", "Fingers open yellowed pages as golden dust motes drift through warm lamp beam", "2.8s"],
                ["5. Reaction", "Tight 85mm close-up, subtle rack focus", "Warm page reflection lifts across his eyes as he pauses in quiet recognition", "3.5s"],
                ["6. Resolution", "Slow wide pull-back down the aisle", "He reads peacefully high on the ladder while twilight deepens outside tall windows", "4.0s"],
              ],
            },
          },
          {
            heading: "Eyeline & screen-direction continuity",
            body: [
              "Remember the classic filmmaking 180-degree rule: if your character looks screen-right toward a window in Shot 2, keep the window light coming from screen-right in Shot 4 and Shot 5! Maintaining light direction across cuts is the single fastest way to make separately generated AI clips feel filmed on one real set.",
            ],
          },
        ],
        activity: {
          type: "builder",
          title: "Interactive 6-Shot Film World Bible Builder",
          instruction: "Lock a shared World Bible (Establishing Move, Motivated Light, Continuity Detail, Pacing & Sound) that holds all 6 shots together.",
          slots: [
            {
              label: "Shot 1 Establishing Move",
              role: "camera",
              options: [
                "Slow wide aerial drift over rain-slicked harbor piers",
                "Slow crane down through towering mahogany library stacks",
                "Wide locked-off dusk panorama across misty red sandstone mesas",
              ],
            },
            {
              label: "Locked World Lighting (All 6 Shots)",
              role: "light",
              options: [
                "cool blue-hour twilight contrasting warm amber window lamps from the right",
                "soft golden dawn sun shafts slanting left-to-right through morning mist",
                "quiet diffused overcast daylight through tall north-facing studio glass",
              ],
            },
            {
              label: "Shared Tactile Continuity Cue",
              role: "detail",
              options: [
                "fine rain droplets and shimmering wet reflections across dark surfaces",
                "slowly drifting dust motes illuminated inside warm directional beams",
                "steady coastal wind rippling wool fabric and grass edges left-to-right",
              ],
            },
            {
              label: "Unified Pacing & Audio Bed",
              role: "motion",
              options: [
                "unhurried steady rhythm, continuous quiet room/weather bed across all cuts, no music",
                "gentle slow-motion cadence, overlapping J-cut Foley transitions, no soundtrack",
              ],
            },
          ],
        },
      },
      {
        slug: "llms-as-prompt-copilots",
        title: "LLMs as visual prompt co-pilots, critique rubrics & scalable systems",
        summary: "Turn Claude, GPT, Gemini, or Grok into an expert prompt director and auditor grounded in your 8-role mastery.",
        minutes: 11,
        plateId: "seed_video_cyberpunk_hologram_tea_ceremony",
        sources: ["anthropic-prompting", "anthropic-courses", "openai-prompting", "openai-cookbook", "google-prompting", "mit-6s087"],
        keyTakeaways: [
          "Never ask a general chatbot 'write me an amazing AI prompt'—it falls back on outdated buzzwords ('8K octane render masterpiece').",
          "Feed the LLM a strict system rubric: your 8 roles, target model dialect, banned buzzword list, and conflict-checking checklist.",
          "LLMs shine brightest as Prompt Auditors—catching conflicting camera moves, attribute bleed, and pink-elephant negatives before you spend credits.",
          "Convert winning prompts into parameterized templates ({SUBJECT}, {PLACE}, {LIGHT}) so you can generate cohesive series at scale.",
        ],
        sections: [
          {
            heading: "The Expert Visual Co-Pilot System Prompt",
            body: [
              "Copy and save this reusable system instruction for Claude, ChatGPT, Gemini, or Grok. Because it encodes everything you mastered across Stages 1–8, it transforms any frontier LLM into an accurate visual prompt engineer:",
            ],
            callout: {
              type: "example",
              text: "You are an expert visual prompt director and cinematographer.\nGiven my rough visual brief and TARGET MODEL (Midjourney V8.2 | Grok Imagine 2.0 | Grok Imagine Video 1.5 | GPT Image | Imagen | Veo | FLUX):\n1. Audit my brief first: flag any contradictory camera moves, multi-scene video overload, attribute-bleed color risks, or pink-elephant negative stacks.\n2. Output ONE concise, production-ready prompt written natively in the TARGET MODEL's dialect.\n3. Structure clearly using: Camera/Framing (and ONE slow camera trajectory for video), concrete Subject & Action, grounded Place, Motivated Light & Palette, 1–2 Tactile Anchor Details, and 1 targeted Guardrail (plus 3-layer diegetic audio for Veo/native-audio video).\n4. Strictly ban empty buzzwords (8K, masterpiece, hyperrealistic, best quality, unreal engine, octane render, trending on artstation).\n5. Explain in 3 short bullets which phrases do the heaviest lifting.",
            },
          },
          {
            heading: "Building repeatable prompt templates for series",
            body: [
              "When producing 20 matching illustrations, a consistent YouTube documentary series, or a PromptShare-style curated study, turn your proven prompt into a clean parameterized template where Light, Lens, Style, and Guardrails stay locked while only `{SUBJECT}` and `{ANCHOR_DETAIL}` swap cleanly. You now control generative AI as a repeatable visual system.",
              "You have reached the end of all 8 courses and 40 deep lessons! Complete the final Live Prompt Coach challenge below, take the Stage 8 quiz, and then prove full mastery on the **20-Question Final Expert Capstone Exam**.",
            ],
          },
        ],
        activity: {
          type: "write",
          title: "Expert Capstone Live Prompt Sandbox: Direct a Master-Level Video Shot",
          brief: "Write a complete, production-ready 6-second native-audio video prompt for an atmospheric twilight harbor pier OR snowy mountain shrine. Demonstrate full mastery: Camera scale + ONE calm trajectory, concrete Subject & single beat, grounded Place, motivated Light, 1–2 tactile Details, and a clean Guardrail (including no background music)—with ZERO buzzwords or conflicts.",
          placeholder: "Slow wide lateral tracking shot along a misty twilight harbor pier...",
          targetRoles: ["camera", "motion", "subject", "setting", "light", "detail", "guard"],
          mode: "video",
          reference: "Slow wide lateral tracking shot along a rain-slicked timber harbor pier at blue-hour dusk, an elderly fisherwoman in a dark navy oilskin coat coils wet hemp rope beside a moored wooden skiff as warm amber dock lanterns reflect in long ripples across dark water, fine sea mist drifting steadily left to right; natural diegetic sound of gentle lapping harbor water and creaking timber pilings, no background music, no watermarks.",
          referenceWhy: "Clean single-beat shot hitting all 7 target roles simultaneously: calm lateral tracking, grounded age & posture, motivated warm-vs-cool dusk reflections, directional mist physics, crisp tactile textures, and clean diegetic audio guardrails.",
        },
      },
    ],
  },
];
