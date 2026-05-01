import React from 'react'

const Dashboard = () => {
  return (
    <div className="p-4">
      {/* Metric Cards */}
      <div className="row g-3 mb-4">
        <div className="col-sm-3">
          <div className="bg-light rounded p-3">
            <p className="text-muted small mb-1">Total Users</p>
            <h3 className="fw-500">1,284</h3>
            <span className="badge" style={{background:"#EAF3DE", color:"#27500A"}}>+12% this month</span>
          </div>
        </div>
        <div className="col-sm-3">
          <div className="bg-light rounded p-3">
            <p className="text-muted small mb-1">Total Todos</p>
            <h3 className="fw-500">4,730</h3>
            <span className="badge" style={{background:"#EAF3DE", color:"#27500A"}}>+8% this month</span>
          </div>
        </div>
        <div className="col-sm-3">
          <div className="bg-light rounded p-3">
            <p className="text-muted small mb-1">Active Today</p>
            <h3 className="fw-500">342</h3>
            <span className="badge" style={{background:"#EAF3DE", color:"#27500A"}}>+5% vs yesterday</span>
          </div>
        </div>
        <div className="col-sm-3">
          <div className="bg-light rounded p-3">
            <p className="text-muted small mb-1">Deleted Todos</p>
            <h3 className="fw-500">198</h3>
            <span className="badge" style={{background:"#FCEBEB", color:"#791F1F"}}>+3% this week</span>
          </div>
        </div>
      </div>

      {/* Tables */}
      <div className="row g-3">
        <div className="col-sm-6">
          <div className="card border shadow-sm">
            <div className="card-body">
              <h6 className="card-title">Recent Users</h6>
              <table className="table table-sm">
                <tbody>
                  <tr>
                    <td>AR</td>
                    <td>Ali Raza</td>
                    <td><span className="badge" style={{background:"#EAF3DE", color:"#27500A"}}>Active</span></td>
                  </tr>
                  <tr>
                    <td>SM</td>
                    <td>Sara Malik</td>
                    <td><span className="badge" style={{background:"#FAEEDA", color:"#633806"}}>Pending</span></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="col-sm-6">
          <div className="card border shadow-sm">
            <div className="card-body">
              <h6 className="card-title">Recent Activity</h6>
              <ul className="list-unstyled">
                <li className="mb-2">
                  <span className="text-primary">●</span> Ali Raza registered
                  <small className="text-muted d-block ms-3">2 minutes ago</small>
                </li>
                <li className="mb-2">
                  <span className="text-success">●</span> Zain Khan created a todo
                  <small className="text-muted d-block ms-3">15 minutes ago</small>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard