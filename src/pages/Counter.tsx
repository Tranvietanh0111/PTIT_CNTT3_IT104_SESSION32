import React from 'react'
import { useDispatch, useSelector } from 'react-redux'

export default function Counter() {
    const result: any = useSelector((data:any) => {
        console.log("data", data);
        return data.counter;
    })
    const dispatch = useDispatch()
    const increase=() => {
        dispatch({
            type:"INCERMENT"
        })
    }
    const giam=() => {
         dispatch({
            type:"GIAM"
        })
    }
  return (
    <div>
        <h1>Bài 3</h1>
        <h1>Ứng dụng Counter</h1>
        <p>giá trị counter: {result.count}</p>
        <button onClick={increase}>Tăng</button>
        <button onClick={giam}>Giảm</button>
    </div>
  )
}
