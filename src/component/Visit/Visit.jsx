import './Visit.css'

const Visit = () => {
  return (
    <div className='visit'>
      <div className="left-container">

        <div className="head">
          <p>Find us</p>
        </div>

        <div className="title">
          <h1>Come Experience <span className='color'>Obscura</span></h1>
        </div>

        <div className="content">

          <div className="info-row">
            <div className="info-icon">📍</div>
            <div className="info-body">
              <p className="info-label">Location</p>
              <p className="info-text">14 Artisan Quarter, Gurugram, Haryana 122001</p>
            </div>
          </div>

          <div className="info-row">
            <div className="info-icon">🕐</div>
            <div className="info-body">
              <p className="info-label">Hours</p>
              <p className="info-text">Mon–Fri 7:00 AM – 9:00 PM<br />Sat–Sun 8:00 AM – 10:00 PM</p>
            </div>
          </div>

          <div className="info-row last">
            <div className="info-icon">📞</div>
            <div className="info-body">
              <p className="info-label">Reservations</p>
              <p className="info-text">+91 98765 43210</p>
            </div>
          </div>

        </div>
      </div>

      <div className="right-container">
        <div className="map-wrapper">
          <iframe
            title="Obscura Coffee Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3507.8!2d77.0266!3d28.4595!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d18e23f3b3a1b%3A0x3a5e2f1e3e5e2f1e!2sGurugram%2C%20Haryana!5e0!3m2!1sen!2sin!4v1680000000000!5m2!1sen!2sin"
            width="100%"
            height="100%"
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </div>
  )
}

export default Visit