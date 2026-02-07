import { Link,  } from "react-router-dom";
import { useForm } from 'react-hook-form';
import { TextField } from "@mui/material";
import Button from '@mui/material/Button';
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { login } from "../redux/AuthSlice";

function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
   const users = useSelector((state) => state.auth.users);
  const { register, handleSubmit, formState: { errors } } = useForm();
  const onSubmit = (data) => {
    console.log(data)
    // const storedUsers=JSON.parse(localStorage.getItem("users") || [])
    

    // console.log(storedUsers)
    /*const userExist=storedUsers.find((user)=>
    user.username===data.username || user.email===data.email && user.password===data.password)*/
     const userExist = users.find(
      (user) =>
        user.username === data.username &&
        user.password === data.password
    );
     if(userExist){
    alert("Login Successful")
    dispatch(login(userExist));
      navigate("/");
  }
  else{
    alert("Enter credentials again")
  }
  };

 

  // const handleLogin = (e) => {
  //   e.preventDefault();
  //   setIsLoggedIn(true);
  //   navigate("/dashboard");
  // };

  return (
    <div className="lg-ctn">
      <h1>Login</h1>
      <form action="submit" className="Login" onSubmit={handleSubmit(onSubmit)}>
        <TextField 
        error={!!errors.username}
         label="USERNAME"  name="username" {...register('username', {
          required: 'Username is required',
          minLength: {
            value: 4,
            message: 'Username must be at least 4 characters long'
          }
        })}
        
        helperText={errors.username?errors.username.message:""}
        
        />
        {/* {errors.username && (
          <span className="error-message">
            {errors.username.message}
          </span>
        )} */}
        <TextField error={!!errors.password} label="PASSWORD" type="password" placeholder="Enter Password" name="password"
          {...register('password', {
            required: 'Password is required',
            minLength: {
              value: 8,
              message: 'Password must be at least 8 characters long'
            }
          })}
          helperText={errors.password?errors.password.message:""}
          />

          

        {/* {errors.password && (
          <span className="error-message">
            {errors.password.message}
          </span>
        )} */}
 
            <Button  type="submit" variant="outlined">Login</Button>
{/*     
        <button type="submit" >Login</button> */}
        <div className="footer">
          Not Registered Yet ? <Link to={"/register"}>Register</Link>
        </div>
      </form>
    </div>
  )
}

export default Login;
