import { Routes, Route, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import SignUp from './pages/SignUp'
import Profile from './pages/Profile'
import Brackets from './pages/Brackets'
import Rankings from './pages/Rankings'
import BottomNav from './components/BottomNav'
import RunDetails from './components/RunDetails'


function App() {
  const location = useLocation();
  return (
    <>
      {location.pathname !== "/" && <BottomNav />}

      <Routes>
        <Route path="/" element={<SignUp />} />
        <Route path="/home" element={<Home />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/brackets" element={<Brackets />} />
        <Route path="/rankings" element={<Rankings />} />
        <Route path="/runs/:id" element={<RunDetails />} />
      </Routes>
    </>
  )
}

export default App
