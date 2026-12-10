import Box from "@mui/material/Box";

import FastFuelCheckoutLogo from "../../assets/fast-fuel-checkout.png";

export default function CheckoutStatusHeader() {
    return (
        <Box
            sx={{
                position: "fixed",
                top: 0,
                left: 0,
                right: 0,
                zIndex: (theme) => theme.zIndex.appBar + 1,
                width: "100%",

                pt: "env(safe-area-inset-top)",
                bgcolor: "#ffffff",

                borderBottom:
                    "1px solid rgba(13,71,161,0.08)",

                "&::before": {
                    content: '""',
                    position: "absolute",
                    left: 0,
                    right: 0,
                    top: "-80px",
                    height: "80px",
                    bgcolor: "#ffffff",
                    pointerEvents: "none",
                },
            }}
        >
            <Box
                sx={{
                    height: { xs: 65, md: 77.7 },
                    px: {
                        xs: 2,
                        sm: 2.5,
                        md: 3,
                    },
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                }}
            >
                <Box
                    component="img"
                    src={FastFuelCheckoutLogo}
                    alt=""
                    aria-hidden="true"
                    sx={{
                        width: { xs: 58, md: 72},
                        height: { xs: 58, md: 72 },
                        objectFit: "contain",
                        opacity: 0.55,
                        pointerEvents: "none",
                        transform: "scaleX(1.08)",
                        userSelect: "none",
                    }}
                />
            </Box>
        </Box>
    );
}