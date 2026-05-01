import React, { useState } from 'react'

const User = () => {
  const [search, setSearch] = useState("")

  const users = [
    { id: 1, name: "Ali Raza", email: "ali@gmail.com", phone: "9876543210", status: "Active" },
    { id: 2, name: "Sara Malik", email: "sara@gmail.com", phone: "9123456780", status: "Active" },
    { id: 3, name: "Zain Khan", email: "zain@gmail.com", phone: "8765432109", status: "Inactive" },
  ]

  const filtered = users.filter(u =>
    u.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="p-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h5 className="fw-500 mb-0">Users</h5>
        <input
          type="text"
          className="form-control w-25"
          placeholder="Search users..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
      <div className="card border shadow-sm">
        <table className="table table-sm mb-0">
          <thead className="table-light">
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((user, index) => (
              <tr key={user.id}>
                <td className="text-muted">{String(index + 1).padStart(2, '0')}</td>
                <td>{user.name}</td>
                <td className="text-muted">{user.email}</td>
                <td className="text-muted">{user.phone}</td>
                <td>
                  <span className="badge" style={{
                    background: user.status === "Active" ? "#EAF3DE" : "#FCEBEB",
                    color: user.status === "Active" ? "#27500A" : "#791F1F"
                  }}>
                    {user.status}
                  </span>
                </td>
                <td>
                  <button className="btn btn-sm btn-danger">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default User