import { Box, Button, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../Features/AuthSlice";

function Dashboard() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
   const user = useSelector((state) => state.auth.user);
   console.log(user);
  const handleLogout = () => {
     dispatch(logout()); 
    navigate("/");
  };

  return (
<div>
  <h1>Welcome to the zone</h1>
  <button onClick={handleLogout}>Logout</button>
</div>
  );
}

export default Dashboard;
