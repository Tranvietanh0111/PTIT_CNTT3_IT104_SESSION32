import React, { useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Counter from './pages/Counter'
import Student from './pages/Student'
import Profile from './pages/Profile'
import RandomNumber from './pages/RandomNumber'
import ListUser from './pages/ListUser'
import ChangeState from './pages/ChangeState'
import Theme from './pages/Theme'
import Resgin from './pages/Resgin'
import Login from './pages/Login'
import { useSelector } from 'react-redux'

export default function App() {
  const currentUser = useSelector((state: any) => state.login.currentUser)

  useEffect(() => {
    console.log("Thông tin đăng nhập:", currentUser)
  }, [currentUser])
  return (
    <div>
      {/* Bài 1 */}
      {/* <Profile/> */}

      {/* Bài 2 */}
      {/* <ListUser/> */}

      {/* Bài 3 */}
      {/* <Counter/> */}

      {/* Bài 4 */}
      {/* <RandomNumber/> */}

      {/* Bài 5 */}
      {/* <ChangeState/> */}

      {/* Bài 6 */}
      {/* <Theme/> */}

      {/* Bài 7 */}
      {/* <BrowserRouter>
        <Routes>
          <Route path="/resgin" element={<Resgin/>} />
          <Route path="/login" element={<Login/>} />
        </Routes>
      </BrowserRouter> */}

      {/* Bài 8 */}
      <BrowserRouter>
        <Routes>
          <Route path="/resgin" element={<Resgin/>} />
          <Route path="/login" element={<Login/>} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}