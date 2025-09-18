import React from 'react'
import { useDispatch, useSelector } from 'react-redux'

export default function ChangeState() {
    const company: any = useSelector((data: any) => data.company)
    const dispatch = useDispatch()

    const handleChange = () => {
        dispatch({ 
            type: "CLICK"
        })
    }

    return (
        <div>
            <h1>Bài 5</h1>
            <h1>{company.company}</h1>
            <button onClick={handleChange}>Change state</button>
        </div>
    )
}
