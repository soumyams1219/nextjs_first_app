"use client";
import { loginUser } from "@/redux/authSlice";
import { useState,useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/navigation";

export default function LoginPage(){
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const dispatch = useDispatch();
    const router = useRouter();
    const { user,token,loading,error,successMessage } = useSelector((state)=>state.auth);

    const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(loginUser({ email, password }));
  };

  useEffect(() => {
    if (token) {
      router.push("/dashboard");
    }
  }, [token, router]);

    return(
      <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-5">
          <div className="card shadow-sm p-4">
            <h3 className="text-center mb-4">Login</h3>
            {successMessage && (
        <div className="alert alert-success" role="alert">
          {successMessage}
        </div>
      )}
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Email</label>
        <input type="email" placeholder="Email" className="form-control" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </div>
              <div className="mb-3">
                <label className="form-label">Password</label>
        <input type="password" placeholder="Password" className="form-control" value={password} onChange={(e) => setPassword(e.target.value)} required/>
        </div>
        <button type="submit" disabled={loading} className="btn btn-primary w-100">
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>
      {error && <div className="alert alert-danger mt-3">{error}</div>}
     </div>
        </div>
      </div>
    </div>
    );
}