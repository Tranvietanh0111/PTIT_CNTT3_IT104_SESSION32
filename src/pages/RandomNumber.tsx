import React from "react"
import { useDispatch, useSelector } from "react-redux"

export default function RandomNumber() {
  const result = useSelector((data:any) => { 
    return data.random.numbers
  })
  const dispatch = useDispatch()

  const generate = () => {
    dispatch({ 
      type: "RANDOM" 
    })
  }

  return (
    <div>
      <h1>Bài 4</h1>
      <p>[{result.join(", ")}]</p>
      <button onClick={generate}>Generate Random Number</button>
    </div>
  )
}