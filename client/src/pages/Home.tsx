import { useEffect, useRef, useState } from "react";

// Design philosophy: Japanese ink-noir fused with cinematic title-sequence design. Real photographic/anime references carry each chapter; code-generated lightning supplies the supernatural continuity.

const VIDEO_URL = "https://videos.pexels.com/video-files/1093662/1093662-hd_1920_1080_30fps.mp4";
const HERO_IMAGE = "/manus-storage/crow-moon_cb01c165.jpg";
const MARK = "/manus-storage/crow-moon_cb01c165.jpg";
const REAL_OPENING_GIF = "/manus-storage/itachi-rain_eb7665c3.gif";
const REAL_EYE_GIF = "/manus-storage/itachi-sharingan_ec52a1ec.gif";
const REAL_EYES_NORMAL_GIF = "/manus-storage/itachi-eyes-normal-rain_cd15b3f7.gif";
const REAL_MANGEKYO_GIF = "/manus-storage/itachi-mangekyo_a573a0f5.gif";
const REAL_BLOOD_GIF = "/manus-storage/itachi-blood-tears_679cfd41.gif";
const REAL_SUSANOO_GIF = "/manus-storage/itachi-susanoo_00aa280b.gif";
const REAL_MOON_GIF = "/manus-storage/itachi-moon-silhouette_31c4658e.gif";

const STORY_CHAPTERS = [
  { number: "01", title: "THE BACK", accent: "OF A LEGEND", cue: "Before the world saw his eyes, it saw the shape of his silence.", quote: "People live their lives bound by what they accept as correct and true.", media: REAL_OPENING_GIF, kind: "opening" },
  { number: "02", title: "RAIN", accent: "AND CROWS", cue: "Every step through the rain carried a name he could never say aloud.", quote: "Those who turn their hands against their comrades are sure to die a terrible death.", media: "/manus-storage/itachi-crow_234a7c8e.gif", kind: "crow" },
  { number: "03", title: "THE EYES", accent: "REMEMBER", cue: "The close-up begins in stillness. The truth is already there.", quote: "It is foolish to fear what we have yet to see and know.", media: REAL_EYES_NORMAL_GIF, kind: "eye" },
  { number: "04", title: "THREE", accent: "TOMOE", cue: "One turn. Then another. The world becomes a pattern of choices.", quote: "Knowledge and awareness are vague, and perhaps better called illusions.", media: REAL_EYE_GIF, kind: "tomoe" },
  { number: "05", title: "THE MANGEKYŌ", accent: "OPENS", cue: "Power is not a gift here. It is the price of looking too long.", quote: "You don't become Hokage to be acknowledged by everyone.", media: REAL_MANGEKYO_GIF, kind: "mangekyo" },
  { number: "06", title: "BLOOD", accent: "REMEMBERS", cue: "The body tells the story the mouth refuses to speak.", quote: "No matter what happens from here on out, I will always love you.", media: REAL_BLOOD_GIF, kind: "blood" },
  { number: "07", title: "SUSANOO", accent: "RISES", cue: "The storm takes a body. The brother behind it disappears.", quote: "The people who continue to live in this world are truly strong.", media: REAL_SUSANOO_GIF, kind: "susanoo" },
  { number: "08", title: "ONLY", accent: "THE MOON", cue: "When the silhouette is gone, the light is left to remember.", quote: "I will always be there for you, even if you hate me.", media: REAL_MOON_GIF, kind: "moon" },
];

const CHAPTERS = [
  { number: "01", title: "THE QUIET BEFORE", cue: "A village keeps its breath.", image: "/manus-storage/crow-moon_cb01c165.jpg", tone: "moon" },
  { number: "02", title: "A NAME IN RAIN", cue: "The clan never vanishes. It echoes.", image: "/manus-storage/night-street_5b44bdb0.jpg", tone: "street" },
  { number: "03", title: "THE FIRST FEATHER", cue: "No witness. No applause. Only the sky.", image: "/manus-storage/character-full_3475dee0.jpg", tone: "feather" },
  { number: "04", title: "TWO HALVES", cue: "The hands know the cost before the mind does.", image: "/manus-storage/shrine-rain_6a0eec59.jpg", tone: "rain" },
  { number: "05", title: "THE SIGN", cue: "The storm answers a language older than fear.", image: "/manus-storage/character-sign_848ff8cd.jpg", tone: "sign" },
  { number: "06", title: "MOON BEHIND THE EYE", cue: "A world can be broken by a glance.", image: "/manus-storage/character-close_1d48bae9.jpg", tone: "eye" },
  { number: "07", title: "FIRE IN THE PINES", cue: "Lightning shows what the dark hides.", image: "/manus-storage/lightning-forest_8f835373.jpg", tone: "storm" },
  { number: "08", title: "THE CROWS RISE", cue: "The sky carries what the earth cannot.", image: "/manus-storage/red-lightning_a4cb3541.png", tone: "red" },
  { number: "09", title: "LAST LIGHT", cue: "He leaves the door open for someone else.", image: "/manus-storage/shrine-gate_0d1868a1.jpg", tone: "gate" },
];

const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));
const easeOut = (value: number) => 1 - Math.pow(1 - clamp(value), 3);

const FALLBACK_IMAGE = "/assets/fallback.svg";

function BrokenSafeImage({ src, alt, className, style }: { src: string; alt: string; className?: string; style?: React.CSSProperties }) {
  // Hors plateforme Manus, les visuels /manus-storage/... sont absents :
  // on bascule alors sur un visuel local plutôt que de laisser un vide.
  const [stage, setStage] = useState(0);
  if (stage === 2) return null;
  return (
    <img
      src={stage === 0 ? src : FALLBACK_IMAGE}
      alt={alt}
      className={className}
      style={style}
      loading="lazy"
      decoding="async"
      onError={() => setStage((current) => Math.min(current + 1, 2))}
    />
  );
}

function LightningCanvas({ intensityRef }: { intensityRef: React.MutableRefObject<number> }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let frame = 0;
    let lastStrike = 0;
    let flash = 0;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const branch = (x: number, y: number, targetX: number, targetY: number, spread: number, depth: number) => {
      if (depth <= 0) return;
      const midX = (x + targetX) / 2 + (Math.random() - 0.5) * spread;
      const midY = (y + targetY) / 2 + (Math.random() - 0.5) * spread * 0.45;
      context.lineTo(midX, midY);
      if (Math.random() > 0.45) branch(midX, midY, targetX, targetY, spread * 0.56, depth - 1);
      else context.lineTo(targetX, targetY);
    };

    const strike = (now: number, strength: number) => {
      const startX = width * (0.1 + Math.random() * 0.8);
      const endX = startX + (Math.random() - 0.5) * width * 0.45;
      const endY = height * (0.42 + Math.random() * 0.46);
      context.save();
      context.globalCompositeOperation = "screen";
      context.shadowColor = "rgba(158, 140, 255, 0.95)";
      context.shadowBlur = 28 * strength;
      context.strokeStyle = `rgba(130, 118, 255, ${0.24 * strength})`;
      context.lineWidth = 9 * strength;
      context.beginPath();
      context.moveTo(startX, -30);
      branch(startX, -30, endX, endY, 120, 5);
      context.stroke();
      context.shadowBlur = 8;
      context.strokeStyle = `rgba(242, 240, 255, ${0.94 * strength})`;
      context.lineWidth = Math.max(1.2, 2.2 * strength);
      context.beginPath();
      context.moveTo(startX, -30);
      branch(startX, -30, endX, endY, 120, 5);
      context.stroke();
      context.restore();
      lastStrike = now;
      flash = 0.62 * strength;
    };

    const render = (now: number) => {
      const intensity = intensityRef.current;
      context.clearRect(0, 0, width, height);
      if (intensity > 0.02) {
        context.save();
        context.globalCompositeOperation = "screen";
        const wash = context.createRadialGradient(width * 0.5, height * 0.25, 0, width * 0.5, height * 0.4, height * 0.82);
        wash.addColorStop(0, `rgba(115, 92, 215, ${0.1 * intensity})`);
        wash.addColorStop(0.48, `rgba(48, 36, 95, ${0.05 * intensity})`);
        wash.addColorStop(1, "rgba(0,0,0,0)");
        context.fillStyle = wash;
        context.fillRect(0, 0, width, height);
        context.restore();
        if (now - lastStrike > 1100 - intensity * 720 && Math.random() > 0.18) strike(now, 0.7 + Math.random() * 0.5);
        if (Math.random() < 0.05 * intensity) flash = Math.max(flash, 0.18 * intensity);
      }
      if (flash > 0) {
        context.fillStyle = `rgba(226, 221, 255, ${flash * 0.075})`;
        context.fillRect(0, 0, width, height);
        flash *= 0.86;
      }
      frame = requestAnimationFrame(render);
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });
    // Pause quand l'onglet est caché : aucun dessin inutile en arrière-plan.
    const onVisibilityChange = () => {
      if (document.hidden) {
        cancelAnimationFrame(frame);
      } else {
        frame = requestAnimationFrame(render);
      }
    };
    document.addEventListener("visibilitychange", onVisibilityChange);
    frame = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [intensityRef]);

  return <canvas ref={canvasRef} className="lightning-canvas" aria-hidden="true" />;
}

function CrowField({ intensity }: { intensity: number }) {
  const positions = [
    { left: "12%", top: "21%", scale: 0.7, delay: "0s" },
    { left: "23%", top: "36%", scale: 0.42, delay: "1.1s" },
    { left: "74%", top: "16%", scale: 0.54, delay: "0.6s" },
    { left: "82%", top: "31%", scale: 0.76, delay: "2s" },
    { left: "60%", top: "38%", scale: 0.34, delay: "2.7s" },
    { left: "39%", top: "13%", scale: 0.3, delay: "1.8s" },
  ];
  return <div className="crow-field" style={{ opacity: 0.22 + intensity * 0.48 }} aria-hidden="true">{positions.map((crow, index) => <span className="crow" key={index} style={{ left: crow.left, top: crow.top, transform: `scale(${crow.scale})`, animationDelay: crow.delay }} />)}</div>;
}

function CinematicSequence({ run, progress, onReplay, onContinue, onExit, reducedMotion }: { run: number; progress: number; onReplay: () => void; onContinue: () => void; onExit: () => void; reducedMotion: boolean }) {
  const exitRef = useRef<HTMLButtonElement>(null);
  const reveal = easeOut(progress / 0.18);
  const eyeClose = easeOut((progress - 0.12) / 0.3);
  const tomoe = easeOut((progress - 0.34) / 0.16);
  const rotation = clamp((progress - 0.5) / 0.2);
  const mangekyo = easeOut((progress - 0.7) / 0.1);
  const blood = easeOut((progress - 0.74) / 0.11);
  const mangekyoFlash = clamp(1 - Math.abs(progress - 0.7) / 0.018);
  const normalEyeZoom = reducedMotion ? 1 : 1 + easeOut((progress - 0.2) / 0.14) * 0.2;
  const bloodDistortion = reducedMotion ? 0 : clamp(1 - Math.abs(progress - 0.74) / 0.028);
  const susanoo = easeOut((progress - 0.8) / 0.12);
  const silhouetteReveal = easeOut((progress - 0.87) / 0.08);
  const disappearance = easeOut((progress - 0.95) / 0.05);
  const isRotating = rotation > 0.04 && rotation < 0.98;
  useEffect(() => {
    if (!run) return;
    exitRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onExit();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [run, onExit]);
  if (!run) return null;
  return (
    <div className={`cinematic-sequence ${progress >= 0.999 ? "cinematic-complete" : ""}`} role="dialog" aria-modal="true" aria-label="Itachi cinematic sequence">
      <div className="cine-backdrop" style={{ opacity: 1 - disappearance * 0.86 }} />
      <div className="cine-noise" />
      <div className="mangekyo-flash" style={{ opacity: mangekyoFlash * 0.92 }} aria-hidden="true" />
      <div className="blood-distortion" style={{ opacity: bloodDistortion * 0.78 }} aria-hidden="true" />
      <div className="cine-chapter-mark"><span>SHADOW ARCHIVE</span><b>SEQUENCE 01 / 01</b></div>
      <div className="cine-progress"><span style={{ transform: `scaleX(${progress})` }} /></div>

      <div className="cine-rear-figure" style={{ opacity: reveal * (1 - eyeClose * 0.92), transform: `translate3d(-50%, ${24 - reveal * 24}px, 0) scale(${1.08 - reveal * 0.08})` }}>
        <BrokenSafeImage key={`${run}-opening`} src={REAL_OPENING_GIF} alt="Itachi sous la pluie dans son manteau de l'Akatsuki" className="cine-real-opening" />
      </div>

      <div className="cine-eye-chamber" style={{ opacity: eyeClose * (1 - silhouetteReveal * 0.25), transform: `translate3d(-50%, ${28 - eyeClose * 28}px, 0) scale(${0.68 + eyeClose * 0.42})` }}>
        <BrokenSafeImage key={`${run}-eye-normal`} src={REAL_EYES_NORMAL_GIF} alt="Gros plan animé sur les yeux d'Itachi" className="cine-real-eye" style={{ opacity: clamp(1 - tomoe * 1.65), transform: `scale(${normalEyeZoom})` }} />
        <BrokenSafeImage key={`${run}-eye-tomoe`} src={REAL_EYE_GIF} alt="Gros plan animé sur le Sharingan à trois tomoe d'Itachi" className="cine-real-eye" style={{ opacity: clamp(tomoe * 1.65) * (1 - mangekyo) }} />
        <BrokenSafeImage key={`${run}-eye-mangekyo`} src={REAL_MANGEKYO_GIF} alt="Gros plan animé sur le Mangekyō Sharingan d'Itachi" className="cine-real-eye" style={{ opacity: mangekyo * (1 - blood) }} />
        <BrokenSafeImage key={`${run}-eye-blood`} src={REAL_BLOOD_GIF} alt="Gros plan animé sur les larmes de sang d'Itachi" className="cine-real-eye" style={{ opacity: blood }} />
        <div className="cine-eye-label">REAL MEDIA / SHARINGAN STUDY</div>
      </div>

      <div className="susanoo-frame" style={{ opacity: susanoo, transform: `translate3d(-50%, ${22 - susanoo * 22}px, 0) scale(${0.82 + susanoo * 0.2})` }} aria-hidden="true"><BrokenSafeImage key={`${run}-susanoo`} src={REAL_SUSANOO_GIF} alt="Itachi active son Susanoo rouge" className="cine-real-susanoo" /><div className="susanoo-aura" /></div>

      <div className="cine-final-moon" style={{ opacity: silhouetteReveal * (1 - disappearance) + disappearance * 0.72 }} aria-hidden="true"><BrokenSafeImage key={`${run}-moon`} src={REAL_MOON_GIF} alt="Silhouette d'Itachi devant une lune pleine" className="cine-real-moon" style={{ opacity: 1 - disappearance }} /></div>

      <div className="cine-copy cine-copy-opening" style={{ opacity: reveal * (1 - eyeClose) }}><span>01 / THE BACK OF A LEGEND</span><b>He never needed the world to see him arrive.</b></div>
      <div className="cine-copy cine-copy-eyes" style={{ opacity: eyeClose * (1 - susanoo) }}><span>02 — 05 / THE EYE</span><b>{mangekyo > 0.1 ? "THE MANGEKYŌ REMEMBERS." : tomoe > 0.3 ? "THREE TOMOE. ONE LAST LOOK." : "BEFORE THE BLOOD, THERE WAS SILENCE."}</b></div>
      <div className="cine-copy cine-copy-susanoo" style={{ opacity: susanoo * (1 - silhouetteReveal) }}><span>06 / THE BODY OF THE STORM</span><b>WHEN THE WORLD BREAKS, HE STANDS INSIDE IT.</b></div>
      <div className="cine-copy cine-copy-finale" style={{ opacity: silhouetteReveal + disappearance * 0.4 }}><span>07 / LAST LIGHT</span><b>{disappearance > 0.35 ? "ONLY THE MOON REMAINS." : "A SHADOW RETURNS TO THE MOON."}</b></div>
      <div className="cine-actions"><button ref={exitRef} className="cine-exit" type="button" onClick={onExit} aria-label="Quitter l'animation et revenir au hero">EXIT <b>×</b></button><button className="cine-close" type="button" onClick={onReplay}>{progress >= 0.999 ? "REPLAY THE SEQUENCE" : "RESTART SEQUENCE"}</button><button className="cine-continue" type="button" onClick={onContinue} style={{ opacity: progress >= 0.999 ? 1 : 0, pointerEvents: progress >= 0.999 ? "auto" : "none" }}>CONTINUE THE STORY <b>→</b></button></div>
    </div>
  );
}

function HorizontalStory({ sequenceRef, progress, reducedMotion }: { sequenceRef: React.RefObject<HTMLElement | null>; progress: number; reducedMotion: boolean }) {
  const storySlot = progress * (STORY_CHAPTERS.length - 1);
  const activeIndex = Math.min(STORY_CHAPTERS.length - 1, Math.floor(storySlot));
  const active = STORY_CHAPTERS[activeIndex];
  const local = clamp(storySlot - activeIndex);
  const storyMangekyoFlash = reducedMotion ? 0 : clamp(1 - Math.abs(storySlot - 4) / 0.13);
  return (
    <section className="horizontal-story" ref={sequenceRef} aria-label="Huit chapitres horizontaux de l'histoire d'Itachi">
      <div className="horizontal-story-sticky">
        <div className="horizontal-story-backdrop" />
        <div className="horizontal-story-grain" />
        <div className="mangekyo-flash story-mangekyo-flash" style={{ opacity: storyMangekyoFlash * 0.74 }} aria-hidden="true" />
        <div className="horizontal-story-topline"><span>SHADOW ARCHIVE / ITACHI UCHIHA</span><b>{active.number}—08</b></div>
        <div className="horizontal-story-track" style={{ transform: `translate3d(${-storySlot * 100}vw, 0, 0)`, transition: reducedMotion ? "none" : "transform 90ms linear" }}>
          {STORY_CHAPTERS.map((chapter, index) => {
            const distance = index - storySlot;
            const focus = clamp(1.08 - Math.abs(distance), 0, 1);
            const panelProgress = clamp(1 - Math.abs(distance), 0, 1);
            const tomoeRotation = chapter.kind === "tomoe" && index === activeIndex && !reducedMotion ? local * 720 : 0;
            return (
              <article className={`story-panel story-panel-${chapter.kind}`} key={chapter.number} aria-label={`${chapter.number} ${chapter.title}`} style={{ opacity: 0.32 + focus * 0.68 }}>
                <div className="story-panel-copy" style={{ transform: `translate3d(${distance * 13}vw, 0, 0)`, opacity: focus }}>
                  <p className="eyebrow"><span>ARCHIVE {chapter.number}</span><span>CHAPTER {String(index + 1).padStart(2, "0")} / 08</span></p>
                  <h2>{chapter.title}<br /><em>{chapter.accent}</em></h2>
                  <p className="story-panel-cue">{chapter.cue}</p>
                </div>
                <div className="story-panel-media" style={{ transform: `translate3d(0, ${(1 - panelProgress) * 4}vh, 0) rotate(${tomoeRotation}deg) scale(${0.93 + panelProgress * 0.07})` }}>
                  <BrokenSafeImage src={chapter.media} alt="" />
                  <span className="story-media-frame" />
                  {chapter.kind === "blood" && <span className="story-blood-wash" />}
                  {chapter.kind === "tomoe" && <span className="story-tomoe-ring" />}
                </div>
                <div className="story-panel-quote" style={{ opacity: focus, transform: `translate3d(${distance * -7}vw, ${(1 - panelProgress) * 10}px, 0)` }}>
                  <span>ITACHI / FRAGMENT</span>
                  <blockquote>“{chapter.quote}”</blockquote>
                  <cite>— ITACHI UCHIHA</cite>
                </div>
                <span className="story-panel-index">{chapter.number}</span>
              </article>
            );
          })}
        </div>
        <div className="horizontal-story-rail"><span>SCROLL / MOVE THROUGH THE MEMORY</span><i style={{ transform: `scaleX(${progress})` }} /></div>
        <div className="horizontal-story-dots" aria-hidden="true">{STORY_CHAPTERS.map((chapter, index) => <i className={index === activeIndex ? "active" : ""} key={chapter.number} />)}</div>
        <div className="horizontal-story-cue"><span>{active.number} / 08</span><p>{active.cue}</p></div>
      </div>
    </section>
  );
}

function ChapterImage({ chapter, index, chapterSlot }: { chapter: (typeof CHAPTERS)[number]; index: number; chapterSlot: number }) {
  const distance = index - chapterSlot;
  const focus = clamp(1.08 - Math.abs(distance), 0, 1);
  const opacity = focus * 0.92;
  const translate = distance * 12;
  return <BrokenSafeImage src={chapter.image} alt="" className={`chapter-image chapter-image-${chapter.tone}`} style={{ opacity, transform: `translate3d(0, ${translate}px, 0) scale(${1.035 - focus * 0.035})` }} />;
}

export default function Home() {
  const sequenceRef = useRef<HTMLElement>(null);
  const lightningRef = useRef(0);
  const scrollFrameRef = useRef<number | null>(null);
  const motionFrameRef = useRef<number | null>(null);
  const rawScrollRef = useRef(0);
  const motionScrollRef = useRef(0);
  const [scrollY, setScrollY] = useState(0);
  const [motionScrollY, setMotionScrollY] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [cinematicRun, setCinematicRun] = useState(0);
  const [cinematicProgress, setCinematicProgress] = useState(0);

  const launchCinematic = () => {
    setCinematicProgress(0);
    setCinematicRun((current) => current + 1);
  };
  const closeCinematic = () => {
    setCinematicProgress(0);
    setCinematicRun(0);
  };

  useEffect(() => {
    if (!cinematicRun) return;
    if (reducedMotion) {
      setCinematicProgress(1);
      return;
    }
    const start = performance.now();
    const duration = 15500;
    let frame = 0;
    const tick = (now: number) => {
      const next = clamp((now - start) / duration);
      setCinematicProgress(next);
      if (next < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [cinematicRun, reducedMotion]);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(media.matches);
    const mediaHandler = () => setReducedMotion(media.matches);
    const update = () => {
      scrollFrameRef.current = null;
      rawScrollRef.current = window.scrollY;
      setScrollY(window.scrollY);
    };
    const onScroll = () => {
      if (scrollFrameRef.current === null) scrollFrameRef.current = requestAnimationFrame(update);
    };
    update();
    motionScrollRef.current = window.scrollY;
    setMotionScrollY(window.scrollY);
    const animatePlayhead = () => {
      const target = rawScrollRef.current;
      const current = motionScrollRef.current;
      const distance = target - current;
      const next = Math.abs(distance) < 0.35 ? target : current + distance * 0.12;
      motionScrollRef.current = next;
      setMotionScrollY(next);
      motionFrameRef.current = requestAnimationFrame(animatePlayhead);
    };
    motionFrameRef.current = requestAnimationFrame(animatePlayhead);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    media.addEventListener("change", mediaHandler);
    return () => {
      if (scrollFrameRef.current) cancelAnimationFrame(scrollFrameRef.current);
      if (motionFrameRef.current) cancelAnimationFrame(motionFrameRef.current);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", update);
      media.removeEventListener("change", mediaHandler);
    };
  }, []);

  const sequenceStart = sequenceRef.current?.offsetTop ?? 0;
  const sequenceTravel = Math.max((sequenceRef.current?.offsetHeight ?? window.innerHeight) - window.innerHeight, 1);
  const sequenceProgress = clamp((motionScrollY - sequenceStart) / sequenceTravel);
  const chapterSlot = sequenceProgress * (CHAPTERS.length - 1);
  const activeIndex = Math.min(CHAPTERS.length - 1, Math.floor(chapterSlot));
  const localProgress = clamp(chapterSlot - activeIndex);
  const activeChapter = CHAPTERS[activeIndex];
  const chapterMotion = reducedMotion ? 1 : easeOut(localProgress);
  const handWeight = reducedMotion ? 0.82 : clamp(1 - Math.abs(chapterSlot - 3.65) / 1.62);
  const stormIntensity = reducedMotion ? 0.32 : clamp((chapterSlot - 1.8) / 6.2) * (1 - clamp((chapterSlot - 7.65) / 1.35) * 0.35);
  const figureWeight = (index: number) => reducedMotion ? (activeIndex === index ? 0.72 : 0) : clamp(1.08 - Math.abs(index - chapterSlot)) * 0.72;
  lightningRef.current = stormIntensity;
  const heroTone = clamp(1 - motionScrollY / Math.max(window.innerHeight, 1));
  const globalProgress = typeof document === "undefined" ? 0 : clamp(motionScrollY / Math.max(document.documentElement.scrollHeight - window.innerHeight, 1));
  const scrollToSequence = () => sequenceRef.current?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });

  return (
    <main className="story-page" style={{ "--scroll-progress": globalProgress } as React.CSSProperties}>
      <header className={`topbar ${scrollY > 30 ? "topbar-scrolled" : ""}`}>
        <a className="brand-lockup" href="#top" aria-label="Shadow of the Crows — retour en haut">
          <img src={MARK} alt="" className="brand-mark" />
          <span>SHADOW / OF THE CROWS</span>
        </a>
        <div className="topbar-meta"><span className="topbar-status"><i /> LIVE ARCHIVE</span><span className="topbar-index">{activeChapter.number}—09</span></div>
      </header>

      <aside className="ritual-rail" aria-label="Progression du récit">
        <span className="rail-kanji">烏</span>
        <div className="rail-track"><span style={{ transform: `scaleY(${Math.max(globalProgress, 0.03)})` }} /></div>
        <span className="rail-label">SCROLL TO DESCEND</span>
      </aside>

      <section className="hero-scene" id="top" aria-labelledby="hero-title">
        <div className="hero-media" style={{ opacity: 0.66 + heroTone * 0.22 }}>
          <video className="hero-video" autoPlay muted loop playsInline poster={HERO_IMAGE} aria-hidden="true"><source src={VIDEO_URL} type="video/mp4" /></video>
          <BrokenSafeImage src={HERO_IMAGE} alt="Un corbeau sous une lune pleine" className="hero-poster" />
        </div>
        <div className="hero-vignette" /><div className="hero-grain" /><CrowField intensity={stormIntensity} />
        <div className="hero-content">
          <p className="eyebrow"><span>ARCHIVE 01</span><span>THE QUIET BEFORE</span></p>
          <h1 id="hero-title">ITACHI<span>U.</span></h1>
          <p className="hero-deck">A shadow is not the absence of light.<br />It is what the light remembers.</p>
          <button className="enter-button" type="button" onClick={launchCinematic}><span className="button-ring" /><span>LAUNCH THE MEMORY</span><span className="button-arrow">↓</span></button>
        </div>
        <div className="hero-kanji hero-kanji-left" aria-hidden="true">月読</div><div className="hero-kanji hero-kanji-right" aria-hidden="true">幻</div>
        <div className="hero-footnote"><span>© SHADOW ARCHIVE</span><span>04:37 / RAIN STATE</span></div>
      </section>

      <CinematicSequence run={cinematicRun} progress={cinematicProgress} onReplay={launchCinematic} onContinue={scrollToSequence} onExit={closeCinematic} reducedMotion={reducedMotion} />

      <HorizontalStory sequenceRef={sequenceRef} progress={sequenceProgress} reducedMotion={reducedMotion} />

      <section className="sequence-section" aria-label="Legacy storm layer">
        <div className="sequence-sticky">
          {CHAPTERS.map((chapter, index) => <ChapterImage chapter={chapter} index={index} chapterSlot={chapterSlot} key={chapter.number} />)}
          <div className="sequence-image-wash" /><LightningCanvas intensityRef={lightningRef} /><div className="storm-clouds" style={{ opacity: 0.16 + stormIntensity * 0.64 }} /><div className="storm-wash" style={{ opacity: stormIntensity * 0.32 }} />
          <div className="scene-scanline" aria-hidden="true" /><div className="ritual-frame" aria-hidden="true"><span className="frame-corner frame-corner-tl" /><span className="frame-corner frame-corner-tr" /><span className="frame-corner frame-corner-bl" /><span className="frame-corner frame-corner-br" /><span className="frame-line frame-line-left" /><span className="frame-line frame-line-right" /></div>
          <div className="storm-sparks" aria-hidden="true">{Array.from({ length: 12 }).map((_, index) => <i key={index} style={{ "--spark-index": index } as React.CSSProperties} />)}</div>

          <div className="sequence-heading">
            {CHAPTERS.map((chapter, index) => {
              const copyWeight = clamp(1.08 - Math.abs(index - chapterSlot), 0, 1);
              const [first, ...rest] = chapter.title.split(" ");
              const accent = rest.pop() ?? first;
              const lead = [first, ...rest].join(" ");
              return <div className="chapter-copy" key={chapter.number} style={{ opacity: copyWeight, transform: `translate3d(0, ${(index - chapterSlot) * 18}px, 0)` }}><p className="eyebrow"><span>ARCHIVE {chapter.number}</span><span>CHAPTER {String(index + 1).padStart(2, "0")} / 09</span></p><h2>{lead}<br /><em>{accent}</em></h2><p className="heading-cue">{chapter.cue}</p></div>;
            })}
          </div>

          <div className="hand-ritual" style={{ opacity: handWeight }} aria-hidden="true"><span className="hand-silhouette hand-silhouette-left" style={{ transform: `translate3d(${-52 + handWeight * 52}vw, ${18 - chapterMotion * 18}px, 0) rotate(${-8 + handWeight * 8}deg)` }} /><span className="hand-silhouette hand-silhouette-right" style={{ transform: `translate3d(${52 - handWeight * 52}vw, ${18 - chapterMotion * 18}px, 0) rotate(${8 - handWeight * 8}deg)` }} /><div className="sign-cross" style={{ opacity: handWeight }} /></div>

          <BrokenSafeImage src={CHAPTERS[2].image} alt="Itachi Uchiha entouré de corbeaux" className="character-figure character-figure-feather" style={{ opacity: figureWeight(2), transform: `translate3d(-50%, ${36 - figureWeight(2) * 36}px, 0) rotate(-2deg)` }} />
          <BrokenSafeImage src={CHAPTERS[4].image} alt="Itachi Uchiha formant un signe" className="character-figure character-figure-sign" style={{ opacity: figureWeight(4), transform: `translate3d(-50%, ${30 - figureWeight(4) * 30}px, 0) scale(${0.95 + figureWeight(4) * 0.08})` }} />
          <BrokenSafeImage src={CHAPTERS[5].image} alt="Regard d'Itachi sous la lune" className="character-figure character-figure-eye" style={{ opacity: figureWeight(5), transform: `translate3d(-50%, ${30 - figureWeight(5) * 30}px, 0) scale(${1.04 - figureWeight(5) * 0.04})` }} />

          <div className="ritual-stamp">{CHAPTERS.map((chapter, index) => { const labelWeight = clamp(1.08 - Math.abs(index - chapterSlot), 0, 1); return <span className="chapter-label" key={chapter.number} style={{ opacity: labelWeight, transform: `translate3d(0, ${(index - chapterSlot) * 12}px, 0)` }}><span>烏 / {chapter.number}</span><b>{chapter.tone.toUpperCase()} STATE</b></span>; })}</div>
          <div className="sequence-side-note"><span>FIELD NOTE</span><span>{activeIndex < 3 ? "THE BODY SPEAKS\nBEFORE THE MIND." : activeIndex < 6 ? "THE STORM IS\nA SECOND SKIN." : "NOTHING LEAVES\nWITHOUT A TRACE."}</span></div>
          <div className="sequence-caption">{CHAPTERS.map((chapter, index) => { const captionWeight = clamp(1.08 - Math.abs(index - chapterSlot), 0, 1); return <div className="chapter-caption" key={chapter.number} style={{ opacity: captionWeight, transform: `translate3d(0, ${(index - chapterSlot) * 14}px, 0)` }}><span className="caption-index">{chapter.number} / 09</span><span className="caption-rule" /><p>{chapter.cue}</p></div>; })}</div>
          <div className="sequence-meter"><span style={{ transform: `scaleX(${sequenceProgress})` }} /></div><div className="sequence-chapter-ghost" aria-hidden="true">{activeChapter.number}</div>
          <nav className="chapter-dots" aria-label="Chapitres"><span className="chapter-dots-label">SCROLL INDEX</span>{CHAPTERS.map((chapter, index) => <span key={chapter.number} className={`chapter-dot ${index === activeIndex ? "chapter-dot-active" : ""}`} aria-label={chapter.title} />)}</nav>
        </div>
      </section>

      <section className="closing-section" aria-labelledby="closing-title">
        <div className="closing-frame"><p className="eyebrow"><span>ARCHIVE 10</span><span>AFTER THE THUNDER</span></p><h2 id="closing-title">THE STORM<br /><em>REMEMBERS.</em></h2><p className="closing-copy">Not every legend asks to be forgiven. Some only ask that you look long enough to see the shape of the sacrifice.</p><a className="closing-link" href="#top"><span>REPLAY THE DESCENT</span><b>↗</b></a><div className="closing-seal"><img src={MARK} alt="" /><span>ITACHI UCHIHA<br />SHADOW ARCHIVE / 09</span></div></div><div className="closing-kanji" aria-hidden="true">夜</div>
      </section>
    </main>
  );
}
