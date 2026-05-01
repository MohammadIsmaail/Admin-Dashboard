import React from "react";
import { Link, useNavigate } from "react-router-dom";

const Login = () => {
  const navi = useNavigate();
  const landPage = () => {
    navi("/dashboard");
  };
  return (
    <>
      <div className="row">
        <div className="col-sm-4"></div>
        <div className="col-sm-4 mt-5 mx-auto">
          <input
            type="text"
            placeholder="Enter Your Name"
            className="form-control mt-3"
          />
          <input
            type="email"
            placeholder="Enter Your Email"
            className="form-control mt-3"
          />
          <button
            className="btn btn-warning text-light mt-5 "
            onClick={landPage}
          >
            Login
          </button>
        </div>
        <div className="col-sm-4"></div>
      </div>
    </>
  );
};

export default Login;
