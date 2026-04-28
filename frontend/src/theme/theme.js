import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "dark",
    primary: { main: "#00c6ff" },
    background: {
      default: "#0b1220",
    },
  },
  typography: {
    fontFamily: "Inter, sans-serif",
  },
});

export default theme;