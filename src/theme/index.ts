import { createTheme } from "@mui/material/styles";
import { alpha } from "@mui/material";

export const getTheme = (mode: 'light' | 'dark') =>
    createTheme({
        palette: {
            mode,

            ...(mode === 'light' ? {
                
                primary: {
                    main: "#1976d2",
                    light: "#42a5f5",
                    dark: "#1565c0",
                    contrastText: "#fff",
                },
                secondary: {
                    main: "#9c27b0",
                },
                error: {
                    main: "#d32f2f",
                },
                warning: {
                    main: "#ed6c02",
                },
                info: {
                    main: "#0288d1",
                },
                success: {
                    main: "#2e7d32",
                },
                background: {
                    default: "#f7f7f7",
                    paper: "#ffffff",
                },
                text: {
                    primary: "#1e1e1e",
                    secondary: "#5f6368",
                },
            } : {
                primary: { main: "#90caf9" },
                secondary: { main: "#ce93d8" },
                error: {
                    main: "#d32f2f",
                },
                warning: {
                    main: "#ed6c02",
                },
                info: {
                    main: "#0288d1",
                },
                success: {
                    main: "#2e7d32",
                },
                background: {
                    default: "#121212",
                    paper: "#1e1e1e",
                },
                text: {
                    primary: "#ffffff",
                    secondary: "#bdbdbd",
                },
            }
            )
        },

        typography: {
            fontFamily: `"Poppins","Inter", "Roboto", "Helvetica", "Arial", sans-serif`,

            h1: {
                fontWeight: 600,
                fontSize: "clamp(1.8rem, 2.5vw, 2.2rem)",
                lineHeight: 1.2,
            },

            h2: {
                fontWeight: 600,
                fontSize: "clamp(1.5rem, 2vw, 1.8rem)",
                lineHeight: 1.25,
            },

            h3: {
                fontWeight: 600,
                fontSize: "clamp(1.25rem, 1.8vw, 1.5rem)",
                lineHeight: 1.3,
            },

            h4: {
                fontWeight: 600,
                fontSize: "clamp(1.1rem, 1.5vw, 1.25rem)",
                lineHeight: 1.35,
            },

            body1: {
                fontSize: "clamp(0.95rem, 1vw, 1rem)",
                lineHeight: 1.6,
            },

            body2: {
                fontSize: "clamp(0.85rem, 0.9vw, 0.875rem)",
                lineHeight: 1.55,
            },

            button: {
                textTransform: "none",
                fontWeight: 500,
                fontSize: "clamp(0.85rem, 0.9vw, 0.875rem)",
            },
        },

        shape: {
            borderRadius: 8,
        },

        spacing: 8,

        components: {

            MuiButton: {
                styleOverrides: {
                    root: ({ theme }) => ({
                        borderRadius: 6,
                        paddingLeft: theme.spacing(2),
                        paddingRight: theme.spacing(2),
                    }),
                },
            },

            // Cards
            MuiCard: {
                styleOverrides: {
                    root: {
                        borderRadius: 5,
                    },
                },
            },

            // TextField
            MuiTextField: {
                defaultProps: {
                    size: "small",
                    fullWidth: true,
                },
            },

            MuiOutlinedInput: {
                styleOverrides: {
                    root: {
                        borderRadius: 6,
                    },
                },
            },

            // Sidebar ListItemButton Hover & Selected
            MuiListItemButton: {
                styleOverrides: {
                    root: ({ theme }) => ({
                        paddingLeft: theme.spacing(2),
                        paddingRight: theme.spacing(2),

                        color: theme.palette.text.secondary,

                        "& .MuiListItemIcon-root": {
                            color: "inherit",
                            minWidth: 36,
                        },

                        "& .MuiListItemText-primary": {
                            fontWeight: 500,
                        },

                        "&:hover": {
                            backgroundColor: alpha(theme.palette.primary.main, 0.08),
                            color: theme.palette.primary.main,
                        },

                        "&.Mui-selected": {
                            backgroundColor: alpha(theme.palette.primary.main, 0.15),
                            color: theme.palette.primary.main,

                            "& .MuiListItemText-primary": {
                                fontWeight: 600,
                            },
                        },

                        "&.Mui-selected:hover": {
                            backgroundColor: alpha(theme.palette.primary.main, 0.25),
                        },
                    }),
                },
            },



            // Table Header for admin dashboards
            MuiTableHead: {
                styleOverrides: {
                    root: ({ theme }) => ({
                        backgroundColor: theme.palette.background.paper,
                    }),
                },
            },

            //Table cell
            MuiTableCell: {
                styleOverrides: {
                    root: ({ theme }) => ({
                        backgroundColor: theme.palette.background.paper,
                    }),
                }
            },

            //Appbar
            MuiAppBar: {
                styleOverrides: {
                    root: ({ theme }) => ({
                        backgroundColor: theme.palette.background.paper,
                        borderLeft: 0
                    })
                },
            },
        },
    });
