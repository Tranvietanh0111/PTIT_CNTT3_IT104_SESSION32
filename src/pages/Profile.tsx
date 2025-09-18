import React from 'react'
import { useSelector } from 'react-redux'

export default function Profile() {
    const result = useSelector((data:any) => {
        return data.profiles.users1
    })
  return (
    <div>
        <div>
            <h1>Bài 1</h1>
            <h1>Thông tin cá nhân</h1>
            {
                result.map((item: any,index: number) => {
                    return <div key={index}>
                        <p>ID: {item.id}</p>
                        <p>Họ và tên: {item.name}</p>
                        <p>Giới tính: {item.gender}</p>
                        <p>Ngày sinh: {item.born}</p>
                        <p>Địa chỉ: {item.address}</p>
                    </div>
                })
            }
        </div>
    </div>
  )
}
