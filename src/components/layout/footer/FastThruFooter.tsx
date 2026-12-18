import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

export default function FastThruFooter() {
    return (
        <>
            <Typography
                sx={{
                    display: {
                        xs: "none",
                        md: "block",
                    },

                    position: "fixed",
                    left: "50%",
                    transform: "translateX(-50%)",
                    bottom: 32.5,

                    fontSize: "0.84rem",
                    fontWeight: 700,
                    letterSpacing: "0.05em",

                    color: "rgba(13, 71, 161, 0.14)",

                    zIndex: -201,

                    userSelect: "none",
                    pointerEvents: "none",
                }}
            >
                © 2026 Fast Fuel.
            </Typography>

            <Box
                sx={{
                    display: {
                        xs: "none",
                        md: "block",
                    },

                    position: "fixed",
                    left: 0,
                    right: 0,
                    bottom: 0,

                    height: "26px",

                    bgcolor: "#e65100",

                    zIndex: 1200,
                }}
            />
        </>
    );
}