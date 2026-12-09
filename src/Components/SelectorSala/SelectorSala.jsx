
import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Paper,
  Card,
  CardContent,
  Button,
  CircularProgress,
  Alert
} from "@mui/material";

import {
  Computer,
  MeetingRoom,
  ArrowForward
} from "@mui/icons-material";

import { collection, getDocs } from "firebase/firestore";
import db from "../../Firebase/config";

import "./SelectorSala.css";

const SelectorSala = ({ onSeleccionarSala }) => {

  const [salas, setSalas] = useState([]);
  const [salaSeleccionada, setSalaSeleccionada] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  // Consultar salas desde Firebase
  useEffect(() => {

    const obtenerSalas = async () => {

      try {

        const referencia = collection(db, "salas_computo");
        const resultado = await getDocs(referencia);

        const listaSalas = resultado.docs.map((documento) => ({
          id: documento.id,
          ...documento.data()
        }));

        setSalas(listaSalas);

      } catch (err) {

        console.error("Error al consultar las salas:", err);
        setError("No fue posible cargar las salas disponibles.");

      } finally {

        setCargando(false);

      }
    };

    obtenerSalas();

  }, []);

  // Seleccionar una sala
  const seleccionarSala = (sala) => {

    setSalaSeleccionada(sala);

  };

  // Confirmar selección
  const continuar = () => {

    if (salaSeleccionada && onSeleccionarSala) {
      onSeleccionarSala(salaSeleccionada);
    }

  };

  return (

    <Box className="selector-sala-container">

      <Box className="selector-sala-header">

        <Typography variant="h5" className="selector-sala-title">
          Selecciona una sala
        </Typography>

        <Typography variant="body2" color="text.secondary">
          Selecciona la sala de cómputo donde se encuentra el equipo
          que presenta la falla.
        </Typography>

      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      {cargando ? (

        <Box className="selector-sala-loading">
          <CircularProgress />
          <Typography color="text.secondary">
            Cargando salas disponibles...
          </Typography>
        </Box>

      ) : salas.length === 0 && !error ? (

        <Alert severity="info">
          No hay salas registradas en Firebase.
        </Alert>

      ) : (

        <Box className="selector-sala-grid">

          {salas.map((sala) => (

            <Card
              key={sala.id}
              className={`sala-card ${
                salaSeleccionada?.id === sala.id
                  ? "sala-card-selected"
                  : ""
              }`}
              onClick={() => seleccionarSala(sala)}
            >

              <CardContent>

                <Box className="sala-card-icon">
                  <Computer />
                </Box>

                <Typography variant="h6" className="sala-card-name">
                  {sala.sala}
                </Typography>

                <Box className="sala-card-info">

                  <MeetingRoom fontSize="small" />

                  <Typography variant="body2">
                    {sala.bloque}
                  </Typography>

                </Box>

                <Box className="sala-card-info">

                  <Computer fontSize="small" />

                  <Typography variant="body2">
                    {sala.equipos_activos} equipos activos
                  </Typography>

                </Box>

                {salaSeleccionada?.id === sala.id && (
                  <Typography className="sala-selected-label">
                    Sala seleccionada
                  </Typography>
                )}

              </CardContent>

            </Card>

          ))}

        </Box>

      )}

      <Box className="selector-sala-footer">

        <Button
          variant="contained"
          endIcon={<ArrowForward />}
          disabled={!salaSeleccionada}
          onClick={continuar}
        >
          Continuar
        </Button>

      </Box>

    </Box>

  );

};

export default SelectorSala;
