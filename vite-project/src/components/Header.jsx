import "./Header.scss";

function Header() {
  return (
    <header className="header">
      <h1 className="header_title">Задачник</h1>

      <div className="header_bar">
        <button className="btn-primary">Создать</button>
        <button className="btn">Заметка</button>
        <button className="btn">Избранное</button>
        <button className="btn">Календарь</button>
      </div>
    </header>
  );
}

export default Header;
