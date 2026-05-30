import { useState } from 'react'
import Grid from './Grids.jsx'
import './Menu.css'

const Menu = ({ menuItems }) => {
  const [active, setActive] = useState('All')

  const categories = ['All', ...new Set(menuItems.map(i => i.category))]

  const filtered = active === 'All'
    ? menuItems
    : menuItems.filter(i => i.category === active)

  return (
    <div className='Menu'>
      <div className="top">
        <p>our offerings</p>
      </div>
      <div className="title">
        <h1>The Menu</h1>
      </div>
      <div className="categories">
        {categories.map(cat => (
          <button
            key={cat}
            className={active === cat ? 'active' : ''}
            onClick={() => setActive(cat)}
          >
            {cat}
          </button>
        ))}
      </div>
      <div className="grids">
        {filtered.map(elem => (
          <Grid
            key={elem.id}
            name={elem.name}
            description={elem.description}
            price={elem.price}
            tag={elem.tag}
          />
        ))}
      </div>
    </div>
  )
}

export default Menu