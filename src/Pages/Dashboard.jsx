import { Box, Button, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";

function Dashboard({ setIsLoggedIn }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    setIsLoggedIn(false);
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
