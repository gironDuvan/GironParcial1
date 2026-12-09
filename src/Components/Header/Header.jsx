
import React from "react";
import {
  AppBar,
  Toolbar,
  Box,
  Typography,
  Avatar,
  Chip
} from "@mui/material";

import {
  Computer,
  SupportAgent
} from "@mui/icons-material";

import "./Header.css";

const Header = () => {
  return (
    <AppBar position="static" elevation={0} className="header-app">

      <Toolbar className="header-toolbar">

        <Box className="header-brand">

          <Avatar className="header-logo">
            <Computer />
          </Avatar>

          <Box>
            <Typography className="header-title">
              Soporte Técnico
            </Typography>

            <Typography className="header-subtitle">
              Sistema de reporte de incidencias
            </Typography>
          </Box>

        </Box>

        <Chip
          icon={<SupportAgent />}
          label="Centro de soporte"
          className="header-chip"
        />

      </Toolbar>

    </AppBar>
  );
};

export default Header;
