function Header({ title, subtitle }) {
  return (
    <header className="app-header">
      <div>
        <p className="eyebrow">QuickCart</p>
        <h1>{title}</h1>
        <p className="subtitle">{subtitle}</p>
      </div>
      <div className="header-pill">Shop the latest picks</div>
    </header>
  )
}

export default Header
