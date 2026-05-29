import './Footer.css'

const Footer = () => {
  return (
    <footer>
      <div className="footer-grid">
        <div className="footer-brand">
          <span className="footer-logo">OBSCURA</span>
          <p className="footer-tagline">Where the art of coffee meets the science of perfection. Every cup a story, every sip a moment.</p>
          <div className="newsletter">
            <input type="email" placeholder="Your email address" />
            <button>Subscribe</button>
          </div>
        </div>

        <div>
          <span className="footer-col-title">Menu</span>
          <ul className="footer-links">
            <li><a href="#">Espresso Series</a></li>
            <li><a href="#">Latte Collection</a></li>
            <li><a href="#">Cold Brew Reserve</a></li>
            <li><a href="#">Seasonal Specials</a></li>
            <li><a href="#">Pastry & Desserts</a></li>
          </ul>
        </div>

        <div>
          <span className="footer-col-title">Experience</span>
          <ul className="footer-links">
            <li><a href="#">Private Events</a></li>
            <li><a href="#">Brewing Classes</a></li>
            <li><a href="#">Bean Subscriptions</a></li>
            <li><a href="#">Gift Cards</a></li>
            <li><a href="#">Careers</a></li>
          </ul>
        </div>

        <div>
          <span className="footer-col-title">Connect</span>
          <ul className="footer-links">
            <li><a href="#">Instagram</a></li>
            <li><a href="#">Twitter / X</a></li>
            <li><a href="#">Facebook</a></li>
            <li><a href="#">TikTok</a></li>
            <li><a href="#">Press & Media</a></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p className="footer-copy">© 2026 OBSCURA Coffee Co. All rights reserved.</p>
        <div className="social-links">
          <a className="social-link" href="#">IG</a>
          <a className="social-link" href="#">TW</a>
          <a className="social-link" href="#">FB</a>
          <a className="social-link" href="#">YT</a>
        </div>
      </div>
    </footer>
  )
}

export default Footer