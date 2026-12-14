import React from "react";
import ReactDOM from "react-dom/client";
import { CssBaseline, ThemeProvider, createTheme } from "@mui/material";
import App from "./App";
import "./styles.css";

const theme = createTheme({
  palette: {
    mode: "light",
    primary: { main: "#6554d9", dark: "#5140c5", contrastText: "#ffffff" },
    background: { default: "#f5f6fb", paper: "#ffffff" },
    text: { primary: "#25243a", secondary: "#68677a" },
    success: { main: "#23865b" },
  },
  typography: {
    fontFamily: '"Inter", "Segoe UI", Roboto, Arial, sans-serif',
    h4: { fontWeight: 750, letterSpacing: "-0.04em" },
    button: { textTransform: "none", fontWeight: 700 },
  },
  shape: { borderRadius: 12 },
  components: {
    MuiTextField: {
      defaultProps: { fullWidth: true, size: "medium" },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: { backgroundColor: "#fff" },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: { borderRadius: 10, padding: "11px 20px" },
      },
    },
  },
});

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <App />
    </ThemeProvider>
  </React.StrictMode>
);