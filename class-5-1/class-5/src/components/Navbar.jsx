import "./Navbar.css"

function Navbar({name,age}){



    return (
      <div>

        <student name="vishnu" age={23}/>
        <nav class="navbar">
          <div class="logo">MyLogo</div>

          <ul class="nav-links">
            <li>
              <a href="#">Home</a>
            </li>
            <li>
              <a href="#">About</a>
            </li>
            <li>
              <a href="#">Services</a>
            </li>
            <li>
              <a href="#">Contact</a>
            </li>
          </ul>
        </nav>
      </div>
    );

}
export default Navbar