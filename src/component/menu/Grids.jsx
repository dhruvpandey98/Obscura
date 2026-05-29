import './Grid.css'

const Grids = (menuItems) => {
  return (
    <div>
      <div className="container">
        <div className="name">
            <div className="title">
                <h2>{menuItems.name}</h2>
            </div>
            <p>{menuItems.description}</p>
            <br></br>
            <div className="cost">
                <p>{menuItems.price}</p>
            </div>
        </div>
      </div>
    </div>
  )
}

export default Grids
