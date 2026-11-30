import { Link } from 'react-router'
import './Nav.css'
import logo from '../assets/logo.png'

export default function Nav() {
  return (
    <nav className="navBar">     
        <img src={logo} alt="logo" className="logo" />
      

      <ul className="topMenu">
          <Link className="links" to='/'>Home</Link>
          <Link className="links" to='/services'>Services</Link>
          <Link className="links" to='/signup'>Sign Up</Link>
          <Link className="links" to='/login'>Login</Link>
          <Link className="links" to='/dashboard'>Dashboard</Link>
      </ul>
    </nav>
  )
}