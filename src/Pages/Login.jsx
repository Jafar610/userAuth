import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  
  const token = localStorage.getItem("token");
  if (token) {
    navigate("/dashboard");
  }


  const [data, setData] = useState({
    email: "",
    password: "",
  });

  const changeHandler = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    await axios
      .post("http://localhost:3002/login", data)
      .then((res)=>{
        console.log(res.data);
        navigate('/dashboard')
      })
  
  };

  return (
    <>
      <h1>Login</h1>
      <form onSubmit={submitHandler}>
        <div>
          <label htmlFor="">Email</label>
          <input
            type="email"
            name="email"
            placeholder="Email"
            onChange={changeHandler}
          />
        </div>
        <div>
          <label htmlFor="">Password</label>
          <input
            type="password"
            name="password"
            placeholder="Password"
            onChange={changeHandler}
          />
        </div>
        <button type="submit">Login</button>
      </form>
    </>
  );
}

export default Login;
