import { NavLink } from 'react-router-dom'
import './BottomNav.css'




function BottomNav(){
    return (
        <nav className="bottom-nav">
            <NavLink to="/home">Home</NavLink>
            <NavLink to="/brackets">Brackets</NavLink>
            <NavLink to="/rankings">Rankings</NavLink>
            <NavLink to="/profile">Profile</NavLink>
        </nav>
    )

}

export default BottomNav