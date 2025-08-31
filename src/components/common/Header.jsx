import { Box } from "@mui/material";
import React from "react";
import logo from "../../assets/logo.png";
const Header = () => {
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        height: "10vh",
        px: "20px",
        background: "#fffeee",
      }}
    >
      <Box>
        <Box sx={{ width: "100px", height: "100px" }}>
          <img
            src={logo}
            alt="logo"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "contain",
            }}
          />
        </Box>
      </Box>

      <Box>Nav Links</Box>
    </Box>
  );
};

export default Header;
