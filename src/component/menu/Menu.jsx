import Grid from './Grids.jsx'
import './Menu.css'
const Menu = ({ menuItems }) => {
  console.log(menuItems)
  return (
    <div className='Menu'>
        <div className="top">
            <p>our offerings</p>
        </div>
        <div className="title">
            <h1>The Menu</h1>
        </div>
        <div className="categories">
            <button>All</button>
            <button>Espresso</button>
            <button>Latte</button>
            <button>Cold Brew</button>
            <button>Deserts</button>
        </div>
        <div className="grids">
            {menuItems.map((elem) => {
    return (
        <Grid
            name={elem.name}
            description={elem.description}
            price={elem.price}
        />
    )
})}
        </div>
      
    </div>
  )
}

export default Menu
