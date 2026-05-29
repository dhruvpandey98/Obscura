import { useState, useEffect, useRef } from 'react'
import './Gallery.css'

const slides = [
  {
    img: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=1200&q=80',
    tag: 'Café culture',
    title: 'Golden Hour Espresso',
    sub: 'Sunlit corner table, morning ritual',
  },
  {
    img: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=1200&q=80',
    tag: 'Latte art',
    title: 'Poured with Patience',
    sub: 'Rosette in a ceramic cup',
  },
  {
    img: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=1200&q=80',
    tag: 'Ambience',
    title: 'Warm & Worn',
    sub: 'Brick walls, soft jazz, slow afternoons',
  },
  {
    img: 'https://images.unsplash.com/photo-1525610553991-2bede1a236e2?w=1200&q=80',
    tag: 'Barista',
    title: 'The Craft',
    sub: 'Steam pressure, 93 °C, thirty seconds',
  },
  {
    img: 'https://images.unsplash.com/photo-1507914997125-4cb30e498847?w=1200&q=80',
    tag: 'Roastery',
    title: 'Beans & Origins',
    sub: 'Single-origin, small-batch roasted',
  },
]

const Gallery = () => {
  const [current, setCurrent] = useState(0)
  const [playing, setPlaying] = useState(true)
  const timerRef = useRef(null)

  const goTo = (n) => {
    setCurrent((n + slides.length) % slides.length)
  }

  const startTimer = () => {
    timerRef.current = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length)
    }, 4000)
  }

  const stopTimer = () => {
    clearInterval(timerRef.current)
  }

  useEffect(() => {
    if (playing) startTimer()
    else stopTimer()
    return () => stopTimer()
  }, [playing])

  const handlePrev = () => {
    stopTimer()
    goTo(current - 1)
    if (playing) startTimer()
  }

  const handleNext = () => {
    stopTimer()
    goTo(current + 1)
    if (playing) startTimer()
  }

  const togglePlay = () => {
    setPlaying((prev) => !prev)
  }

  const pad = (n) => String(n).padStart(2, '0')

  return (
    <div className="gallery-root">
      <div className="title">
        <p>The atmosphere</p>
        <h1>Visual Journey</h1>
      </div>

      <div className="gallery-wrap">
        <div className="slides-track">
          {slides.map((slide, i) => (
            <div key={i} className={`slide ${i === current ? 'active' : ''}`}>
              <div
                className="slide-bg"
                style={{ backgroundImage: `url('${slide.img}')` }}
              />
              <div className="slide-overlay" />
              <div className="slide-content">
                <div className="slide-tag">{slide.tag}</div>
                <h3 className="slide-title">{slide.title}</h3>
                <p className="slide-sub">{slide.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="gallery-nav">
        <div className="left-nav">
          <div className="dots">
            {slides.map((_, i) => (
              <button
                key={i}
                className={`dot ${i === current ? 'active' : ''}`}
                onClick={() => goTo(i)}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
          <span className="slide-counter">
            {pad(current + 1)} / {pad(slides.length)}
          </span>
        </div>
        <div className="nav-btns">
          <button className="nav-btn" onClick={handlePrev}>Prev</button>
          <button className="nav-btn" onClick={togglePlay}>
            {playing ? 'Pause' : 'Play'}
          </button>
          <button className="nav-btn" onClick={handleNext}>Next</button>
        </div>
      </div>

      <div className="thumbnails">
        {slides.map((slide, i) => (
          <div
            key={i}
            className={`thumb ${i === current ? 'active' : ''}`}
            style={{ backgroundImage: `url('${slide.img}')` }}
            onClick={() => goTo(i)}
            role="button"
            aria-label={slide.title}
          />
        ))}
      </div>
    </div>
  )
}

export default Gallery