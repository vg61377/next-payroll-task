import { Components, Theme } from "@mui/material/styles";

const components: Components<Omit<Theme, "components">> = {
  // 🔹 Button
  MuiButton: {
    styleOverrides: {
      root: {
        borderRadius: "8px",
        textTransform: "none",
        fontWeight: 500,
        padding: "8px 16px",
        boxShadow: "none",
        transition: "all 0.2s ease-in-out",
        "&:hover": {
          boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
        },
      },
    },
  },

  // 🔹 TextField Defaults
  MuiTextField: {
    defaultProps: {
      variant: "outlined",
      fullWidth: true,
    },
  },

  // 🔹 OutlinedInput (base for TextField, Select, Autocomplete input)
  MuiOutlinedInput: {
    styleOverrides: {
      root: {
        borderRadius: "8px",
        backgroundColor: "#fff",
        fontSize: "14px",
        minHeight: "44px", // ✅ Unified height
        transition: "all 0.2s ease-in-out",
        "&:hover .MuiOutlinedInput-notchedOutline": {
          borderColor: "#1976d2",
        },
        "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
          borderColor: "#1976d2",
          boxShadow: "0 0 0 2px rgba(25,118,210,0.1)",
        },
      },
      input: {
        padding: "10px 14px !important", // ✅ consistent input padding
      },
      notchedOutline: {
        borderColor: "#ccc",
      },
    },
  },

  // 🔹 Autocomplete — force same height and padding
  MuiAutocomplete: {
    styleOverrides: {
      root: {
        "& .MuiOutlinedInput-root": {
          minHeight: "44px !important", // ✅ same height
          padding: "0 !important", // remove extra internal padding
          "& input": {
            padding: "10px 14px !important", // ✅ match TextField padding
            minHeight: "unset !important",
          },
        },
      },
      inputRoot: {
        padding: "0 !important",
      },
      popupIndicator: {
        color: "#555",
      },
      clearIndicator: {
        color: "#888",
      },
    },
  },

  // 🔹 Input Label
  MuiInputLabel: {
    styleOverrides: {
      root: {
        fontSize: "14px",
        color: "#666",
        "&.Mui-focused": {
          color: "#1976d2",
        },
      },
    },
  },

  // 🔹 Select
  MuiSelect: {
    styleOverrides: {
      outlined: {
        borderRadius: "8px",
        backgroundColor: "#fff",
        transition: "all 0.2s ease-in-out",
      },
      select: {
        padding: "10px 14px !important", // ✅ same as TextField
        minHeight: "44px",
      },
      icon: {
        color: "#555",
      },
    },
  },

  // 🔹 Menu Items
  MuiMenuItem: {
    styleOverrides: {
      root: {
        fontSize: "14px",
        borderRadius: "4px",
        "&.Mui-selected": {
          backgroundColor: "rgba(25,118,210,0.1)",
        },
        "&:hover": {
          backgroundColor: "rgba(25,118,210,0.08)",
        },
      },
    },
  },
};

export default components;
