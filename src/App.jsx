
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  

  return (
    <>
      <section id="center">
        <nav className="navbar">
  <h2>LegacyCare</h2>
  <div className="nav-links">
    <a href="#">Home</a>
    <a href="#">Services</a>
    <a href="#">Dashboard</a>
    <a href="#">Contact</a>
  </div>
</nav>
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>
        <div>
          <h1>LegacyCare</h1>
          <p>
Plan funeral arrangements, manage nominees, store important documents and connect with trusted service providers.
         </p>
        </div>
       <button
  type="button"
  className="counter"
  onClick={() => alert("Funeral Plan Created Successfully")}
>
  Create Funeral Plan
</button>
      </section>

      <div className="ticks"></div>

      <section id="next-steps">
        <div id="docs">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#documentation-icon"></use>
          </svg>
          <ul>
  <li>
    <a href="#">Funeral Agencies</a>
  </li>

  <li>
    <a href="#">Transportation Services</a>
  </li>

  <li>
    <a href="#">Religious Support</a>
  </li>

  <li>
    <a href="#">Flowers & Decoration</a>
  </li>
</ul>
         <h2>Core Features</h2>
          <p>Everything you need for end-of-life planning</p>
          <ul>
  <li>
    <a href="#">
      Funeral Planning
    </a>
  </li>

  <li>
    <a href="#">
      Nominee Management
    </a>
  </li>

  <li>
    <a href="#">
      Document Storage
    </a>
  </li>

  <li>
    <a href="#">
      User Dashboard
    </a>
  </li>
</ul>
        </div>
        <div id="social">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#social-icon"></use>
          </svg>
          <h2>Service Providers</h2>
          <p>Trusted support services</p>
          <ul>
  <li><a href="#">Funeral Agencies</a></li>
  <li><a href="#">Transportation Services</a></li>
  <li><a href="#">Religious Support</a></li>
  <li><a href="#">Flowers & Decoration</a></li>
</ul>
        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}

export default App
