import React, { useState } from "react"
import { useDispatch, useSelector } from "react-redux"

export default function Login() {
  const dispatch = useDispatch()
  const regsinData = useSelector((state: any) => state.resgin.user)

  const [email, setEmail] = useState(regsinData?.email || "")
  const [password, setPassword] = useState(regsinData?.password || "")

  const handleChangeEmail = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value)
  }

  const handleChangePassword = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(e.target.value)
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (email === regsinData?.email && password === regsinData?.password) {
      dispatch({ type: "SUCCESSS", payload: { email } })
      alert("Đăng nhập thành công!")
    } else {
      alert("Sai tài khoản hoặc mật khẩu!")
    }
  }

  const handleLogout = () => {
    dispatch({ type: "OUT" })
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Bài 7 - Login</h1>
      <form
        onSubmit={handleSubmit}
        style={{ display: "flex", flexDirection: "column", width: "250px", gap: "10px" }}
      >
        <input type="email" placeholder="Email" value={email} onChange={handleChangeEmail} />
        <input type="password" placeholder="Mật khẩu" value={password} onChange={handleChangePassword} />
        <button type="submit">Đăng nhập</button>
      </form>
      <button onClick={handleLogout} style={{ marginTop: "10px" }}>Đăng xuất</button>
    </div>
  )
}