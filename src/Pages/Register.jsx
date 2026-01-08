import { Link } from "react-router-dom";
import "./Pages.css"
import { TextField } from "@mui/material";
import { useForm } from 'react-hook-form';
import Button from '@mui/material/Button';
// import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {registerUser} from "../Features/AuthSlice";

function Register() {


        const navigate = useNavigate();
        const dispatch=useDispatch();

        //   const handleRegister = (e) => {
        //     e.preventDefault();
        //     navigate("/");
        //   };

       /* const [users, setUsers] = useState(() => {
                const savedUsers = localStorage.getItem("users");
                return savedUsers ? JSON.parse(savedUsers) : [];
        });*/

        const users=useSelector((state)=>state.auth.users)

        const { register, handleSubmit, formState: { errors } } = useForm();
        const onSubmit = (data) => {
  dispatch(registerUser(data));
                const userExist = users.find((user) =>
                        user.password === data.password && user.username === data.username
                )

                if (userExist) {
                        alert("Already Registerd With this name and password");

                }
                else {
                        /*alert("Successfully Registerd")
                        const updatedUsers = [...users, data];
                        console.log('Form submitted successfully!', data);
                        setUsers(updatedUsers);
                        localStorage.setItem("users", JSON.stringify(updatedUsers));

                       
                        console.log('users', updatedUsers);*/
                                      alert("Successfully Registerd")
                dispatch(registerUser(data));
                navigate("/")
                }
  
        };




        return (
                <div className="reg-ctn">
                        <h1>Register</h1>
                        <form action="submit" className="Login" onSubmit={handleSubmit(onSubmit)}>
                                <TextField
                                        error={!!errors.username}
                                        label="USERNAME" name="username" {...register('username', {
                                                required: 'Username is required',
                                                minLength: {
                                                        value: 4,
                                                        message: 'Username must be at least 4 characters long'
                                                }
                                        })}

                                        helperText={errors.username ? errors.username.message : ""}

                                />

                                <TextField error={!!errors.email}
                                        label="EMAIL" name="email" type="email" placeholder="Enter Email"
                                        {...register('email', {
                                                required: 'email is required',
                                                minLength: {
                                                        value: 10,
                                                        message: 'Password must be at least 8 characters long'
                                                }
                                        })}
                                        helperText={errors.email ? errors.email.message : ""}
                                />

                                <TextField error={!!errors.password} label="PASSWORD" name="password" type="password" placeholder="Enter Password"
                                        {...register('password', {
                                                required: 'Password is required',
                                                minLength: {
                                                        value: 8,
                                                        message: 'Password must be at least 8 characters long'
                                                }
                                        })}
                                        helperText={errors.password ? errors.password.message : ""}
                                />

                                {/* <button type="submit" >Register</button> */}
                                <Button type="submit" variant="outlined">Register</Button>
                                <div className="footer">Already have an account ? <Link to={"/"}>Login</Link></div>
                        </form>
                </div>
        )
}

export default Register;

