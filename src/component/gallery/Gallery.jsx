import { useState, useEffect, useRef } from 'react'
import './Gallery.css'
import img2 from './Images/2.jpg';
import img3 from './Images/3.jpg';
import img4 from './Images/4.jpg';


const slides = [
  {
    img: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=1200&q=80',
    tag: 'Café culture',
    title: 'Golden Hour Espresso',
    sub: 'Sunlit corner table, morning ritual',
  },
  {
    img: img2,
    tag: 'Latte art',
    title: 'Poured with Patience',
    sub: 'Rosette in a ceramic cup',
  },
  {
    img: img3,
    tag: 'Ambience',
    title: 'Warm & Worn',
    sub: 'Brick walls, soft jazz, slow afternoons',
  },
  {
    img: img4,
    tag: 'Barista',
    title: 'The Craft',
    sub: 'Steam pressure, 93 °C, thirty seconds',
  },
]

const Gallery = () => {
  const [current, setCurrent] = useState(0)
  const [playing, setPlaying] = useState(true)
  const timerRef = useRef(null)

  const goTo = (n) => setCurrent((n + slides.length) % slides.length)

  const startTimer = () => {
    timerRef.current = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length)
    }, 4000)
  }

  const stopTimer = () => clearInterval(timerRef.current)

  useEffect(() => {
    if (playing) startTimer()
    else stopTimer()
    return () => stopTimer()
  }, [playing])

  const handlePrev = () => { stopTimer(); goTo(current - 1); if (playing) startTimer() }
  const handleNext = () => { stopTimer(); goTo(current + 1); if (playing) startTimer() }
  const togglePlay = () => setPlaying((prev) => !prev)
  const pad = (n) => String(n).padStart(2, '0')

  return (
    <div className="gallery-root">
      <div className="title">
        <p>The atmosphere</p>
        <h1>Visual Journey</h1>
      </div>

      <div className="gallery-wrap">
        <div
          className="slides-track"
          style={{ transform: `translateX(-${current * 100}%)` }}
        >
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
          <button className="nav-btn" onClick={handlePrev}>‹</button>
          <button className="nav-btn" onClick={togglePlay}>
            {playing ? '⏸' : '▶'}
          </button>
          <button className="nav-btn" onClick={handleNext}>›</button>
        </div>
      </div>

      <div className="thumbnails">
        {slides.map((slide, i) => (
          <div
            key={i}
            className={`thumb ${i === current ? 'active' : ''}`}
            onClick={() => goTo(i)}
            role="button"
            aria-label={slide.title}
          >
            <div
              className="thumb-bg"
              style={{ backgroundImage: `url('${slide.img}')` }}
            />
          </div>
        ))}
      </div>
    </div>
  )
}

export default Gallery