import React, { useState } from "react"
import { useDispatch } from "react-redux"
import { useNavigate } from "react-router-dom"

export default function Resgin() {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const handleChangeEmail = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value)
  }

  const handleChangePassword = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(e.target.value)
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    dispatch({ type: "REGISTER", payload: { email, password } })
    navigate("/login")
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Bài 7 - Resgin</h1>
      <form
        onSubmit={handleSubmit}
        style={{ display: "flex", flexDirection: "column", width: "250px", gap: "10px" }}
      >
        <input type="email" placeholder="Email" value={email} onChange={handleChangeEmail} />
        <input type="password" placeholder="Mật khẩu" value={password} onChange={handleChangePassword} />
        <button type="submit">Đăng ký</button>
      </form>
    </div>
  )
}