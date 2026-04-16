import {useState} from 'react'
import axios from 'axios'
import {useNavigate} from 'react-router-dom'

function SignUp() {
const navigate = useNavigate();
    const [data, setData] = useState({
        username: '',
        email: '',
        password: ''
    });

    const changeHandler = (e)=>{
        setData({...data, [e.target.name]: e.target.value})
    }

    const submitHandler = (e)=>{
       e.preventDefault();
        axios.post('http://localhost:3002/register', data)
        .then((res)=>{
            console.log(res);
            navigate('/login');
        })
        .catch((err)=>{
            console.log(err);
        })
    }

  return (
    <>
    <h1>Sign Up</h1>
    <form onSubmit={submitHandler}>
        <div>
            <label htmlFor="">Username</label>
            <input type="text" name='username' placeholder='Username' onChange={changeHandler} />
        </div>
        <div>
            <label htmlFor="">Email</label>
            <input type="email" name='email' placeholder='Email' onChange={changeHandler}  />
        </div>
        <div>
            <label htmlFor="">Password</label>
            <input type="password" name='password' placeholder='Password' onChange={changeHandler} />
        </div>
        <button type='submit'>Sign Up</button>
    </form>
    </>
  )
}

export default SignUp