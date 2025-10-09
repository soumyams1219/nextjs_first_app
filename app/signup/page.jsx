"use client";
import { registerUser } from "@/redux/authSlice";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

export default function SignupPage(){
    const [form,setForm] = useState({name:"",email:"",password:""});
    const dispatch = useDispatch();
    const { loading,error,successMessage } = useSelector((state)=>state.auth);

    const handleSubmit=(e)=>{
        e.preventDefault();
        dispatch(registerUser(form));
    };

    return(
        <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-5">
          <div className="card shadow-sm p-4">
            <h3 className="text-center mb-4">Sign Up</h3>
            {successMessage && (
        <div className="alert alert-success" role="alert">
          {successMessage}
        </div>
      )}
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Name</label>
        <input placeholder="Name" className="form-control" onChange={(e) => setForm({ ...form, name: e.target.value })} required/>
        </div>
        <div className="mb-3">
                <label className="form-label">Email</label>
        <input placeholder="Email" className="form-control" onChange={(e) => setForm({ ...form, email: e.target.value })} required/>
        </div>
        <div className="mb-3">
                <label className="form-label">Password</label>
        <input placeholder="Password" className="form-control" type="password" onChange={(e) => setForm({ ...form, password: e.target.value })} required/>
        </div>
              <button type="submit" className="btn btn-success w-100">
                Signup
              </button>
            </form>
      {error && <div className="alert alert-danger mt-3">{error}</div>}
    </div>
        </div>
      </div>
    </div>
    );
}