import './Hero.css';

const Hero = () => {
  return (
    <div className="hero">
      <div className="title">
        <h1>Brewed <br />
            <span className='highlight'>Beyond<br /></span>
            Ordinary</h1>
      </div>
      <div className="content">
        <p>Where each cup is a journey through origin, craft, <br />and the rare alchemy of perfect extraction.</p>
      </div>
      <div className="btns">
        <button>EXPLORE MENU</button>
        <button>OUR STORY</button>
        
      </div>
    </div>
  )
}

export default Hero