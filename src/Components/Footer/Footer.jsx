
import React from "react";

import {
  Box,
  Typography,
  Divider
} from "@mui/material";

import {
  Computer,
  SupportAgent
} from "@mui/icons-material";

import "./Footer.css";

const Footer = () => {
  return (
    <Box component="footer" className="footer-container">

      <Divider className="footer-divider" />

      <Box className="footer-content">

        <Box className="footer-brand">
          <Computer className="footer-icon" />

          <Typography className="footer-name">
            Soporte Técnico
          </Typography>
        </Box>

        <Typography className="footer-description">
          Plataforma para el reporte y seguimiento de fallas
          en salas de cómputo.
        </Typography>

        <Box className="footer-contact">
          <SupportAgent />
          <Typography>
            Sistema de atención técnica
          </Typography>
        </Box>

      </Box>

      <Box className="footer-bottom">
        <Typography>
          © {new Date().getFullYear()} Soporte Técnico. Todos los derechos reservados.
        </Typography>
      </Box>

    </Box>
  );
};

export default Footer;
