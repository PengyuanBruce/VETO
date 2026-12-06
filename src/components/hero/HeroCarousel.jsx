import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { heroSlides } from '../../data/company.js';
import { asset } from '../../lib/asset.js';

const HOLD_MS = 6500;

export default function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const timer = useRef(null);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const handler = (event) => setReduced(event.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  const go = useCallback((next) => {
    setIndex((current) => {
      const total = heroSlides.length;
      return ((next % total) + total) % total;
    });
  }, []);

  useEffect(() => {
    if (paused || reduced) return undefined;
    timer.current = window.setTimeout(() => go(index + 1), HOLD_MS);
    return () => window.clearTimeout(timer.current);
  }, [index, paused, reduced, go]);

  const slide = heroSlides[index];

  return (
    <section
      className="hero"
      data-component="hero-carousel"
      aria-roledescription="carousel"
      aria-label="VETO company highlights"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="hero__stage">
        {heroSlides.map((item, i) =>
          item.image ? (
            <div
              key={item.id}
              className={`hero__media-layer ${item.plates ? 'hero__media-layer--plated' : ''} ${i === index ? 'is-active' : ''}`}
              aria-hidden="true"
            >
              <div className="hero__media">
                <img
                  src={asset(item.image)}
                  alt=""
                  loading={i === 0 ? 'eager' : 'lazy'}
                  fetchpriority={i === 0 ? 'high' : undefined}
                />
              </div>
              <div className="hero__scrim" />
            </div>
          ) : (
            <div
              key={item.id}
              className={`hero__media-layer hero__media-layer--plain ${i === index ? 'is-active' : ''}`}
              aria-hidden="true"
            />
          )
        )}

        <div className="container hero__content-wrap">
          <div className="hero__inner" key={slide.id}>
            <div className="hero__content">
              <p className="hero__eyebrow label-caps">{slide.eyebrow}</p>
              <h1 className="hero__title">{slide.title}</h1>
              <p className="hero__sub">{slide.copy}</p>
              <div className="hero__actions">
                <Link className="btn btn--primary" to={slide.primary.to}>
                  {slide.primary.label}
                  <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
                </Link>
                {slide.secondary.href ? (
                  <a
                    className="btn btn--outline-dark"
                    href={slide.secondary.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {slide.secondary.label}
                    <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
                  </a>
                ) : (
                  <Link className="btn btn--outline-dark" to={slide.secondary.to}>
                    {slide.secondary.label}
                  </Link>
                )}
              </div>
            </div>

            {slide.plates ? (
              <div className="hero__plates">
                {slide.plates.map((plate) => (
                  <div key={plate.src} className="hero__plate">
                    <img src={asset(plate.src)} alt={plate.alt} loading="eager" decoding="sync" />
                  </div>
                ))}
              </div>
            ) : null}
          </div>
        </div>

        <div className="container">
          <div className="hero__foot">
            <div className="hero__dots" role="tablist" aria-label="Slides">
              {heroSlides.map((item, i) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  aria-label={`Slide ${i + 1}: ${item.eyebrow}`}
                  className={`hero__dot ${i === index ? 'is-active' : ''}`}
                  onClick={() => go(i)}
                >
                  0{i + 1}
                </button>
              ))}
            </div>
            <span className="hero__counter data-sm" aria-live="polite">
              0{index + 1} / 0{heroSlides.length}
            </span>
            <div className="hero__arrows">
              <button
                type="button"
                className="hero__arrow"
                aria-label="Previous slide"
                onClick={() => go(index - 1)}
              >
                <ArrowLeft size={16} strokeWidth={1.5} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="hero__arrow"
                aria-label="Next slide"
                onClick={() => go(index + 1)}
              >
                <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <div
          key={`${index}-${paused}-${reduced}`}
          className={`hero__progress ${paused || reduced ? '' : 'is-running'}`}
          aria-hidden="true"
        />
      </div>
    </section>
  );
}




