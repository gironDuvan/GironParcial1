
import React, { useState } from "react";

import {
  Box,
  Typography,
  Paper,
  TextField,
  MenuItem,
  Button,
  Alert,
  CircularProgress,
  Chip
} from "@mui/material";

import {
  Computer,
  Send,
  ArrowBack
} from "@mui/icons-material";

import {
  collection,
  addDoc,
  serverTimestamp
} from "firebase/firestore";

import db from "../../Firebase/config";

import "./FormularioIncidencia.css";

const FormularioIncidencia = ({
  salaSeleccionada,
  onVolver,
  onReporteCreado
}) => {

  const [formulario, setFormulario] = useState({
    numero_equipo: "",
    descripcion: "",
    reportadopor: "",
    prioridad: ""
  });

  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState("");
  const [exito, setExito] = useState(false);

  // Actualizar campos del formulario
  const handleChange = (e) => {

    const { name, value } = e.target;

    setFormulario({
      ...formulario,
      [name]: value
    });

  };

  // Registrar incidencia en Firebase
  const handleSubmit = async (e) => {

    e.preventDefault();

    setError("");
    setExito(false);

    if (
      !formulario.numero_equipo.trim() ||
      !formulario.descripcion.trim() ||
      !formulario.reportadopor.trim() ||
      !formulario.prioridad
    ) {

      setError("Por favor, completa todos los campos.");
      return;

    }

    setCargando(true);

    try {

     const nuevoReporte = {
  sala: salaSeleccionada.nombreSala,
  numero_equipo: formulario.numero_equipo.trim().toUpperCase(),
  descripcion: formulario.descripcion.trim(),
  reportadopor: formulario.reportadopor.trim(),
  prioridad: formulario.prioridad,
  fecha_reporte: serverTimestamp()
};
console.log("Sala seleccionada:", salaSeleccionada);
console.log("Nuevo reporte:", nuevoReporte);
console.log("Instancia Firestore:", db);

      await addDoc(
        collection(db, "reportes_fallas"),
        nuevoReporte
      );

      setExito(true);

      setFormulario({
        numero_equipo: "",
        descripcion: "",
        reportadopor: "",
        prioridad: ""
      });

      if (onReporteCreado) {
        onReporteCreado();
      }

}  catch (err) {

  console.error("ERROR COMPLETO:", err);
  console.error("Código:", err.code);
  console.error("Mensaje:", err.message);

  setError(
    `Error al registrar: ${err.code || err.message || "Error desconocido"}`
  );

} finally {

  setCargando(false);

}

  };

  return (

    <Box className="formulario-incidencia-container">

      <Paper elevation={2} className="formulario-incidencia-paper">

        {/* Encabezado */}

        <Box className="formulario-incidencia-header">

          <Box>

            <Typography
              variant="h5"
              className="formulario-incidencia-title"
            >
              Reportar una falla
            </Typography>

            <Typography variant="body2" color="text.secondary">
              Describe el problema que presenta el equipo.
            </Typography>

          </Box>

          <Computer className="formulario-incidencia-icon" />

        </Box>

        {/* Información de la sala */}

        <Box className="incidencia-sala-info">

          <Typography variant="body2" color="text.secondary">
            Sala seleccionada
          </Typography>

          <Typography variant="h6">
           {salaSeleccionada?.nombreSala}
          </Typography>

          <Box className="incidencia-sala-details">

            <Chip
              label={salaSeleccionada?.bloque}
              size="small"
              variant="outlined"
            />

            <Typography variant="body2" color="text.secondary">
              {salaSeleccionada?.equiposActivos} equipos activos
            </Typography>

          </Box>

        </Box>

        {/* Mensajes */}

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        {exito && (
          <Alert severity="success" sx={{ mb: 2 }}>
            ¡Reporte registrado correctamente! El personal de soporte
            técnico podrá consultar esta incidencia.
          </Alert>
        )}

        {/* Formulario */}

        <Box component="form" onSubmit={handleSubmit}>

          <Typography className="incidencia-section-title">
            Información del equipo
          </Typography>

          <TextField
            fullWidth
            required
            label="Número del equipo"
            name="numero_equipo"
            value={formulario.numero_equipo}
            onChange={handleChange}
            placeholder="Ej. PC-12"
            helperText="Identifica el computador o proyector que presenta la falla."
            margin="normal"
          />

          <Typography className="incidencia-section-title">
            Detalles de la incidencia
          </Typography>

          <TextField
            fullWidth
            required
            select
            label="Prioridad de la falla"
            name="prioridad"
            value={formulario.prioridad}
            onChange={handleChange}
            margin="normal"
          >

            <MenuItem value="Baja">
              Baja
            </MenuItem>

            <MenuItem value="Media">
              Media
            </MenuItem>

            <MenuItem value="Alta">
              Alta
            </MenuItem>

          </TextField>

          <TextField
            fullWidth
            required
            multiline
            rows={4}
            label="Descripción de la falla"
            name="descripcion"
            value={formulario.descripcion}
            onChange={handleChange}
            placeholder="Describe brevemente qué problema presenta el equipo..."
            helperText="Explica qué sucede y desde cuándo se presenta el problema."
            margin="normal"
          />

          <Typography className="incidencia-section-title">
            Información del reportante
          </Typography>

          <TextField
            fullWidth
            required
            label="Reportado por"
            name="reportadopor"
            value={formulario.reportadopor}
            onChange={handleChange}
            placeholder="Nombre del estudiante o docente"
            margin="normal"
          />

          {/* Botones */}

          <Box className="formulario-incidencia-actions">

            <Button
              variant="outlined"
              color="inherit"
              startIcon={<ArrowBack />}
              onClick={onVolver}
              disabled={cargando}
            >
              Volver
            </Button>

            <Button
              type="submit"
              variant="contained"
              startIcon={
                cargando
                  ? <CircularProgress size={18} color="inherit" />
                  : <Send />
              }
              disabled={cargando}
            >
              {cargando ? "Enviando..." : "Enviar reporte"}
            </Button>

          </Box>

        </Box>

      </Paper>

    </Box>

  );

};

export default FormularioIncidencia;
