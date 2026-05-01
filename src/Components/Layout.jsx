import React from "react";
import { useState } from "react";
import { RxHamburgerMenu } from "react-icons/rx";
import { AiOutlineDashboard } from "react-icons/ai";
import { Link, useNavigate } from "react-router-dom";
import { FaUserAlt } from "react-icons/fa";
import { FiLogOut } from "react-icons/fi";

const Layout = ({ children }) => {
    const data=[
        {
            url:"/dashboard",
            icon: AiOutlineDashboard,
            name:"Dashboard"
        },
         {
            url:"/user",
            icon:FaUserAlt,
            name:"User"
        }
    ]
  const [open, setOpen] = useState(true);
  const navigation=useNavigate()
  const handleHamburger = () => {
    setOpen(!open);
  };
  const handleLogout=()=>{
       navigation("/")
  }

  return (
    <>
      <div className="row vh-100">
        <div className={`${open ? "col-sm-2" : "col-sm-1"} bg-dark pt-4`}>
            <h3 className="text-light">ADMIN</h3>
          {/* <Link to="/dashboard" className="text-light  pt-4 d-flex align-items-center gap-5"style={{textDecoration: "none"}}>
            <div>
              <AiOutlineDashboard className="text-light fs-4 " />
             <span className="text-decoration-none ms-2"> {open && <span>Dashboard</span>}</span>
            </div>
          </Link> */}
          {
            data?.map((item,index)=>{
                const Icon=item.icon
                return(
                    <>
            <Link key={index} to={item.url} className="text-light   d-flex align-items-center gap-5"style={{textDecoration: "none"}}>
            <div>
              <Icon className="text-light fs-4 " />
             <span className="text-decoration-none ms-2"> {open && <span>{item.name}</span>}</span>
            </div>
          </Link>
                    </>
                )
            })
          }

          
        </div>
        <div className={`${open ? "col-sm-10" : "col-sm-11"} pt-2`}>
          <div className="d-flex justify-content-between align-items-center">
    <RxHamburgerMenu className="fs-4 ms-2" onClick={handleHamburger} />
    <FiLogOut className="fs-4 me-2" onClick={handleLogout} style={{cursor:"pointer"}} />
  </div>
          <hr />
          {children}
        </div>
      </div>
    </>
  );
};

export default Layout;
