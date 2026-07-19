import { createTheme } from "@mui/material/styles";
import { frFR } from "@mui/material/locale";

const theme = createTheme(
  {
    palette: {
      mode: "light",
      background: {
        default: "#F7F3EC",
        paper: "#FFFFFF",
      },
      text: {
        primary: "#251F1A",
        secondary: "#251F1A99",
      },
      primary: {
        main: "#7A4B2E",
        dark: "#3D2B1F",
        contrastText: "#F7F3EC",
      },
      secondary: {
        main: "#3D2B1F",
        contrastText: "#F7F3EC",
      },
      success: {
        main: "#3B6D11",
        light: "#EAF3DE",
        contrastText: "#3B6D11",
      },
      warning: {
        main: "#854F0B",
        light: "#FAEEDA",
        contrastText: "#854F0B",
      },
      error: {
        main: "#7A1F1F",
        light: "#FCEBEB",
        contrastText: "#7A1F1F",
      },
      divider: "#7A4B2E26",
    },
    shape: {
      borderRadius: 16,
    },
    typography: {
      fontFamily: "var(--font-public-sans), 'Public Sans', sans-serif",
      h1: { fontFamily: "var(--font-fraunces), Fraunces, serif" },
      h2: { fontFamily: "var(--font-fraunces), Fraunces, serif" },
      h3: { fontFamily: "var(--font-fraunces), Fraunces, serif" },
      h4: { fontFamily: "var(--font-fraunces), Fraunces, serif", fontWeight: 600 },
      h5: { fontFamily: "var(--font-fraunces), Fraunces, serif", fontWeight: 600 },
      h6: { fontFamily: "var(--font-fraunces), Fraunces, serif", fontWeight: 600 },
      button: { textTransform: "none", fontWeight: 600 },
    },
    components: {
      MuiButton: {
        styleOverrides: {
          root: { borderRadius: 999, paddingLeft: 20, paddingRight: 20 },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            borderRadius: 20,
            border: "1px solid #7A4B2E1F",
            boxShadow: "none",
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            backgroundImage: "none",
          },
        },
      },
      MuiChip: {
        styleOverrides: {
          root: { fontWeight: 600 },
        },
      },
      MuiAppBar: {
        styleOverrides: {
          root: {
            backgroundColor: "#F7F3EC",
            color: "#251F1A",
            boxShadow: "none",
            borderBottom: "1px solid #7A4B2E1F",
          },
        },
      },
      MuiDrawer: {
        styleOverrides: {
          paper: {
            backgroundColor: "#F7F3EC",
            borderRight: "1px solid #7A4B2E1F",
          },
        },
      },
    },
  },
  frFR,
);

export default theme;
