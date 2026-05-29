import './About.css'
import Cup from './obscura-coffee-cup-transparent.svg'
const About = () => {

  return (
    <div className="about">
      <div className="left-content">
        <div className='top'>
          <p>Our Philosophy</p>
        </div>
        <div className="title">
            <h1>Coffee as an<br />
            <span className='color'>Art Form</span></h1>
        </div>
        <div className="content">
            <p>At OBSCURA, we believe that exceptional coffee begins long before it reaches your cup. It starts in the volcanic soils of Ethiopia, the cloud forests of Colombia, and the ancient highlands of Yemen — places where coffee is not just grown, but revered.<br></br>
            <br/>Our master roasters work in obsessive detail, chasing that precise moment — the alchemical point where raw green beans transform into something transcendent. Every batch, every cup, every sip is a meditation on craft.</p>
        </div>
        <div className="stats">
            <p><span className='number'>12 </span><br/> <span className='text'>Origin Countries</span></p>
            <p><span className='number'>40k+ </span><br/> <span className='text'>cups monthly</span></p>
            <p><span className='number'>6</span><br/> <span className='text'>Award won</span></p>
            
        </div>
      </div>
      <div className="right-content">
        <img src={Cup} alt="Obscura Coffee Cup" className="cup-img" />
      </div>
    </div>
  )
}

export default About
