"use client";

import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { projects } from "./projects";
import type { makeFilm } from "./film";

const ease = (n: number) => {
  n = Math.min(1, Math.max(0, n));
  return n * n * (3 - 2 * n);
};
const frameNo = (n: number) => String(n + 1).padStart(2, "0");
const count = projects.length;

export default function Showcase() {
  const track = useRef<HTMLDivElement>(null);
  const film = useRef<HTMLCanvasElement>(null);
  const screen = useRef<HTMLDivElement>(null);
  const modal = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const viewerClose = useRef<HTMLButtonElement>(null);
  const viewerOpener = useRef<HTMLElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [index, setIndex] = useState(0);
  const [enlarged, setEnlarged] = useState(false);
  const [ready, setReady] = useState(false);
  const desired = useRef(0);
  const paint = useRef<() => void>(() => {});
  const touch = useRef<{ x: number; y: number } | null>(null);
  const project = projects[index];
  const go = (offset: number) => {
    desired.current += offset;
    setIndex(((desired.current % count) + count) % count);
    paint.current();
  };
  const pick = (i: number) => {
    let step = i - index;
    if (Math.abs(step) > count / 2) step -= Math.sign(step) * count;
    go(step);
  };
  useEffect(() => {
    const canvas = film.current!,
      root = track.current!,
      target = screen.current!;
    const intro = root.querySelector<HTMLElement>(".identity")!;
    const foot = root.querySelector<HTMLElement>(".footline")!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    // A deep-linked case or section does not need a GPU projection until it is approached.
    const visible = typeof IntersectionObserver === "function"
      ? new IntersectionObserver(([entry]) => {
          inView = entry.isIntersecting;
          if (inView) {
            geometryDirty = true;
            ensure();
            request();
          } else {
            cancelAnimationFrame(raf);
            raf = 0;
          }
        }, { rootMargin: "120px 0px" })
      : null;
    let scene: Awaited<ReturnType<typeof makeFilm>> = null;
    let firstLight = 0;
    let alive = true,
      inView = visible === null,
      raf = 0,
      current = desired.current;
    let x = 0,
      y = 0,
      mx = 0,
      my = 0,
      last = 0,
      loadId = 0;
    let geometryDirty = true, loading = false, failed = false;
    let sourceX = 0,
      sourceY = 0,
      sourceSize = 1,
      goalX = 0,
      goalY = 0,
      goalSize = 1,
      run = 1;
    const request = () => {
      if (alive && scene && inView && !document.hidden && !reduced.matches && !raf) raf = requestAnimationFrame(draw);
    };
    function resize() {
      geometryDirty = true;
      request();
    }
    function measure() {
      const source = canvas.parentElement!.getBoundingClientRect();
      const area = root.getBoundingClientRect(),
        dest = target.getBoundingClientRect();
      run = root.querySelector("section")!.offsetHeight;
      sourceSize = source.width;
      sourceX = source.left + source.width / 2;
      sourceY = source.top - canvas.closest(".pin")!.getBoundingClientRect().top + source.height / 2;
      goalSize = dest.width / 0.45;
      goalX = dest.left + dest.width / 2;
      goalY = dest.top - area.top - run + dest.height / 2;
      const pixels = Math.round(
        Math.min(1800, Math.max(720, source.width * Math.min(2, window.devicePixelRatio) * 1.22)),
      );
      if (canvas.width !== pixels) canvas.width = canvas.height = pixels;
      geometryDirty = false;
    }
    function draw(time: number) {
      raf = 0;
      if (!alive || !inView || document.hidden || !scene || reduced.matches) return;
      if (geometryDirty) measure();
      if (sourceSize <= 0 || run <= 0) return;
      if (!root.hasAttribute("data-gpu")) {
        root.dataset.gpu = "true";
        setReady(true);
      }
      const p = Math.min(1, Math.max(0, -root.getBoundingClientRect().top / run));
      const light = ease((time - firstLight) / 1350);
      const dt = Math.max(0, Math.min(50, time - last));
      last = time;
      const momentum = 1 - Math.exp(-dt * 0.009);
      // Frame changes in the gallery must already be registered when scrolling back up.
      current += (desired.current - current) * (p >= 0.95 ? 1 : momentum);
      if (Math.abs(current - desired.current) < 0.0008) current = desired.current;
      x += (mx - x) * momentum * 0.64;
      y += (my - y) * momentum * 0.64;
      const enter = ease((p - 0.04) / 0.77),
        unroll = ease(p / 0.74);
      // The camera and the opening crop follow the real project bounds after
      // every resize. Moving in either direction follows the same path.
      const scale = 1 + (goalSize / sourceSize - 1) * enter;
      const tx = (goalX - sourceX) * enter;
      const ty =
        (goalY - sourceY + (1 - p) * run * ease((p - 0.31) / 0.39)) * enter +
        (1 - enter) * (-p * run * 0.21);
      canvas.style.transform = `translate3d(${tx}px,${ty}px,0) scale(${scale})`;
      const mask = ease((p - 0.32) / 0.4);
      canvas.style.clipPath = `inset(${mask * 35.94}% ${mask * 27.5}%)`;
      const reveal = ease((p - 0.7) / 0.24);
      root.style.setProperty("--intro", String(1 - ease((p - 0.045) / 0.33)));
      root.style.setProperty("--crop", (1 - reveal) * 50 + "%");
      root.style.setProperty("--shade", String(1 - unroll));
      const pastIntro = p > 0.4;
      // Do not make an actively focused control inert as its scene scrolls away.
      const focused = document.activeElement;
      foot.inert = pastIntro && !foot.contains(focused);
      intro.inert = pastIntro && !intro.contains(focused);
      canvas.style.opacity = String(1 - ease((p - 0.89) / 0.06));
      if (p < 0.97) scene.draw(x, y, current, unroll, light);
      if (
        p < 0.97 &&
        (light < 1 || current !== desired.current || Math.abs(mx - x) + Math.abs(my - y) > 0.002)
      )
        request();
    }
    const point = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || !scene || !inView || intro.inert) return;
      mx = (e.clientX / innerWidth) * 2 - 1;
      my = (e.clientY / innerHeight) * 2 - 1;
      request();
    };
    const off = () => {
      ++loadId;
      loading = false;
      cancelAnimationFrame(raf);
      raf = 0;
      root.removeAttribute("data-gpu");
      intro.inert = foot.inert = false;
      canvas.style.opacity = "0";
      setReady(false);
      scene?.dispose();
      scene = null;
    };
    function ensure() {
      if (alive && inView && !document.hidden && !reduced.matches && !scene && !loading && !failed) void start();
    }
    async function start() {
      loading = true;
      const token = ++loadId;
      try {
        const { makeFilm } = await import("./film");
        if (!alive || token !== loadId) return;
        const engine = await makeFilm(canvas);
        if (!alive || token !== loadId) {
          engine?.dispose();
          return;
        }
        if (!engine) { failed = true; return; }
        scene = engine;
        current = desired.current;
        firstLight = last = performance.now();
        geometryDirty = true;
        // Keep the still image until the first real visible projection can be measured.
        if (inView && !document.hidden) request();
      } catch {
        if (alive && token === loadId) { failed = true; off(); }
      } finally {
        if (alive && token === loadId) loading = false;
      }
    }
    const loss = (e: Event) => {
      e.preventDefault();
      failed = true;
      off();
    };
    const restore = () => { failed = false; ensure(); };
    const motionChange = () => {
      if (reduced.matches) off();
      else { failed = false; ensure(); }
    };
    const pageVisibility = () => {
      if (document.hidden) { cancelAnimationFrame(raf); raf = 0; }
      else { geometryDirty = true; ensure(); request(); }
    };
    const sizes = typeof ResizeObserver === "function" ? new ResizeObserver(resize) : null;
    sizes?.observe(root);
    sizes?.observe(target);
    sizes?.observe(canvas.parentElement!);
    visible?.observe(root);
    canvas.addEventListener("webglcontextlost", loss);
    canvas.addEventListener("webglcontextrestored", restore);
    reduced.addEventListener("change", motionChange);
    document.addEventListener("visibilitychange", pageVisibility);
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("pointermove", point, { passive: true });
    root.addEventListener("focusout", request);
    window.addEventListener("resize", resize);
    paint.current = request;
    ensure();
    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      sizes?.disconnect();
      visible?.disconnect();
      scene?.dispose();
      canvas.removeEventListener("webglcontextlost", loss);
      canvas.removeEventListener("webglcontextrestored", restore);
      reduced.removeEventListener("change", motionChange);
      document.removeEventListener("visibilitychange", pageVisibility);
      window.removeEventListener("scroll", request);
      window.removeEventListener("pointermove", point);
      root.removeEventListener("focusout", request);
      window.removeEventListener("resize", resize);
    };
  }, []);

  const open = (reel: boolean, opener: HTMLElement) => {
    const dialog = modal.current;
    if (!dialog || dialog.open) return;
    viewerOpener.current = opener;
    window.gtag?.("event", reel ? "showreel_open" : "preview_open", {
      item_name: reel ? "Portfolio" : project.name,
    });
    // Commit the accessible name and correct content before opening the native modal.
    flushSync(() => { setPlaying(reel); setEnlarged(!reel); });
    dialog.showModal();
    viewerClose.current?.focus({ preventScroll: true });
    if (reel) {
      const player = video.current!;
      player.currentTime = 0;
      void player.play().catch(() => {
        /* Native controls handle autoplay restrictions. */
      });
    }
  };
  const controls = (hero: boolean) => (
    <div className="stepper" aria-label={hero ? "Film frames" : "Project navigation"} role="group">
      <button
        type="button"
        aria-label={hero ? "Previous frame" : "Previous project"}
        onClick={() => go(-1)}
      >
        <span>Prev</span>
      </button>
      <button type="button" aria-label={hero ? "Next frame" : "Next project"} onClick={() => go(1)}>
        <span>Next</span>
      </button>
    </div>
  );
  const swipe = {
    onTouchStart: (e: React.TouchEvent) => {
      touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    },
    onTouchEnd: (e: React.TouchEvent) => {
      if (touch.current === null) return;
      const dx = e.changedTouches[0].clientX - touch.current.x;
      const dy = e.changedTouches[0].clientY - touch.current.y;
      touch.current = null;
      if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? 1 : -1);
    },
  };
  return (
    <>
      <div ref={track} className="sequence" id="top">
        <div className="projection" aria-hidden="true">
          <div className="pin">
            <div className="source">
              <canvas ref={film} />
            </div>
          </div>
        </div>
        <section className="opening" aria-label="Introduction">
          <div className="still source" aria-hidden="true">
            <img src="/work-media/strip.webp" alt="" fetchPriority="high" width="1512" height="1512" />
          </div>
          <div className="identity">
            <p className="role">
              <span />
              Full-stack developer
            </p>
            <h1>
              Stefan
              <br />
              Saladino<span>.</span>
            </h1>
            <button className="play" type="button" aria-haspopup="dialog" aria-controls="project-viewer" onClick={event => open(true, event.currentTarget)}>
              <span className="disc">
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24">
                  <path fill="currentColor" d="M6 3L21 12L6 21Z" />
                </svg>
              </span>
              Play showreel <small>00:16</small>
            </button>
          </div>
          <div className="film-hit" {...(ready ? swipe : {})} aria-hidden="true" />
          <div className="footline">
            <a href="#work" className="down">
              <span aria-hidden="true" className="scroll-track" /> Scroll to explore
            </a>
            {ready && (
              <div className="transport">
                <a
                  href="#work"
                  className="frame-label"
                  aria-label={"View " + project.name + " in selected work"}
                >
                  <span>{frameNo(index)}</span>
                  {project.name}
                </a>
                {controls(true)}
              </div>
            )}
          </div>
        </section>
        <section className="showcase" id="work" tabIndex={-1} aria-labelledby="work-title">
          <div className="gallery-heading">
            <h2 className="eyebrow" id="work-title">
              Selected work
            </h2>
            <a href="#software">Software projects</a>
          </div>
          <div className="feature">
            <div className="feature-info" aria-live="polite" aria-atomic="true">
              <div key={project.name} className="enter-copy">
                <p className="kind">
                  {frameNo(index)} &nbsp;/&nbsp; {project.type}
                </p>
                <h3>{project.name}</h3>
                <p>{project.detail}</p>
                {project.href ? (
                  <a
                    className="action"
                    data-analytics-event={
                      project.type === "Client website" ? "client_site_visit" : "concept_visit"
                    }
                    data-analytics-label={project.name}
                    href={project.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {project.type === "Client website" ? "Visit website" : "Explore concept"} 
                  </a>
                ) : (
                  <button className="action" type="button" onClick={event => open(false, event.currentTarget)}>
                    View project 
                  </button>
                )}
              </div>
            </div>
            <div className="work-screen" ref={screen} {...swipe}>
              <button
                type="button"
                onClick={event => open(false, event.currentTarget)}
                aria-label={"Enlarge " + project.name + " preview"}
                aria-haspopup="dialog" aria-controls="project-viewer"
              >
                <img
                  key={project.image}
                  width="1440"
                  height="900"
                  src={`/work-media/${project.image}.webp`}
                  alt={project.name + " website opening screen"}
                  loading="lazy"
                  decoding="async"
                />
                <span aria-hidden="true">+</span>
              </button>
            </div>
          </div>
          <div className="rail">
            <div className="frames" aria-label="Choose a project" role="group">
              {projects.map(({ image, name }, i) => (
                <button
                  type="button"
                  key={image}
                  aria-label={name}
                  aria-pressed={index === i}
                  onClick={() => pick(i)}
                >
                  <img src={`/work-media/${image}.webp`} width="120" height="75" alt="" loading="lazy" decoding="async" />
                </button>
              ))}
            </div>
            {controls(false)}
          </div>
        </section>
      </div>
      <dialog
        className="viewer"
        id="project-viewer"
        ref={modal}
        aria-label={playing ? "Stefan Saladino showreel" : project.name + " project preview"}
        onClose={() => {
          video.current?.pause();
          setPlaying(false);
          setEnlarged(false);
          const opener = viewerOpener.current;
          viewerOpener.current = null;
          if (opener?.isConnected && !opener.closest("[inert]") && opener.getClientRects().length) opener.focus({ preventScroll: true });
        }}
      >
        <div className="viewer-bar">
          <b>{playing ? "Showreel  /  Stefan Saladino" : project.name}</b>
          <button ref={viewerClose} type="button" onClick={() => modal.current?.close()}>
            Close <span aria-hidden="true">×</span>
          </button>
        </div>
        <video
          ref={video}
          hidden={!playing}
          controls
          playsInline
          muted
          preload="none"
          poster="/work-media/threshold.webp"
          aria-label="Silent screen recordings of Threshold, Sticazzi, Æther and Boomer Automation"
          src="/work-media/showreel.mp4"
        />
        {enlarged && (
          <div className="enlarged">
            <img src={`/work-media/${project.image}.webp`} alt={project.name + " homepage"} />
            {project.image === "white" && (
              <img src="/work-media/custom-home.webp" alt="White Forest Homes custom homes page" />
            )}
            {project.image === "boomer" && (
              <img
                src="/work-media/exhibition.webp"
                alt="Boomer studio gallery showing the reassembled lion frame"
              />
            )}
            {project.href && (
              <a className="action" href={project.href} target="_blank" rel="noreferrer">
                Open website 
              </a>
            )}
          </div>
        )}
      </dialog>
    </>
  );
}
