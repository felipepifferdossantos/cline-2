export const LLM_MODELS = [
  {
    group: "OpenAI Models",
    models: [
      "gpt-5.1", "gpt-5.1-codex", "gpt-5.1-codex-mini", "gpt-5.1-chat-latest",
      "gpt-5", "gpt-5-mini", "gpt-5-nano", "gpt-5-chat-latest",
      "gpt-4.1", "gpt-4.1-mini", "gpt-4.1-nano", "gpt-4.5-preview",
      "gpt-4o", "gpt-4o-mini", "gpt-4o-2024-05-13", "gpt-4o-2024-08-06", "gpt-4o-2024-11-20",
      "gpt-4o-audio-preview", "gpt-4o-mini-2024-07-18", "gpt-4o-mini-search-preview",
      "gpt-4o-search-preview", "gpt-4o:extended",
      "o1", "o1-mini", "o1-pro", "o3", "o3-mini", "o4-mini",
      "gpt-3.5-turbo", "gpt-3.5-turbo-0613", "gpt-3.5-turbo-16k", "gpt-3.5-turbo-instruct",
      "gpt-4", "gpt-4-0314", "gpt-4-1106-preview", "gpt-4-turbo", "gpt-4-turbo-preview",
      "openai/chatgpt-4o-latest", "openai/codex-mini",
      "openai/gpt-oss-120b", "openai/gpt-oss-120b:free", "openai/gpt-oss-20b", "openai/gpt-oss-20b:free",
      "openai/gpt-oss-safeguard-20b", "openai/o1-mini-2024-09-12", "openai/o3-deep-research",
      "openai/o3-mini-high", "openai/o3-pro", "openai/o4-mini-deep-research", "openai/o4-mini-high",
      "openai/text-embedding-3-large", "openai/text-embedding-3-small", "openai/text-embedding-ada-002",
    ],
  },
  {
    group: "Claude Models",
    models: [
      "claude-sonnet-4-5", "claude-opus-4-1", "claude-haiku-4-5", "claude-sonnet-4", "claude-opus-4",
      "anthropic/claude-3-haiku", "anthropic/claude-3-opus", "anthropic/claude-3.5-haiku",
      "anthropic/claude-3.5-haiku-20241022", "anthropic/claude-3.5-sonnet",
      "anthropic/claude-3.5-sonnet-20240620", "anthropic/claude-3.7-sonnet",
      "anthropic/claude-3.7-sonnet:thinking",
    ],
  },
  {
    group: "Google Gemini Models",
    models: [
      "google/gemini-3.0-pro", // Modelo de texto
      "google/gemini-2.5-flash", "google/gemini-2.0-flash-001", "google/gemini-2.0-flash-exp:free",
      "google/gemini-2.0-flash-lite-001", "google/gemini-2.5-flash-image-preview", // Multimodal
      "google/gemini-2.5-flash-image-preview:free", "google/gemini-2.5-flash-lite",
      "google/gemini-2.5-flash-lite-preview-06-17", "google/gemini-2.5-pro",
      "google/gemini-2.5-pro-exp-03-25", "google/gemini-2.5-pro-preview",
      "google/gemini-2.5-pro-preview-05-06", "google/gemini-flash-1.5",
      "google/gemini-flash-1.5-8b", "google/gemini-pro-1.5",
    ],
  },
  {
    group: "Google Gemma Models",
    models: [
      "google/gemma-2-27b-it", "google/gemma-2-9b-it", "google/gemma-2-9b-it:free",
      "google/gemma-3-12b-it", "google/gemma-3-12b-it:free", "google/gemma-3-27b-it",
      "google/gemma-3-27b-it:free", "google/gemma-3-4b-it", "google/gemma-3-4b-it:free",
      "google/gemma-3n-e2b-it:free", "google/gemma-3n-e4b-it", "google/gemma-3n-e4b-it:free",
    ],
  },
  {
    group: "Grok Models",
    models: [
      "x-ai/grok-2-1212", "x-ai/grok-2-vision-1212", "x-ai/grok-3", "x-ai/grok-3-beta",
      "x-ai/grok-3-mini", "x-ai/grok-3-mini-beta", "x-ai/grok-4", "x-ai/grok-4-fast:free",
      "x-ai/grok-code-fast-1", "x-ai/grok-vision-beta",
    ],
  },
  {
    group: "Amazon Nova Models",
    models: [
      "amazon/nova-lite-v1", "amazon/nova-micro-v1", "amazon/nova-premier-v1", "amazon/nova-pro-v1",
    ],
  },
  {
    group: "Microsoft Phi Models",
    models: [
      "microsoft/phi-4", "microsoft/phi-4-reasoning-plus", "microsoft/phi-4-multimodal-instruct",
      "microsoft/phi-3.5-mini-128k-instruct", "microsoft/phi-3-mini-128k-instruct",
      "microsoft/phi-3-medium-128k-instruct", "microsoft/mai-ds-r1", "microsoft/mai-ds-r1:free",
      "microsoft/wizardlm-2-8x22b",
    ],
  },
  {
    group: "NVIDIA Nemotron Models",
    models: [
      "nvidia/nemotron-nano-9b-v2", "nvidia/nemotron-nano-9b-v2:free",
      "nvidia/nemotron-nano-12b-v2-vl", "nvidia/nemotron-nano-12b-v2-vl:free",
      "nvidia/llama-3.1-nemotron-70b-instruct", "nvidia/llama-3.1-nemotron-ultra-253b-v1",
      "nvidia/llama-3.3-nemotron-super-49b-v1.5", "togetherai:nvidia/NVIDIA-Nemotron-Nano-9B-v2",
    ],
  },
  {
    group: "Mistral Models",
    models: [
      "mistralai/mistral-large", "mistralai/mistral-medium", "mistralai/mistral-small",
      "mistralai/codestral-2508", "mistralai/devstral-medium", "mistralai/magistral-medium-2506",
      "mistralai/ministral-8b", "mistralai/mixtral-8x22b-instruct", "mistralai/pixtral-12b",
      "mistralai/mistral-7b-instruct", "mistralai/mistral-7b-instruct-v0.1",
      "mistralai/mistral-7b-instruct-v0.3", "mistralai/mistral-7b-instruct:free",
      "mistralai/mistral-embed-2312", "mistralai/mistral-large-2407", "mistralai/mistral-large-2411",
      "mistralai/mistral-medium-3", "mistralai/mistral-medium-3.1", "mistralai/mistral-nemo",
      "mistralai/mistral-nemo:free", "mistralai/mistral-saba", "mistralai/mistral-small-24b-instruct-2501",
      "mistralai/mistral-small-24b-instruct-2501:free", "mistralai/mistral-small-3.1-24b-instruct",
      "mistralai/mistral-small-3.1-24b-instruct:free", "mistralai/mistral-small-3.2-24b-instruct",
      "mistralai/mistral-small-3.2-24b-instruct:free", "mistralai/mistral-tiny",
      "mistralai/mixtral-8x7b-instruct", "mistralai/pixtral-large-2411",
      "mistralai/codestral-2501", "mistralai/codestral-embed-2505", "mistralai/devstral-small",
      "mistralai/devstral-small-2505", "mistralai/devstral-small-2505:free",
      "mistralai/magistral-medium-2506:thinking", "mistralai/magistral-small-2506",
      "mistralai/ministral-3b", "mistralai/voxtral-small-24b-2507",
    ],
  },
  {
    group: "Qwen Models",
    models: [
      "qwen/qwq-32b", "qwen/qwen3-coder", "qwen/qwen3-235b-a22b", "qwen/qwen3-14b",
      "qwen/qwen-2.5-72b-instruct", "qwen/qwen-2.5-72b-instruct:free", "qwen/qwen-2.5-7b-instruct",
      "qwen/qwen-2.5-coder-32b-instruct", "qwen/qwen-2.5-coder-32b-instruct:free",
      "qwen/qwen-2.5-vl-7b-instruct", "qwen/qwen-max", "qwen/qwen-plus",
      "qwen/qwen-plus-2025-07-28", "qwen/qwen-plus-2025-07-28:thinking", "qwen/qwen-turbo",
      "qwen/qwen-vl-max", "qwen/qwen-vl-plus", "qwen/qwen2.5-vl-32b-instruct",
      "qwen/qwen2.5-vl-32b-instruct:free", "qwen/qwen2.5-vl-72b-instruct",
      "qwen/qwen2.5-vl-72b-instruct:free", "qwen/qwen3-14b:free", "qwen/qwen3-235b-a22b-07-25",
      "qwen/qwen3-235b-a22b-07-25:free", "qwen/qwen3-235b-a22b:free", "qwen/qwen3-30b-a3b",
      "qwen/qwen3-30b-a3b:free", "qwen/qwen3-30b-a3b-thinking-2507", "qwen/qwen3-32b",
      "qwen/qwen3-4b:free", "qwen/qwen3-8b", "qwen/qwen3-8b:free", "qwen/qwen3-coder-flash",
      "qwen/qwen3-coder-plus", "qwen/qwen3-embedding-0.6b", "qwen/qwen3-embedding-4b",
      "qwen/qwen3-embedding-8b", "qwen/qwen3-max", "qwen/qwen3-next-80b-a3b-instruct",
      "qwen/qwen3-next-80b-a3b-thinking", "qwen/qwen3-vl-235b-a22b-instruct",
      "qwen/qwen3-vl-235b-a22b-thinking", "qwen/qwen3-vl-30b-a3b-instruct",
      "qwen/qwen3-vl-30b-a3b-thinking", "qwen/qwen3-vl-32b-instruct", "qwen/qwen3-vl-8b-instruct",
      "qwen/qwen3-vl-8b-thinking", "qwen/qwq-32b-preview", "qwen/qwq-32b:free",
    ],
  },
  {
    group: "Cohere Models",
    models: [
      "cohere/command-r-plus", "cohere/command-r", "cohere/command-a", "cohere/command",
      "cohere/command-r-03-2024", "cohere/command-r-08-2024", "cohere/command-r-plus-04-2024",
      "cohere/command-r-plus-08-2024", "cohere/command-r7b-12-2024",
    ],
  },
  {
    group: "Perplexity Models",
    models: [
      "perplexity/sonar", "perplexity/sonar-deep-research", "perplexity/sonar-pro",
      "perplexity/r1-1776", "perplexity/sonar-pro-search", "perplexity/sonar-reasoning",
      "perplexity/sonar-reasoning-pro",
    ],
  },
  {
    group: "Liquid AI Models",
    models: [
      "liquid/lfm-7b", "liquid/lfm-3b", "liquid/lfm-2.2-6b", "liquid/lfm2-8b-a1b",
    ],
  },
  {
    group: "Kimi K2 Models",
    models: [
      "moonshotai/kimi-k2", "moonshotai/kimi-k2-thinking", "moonshotai/kimi-dev-72b",
      "moonshotai/kimi-linear-48b-a3b-instruct", "moonshotai/kimi-k2:free",
      "moonshotai/kimi-k2-0905", "moonshotai/kimi-vl-a3b-thinking", "moonshotai/kimi-vl-a3b-thinking:free",
    ],
  },
  {
    group: "MiniMax Models",
    models: [
      "openrouter:minimax/minimax-m2", "openrouter:minimax/minimax-m1", "openrouter:minimax/minimax-01",
      "openrouter:minimax/minimax-m2:free",
    ],
  },
  {
    group: "Sonoma AI Models",
    models: [
      "openrouter/sonoma-dusk-alpha", "openrouter/sonoma-sky-alpha",
    ],
  },
  {
    group: "Kwaipilot Kat Models",
    models: [
      "openrouter:kwaipilot/kat-coder-pro:free",
    ],
  },
  {
    group: "DeepSeek Models",
    models: [
      "deepseek/deepseek-chat", "deepseek/deepseek-chat-v3-0324", "deepseek/deepseek-chat-v3-0324:free",
      "deepseek/deepseek-chat-v3.1", "deepseek/deepseek-chat-v3.1:free", "deepseek/deepseek-prover-v2",
      "deepseek/deepseek-r1", "deepseek/deepseek-r1-0528", "deepseek/deepseek-r1-0528-qwen3-8b",
      "deepseek/deepseek-r1-0528-qwen3-8b:free", "deepseek/deepseek-r1-0528:free",
      "deepseek/deepseek-r1-distill-llama-70b", "deepseek/deepseek-r1-distill-llama-70b:free",
      "deepseek/deepseek-r1-distill-llama-8b", "deepseek/deepseek-r1-distill-qwen-14b",
      "deepseek/deepseek-r1-distill-qwen-14b:free", "deepseek/deepseek-r1-distill-qwen-32b",
      "deepseek/deepseek-r1:free", "deepseek/deepseek-v3.1-base", "deepseek/deepseek-v3.1-terminus",
      "deepseek/deepseek-v3.2-exp", "tngtech/deepseek-r1t-chimera", "tngtech/deepseek-r1t-chimera:free",
      "tngtech/deepseek-r1t2-chimera:free",
    ],
  },
  {
    group: "Other OpenRouter Models",
    models: [
      "openrouter:agentica-org/deepcoder-14b-preview", "openrouter:agentica-org/deepcoder-14b-preview:free",
      "openrouter:ai21/jamba-large-1.7", "openrouter:ai21/jamba-mini-1.7", "openrouter:aion-labs/aion-1.0",
      "openrouter:aion-labs/aion-1.0-mini", "openrouter:aion-labs/aion-rp-llama-3.1-8b",
      "openrouter:alfredpros/codellama-7b-instruct-solidity", "openrouter:alibaba/tongyi-deepresearch-30b-a3b",
      "openrouter:baidu/ernie-4.5-21b-a3b", "openrouter:baidu/ernie-4.5-21b-a3b-thinking",
      "openrouter:baidu/ernie-4.5-300b-a47b", "openrouter:baidu/ernie-4.5-vl-28b-a3b",
      "openrouter:baidu/ernie-4.5-vl-424b-a47b", "openrouter:bytedance/ui-tars-1.5-7b",
      "openrouter:bytedance/seed-oss-36b-instruct", "openrouter:cognitivecomputations/dolphin-mistral-24b-venice-edition:free",
      "openrouter:cognitivecomputations/dolphin-mixtral-8x22b",
      "openrouter:cognitivecomputations/dolphin3.0-mistral-24b",
      "openrouter:cognitivecomputations/dolphin3.0-mistral-24b:free",
      "openrouter:cognitivecomputations/dolphin3.0-r1-mistral-24b",
      "openrouter:cognitivecomputations/dolphin3.0-r1-mistral-24b:free",
      "openrouter:deepcogito/cogito-v2-preview-llama-109b-moe",
      "openrouter:deepcogito/cogito-v2-preview-llama-405b",
      "openrouter:deepcogito/cogito-v2-preview-deepseek-671b", "openrouter:eleutherai/llemma_7b",
      "openrouter:gryphe/mythomax-l2-13b", "openrouter:ibm-granite/granite-4.0-h-micro",
      "openrouter:inception/mercury", "openrouter:inception/mercury-coder",
      "openrouter:inclusionai/ling-1t", "openrouter:inclusionai/ring-1t",
      "openrouter:infermatic/mn-inferor-12b", "openrouter:inflection/inflection-3-pi",
      "openrouter:inflection/inflection-3-productivity", "openrouter:mancer/weaver",
      "openrouter:meituan/longcat-flash-chat", "openrouter:meta-llama/llama-3-70b-instruct",
      "openrouter:meta-llama/llama-3-8b-instruct", "openrouter:meta-llama/llama-3.1-405b",
      "openrouter:meta-llama/llama-3.1-405b-instruct", "openrouter:meta-llama/llama-3.1-405b-instruct:free",
      "openrouter:meta-llama/llama-3.1-70b-instruct", "openrouter:meta-llama/llama-3.1-8b-instruct",
      "openrouter:meta-llama/llama-3.2-11b-vision-instruct", "openrouter:meta-llama/llama-3.2-1b-instruct",
      "openrouter:meta-llama/llama-3.2-3b-instruct", "openrouter:meta-llama/llama-3.2-3b-instruct:free",
      "openrouter:meta-llama/llama-3.2-90b-vision-instruct", "openrouter:meta-llama/llama-3.3-70b-instruct",
      "openrouter:meta-llama/llama-3.3-70b-instruct:free", "openrouter:meta-llama/llama-3.3-8b-instruct:free",
      "openrouter:meta-llama/llama-4-maverick", "openrouter:meta-llama/llama-4-maverick:free",
      "openrouter:meta-llama/llama-4-scout", "openrouter:meta-llama/llama-4-scout:free",
      "openrouter:meta-llama/llama-guard-2-8b", "openrouter:meta-llama/llama-guard-3-8b",
      "openrouter:meta-llama/llama-guard-4-12b", "openrouter:neversleep/llama-3-lumimaid-70b",
      "openrouter:neversleep/llama-3.1-lumimaid-8b", "openrouter:neversleep/noromaid-20b",
      "openrouter:nousresearch/deephermes-3-llama-3-8b-preview:free",
      "openrouter:nousresearch/deephermes-3-mistral-24b-preview",
      "openrouter:nousresearch/hermes-2-pro-llama-3-8b", "openrouter:nousresearch/hermes-3-llama-3.1-405b",
      "openrouter:nousresearch/hermes-3-llama-3.1-70b", "openrouter:nousresearch/hermes-4-405b",
      "openrouter:nousresearch/hermes-4-70b", "openrouter:nousresearch/nous-hermes-2-mixtral-8x7b-dpo",
      "openrouter:opengvlab/internvl3-14b", "openrouter:openrouter/auto",
      "openrouter:openrouter/polaris-alpha", "openrouter:perplexity/r1-1776",
      "openrouter:qwen/qwen-2-72b-instruct", "openrouter:raifle/sorcererlm-8x22b",
      "openrouter:rekaai/reka-flash-3:free", "openrouter:relace/relace-apply-3",
      "openrouter:sao10k/l3-euryale-70b", "openrouter:sao10k/l3-lunaris-8b",
      "openrouter:sao10k/l3.1-euryale-70b", "openrouter:sao10k/l3.3-euryale-70b",
      "openrouter:sarvamai/sarvam-m:free", "openrouter:scb10x/llama3.1-typhoon2-70b-instruct",
      "openrouter:shisa-ai/shisa-v2-llama3.3-70b", "openrouter:shisa-ai/shisa-v2-llama3.3-70b:free",
      "openrouter:sophosympatheia/midnight-rose-70b", "openrouter:switchpoint/router",
      "openrouter:tencent/hunyuan-a13b-instruct", "openrouter:tencent/hunyuan-a13b-instruct:free",
      "openrouter:thedrummer/anubis-70b-v1.1", "openrouter:thedrummer/anubis-pro-105b-v1",
      "openrouter:thedrummer/cydonia-24b-v4.1", "openrouter:thedrummer/rocinante-12b",
      "openrouter:thedrummer/skyfall-36b-v2", "openrouter:thedrummer/unslopnemo-12b",
      "openrouter:thudm/glm-4-32b", "openrouter:thudm/glm-4.1v-9b-thinking",
      "openrouter:thudm/glm-z1-32b", "openrouter:z-ai/glm-4-32b", "openrouter:z-ai/glm-4.5",
      "openrouter:z-ai/glm-4.5-air", "openrouter:z-ai/glm-4.5-air:free", "openrouter:z-ai/glm-4.5v",
      "openrouter:z-ai/glm-4.6", "openrouter:z-ai/glm-4.6:exacto",
    ],
  },
];

export const IMG_MODELS = [
  {
    group: "GPT Image Models",
    models: [
      "gpt-image-1", "gpt-image-1-mini", "dall-e-3", "dall-e-2",
      "openai/gpt-5-image", "openai/gpt-5-image-mini",
    ],
  },
  {
    group: "Nano Banana (Gemini) Models",
    models: [
      "google/gemini-2.5-flash-image-preview", // Este é o modelo multimodal
    ],
  },
  {
    group: "Stable Diffusion Models",
    models: [
      "stabilityai/stable-diffusion-3-medium", "stabilityai/stable-diffusion-xl-base-1.0",
    ],
  },
  {
    group: "FLUX AI Models",
    models: [
      "black-forest-labs/FLUX.1-schnell", "black-forest-labs/FLUX.1.1-pro",
      "black-forest-labs/FLUX.1-Canny-pro", "black-forest-labs/FLUX.1-dev",
      "black-forest-labs/FLUX.1-dev-lora", "black-forest-labs/FLUX.1-kontext-dev",
      "black-forest-labs/FLUX.1-kontext-max", "black-forest-labs/FLUX.1-kontext-pro",
      "black-forest-labs/FLUX.1-krea-dev", "black-forest-labs/FLUX.1-pro",
      "black-forest-labs/FLUX.1-schnell-Free",
    ],
  },
  {
    group: "ByteDance Seedream Models",
    models: [
      "ByteDance-Seed/Seedream-4.0", "ByteDance-Seed/Seedream-3.0",
    ],
  },
];

export const VIDEO_MODELS = [
  {
    group: "ByteDance Seedance Models",
    models: [
      "ByteDance/Seedance-1.0-lite", "ByteDance/Seedance-1.0-pro",
    ],
  },
];

export const OCR_PROVIDERS = [
  { label: "AWS Textract (Default)", value: "aws" },
  { label: "Mistral OCR", value: "mistral" },
];

export const TTS_ENGINES = [
  { label: "Standard", value: "standard" },
  { label: "Neural", value: "neural" },
  { label: "Generative", value: "generative" },
];

export const TTS_VOICES = [
  { label: "Default", value: "" },
  { label: "Male 1", value: "male-1" },
  { label: "Female 1", value: "female-1" },
  { label: "Child 1", value: "child-1" },
  { label: "Robot", value: "robot" },
  { label: "Whisper", value: "whisper" },
  { label: "Echo", value: "echo" },
  { label: "Fable", value: "fable" },
  { label: "Onyx", value: "onyx" },
  { label: "Shimmer", value: "shimmer" },
];

export const STT_MODELS = [
  { label: "Default", value: "default" }, // Changed from "" to "default"
  { label: "Whisper", value: "whisper" },
  // Add other STT models if available via Puter.js
];

export const CODE_AGENT_MODELS = [
  {
    group: "Code-Optimized LLMs",
    models: [
      "gpt-5.1-codex", "gpt-5.1-codex-mini", "x-ai/grok-code-fast-1",
      "mistralai/codestral-2508", "mistralai/devstral-medium", "mistralai/devstral-small",
      "qwen/qwen3-coder", "openrouter:kwaipilot/kat-coder-pro:free",
      "moonshotai/kimi-dev-72b", "openrouter:inception/mercury-coder",
      "openrouter:alfredpros/codellama-7b-instruct-solidity",
    ],
  },
  {
    group: "General Purpose LLMs (Good for Code)",
    models: [
      "gpt-4o", "gpt-4", "claude-opus-4-1", "google/gemini-2.5-pro",
      "mistralai/mistral-large", "deepseek/deepseek-chat-v3.1",
      "meta-llama/llama-3.1-70b-instruct",
    ],
  },
];
