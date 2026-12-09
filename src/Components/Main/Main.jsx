
import React, { useState } from "react";
import { Box, Typography } from "@mui/material";

import SelectorSala from "../SelectorSala/SelectorSala";
import FormularioIncidencia from "../FormularioIncidencia/FormularioIncidencia";

import "./Main.css";

const Main = () => {

  const [salaSeleccionada, setSalaSeleccionada] = useState(null);

  const [mostrarFormulario, setMostrarFormulario] = useState(false);

  const seleccionarSala = (sala) => {
    setSalaSeleccionada(sala);
    setMostrarFormulario(true);
  };

  const volverSalas = () => {
    setMostrarFormulario(false);
    setSalaSeleccionada(null);
  };

  return (

    <Box className="main-container">

      <Box className="main-header">

        <Typography variant="h4">
          Reporte de fallas
        </Typography>

        <Typography variant="body1">
          Sistema de reporte de incidencias en salas de cómputo.
        </Typography>

      </Box>

      {mostrarFormulario ? (

        <FormularioIncidencia
          salaSeleccionada={salaSeleccionada}
          onVolver={volverSalas}
          onReporteCreado={() => console.log("Reporte registrado")}
        />

      ) : (

        <SelectorSala
          onSeleccionarSala={seleccionarSala}
        />

      )}

    </Box>

  );

};

export default Main;
