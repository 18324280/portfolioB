function Header({ title }) {
  return (
    
    <header className="site-header">
      {/* TODO: render the title prop inside an <h1> element */}
      {/*       In JSX, embed a JavaScript value with curly braces: {title} */}
      <h1>{title}</h1>
      <nav>
        <ul>
          {/* TODO: add three <li><a href="#">Link</a></li> items: Home, Products, About */}
          <li><a href="#">Home</a></li>
          <li><a href="#">Products</a></li>
          <li><a href="#">About</a></li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;
