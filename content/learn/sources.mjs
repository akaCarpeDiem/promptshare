/**
 * Free public sources behind PromptShare's Learn curriculum.
 *
 * PromptShare compiled and synthesized concepts from these free public courses,
 * official model prompting guides, foundational research papers, and open standards—
 * removing overlapping repetition so each course reads as one cohesive path from
 * absolute beginner to expert. Every URL below is an official free public resource
 * you can visit directly to verify claims or go deeper.
 */

export const SOURCE_KINDS = [
  { id: "course", label: "Free University & Open Courses" },
  { id: "guide", label: "Official Prompting Guides" },
  { id: "docs", label: "Model & API Documentation" },
  { id: "paper", label: "Foundational Research Papers" },
  { id: "standard", label: "Standards & Copyright Guidance" },
];

export const learnSources = [
  // Free University & Open Courses
  {
    id: "mit-6s087",
    title: "6.S087: Foundation Models and Generative AI (MIT OpenCourseWare)",
    publisher: "MIT OpenCourseWare",
    url: "https://ocw.mit.edu/courses/6-s087-foundation-models-and-generative-ai-january-iap-2024/",
    kind: "course",
    year: 2024,
    note: "Open lecture videos covering transformers, diffusion models, DALL-E, and multimodal generative systems.",
  },
  {
    id: "mit-6s191",
    title: "MIT 6.S191: Introduction to Deep Learning",
    publisher: "MIT",
    url: "https://introtodeeplearning.com/",
    kind: "course",
    year: 2025,
    note: "MIT's annual open deep learning curriculum covering neural networks, attention, and deep generative modeling.",
  },
  {
    id: "mit-diffusion",
    title: "Introduction to Flow Matching and Diffusion Models",
    publisher: "MIT CSAIL",
    url: "https://diffusion.csail.mit.edu/",
    kind: "course",
    year: 2025,
    note: "Free graduate-level lecture notes and math behind modern diffusion and flow-matching image/video generators.",
  },
  {
    id: "hf-diffusion",
    title: "Hugging Face Diffusion Models Course",
    publisher: "Hugging Face",
    url: "https://huggingface.co/learn/diffusion-course/unit0/1",
    kind: "course",
    year: 2024,
    note: "Hands-on open course explaining noise schedules, UNets, latent spaces, guidance scales, and fine-tuning.",
  },
  {
    id: "anthropic-courses",
    title: "Anthropic Free Courses & Interactive Prompt Engineering Tutorial",
    publisher: "Anthropic",
    url: "https://github.com/anthropics/courses",
    kind: "course",
    year: 2025,
    note: "Open-access curriculum on structured prompting, clarity, iteration, and systematic prompt evaluation.",
  },

  // Official Prompting Guides
  {
    id: "anthropic-prompting",
    title: "Prompt Engineering Overview & Best Practices",
    publisher: "Anthropic",
    url: "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview",
    kind: "guide",
    note: "Core principles of clear instructions, structured decomposition, iterative testing, and using LLMs to refine prompts.",
  },
  {
    id: "openai-prompting",
    title: "Prompt Engineering Guide",
    publisher: "OpenAI",
    url: "https://developers.openai.com/api/docs/guides/prompt-engineering",
    kind: "guide",
    note: "Official strategies for specificity, iterative prompt design, reference examples, and systematic debugging.",
  },
  {
    id: "openai-cookbook",
    title: "OpenAI Cookbook",
    publisher: "OpenAI",
    url: "https://cookbook.openai.com/",
    kind: "guide",
    note: "Open recipes and patterns for multimodal prompting, image generation workflows, and structured creative pipelines.",
  },
  {
    id: "google-imagen-guide",
    title: "Vertex AI Imagen Image Generation Prompt Guide",
    publisher: "Google Cloud",
    url: "https://cloud.google.com/vertex-ai/generative-ai/docs/image/img-gen-prompt-guide",
    kind: "guide",
    note: "Comprehensive official guide to subject/context/style framing, photography lenses, lighting modifiers, and typography.",
  },
  {
    id: "google-veo-guide",
    title: "Vertex AI Veo Video Generation Prompt Guide",
    publisher: "Google Cloud",
    url: "https://cloud.google.com/gemini-enterprise-agent-platform/docs/models/video/video-prompt-guide",
    kind: "guide",
    note: "Official filmmaking grammar for AI video: shot composition, camera motion, pacing, style, and native audio cues.",
  },
  {
    id: "google-prompting",
    title: "Prompt Design Strategies",
    publisher: "Google AI",
    url: "https://ai.google.dev/gemini-api/docs/prompting-strategies",
    kind: "guide",
    note: "Clear framing, constraints, positive vs. negative phrasing, and iterative refinement principles.",
  },
  {
    id: "midjourney-basics",
    title: "Midjourney Documentation: Prompt Basics",
    publisher: "Midjourney",
    url: "https://docs.midjourney.com/docs/prompt-basics",
    kind: "guide",
    note: "Official guidance on concise visual phrasing, word-choice precision, and avoiding filler buzzwords.",
  },
  {
    id: "midjourney-params",
    title: "Midjourney Documentation: Parameter List",
    publisher: "Midjourney",
    url: "https://docs.midjourney.com/docs/parameter-list",
    kind: "guide",
    note: "Official reference for aspect ratios, stylization, chaos, seeds, style references, and negative parameters.",
  },
  {
    id: "runway-prompting",
    title: "Runway Prompting Guides & Video Examples",
    publisher: "Runway",
    url: "https://help.runwayml.com/hc/en-us/categories/30584447387763-Prompting-Guides-Examples",
    kind: "guide",
    note: "Practical text-to-video and image-to-video guidance on camera movements, subject motion, and avoiding prompt conflicts.",
  },

  // Model & API Documentation
  {
    id: "xai-docs",
    title: "xAI Developer Documentation (Grok Imagine Image & Video)",
    publisher: "xAI (Grok)",
    url: "https://docs.x.ai/",
    kind: "docs",
    note: "Official documentation for Grok Imagine image generation, image editing, and text/image-to-video generation.",
  },
  {
    id: "openai-image-gen",
    title: "Image Generation & Editing Documentation",
    publisher: "OpenAI",
    url: "https://platform.openai.com/docs/guides/image-generation",
    kind: "docs",
    note: "Official guide to natural-language image generation, text rendering, iterative editing, and inpainting.",
  },
  {
    id: "google-gemini-image",
    title: "Image Generation with Gemini Documentation",
    publisher: "Google AI",
    url: "https://ai.google.dev/gemini-api/docs/image-generation",
    kind: "docs",
    note: "Official documentation for conversational image generation, multi-turn editing, and character/style consistency.",
  },
  {
    id: "google-gemini-video",
    title: "Generate Videos with Veo Documentation",
    publisher: "Google AI",
    url: "https://ai.google.dev/gemini-api/docs/video",
    kind: "docs",
    note: "Official API guide covering text-to-video, image-to-video keyframes, first/last frame control, and audio.",
  },
  {
    id: "deepmind-synthid",
    title: "SynthID: Watermarking & Identifying AI-Generated Media",
    publisher: "Google DeepMind",
    url: "https://deepmind.google/models/synthid/",
    kind: "docs",
    note: "How imperceptible pixel and audio watermarks help identify AI-generated images and video clips.",
  },

  // Foundational Research Papers
  {
    id: "ddpm",
    title: "Denoising Diffusion Probabilistic Models (DDPM)",
    publisher: "Ho, Jain & Abbeel",
    url: "https://arxiv.org/abs/2006.11239",
    kind: "paper",
    year: 2020,
    note: "The landmark paper establishing iterative denoising from random noise as a foundation for image synthesis.",
  },
  {
    id: "latent-diffusion",
    title: "High-Resolution Image Synthesis with Latent Diffusion Models",
    publisher: "Rombach et al.",
    url: "https://arxiv.org/abs/2112.10752",
    kind: "paper",
    year: 2021,
    note: "Introduced operating diffusion inside compressed latent space with text cross-attention conditioning.",
  },
  {
    id: "cfg",
    title: "Classifier-Free Diffusion Guidance",
    publisher: "Ho & Salimans",
    url: "https://arxiv.org/abs/2207.12598",
    kind: "paper",
    year: 2022,
    note: "Explains the guidance-scale mechanism that balances strict prompt adherence against natural visual fidelity.",
  },
  {
    id: "flow-matching",
    title: "Flow Matching for Generative Modeling",
    publisher: "Lipman et al.",
    url: "https://arxiv.org/abs/2210.02747",
    kind: "paper",
    year: 2022,
    note: "Introduced straight-path continuous normalizing flows used by next-generation image and video models.",
  },
  {
    id: "dit",
    title: "Scalable Diffusion Models with Transformers (DiT)",
    publisher: "Peebles & Xie",
    url: "https://arxiv.org/abs/2212.09748",
    kind: "paper",
    year: 2022,
    note: "Replaced U-Nets with scalable transformer backbones operating on visual/space-time patches.",
  },
  {
    id: "controlnet",
    title: "Adding Conditional Control to Text-to-Image Diffusion Models (ControlNet)",
    publisher: "Zhang, Rao & Agrawala",
    url: "https://arxiv.org/abs/2302.05543",
    kind: "paper",
    year: 2023,
    note: "Introduced spatial conditioning via depth maps, pose skeletons, and edge maps beyond text alone.",
  },

  // Standards & Policy
  {
    id: "c2pa",
    title: "C2PA: Coalition for Content Provenance and Authenticity",
    publisher: "C2PA",
    url: "https://c2pa.org/",
    kind: "standard",
    note: "Open technical standard for cryptographic Content Credentials recording how media was created and edited.",
  },
  {
    id: "us-copyright-ai",
    title: "Copyright and Artificial Intelligence Policy Guidance",
    publisher: "U.S. Copyright Office",
    url: "https://www.copyright.gov/ai/",
    kind: "standard",
    note: "Official guidance on human authorship, copyrightability of AI-assisted work, and disclosure.",
  },
];

export const SOURCE_BY_ID = Object.fromEntries(learnSources.map((s) => [s.id, s]));

export function resolveSources(ids = []) {
  return [...new Set(ids)].map((id) => SOURCE_BY_ID[id]).filter(Boolean);
}
