"use client";

import { FormEvent, useMemo, useState } from "react";

type VideoConcept = {
  id: string;
  title: string;
  duration: number;
  style: string;
  tone: string;
  shots: { label: string; visuals: string; audio: string }[];
  moodboard: string;
};

type ImageConcept = {
  id: string;
  prompt: string;
  style: string;
  palette: string[];
  guidance: string;
};

type MusicIdea = {
  id: string;
  mood: string;
  bpm: number;
  structure: string[];
  instrumentation: string[];
  audioDemo: string;
};

type PromptBlueprint = {
  id: string;
  focus: string;
  output: string;
};

const musicPreviewDataUrl =
  "data:audio/wav;base64,UklGRoQAAABXQVZFZm10IBAAAAABAAEAESsAACJWAAACABAAZGF0YYAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEAAAEA";

const gradients = [
  "from-sky-500 via-cyan-400 to-emerald-400",
  "from-fuchsia-500 via-purple-500 to-sky-400",
  "from-amber-500 via-orange-500 to-rose-500",
  "from-blue-500 via-indigo-500 to-purple-500",
  "from-lime-500 via-emerald-500 to-cyan-500",
  "from-rose-500 via-pink-500 to-purple-500",
];

const shotScaffolds = [
  {
    label: "Opening Beat",
    visuals:
      "Wide establishing shot that sets the world quickly with bold motion graphics layered across the scene.",
    audio:
      "Ambient texture that swells into a confident hit, followed by rhythmic pulses matching on-screen motion.",
  },
  {
    label: "Story Hook",
    visuals:
      "Layered close-ups and macro textures to introduce conflict; overlays highlight key data points.",
    audio:
      "Percussive elements drop out momentarily for a vocal hook before the beat snaps back with energy.",
  },
  {
    label: "Resolution & CTA",
    visuals:
      "Cinematic hero shot with animated product UI floating in air; transitions into bold typography CTA.",
    audio:
      "Synth arpeggios climb to a satisfying resolve with a sub-bass drop that releases into silence.",
  },
];

const promptStarters = [
  "Craft a cinematic narrative highlighting",
  "Design a surreal illustration exploring",
  "Compose a futuristic audio landscape inspired by",
  "Write a multi-modal generative prompt combining video, image, and sound for",
  "Outline a social-first teaser sequence focused on",
];

const frameworks = [
  "AIDA (Attention, Interest, Desire, Action)",
  "Hero's Journey in 3 scenes",
  "TikTok native storytelling (Hook, Build, Payoff)",
  "Moodboard + storyboard + lighting notes",
  "Product reveal with emotional resonance",
];

const palettes = [
  ["#FF6B6B", "#FFC13B", "#FFE66D"],
  ["#4C74FF", "#6BFFFB", "#B794FF"],
  ["#2CEAA3", "#00BFA6", "#004E98"],
  ["#FF9F1C", "#F71735", "#780116"],
  ["#70D6FF", "#FF70A6", "#FFD670"],
];

function pickGradient(index: number) {
  return gradients[index % gradients.length];
}

function pickPalette(index: number) {
  return palettes[index % palettes.length];
}

function createId(prefix: string) {
  return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2, 6)}`;
}

export default function Home() {
  const [videoConcepts, setVideoConcepts] = useState<VideoConcept[]>([]);
  const [imageConcepts, setImageConcepts] = useState<ImageConcept[]>([]);
  const [musicIdeas, setMusicIdeas] = useState<MusicIdea[]>([]);
  const [promptBlueprints, setPromptBlueprints] = useState<PromptBlueprint[]>(
    []
  );

  const heroShotCount = useMemo(
    () => videoConcepts.reduce((acc, concept) => acc + concept.shots.length, 0),
    [videoConcepts]
  );

  const imageCount = imageConcepts.length * 4;
  const musicCount = musicIdeas.length;
  const promptCount = promptBlueprints.length;

  const handleVideoSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const title = (data.get("video-idea") as string)?.trim();
    if (!title) return;
    const duration = Number(data.get("video-duration") ?? 15);
    const style = (data.get("video-style") as string) ?? "Cinematic";
    const tone = (data.get("video-tone") as string) ?? "Bold & Energetic";

    const newConcept: VideoConcept = {
      id: createId("video"),
      title,
      duration,
      style,
      tone,
      shots: shotScaffolds.map((shot, index) => ({
        ...shot,
        visuals: `${shot.visuals} ${title
          .split(" ")
          .slice(index, index + 6)
          .join(" ")}.`
          .replace(/\.\./g, "."),
      })),
      moodboard: pickGradient(videoConcepts.length),
    };

    setVideoConcepts((prev) => [newConcept, ...prev.slice(0, 3)]);
    event.currentTarget.reset();
  };

  const handleImageSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const prompt = (data.get("image-subject") as string)?.trim();
    if (!prompt) return;
    const style = (data.get("image-style") as string) ?? "Concept art";
    const guidance = (data.get("image-guidance") as string)?.trim() ?? "";

    const newConcept: ImageConcept = {
      id: createId("image"),
      prompt,
      style,
      palette: pickPalette(imageConcepts.length),
      guidance:
        guidance ||
        "Use dramatic lighting with volumetric fog and crisp depth separation.",
    };

    setImageConcepts((prev) => [newConcept, ...prev.slice(0, 4)]);
    event.currentTarget.reset();
  };

  const handleMusicSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const mood = (data.get("music-mood") as string) ?? "Atmospheric";
    const bpm = Number(data.get("music-bpm") ?? 92);
    const instrumentation = (data.getAll("music-instrumentation") as string[]).map(
      (item) => item.replace("on,", "").trim() || item
    );
    const structure = [
      "Intro pad and filtered percussion (0:00 – 0:12)",
      "Momentum build with bass swells (0:12 – 0:45)",
      "Hook with vocal chops and sidechain pump (0:45 – 1:10)",
      "Outro lift with shimmering tails (1:10 – 1:30)",
    ];

    const newIdea: MusicIdea = {
      id: createId("music"),
      mood,
      bpm,
      instrumentation:
        instrumentation.length > 0
          ? instrumentation
          : ["Modular synth", "Analog bass", "Minimal percussion"],
      structure,
      audioDemo: musicPreviewDataUrl,
    };

    setMusicIdeas((prev) => [newIdea, ...prev.slice(0, 4)]);
    event.currentTarget.reset();
  };

  const handlePromptSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const focus = (data.get("prompt-focus") as string) ?? "Launch teaser";
    const theme = (data.get("prompt-theme") as string)?.trim() ?? "";
    const angle = (data.get("prompt-angle") as string)?.trim() ?? "";

    const starter = promptStarters[promptBlueprints.length % promptStarters.length];
    const framework = frameworks[promptBlueprints.length % frameworks.length];

    const output = `${starter} ${focus}. Use the ${framework} structure. Highlight ${theme ||
      "signature product differentiators"} with an angle rooted in ${
      angle || "human emotion and delightful contrast"
    }. Produce aligned directives for video beats, hero imagery, sound design, and supporting copy.`;

    const newPrompt: PromptBlueprint = {
      id: createId("prompt"),
      focus,
      output,
    };

    setPromptBlueprints((prev) => [newPrompt, ...prev.slice(0, 5)]);
    event.currentTarget.reset();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-neutral-900 text-white">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-16 px-6 pb-24 pt-24 sm:px-10 lg:px-16">
        <header className="flex flex-col gap-8">
          <div className="inline-flex max-w-max items-center gap-3 rounded-full border border-white/10 bg-white/5 px-5 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-white/70 backdrop-blur">
            Nextgen Studio
          </div>
          <h1 className="text-balance text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Multi-modal creation suite engineered for lightning fast concept
            exploration.
          </h1>
          <p className="max-w-2xl text-pretty text-lg text-white/70 sm:text-xl">
            Generate video beats, key art, sonic identities, and cross-channel
            prompts in seconds. NEXTGEN STUDIO keeps strategy, visuals, and audio in
            sync so your creative teams can ship hero campaigns without friction.
          </p>
          <div className="flex flex-wrap items-center gap-6 text-sm text-white/60">
            <span className="rounded-full border border-white/10 bg-white/10 px-4 py-1.5">
              {heroShotCount}+ cinematic shots storyboarded
            </span>
            <span className="rounded-full border border-white/10 bg-white/10 px-4 py-1.5">
              {imageCount}+ hero frames ideated
            </span>
            <span className="rounded-full border border-white/10 bg-white/10 px-4 py-1.5">
              {musicCount}+ sonic sketches sparked
            </span>
            <span className="rounded-full border border-white/10 bg-white/10 px-4 py-1.5">
              {promptCount}+ launch prompts codified
            </span>
          </div>
        </header>

        <section className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="flex flex-col gap-6 rounded-3xl border border-white/10 bg-black/40 p-8 shadow-lg shadow-black/40 backdrop-blur">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-semibold">Video Generator</h2>
              <span className="rounded-full border border-white/10 px-3 py-1 text-xs font-medium uppercase tracking-widest text-emerald-300">
                Story Forge
              </span>
            </div>
            <p className="text-sm text-white/60">
              Generate high-impact spot narratives with synchronized visuals and
              audio cues. Perfect for launch films, social teasers, and product
              explainers.
            </p>
            <form
              className="grid gap-4 rounded-2xl border border-white/5 bg-white/5 p-5"
              onSubmit={handleVideoSubmit}
            >
              <label className="grid gap-2 text-sm">
                <span className="text-xs font-semibold uppercase tracking-widest text-white/50">
                  Idea core
                </span>
                <input
                  name="video-idea"
                  placeholder="Introduce our AI wearable with cinematic neon energy."
                  className="rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-emerald-400 focus:outline-none"
                />
              </label>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="grid gap-2 text-sm">
                  <span className="text-xs font-semibold uppercase tracking-widest text-white/50">
                    Duration (seconds)
                  </span>
                  <input
                    name="video-duration"
                    type="number"
                    min={6}
                    max={90}
                    defaultValue={30}
                    className="rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white focus:border-emerald-400 focus:outline-none"
                  />
                </label>
                <label className="grid gap-2 text-sm">
                  <span className="text-xs font-semibold uppercase tracking-widest text-white/50">
                    Visual style
                  </span>
                  <select
                    name="video-style"
                    className="rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white focus:border-emerald-400 focus:outline-none"
                  >
                    <option>Cinematic</option>
                    <option>Analog Nostalgia</option>
                    <option>Hyperreal Tech</option>
                    <option>Mixed Media Collage</option>
                    <option>Product Focused</option>
                  </select>
                </label>
              </div>
              <label className="grid gap-2 text-sm">
                <span className="text-xs font-semibold uppercase tracking-widest text-white/50">
                  Tone
                </span>
                <select
                  name="video-tone"
                  className="rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white focus:border-emerald-400 focus:outline-none"
                >
                  <option>Bold & Energetic</option>
                  <option>Premium & Minimal</option>
                  <option>Playful & High Tempo</option>
                  <option>Mysterious & Moody</option>
                  <option>Human & Intimate</option>
                </select>
              </label>
              <button
                type="submit"
                className="mt-2 inline-flex items-center justify-center rounded-xl bg-emerald-400 px-5 py-3 text-sm font-semibold text-emerald-950 transition hover:bg-emerald-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-200"
              >
                Generate storyboard
              </button>
            </form>
            <div className="grid gap-4">
              {videoConcepts.map((concept) => (
                <article
                  key={concept.id}
                  className="grid gap-4 rounded-2xl border border-white/10 bg-black/50 p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <h3 className="text-lg font-semibold">{concept.title}</h3>
                      <p className="text-sm text-white/50">
                        {concept.duration}s · {concept.style} · {concept.tone}
                      </p>
                    </div>
                    <div
                      className={`h-20 w-20 rounded-2xl bg-gradient-to-br ${concept.moodboard}`}
                    />
                  </div>
                  <div className="grid gap-3">
                    {concept.shots.map((shot) => (
                      <div
                        key={shot.label}
                        className="rounded-xl border border-white/5 bg-white/[0.04] p-4"
                      >
                        <p className="text-xs font-semibold uppercase tracking-widest text-white/40">
                          {shot.label}
                        </p>
                        <p className="text-sm text-white/80">{shot.visuals}</p>
                        <p className="text-xs text-emerald-300/80">
                          Sound design: {shot.audio}
                        </p>
                      </div>
                    ))}
                  </div>
                </article>
              ))}
              {videoConcepts.length === 0 && (
                <div className="rounded-2xl border border-dashed border-white/10 bg-black/30 p-6 text-sm text-white/40">
                  Generated storyboards and moodboards will surface here. Drop an
                  idea above to create your first cinematic beat sheet.
                </div>
              )}
            </div>
          </div>
          <div className="flex flex-col gap-6">
            <div className="rounded-3xl border border-white/10 bg-black/40 p-8 shadow-lg shadow-black/40 backdrop-blur">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-semibold">Image Generator</h2>
                <span className="rounded-full border border-white/10 px-3 py-1 text-xs font-medium uppercase tracking-widest text-sky-300">
                  Frame Lab
                </span>
              </div>
              <p className="mt-2 text-sm text-white/60">
                Evolve hero frames and key visuals with curated palettes and art
                direction notes ready for diffusion models.
              </p>
              <form
                className="mt-4 grid gap-4 rounded-2xl border border-white/5 bg-white/5 p-5"
                onSubmit={handleImageSubmit}
              >
                <label className="grid gap-2 text-sm">
                  <span className="text-xs font-semibold uppercase tracking-widest text-white/50">
                    Subject
                  </span>
                  <input
                    name="image-subject"
                    placeholder="Augmented athlete launching from neon skyline rooftop."
                    className="rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-sky-400 focus:outline-none"
                  />
                </label>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="grid gap-2 text-sm">
                    <span className="text-xs font-semibold uppercase tracking-widest text-white/50">
                      Style
                    </span>
                    <select
                      name="image-style"
                      className="rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white focus:border-sky-400 focus:outline-none"
                    >
                      <option>Concept art</option>
                      <option>Ultra-real photography</option>
                      <option>Cel shaded illustration</option>
                      <option>2.5D motion poster</option>
                      <option>Brutalist graphic poster</option>
                    </select>
                  </label>
                  <label className="grid gap-2 text-sm">
                    <span className="text-xs font-semibold uppercase tracking-widest text-white/50">
                      Additional guidance
                    </span>
                    <input
                      name="image-guidance"
                      placeholder="Lens, lighting, composition"
                      className="rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-sky-400 focus:outline-none"
                    />
                  </label>
                </div>
                <button
                  type="submit"
                  className="mt-2 inline-flex items-center justify-center rounded-xl bg-sky-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-200"
                >
                  Generate frame set
                </button>
              </form>
              <div className="mt-4 grid gap-4">
                {imageConcepts.map((concept, index) => (
                  <article
                    key={concept.id}
                    className="grid gap-4 rounded-2xl border border-white/10 bg-black/50 p-5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <h3 className="text-lg font-semibold">{concept.prompt}</h3>
                        <p className="text-sm text-white/50">{concept.style}</p>
                      </div>
                      <div className="text-right text-xs text-white/40">
                        Palette
                        <div className="mt-2 flex gap-2">
                          {concept.palette.map((color) => (
                            <span
                              key={`${concept.id}-${color}`}
                              className="h-6 w-6 rounded-full border border-white/20"
                              style={{ backgroundColor: color }}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                    <p className="text-sm text-white/70">{concept.guidance}</p>
                    <div className="grid gap-3 sm:grid-cols-2">
                      {Array.from({ length: 4 }).map((_, variantIndex) => (
                        <div
                          key={`${concept.id}-variant-${variantIndex}`}
                          className={`flex h-32 items-center justify-center rounded-2xl border border-white/5 bg-gradient-to-br ${pickGradient(
                            index + variantIndex
                          )} text-xs font-semibold uppercase tracking-widest text-white/80`}
                        >
                          Key Frame {variantIndex + 1}
                        </div>
                      ))}
                    </div>
                  </article>
                ))}
                {imageConcepts.length === 0 && (
                  <div className="rounded-2xl border border-dashed border-white/10 bg-black/30 p-6 text-sm text-white/40">
                    Image explorations appear here. Describe a hero moment to spin
                    up palettes and frame direction instantly.
                  </div>
                )}
              </div>
            </div>
            <div className="rounded-3xl border border-white/10 bg-black/40 p-8 shadow-lg shadow-black/40 backdrop-blur">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-semibold">Music Generator</h2>
                <span className="rounded-full border border-white/10 px-3 py-1 text-xs font-medium uppercase tracking-widest text-amber-300">
                  Sonic Forge
                </span>
              </div>
              <p className="mt-2 text-sm text-white/60">
                Manifest tonality and rhythmic direction tailored to your visuals.
                Use demo stems as creative references or pass descriptors to your
                composers.
              </p>
              <form
                className="mt-4 grid gap-4 rounded-2xl border border-white/5 bg-white/5 p-5"
                onSubmit={handleMusicSubmit}
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="grid gap-2 text-sm">
                    <span className="text-xs font-semibold uppercase tracking-widest text-white/50">
                      Mood
                    </span>
                    <select
                      name="music-mood"
                      className="rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white focus:border-amber-400 focus:outline-none"
                    >
                      <option>Atmospheric</option>
                      <option>High Energy</option>
                      <option>Futuristic Minimal</option>
                      <option>Organic & Warm</option>
                      <option>Gritty Analog</option>
                    </select>
                  </label>
                  <label className="grid gap-2 text-sm">
                    <span className="text-xs font-semibold uppercase tracking-widest text-white/50">
                      Tempo (BPM)
                    </span>
                    <input
                      name="music-bpm"
                      type="number"
                      min={60}
                      max={160}
                      defaultValue={92}
                      className="rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white focus:border-amber-400 focus:outline-none"
                    />
                  </label>
                </div>
                <fieldset className="grid gap-2 text-sm">
                  <legend className="text-xs font-semibold uppercase tracking-widest text-white/50">
                    Instrumentation focus
                  </legend>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {[
                      "Glassy pads",
                      "Punchy drums",
                      "Analog bass",
                      "Vocal chops",
                      "Organic percussion",
                      "Hybrid orchestra",
                    ].map((instrument) => (
                      <label
                        key={instrument}
                        className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-black/40 px-3 py-2 text-xs uppercase tracking-widest text-white/60 hover:border-amber-400 hover:text-white"
                      >
                        <input
                          type="checkbox"
                          name="music-instrumentation"
                          value={instrument}
                          className="h-4 w-4 rounded border-white/20 bg-black/60 accent-amber-400"
                        />
                        {instrument}
                      </label>
                    ))}
                  </div>
                </fieldset>
                <button
                  type="submit"
                  className="mt-2 inline-flex items-center justify-center rounded-xl bg-amber-400 px-5 py-3 text-sm font-semibold text-amber-950 transition hover:bg-amber-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-200"
                >
                  Generate sonic map
                </button>
              </form>
              <div className="mt-4 grid gap-4">
                {musicIdeas.map((idea) => (
                  <article
                    key={idea.id}
                    className="grid gap-4 rounded-2xl border border-white/10 bg-black/50 p-5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <h3 className="text-lg font-semibold">
                          {idea.mood} · {idea.bpm} BPM
                        </h3>
                        <p className="text-xs uppercase tracking-widest text-white/40">
                          Sonic DNA
                        </p>
                      </div>
                      <audio
                        controls
                        src={idea.audioDemo}
                        className="w-full max-w-[180px]"
                      >
                        Your browser does not support the audio tag.
                      </audio>
                    </div>
                    <div className="flex flex-wrap gap-2 text-xs uppercase tracking-widest text-white/50">
                      {idea.instrumentation.map((element) => (
                        <span
                          key={`${idea.id}-${element}`}
                          className="rounded-full border border-white/10 bg-white/10 px-3 py-1"
                        >
                          {element}
                        </span>
                      ))}
                    </div>
                    <div className="grid gap-2 text-sm text-white/70">
                      {idea.structure.map((cue) => (
                        <p key={`${idea.id}-${cue}`}>{cue}</p>
                      ))}
                    </div>
                  </article>
                ))}
                {musicIdeas.length === 0 && (
                  <div className="rounded-2xl border border-dashed border-white/10 bg-black/30 p-6 text-sm text-white/40">
                    Generate moodboards with tempo, structure, and instrumentation
                    to guide your score. Outputs render here as you explore.
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-6 rounded-3xl border border-white/10 bg-black/40 p-8 shadow-lg shadow-black/40 backdrop-blur">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-semibold">Prompt Generator</h2>
              <p className="text-sm text-white/60">
                Spin up multi-layered directives that unify video, image, and music
                generation. Ideal for briefing AI copilots or creative partners.
              </p>
            </div>
            <span className="rounded-full border border-white/10 px-3 py-1 text-xs font-medium uppercase tracking-widest text-rose-300">
              Prompt Architect
            </span>
          </div>
          <form
            className="grid gap-4 rounded-2xl border border-white/5 bg-white/5 p-5"
            onSubmit={handlePromptSubmit}
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="grid gap-2 text-sm">
                <span className="text-xs font-semibold uppercase tracking-widest text-white/50">
                  Focus
                </span>
                <select
                  name="prompt-focus"
                  className="rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white focus:border-rose-400 focus:outline-none"
                >
                  <option>Launch teaser</option>
                  <option>Product hero video</option>
                  <option>Campaign hero image</option>
                  <option>Experiential activation</option>
                  <option>Founder narrative</option>
                </select>
              </label>
              <label className="grid gap-2 text-sm">
                <span className="text-xs font-semibold uppercase tracking-widest text-white/50">
                  Theme
                </span>
                <input
                  name="prompt-theme"
                  placeholder="resonant human connection in a hyper-digital world"
                  className="rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-rose-400 focus:outline-none"
                />
              </label>
            </div>
            <label className="grid gap-2 text-sm">
              <span className="text-xs font-semibold uppercase tracking-widest text-white/50">
                Creative angle
              </span>
              <input
                name="prompt-angle"
                placeholder="contrast between analog tactility and luminous holographics"
                className="rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-rose-400 focus:outline-none"
              />
            </label>
            <button
              type="submit"
              className="mt-2 inline-flex items-center justify-center rounded-xl bg-rose-400 px-5 py-3 text-sm font-semibold text-rose-950 transition hover:bg-rose-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-200"
            >
              Generate prompt architecture
            </button>
          </form>
          <div className="grid gap-4">
            {promptBlueprints.map((blueprint) => (
              <article
                key={blueprint.id}
                className="rounded-2xl border border-white/10 bg-black/50 p-5 text-sm text-white/80"
              >
                <p className="text-xs uppercase tracking-widest text-white/40">
                  {blueprint.focus}
                </p>
                <p className="mt-2 leading-relaxed">{blueprint.output}</p>
              </article>
            ))}
            {promptBlueprints.length === 0 && (
              <div className="rounded-2xl border border-dashed border-white/10 bg-black/30 p-6 text-sm text-white/40">
                Each generated prompt blueprint arrives with storytelling frameworks
                and directional language covering visuals, music, and messaging.
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
