import React, { useEffect, useRef, useState } from "react";
import { preload } from "react-dom";
import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  ArrowUpRight,
  Camera,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock3,
  MapPin,
  Music2,
  Send,
  VolumeX,
} from "lucide-react";
import weddingMusicUrl from "./audio/lothuongnhau.mp3";
import daihyImg from "./photo/daihy.png";
import mainImg from "./photo/main-wedding.jpg";
import { COPY, getLocaleFromPath, getPathForLocale } from "./i18n";
import {
  CornerFlower,
  DoubleHappinessCrest,
  MenuFlowerSprig,
  WaxSealEmblem,
} from "./components/BotanicalFlorals";
import ScrollRing from "./components/ScrollRing";
import goldLinePng from "./decor/golden-line.webp";
import flower3Png from "./decor/flower3-decoration.webp";
import flower4Png from "./decor/flower4-bottom.webp";
import flower10Png from "./decor/flower10.webp";
import goldline2Png from "./decor/goldline2.webp";
import leafPng from "./decor/leaf-decoration.webp";

const weddingPhotoModules = import.meta.glob(
  "./weddingPhoto/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}",
  { eager: true, import: "default" },
);

const PHOTOS = Object.entries(weddingPhotoModules)
  .sort(([pathA], [pathB]) =>
    pathA.localeCompare(pathB, undefined, {
      numeric: true,
      sensitivity: "base",
    }),
  )
  .map(([, src]) => src);

const JAN_2027_CELLS = [
  ...Array(4).fill(null),
  ...Array.from({ length: 31 }, (_, idx) => idx + 1),
];

function getCircularOffset(index, activeIndex, total) {
  if (total <= 1) return 0;
  let diff = index - activeIndex;
  const half = total / 2;
  if (diff > half) diff -= total;
  if (diff < -half) diff += total;
  return diff;
}

const AMBIENT_STARS = [
  { top: "7%", left: "9%", size: 2, delay: "0s" },
  { top: "14%", left: "24%", size: 1.5, delay: "1.2s" },
  { top: "9%", left: "48%", size: 2, delay: "2.4s" },
  { top: "11%", left: "74%", size: 1.5, delay: "0.7s" },
  { top: "18%", left: "91%", size: 2.5, delay: "1.9s" },
  { top: "32%", left: "6%", size: 2, delay: "3.1s" },
  { top: "46%", left: "12%", size: 1.5, delay: "0.5s" },
  { top: "68%", left: "8%", size: 2.5, delay: "2.1s" },
  { top: "84%", left: "16%", size: 1.5, delay: "1.4s" },
  { top: "91%", left: "36%", size: 2, delay: "2.8s" },
  { top: "89%", left: "66%", size: 2, delay: "0.9s" },
  { top: "83%", left: "88%", size: 2.5, delay: "1.7s" },
  { top: "62%", left: "93%", size: 1.5, delay: "2.6s" },
  { top: "38%", left: "89%", size: 2, delay: "0.4s" },
];

const SHOOTING_STARS = [
  { top: "6%", left: "18%", delay: "0s", duration: "4.6s" },
  { top: "12%", left: "62%", delay: "1.8s", duration: "5.2s" },
  { top: "24%", left: "84%", delay: "3.4s", duration: "4.8s" },
  { top: "16%", left: "38%", delay: "5.1s", duration: "5.6s" },
  { top: "52%", left: "10%", delay: "2.6s", duration: "5.0s" },
  { top: "64%", left: "78%", delay: "4.2s", duration: "4.7s" },
  { top: "78%", left: "26%", delay: "6.0s", duration: "5.4s" },
];

function App() {
  preload(mainImg, { as: "image", fetchPriority: "high" });
  const [locale, setLocale] = useState(() =>
    getLocaleFromPath(window.location.pathname),
  );
  const [isOpened, setIsOpened] = useState(false);
  const [isOpening, setIsOpening] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [activePhoto, setActivePhoto] = useState(0);
  const [carouselPaused, setCarouselPaused] = useState(false);
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [form, setForm] = useState({
    name: "",
    attendance: "yes",
    guests: "2",
    message: "",
  });
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  const coverRef = useRef(null);
  const heroRef = useRef(null);
  const heroHeadingRef = useRef(null);
  const rafCoverRef = useRef(null);
  const rafHeroRef = useRef(null);
  const audioRef = useRef(null);
  const userPausedRef = useRef(false);
  const swipeStartXRef = useRef(null);

  const t = COPY[locale];

  useEffect(() => {
    const onPopState = () => {
      setLocale(getLocaleFromPath(window.location.pathname));
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  useEffect(() => {
    document.documentElement.lang = t.htmlLang;
    document.title = t.docTitle;
  }, [t.htmlLang, t.docTitle]);

  useEffect(() => {
    const target = new Date("2027-01-23T18:00:00+07:00").getTime();
    const tick = () => {
      const diff = Math.max(0, target - Date.now());
      setTimeLeft({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff / 3600000) % 24),
        minutes: Math.floor((diff / 60000) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return undefined;
    audio.volume = 0.65;

    const tryAutoplay = () => {
      if (userPausedRef.current) return;
      audio
        .play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch(() => {
          setIsPlaying(false);
        });
    };

    tryAutoplay();

    const unlockOnGesture = (e) => {
      if (e.target instanceof Element && e.target.closest(".music-fab")) return;
      if (!userPausedRef.current && audio.paused) {
        tryAutoplay();
      }
    };

    window.addEventListener("pointerdown", unlockOnGesture, { once: true });
    window.addEventListener("keydown", unlockOnGesture, { once: true });

    return () => {
      window.removeEventListener("pointerdown", unlockOnGesture);
      window.removeEventListener("keydown", unlockOnGesture);
    };
  }, []);

  useEffect(() => {
    if (!isOpened || carouselPaused || PHOTOS.length <= 1) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }
    const id = window.setInterval(() => {
      setActivePhoto((prev) => (prev + 1) % PHOTOS.length);
    }, 2000);
    return () => window.clearInterval(id);
  }, [isOpened, carouselPaused, activePhoto]);

  useEffect(() => {
    return () => {
      if (rafCoverRef.current) cancelAnimationFrame(rafCoverRef.current);
      if (rafHeroRef.current) cancelAnimationFrame(rafHeroRef.current);
    };
  }, []);

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (!audio.paused) {
      userPausedRef.current = true;
      audio.pause();
      setIsPlaying(false);
    } else {
      userPausedRef.current = false;
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  };

  const switchLocale = (nextLocale) => {
    setLocale(nextLocale);
    const nextPath = getPathForLocale(nextLocale);
    if (window.location.pathname.toLowerCase() !== nextPath) {
      window.history.pushState({}, "", nextPath);
    }
  };

  const handlePointerMove = (ref, rafRef, cssPrefix) => (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      el.style.setProperty(`--${cssPrefix}-mx`, nx.toFixed(4));
      el.style.setProperty(`--${cssPrefix}-my`, ny.toFixed(4));
    });
  };

  const handlePointerLeave = (ref, rafRef, cssPrefix) => () => {
    const el = ref.current;
    if (!el) return;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    el.style.setProperty(`--${cssPrefix}-mx`, "0");
    el.style.setProperty(`--${cssPrefix}-my`, "0");
  };

  const handleOpenInvitation = () => {
    if (isOpening || isOpened) return;
    if (!userPausedRef.current && audioRef.current?.paused) {
      audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => { });
    }
    setIsOpening(true);
    window.setTimeout(() => {
      setIsOpened(true);
      setIsOpening(false);
      window.scrollTo({ top: 0, behavior: "auto" });
      window.requestAnimationFrame(() => {
        heroHeadingRef.current?.focus();
      });
    }, 420);
  };

  const handleBackToCover = () => {
    setIsOpened(false);
    setIsOpening(false);
    window.scrollTo({ top: 0, behavior: "auto" });
  };

  const scrollToSection = (id) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const sendMessage = async (msj) => {
    try {
      const botToken = import.meta.env.VITE_TELEGRAM_BOT_TOKEN;
      const chatId = import.meta.env.VITE_TELEGRAM_CHAT_ID;
      if (!botToken || !chatId) {
        throw new Error("Missing Telegram env configuration");
      }

      const res = await fetch(
        `https://api.telegram.org/bot${botToken}/sendMessage?chat_id=${chatId}&text=${encodeURIComponent(
          msj,
        )}`,
      );
      if (!res.ok) {
        throw new Error(`Telegram request failed (${res.status})`);
      }
      return true;
    } catch (e) {
      console.error(e);
      return false;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const guestName = form.name.trim();
    if (!guestName || submitting) return;

    setSubmitting(true);
    setSubmitError("");

    const attendanceText =
      form.attendance === "yes" ? "Sẽ tham dự" : "Không thể tham dự";
    const guestLine =
      form.attendance === "yes" ? `\nSố lượng khách: ${form.guests} người` : "";
    const noteText = form.message.trim() || "(Không có lời nhắn)";

    const msj = [
      "💌 XÁC NHẬN THAM DỰ THIỆP CƯỚI (Khoa & Ngân)",
      `Khách mời: ${guestName}`,
      `Trạng thái: ${attendanceText}${guestLine}`,
      `Lời chúc: ${noteText}`,
      `Ngôn ngữ xem thiệp: ${locale === "ja" ? "JPN" : "VN"}`,
    ].join("\n");

    const ok = await sendMessage(msj);
    setSubmitting(false);

    if (ok) {
      setSent(true);
    } else {
      setSubmitError(t.rsvp.submitError);
    }
  };

  const totalPhotos = PHOTOS.length;

  const showPrevPhoto = () => {
    setActivePhoto((prev) => (prev - 1 + totalPhotos) % totalPhotos);
  };

  const showNextPhoto = () => {
    setActivePhoto((prev) => (prev + 1) % totalPhotos);
  };

  const handleCarouselKeyDown = (e) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      showPrevPhoto();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      showNextPhoto();
    }
  };

  const handleCarouselPointerDown = (e) => {
    swipeStartXRef.current = e.clientX;
  };

  const handleCarouselPointerUp = (e) => {
    if (swipeStartXRef.current === null) return;
    const deltaX = e.clientX - swipeStartXRef.current;
    swipeStartXRef.current = null;
    if (Math.abs(deltaX) > 40) {
      if (deltaX > 0) showPrevPhoto();
      else showNextPhoto();
    }
  };

  const renderLanguageSwitch = (variant = "default") => (
    <div
      className={`lang-switch lang-switch--${variant}`}
      role="group"
      aria-label={t.topbar.langLabel}
    >
      <button
        type="button"
        className={`lang-switch__btn ${locale === "vi" ? "is-active" : ""}`}
        aria-pressed={locale === "vi"}
        onClick={() => switchLocale("vi")}
      >
        VN
      </button>
      <button
        type="button"
        className={`lang-switch__btn ${locale === "ja" ? "is-active" : ""}`}
        aria-pressed={locale === "ja"}
        onClick={() => switchLocale("ja")}
      >
        JPN
      </button>
    </div>
  );

  return (
    <div
      className={`app-shell locale-${locale} ${isOpened ? "is-entered" : ""}`}
    >
      <audio
        ref={audioRef}
        src={weddingMusicUrl}
        loop
        preload="auto"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />

      {!isOpened ? (
        <div className="cover-stage">
          <div className="starfield" aria-hidden="true">
            {AMBIENT_STARS.map((star, idx) => (
              <span
                key={`star-${idx}`}
                className="twinkle-star"
                style={{
                  top: star.top,
                  left: star.left,
                  width: `${star.size}px`,
                  height: `${star.size}px`,
                  animationDelay: star.delay,
                }}
              />
            ))}
            {SHOOTING_STARS.map((meteor, idx) => (
              <span
                key={`meteor-${idx}`}
                className="shooting-star"
                style={{
                  top: meteor.top,
                  left: meteor.left,
                  animationDelay: meteor.delay,
                  animationDuration: meteor.duration,
                }}
              />
            ))}
          </div>

          <section
            ref={coverRef}
            className={`cover ${isOpening ? "is-opening" : ""}`}
            onPointerMove={handlePointerMove(coverRef, rafCoverRef, "cover")}
            onPointerLeave={handlePointerLeave(coverRef, rafCoverRef, "cover")}
            aria-label={t.cover.invitationLine}
          >
            <div className="cover__frame" aria-hidden="true" />

            <div className="envelope-flap">
              <svg
                className="envelope-flap__svg"
                viewBox="0 0 1440 240"
                preserveAspectRatio="none"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient
                    id="emeraldFlapGrad"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="0%" stopColor="#10201c" />
                    <stop offset="65%" stopColor="#142722" />
                    <stop offset="100%" stopColor="#1b332d" />
                  </linearGradient>
                </defs>
                <path
                  d="M0 0 L1440 0 L1440 60 Q720 390 0 60 Z"
                  fill="url(#emeraldFlapGrad)"
                />
                <path
                  d="M0 48 Q720 376 1440 48"
                  stroke="#b8995e"
                  strokeWidth="1.2"
                  strokeOpacity="0.48"
                />
                <path
                  d="M0 60 Q720 390 1440 60"
                  stroke="#b8995e"
                  strokeWidth="3.2"
                />
              </svg>

              <div className="envelope-flap__inner">
                <div className="cover__top-controls">
                  {renderLanguageSwitch("cover")}
                </div>
                <p className="envelope-flap__kicker">
                  {t.cover.invitationLine}
                </p>
              </div>

              <button
                type="button"
                className="wax-seal-btn"
                onClick={handleOpenInvitation}
                aria-label={t.cover.openBtn}
                title={t.cover.openBtn}
              >
                <span className="wax-seal-btn__disc">
                  <WaxSealEmblem monogram="K&N" />
                </span>
              </button>
            </div>

            <CornerFlower position="top-left" label={t.cover.cornerLabel} />
            {/* <CornerFlower position="top-right" label={t.cover.cornerLabel} />
            <CornerFlower position="bottom-left" label={t.cover.cornerLabel} /> */}
            <CornerFlower position="bottom-right" label={t.cover.cornerLabel} />

            <div className="cover__center">
              <h1 className="cover__names">
                <span>{t.coupleNames.first}</span>
                <em className="cover__amp">{t.coupleNames.amp}</em>
                <span>{t.coupleNames.second}</span>
              </h1>

              {t.coupleNames.sub && (
                <p className="cover__names-sub">{t.coupleNames.sub}</p>
              )}

              <div className="cover__meta">
                <span className="cover__date">{t.dateShort}</span>
                <span className="cover__dot" aria-hidden="true" />
                <span className="cover__venue">{t.cover.venueLine}</span>
              </div>

              <div className="cover__actions">
                <button
                  type="button"
                  className="seal-btn"
                  onClick={handleOpenInvitation}
                >
                  <span className="seal-btn__label">{t.cover.openBtn}</span>
                  <ArrowUpRight size={17} aria-hidden="true" />
                </button>
                <p className="cover__hint">{t.cover.openHint}</p>
              </div>
            </div>
          </section>
        </div>
      ) : (
        <div className="opened-stage">
          <div className="starfield" aria-hidden="true">
            {AMBIENT_STARS.map((star, idx) => (
              <span
                key={`opened-star-${idx}`}
                className="twinkle-star"
                style={{
                  top: star.top,
                  left: star.left,
                  width: `${star.size}px`,
                  height: `${star.size}px`,
                  animationDelay: star.delay,
                }}
              />
            ))}
            {SHOOTING_STARS.map((meteor, idx) => (
              <span
                key={`opened-meteor-${idx}`}
                className="shooting-star"
                style={{
                  top: meteor.top,
                  left: meteor.left,
                  animationDelay: meteor.delay,
                  animationDuration: meteor.duration,
                }}
              />
            ))}
          </div>

          <div className="invitation-sheet">
            <header className="topbar">
              <div className="topbar__left">
                <button
                  type="button"
                  className="topbar__back"
                  onClick={handleBackToCover}
                >
                  <ArrowLeft size={16} aria-hidden="true" />
                  <span>{t.topbar.backToCover}</span>
                </button>
              </div>

              <a className="topbar__brand" href="#main-hero">
                {t.monogram}
              </a>

              <div className="topbar__right">
                {renderLanguageSwitch("topbar")}
              </div>
            </header>

            <main>
              {/* SEMICIRCLE DOME + ARCHED PHOTO HERO WITH SUBTLE CURSOR-REACTIVE FLORALS */}
              <section
                ref={heroRef}
                id="main-hero"
                className="opened-hero"
                onPointerMove={handlePointerMove(heroRef, rafHeroRef, "menu")}
                onPointerLeave={handlePointerLeave(heroRef, rafHeroRef, "menu")}
              >
                <div className="opened-hero__dome" aria-hidden="true">
                  <svg
                    className="opened-hero__dome-svg"
                    viewBox="0 0 1440 460"
                    preserveAspectRatio="none"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M0 0 L1440 0 L1440 45 C1240 315, 995 448, 720 448 C445 448, 200 315, 0 45 Z"
                      fill="#1b332d"
                    />
                    <path
                      d="M0 45 C200 315, 445 448, 720 448 C995 448, 1240 315, 1440 45"
                      stroke="#b8995e"
                      strokeWidth="2.5"
                    />
                  </svg>
                </div>

                <div className="opened-hero__content">
                  <h1
                    ref={heroHeadingRef}
                    tabIndex={-1}
                    className="opened-hero__header"
                  >
                    <div className="opened-hero__person-col">
                      <span className="opened-hero__role">
                        {t.hero.groomRole}
                      </span>
                      <strong className="opened-hero__person">
                        {t.hero.groomName}
                      </strong>
                    </div>

                    <div className="opened-hero__crest-col">
                      <DoubleHappinessCrest />
                    </div>

                    <div className="opened-hero__person-col">
                      <span className="opened-hero__role">
                        {t.hero.brideRole}
                      </span>
                      <strong className="opened-hero__person">
                        {t.hero.brideName}
                      </strong>
                    </div>
                  </h1>

                  <div
                    className="opened-hero__arch-stage"
                    data-ring-milestone="hero"
                  >
                    <MenuFlowerSprig side="left" />

                    <MenuFlowerSprig side="right" />

                    <div className="opened-hero__arch-box">
                      <div
                        className="opened-hero__arc-caption"
                        aria-hidden="true"
                      >
                        <svg
                          className="opened-hero__arc-svg"
                          viewBox="0 0 380 165"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            id="heroArcTextPath"
                            d="M 48 162 A 142 142 0 0 1 332 162"
                            fill="none"
                          />
                          <path
                            d="M36 122 L38.5 128 L44.5 130.5 L38.5 133 L36 139 L33.5 133 L27.5 130.5 L33.5 128 Z"
                            fill="#b8995e"
                          />
                          <path
                            d="M344 122 L346.5 128 L352.5 130.5 L346.5 133 L344 139 L341.5 133 L335.5 130.5 L341.5 128 Z"
                            fill="#b8995e"
                          />
                          <text className="opened-hero__arc-text">
                            <textPath
                              href="#heroArcTextPath"
                              startOffset="50%"
                              textAnchor="middle"
                            >
                              {t.hero.arcText}
                            </textPath>
                          </text>
                        </svg>
                      </div>

                      <figure className="opened-hero__arch-frame">
                        <img src={mainImg} alt="main-img" />
                      </figure>
                    </div>
                  </div>

                  <div className="opened-hero__footer">
                    <p className="opened-hero__date">{t.dateShort}</p>
                    <p className="opened-hero__subline">{t.hero.subline}</p>
                    <button
                      type="button"
                      className="hero-cta-btn"
                      onClick={() => scrollToSection("rsvp")}
                    >
                      <span>{t.hero.rsvpCta}</span>
                      <ArrowDown size={16} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </section>

              {/* STORY */}
              <section className="story section" id="story">
                <div className="container container--narrow">
                  <div className="golden-line-container">
                    <img
                      className="flower3"
                      src={flower3Png}
                      alt="flower3Png"
                      loading="lazy"
                    />
                  </div>

                  <h2 className="section-heading" data-ring-milestone="story">
                    {t.story.titleLine1}
                    <br />
                    <em>{t.story.titleItalic}</em>
                  </h2>
                  <p className="story__body">{t.story.body}</p>
                  <div className="story__signature">
                    <span>{t.story.signaturePrefix}</span>
                    <strong>{t.story.signatureNames}</strong>
                  </div>
                </div>

                <div className="golden-line-container">
                  <img
                    className="golden-line2"
                    src={goldline2Png}
                    alt="goldline2Png"
                    loading="lazy"
                  />
                </div>


              </section>


              <div className="container morning-timeline" data-ring-milestone="morning">
                <img
                  className="morning-timeline__flower"
                  src={flower10Png}
                  alt="flw10"
                  aria-hidden="true"
                  loading="lazy"
                />
                <div className="morning-timeline__intro">
                  <h3 className="morning-timeline__heading">
                    {t.details.morningTimeline.title}
                  </h3>
                  <p className="morning-timeline__subtitle">
                    {t.dateShort} · {t.details.morningTimeline.subtitle}
                  </p>
                </div>

                <ol className="morning-timeline__list">
                  {t.details.morningTimeline.steps.map((step) => (
                    <li className="morning-timeline__item" key={step.id}>
                      <time className="morning-timeline__time">
                        {step.time}
                      </time>
                      <div className="morning-timeline__content">
                        <h4 className="morning-timeline__event">
                          {step.title}
                        </h4>
                        {step.detail && (
                          step.id === "gather" ?

                            <a
                              className="morning-timeline__detail__hover"
                              href="https://www.google.com/maps/place/85+%C4%90%C6%B0%E1%BB%9Dng+S%E1%BB%91+8,+Ph%C3%BA+L%C3%A2m,+H%E1%BB%93+Ch%C3%AD+Minh,+Vi%E1%BB%87t+Nam/@10.7534962,106.6237252,17z/data=!3m1!4b1!4m6!3m5!1s0x31752c2a4adfb597:0xd46df0c879115677!8m2!3d10.7534909!4d106.6263001!16s%2Fg%2F11j8gyhn8m?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D"
                              target="_blank"
                              rel="noreferrer"
                            >
                              <span>{step.detail}</span>
                              <ArrowUpRight size={15} aria-hidden="true" />
                            </a>
                            : <p className="morning-timeline__detail">
                              {step.detail}
                            </p>
                        )}
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="golden-line-container">
                <img
                  className="golden-line2"
                  src={goldline2Png}
                  alt="goldline2Png"
                  loading="lazy"
                />
              </div>


              {/* DETAILS: WEDDING TIME + MINI CALENDAR + VENUE */}
              <section className="details section" id="details">
                <div className="golden-line-container ">
                  <img
                    className="golden-line"
                    src={goldLinePng}
                    alt="goldLinePng"
                    loading="lazy"
                  />
                </div>

                <div className="container details__layout">
                  {/* Editorial Time & Calendar Column (matching reference screenshot) */}
                  <div className="schedule-card">
                    <h2 className="schedule-card__heading">
                      {t.details.scheduleHeading}
                    </h2>
                    <p className="schedule-card__time">{t.details.timeMain}</p>

                    <div className="schedule-date-row">
                      <span className="schedule-date-row__side">
                        {t.details.weekday}
                      </span>
                      <span
                        className="schedule-date-row__divider"
                        aria-hidden="true"
                      />
                      <strong className="schedule-date-row__day">
                        {t.details.day}
                      </strong>
                      <span
                        className="schedule-date-row__divider"
                        aria-hidden="true"
                      />
                      <span className="schedule-date-row__side">
                        {t.details.month}
                      </span>
                    </div>

                    <p className="schedule-card__year">{t.details.year}</p>
                    <p className="schedule-card__lunar">
                      {t.details.lunarNote}
                    </p>

                    <div className="schedule-card__ceremony">
                      <span>{t.details.ceremonyLabel}</span>
                      <strong>{t.details.timeMain}</strong>
                    </div>

                    <div className="mini-calendar">
                      <div className="mini-calendar__header">
                        {t.details.calendarTitle}
                      </div>
                      <div className="mini-calendar__weekdays">
                        {t.details.weekdays.map((wd) => (
                          <span key={wd}>{wd}</span>
                        ))}
                      </div>
                      <div className="mini-calendar__grid">
                        {JAN_2027_CELLS.map((dayNum, index) => {
                          if (!dayNum) {
                            return (
                              <span
                                key={`empty-${index}`}
                                className="mini-calendar__cell is-empty"
                                aria-hidden="true"
                              />
                            );
                          }
                          const isWeddingDay = dayNum === 23;
                          return (
                            <span
                              key={dayNum}
                              data-ring-milestone={
                                isWeddingDay ? "day23" : undefined
                              }
                              className={`mini-calendar__cell ${isWeddingDay ? "is-wedding-day" : ""
                                }`}
                              aria-current={isWeddingDay ? "date" : undefined}
                            >
                              {isWeddingDay && (
                                <svg
                                  className="mini-calendar__heart"
                                  viewBox="0 0 36 34"
                                  fill="none"
                                  xmlns="http://www.w3.org/2000/svg"
                                  aria-hidden="true"
                                >
                                  <path
                                    d="M18 31.5 C18 31.5 3.5 21.8 3.5 11.4 C3.5 6.4 7.4 2.5 12.2 2.5 C15.1 2.5 17.1 4.1 18 5.8 C18.9 4.1 20.9 2.5 23.8 2.5 C28.6 2.5 32.5 6.4 32.5 11.4 C32.5 21.8 18 31.5 18 31.5 Z"
                                    fill="#1b332d"
                                  />
                                </svg>
                              )}
                              <span className="mini-calendar__num">
                                {dayNum}
                              </span>
                            </span>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Venue & Photo Column */}
                  <div className="venue-card">
                    <div className="venue-card__media">
                      <img src={daihyImg} alt={t.details.photoAlt} />
                    </div>

                    <div className="venue-card__body">
                      <h3 className="venue-card__heading">
                        {t.details.venueHeading}
                      </h3>

                      <div className="detail-item">
                        <div className="detail-item__icon">
                          <Clock3 size={20} aria-hidden="true" />
                        </div>
                        <div>
                          <span className="detail-item__label">
                            {t.details.ceremonyLabel}
                          </span>
                          <strong className="detail-item__value">
                            {t.details.weekday}, {t.dateShort}
                          </strong>
                          <span className="detail-item__sub">
                            {t.details.welcomeNote}
                          </span>
                        </div>
                      </div>

                      <div className="detail-item">
                        <div className="detail-item__icon">
                          <MapPin size={20} aria-hidden="true" />
                        </div>
                        <div>
                          <span className="detail-item__label">
                            {t.details.venueLabel}
                          </span>
                          <strong className="detail-item__value">
                            {t.details.venueValue}
                          </strong>
                          <span className="detail-item__sub">
                            {t.details.venueSub}
                          </span>
                        </div>
                      </div>

                      <a
                        className="map-link"
                        href="https://www.google.com/maps/place/Trung+T%C3%A2m+H%E1%BB%99i+Ngh%E1%BB%8B+Y%E1%BA%BFn+Ti%E1%BB%87c+%C4%90%E1%BA%A1i+H%E1%BB%B7+Palace/@10.7393284,106.624147,17z/data=!3m1!4b1!4m6!3m5!1s0x31752dd75f2ff31b:0xcc8f2625834b083c!8m2!3d10.7393284!4d106.624147!16s%2Fg%2F1wzs_w9y?entry=ttu&g_ep=EgoyMDI2MTIxNC4wIKXMDSoASAFQAw%3D%3D"
                        target="_blank"
                        rel="noreferrer"
                      >
                        <span>{t.details.mapBtn}</span>
                        <ArrowUpRight size={15} aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>


              </section>


              {/* COUNTDOWN */}
              <section className="countdown section" id="countdown">
                <div className="container">
                  <h2
                    className="section-heading section-heading--light"
                    data-ring-milestone="countdown"
                  >
                    {t.countdown.titleLine1}
                    <br />
                    <em>{t.countdown.titleItalic}</em>
                  </h2>
                  <div className="timer">
                    {["days", "hours", "minutes", "seconds"].map((unit) => (
                      <div className="timer__unit" key={unit}>
                        <strong>
                          {String(timeLeft[unit] ?? 0).padStart(2, "0")}
                        </strong>
                        <span>{t.countdown.units[unit]}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* GALLERY */}
              <section className="gallery section" id="gallery">
                <div className="container">
                  <h2 className="section-heading" data-ring-milestone="gallery">
                    <img
                      className="leaf"
                      src={leafPng}
                      alt="leafPng"
                      loading="lazy"
                    />
                    {t.gallery.titleLine1} <em>{t.gallery.titleItalic}</em>
                  </h2>

                  <div
                    className="gallery-carousel"
                    role="region"
                    aria-roledescription="carousel"
                    aria-label={t.gallery.carouselLabel}
                    tabIndex={0}
                    onMouseEnter={() => setCarouselPaused(true)}
                    onMouseLeave={() => setCarouselPaused(false)}
                    onFocus={() => setCarouselPaused(true)}
                    onBlur={(e) => {
                      if (!e.currentTarget.contains(e.relatedTarget)) {
                        setCarouselPaused(false);
                      }
                    }}
                    onKeyDown={handleCarouselKeyDown}
                    onPointerDown={handleCarouselPointerDown}
                    onPointerUp={handleCarouselPointerUp}
                  >
                    <button
                      type="button"
                      className="carousel-nav carousel-nav--prev"
                      onClick={showPrevPhoto}
                      aria-label={t.gallery.prevLabel}
                    >
                      <ChevronLeft size={20} aria-hidden="true" />
                    </button>

                    <div className="carousel-viewport">
                      {PHOTOS.map((src, idx) => {
                        const offset = getCircularOffset(
                          idx,
                          activePhoto,
                          totalPhotos,
                        );
                        let slotClass = "is-hidden-right";
                        if (offset === 0) slotClass = "is-center";
                        else if (offset === -1) slotClass = "is-prev";
                        else if (offset === 1) slotClass = "is-next";
                        else if (offset < -1) slotClass = "is-hidden-left";

                        const isVisible = Math.abs(offset) <= 1;
                        const altText =
                          t.gallery.alts[idx] ||
                          `${t.gallery.photoAltFallback} ${idx + 1}`;

                        return (
                          <figure
                            key={`slide-${idx}`}
                            className={`carousel-slide ${slotClass}`}
                            aria-hidden={!isVisible}
                            onClick={
                              offset === -1
                                ? showPrevPhoto
                                : offset === 1
                                  ? showNextPhoto
                                  : undefined
                            }
                          >
                            <img
                              src={src}
                              alt={altText}
                              loading={Math.abs(offset) <= 2 ? "eager" : "lazy"}
                            />
                          </figure>
                        );
                      })}
                    </div>

                    <button
                      type="button"
                      className="carousel-nav carousel-nav--next"
                      onClick={showNextPhoto}
                      aria-label={t.gallery.nextLabel}
                    >
                      <ChevronRight size={20} aria-hidden="true" />
                    </button>
                  </div>

                  <div className="carousel-controls">
                    <div
                      className="carousel-dots"
                      role="tablist"
                      aria-label={t.gallery.carouselLabel}
                    >
                      {PHOTOS.map((_, idx) => (
                        <button
                          key={`dot-${idx}`}
                          type="button"
                          role="tab"
                          aria-selected={idx === activePhoto}
                          aria-label={`${t.gallery.photoAltFallback} ${idx + 1}`}
                          className={`carousel-dot ${idx === activePhoto ? "is-active" : ""
                            }`}
                          onClick={() => setActivePhoto(idx)}
                        />
                      ))}
                    </div>
                    {/* <span className="carousel-counter" aria-live="polite">
                      {String(activePhoto + 1).padStart(2, "0")} /{" "}
                      {String(totalPhotos).padStart(2, "0")}
                    </span> */}
                  </div>

                  <p className="gallery__caption">
                    <Camera size={16} aria-hidden="true" />
                    <span>{t.gallery.caption}</span>
                  </p>
                </div>
              </section>

              {/* RSVP */}
              <section className="rsvp section" id="rsvp">
                <div className="container container--narrow">
                  <h2 className="section-heading" data-ring-milestone="rsvp">
                    {t.rsvp.titleLine1}
                    <br />
                    <em>{t.rsvp.titleItalic}</em>
                  </h2>
                  <p className="rsvp__note">{t.rsvp.note}</p>

                  {sent ? (
                    <div
                      className="rsvp-success"
                      role="status"
                      aria-live="polite"
                    >
                      <CheckCircle2 size={36} aria-hidden="true" />
                      <h3>{t.rsvp.successTitle}</h3>
                      <p>
                        {form.attendance === "yes"
                          ? t.rsvp.successDesc
                          : t.rsvp.successDeclinedDesc}
                      </p>
                      <button
                        type="button"
                        className="outline-btn"
                        onClick={() => setSent(false)}
                      >
                        {t.rsvp.editBtn}
                      </button>
                    </div>
                  ) : (
                    <form className="rsvp-form" onSubmit={handleSubmit}>
                      <div className="form-field">
                        <label htmlFor="rsvp-name">{t.rsvp.nameLabel}</label>
                        <input
                          id="rsvp-name"
                          type="text"
                          required
                          value={form.name}
                          onChange={(e) =>
                            setForm({ ...form, name: e.target.value })
                          }
                          placeholder={t.rsvp.namePlaceholder}
                        />
                      </div>

                      <div className="form-row">
                        <div className="form-field">
                          <label htmlFor="rsvp-attendance">
                            {t.rsvp.attendanceLabel}
                          </label>
                          <select
                            id="rsvp-attendance"
                            value={form.attendance}
                            onChange={(e) =>
                              setForm({ ...form, attendance: e.target.value })
                            }
                          >
                            <option value="yes">{t.rsvp.attendanceYes}</option>
                            <option value="no">{t.rsvp.attendanceNo}</option>
                          </select>
                        </div>

                        {form.attendance === "yes" && (
                          <div className="form-field">
                            <label htmlFor="rsvp-guests">
                              {t.rsvp.guestsLabel}
                            </label>
                            <select
                              id="rsvp-guests"
                              value={form.guests}
                              onChange={(e) =>
                                setForm({ ...form, guests: e.target.value })
                              }
                            >
                              {["1", "2", "3", "4"].map((count) => (
                                <option key={count} value={count}>
                                  {count} {t.rsvp.guestCountUnit}
                                </option>
                              ))}
                            </select>
                          </div>
                        )}
                      </div>

                      <div className="form-field">
                        <label htmlFor="rsvp-message">
                          {t.rsvp.messageLabel}
                        </label>
                        <textarea
                          id="rsvp-message"
                          rows="3"
                          value={form.message}
                          onChange={(e) =>
                            setForm({ ...form, message: e.target.value })
                          }
                          placeholder={t.rsvp.messagePlaceholder}
                        />
                      </div>

                      {submitError && (
                        <p className="form-error" role="alert">
                          {submitError}
                        </p>
                      )}

                      <button
                        className="submit-btn"
                        type="submit"
                        disabled={submitting}
                      >
                        <span>
                          {submitting ? t.rsvp.submittingBtn : t.rsvp.submitBtn}
                        </span>
                        <Send size={16} aria-hidden="true" />
                      </button>
                    </form>
                  )}
                </div>
              </section>
            </main>

            <footer className="footer">
              <div className="footer__names" data-ring-milestone="footer">
                {t.coupleNames.first} <em>{t.coupleNames.amp}</em>{" "}
                {t.coupleNames.second}
              </div>
              <p className="footer__note">{t.footer.note}</p>
              <span className="footer__date">{t.dateShort}</span>

              <div className="golden-line-container">
                <img
                  className="flower4"
                  onClick={() =>
                    window.scrollTo({ top: 0, behavior: "smooth" })
                  }
                  src={flower4Png}
                  alt="flower4Png"
                  loading="lazy"
                />
              </div>
            </footer>
          </div>
          <ScrollRing active={isOpened} />
        </div>
      )}

      <button
        type="button"
        className={`music-fab ${isPlaying ? "is-playing" : ""}`}
        onClick={toggleMusic}
        aria-label={isPlaying ? t.topbar.musicOn : t.topbar.musicOff}
        title={isPlaying ? t.topbar.musicOn : t.topbar.musicOff}
      >
        {isPlaying ? (
          <Music2 size={18} aria-hidden="true" />
        ) : (
          <VolumeX size={18} aria-hidden="true" />
        )}
      </button>
    </div>
  );
}

export default App;
