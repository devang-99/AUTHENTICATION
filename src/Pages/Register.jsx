import { Link, } from "react-router-dom";
import "./pages.css"
import { TextField } from "@mui/material";
import { useForm } from 'react-hook-form';
import Button from '@mui/material/Button';

function Register() {
        //   const navigate = useNavigate();

        //   const handleRegister = (e) => {
        //     e.preventDefault();
        //     navigate("/");
        //   };

        const { register, handleSubmit, formState: { errors } } = useForm();
       const onSubmit = (data) => {
    console.log('Form submitted successfully!', data);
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

                                <TextField error={!!errors.password} label="PASSWORD" type="password" placeholder="Enter Password" name="password"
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
                                <Button  type="submit" variant="outlined">Register</Button>
                                <div className="footer">Already have an account ? <Link to={"/"}>Login</Link></div>
                        </form>
                </div>
        )
}

export default Register;

