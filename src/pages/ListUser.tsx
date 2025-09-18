import React from 'react'
import { useSelector } from 'react-redux'

export default function ListUser() {
  const result = useSelector((data: any) => {
    return data.listusers.users2
  })
  return (
    <div>
      <h1>Bài 2</h1>
      <table border={1} cellPadding={5} cellSpacing={0}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Họ và tên</th>
            <th>Giới tính</th>
            <th>Ngày sinh</th>
            <th>Địa chỉ</th>
            <th>Chức năng</th>
          </tr>
        </thead>
        <tbody>
          {result.map((item: any, index: number) => (
            <tr key={index}>
              <td>{item.id}</td>
              <td>{item.name}</td>
              <td>{item.gender}</td>
              <td>{item.born}</td>
              <td>{item.address}</td>
              <td>
                <button style={{ marginRight: '10px' }}>Sửa</button>
                <button>Xóa</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
