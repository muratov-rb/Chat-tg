const Header = ({ name, avatar }) => {

  
  return (
    <header className="container header">
      <div className="header__info">
        <img src={avatar} alt="Alex logo" />
        <div className="header__title">
          <h2>{name}</h2>
          <span>Онлайн</span>
        </div>
      </div>
    </header>
  )
}

export default Header