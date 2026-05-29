import Cards from './Card.jsx'
import './Testimonials.css'
const Testimonials = () => {
  return (
    <div className='Review'>
      <div className="header">
        <p>Guest Voices</p>
      </div>
      <div className="title">
        <h1>What They Say</h1>
      </div>
      <div className="cards">
        <Cards />
      </div>
    </div>
  )
}

export default Testimonials
