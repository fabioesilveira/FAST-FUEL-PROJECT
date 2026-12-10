import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import ExitToAppIcon from "@mui/icons-material/ExitToApp";
import { useNavigate } from "react-router-dom";

import FastFuelCheckoutLogo from "../assets/fast-fuel-checkout.png";

import { useAppAlert } from "../hooks/useAppAlert";
import { useAppContext } from "../context/context";

type CheckoutTitleBarProps = {
    showExit?: boolean;
};

export default function CheckoutTitleBar({
    showExit = true,
}: CheckoutTitleBarProps) {
    const navigate = useNavigate();
    const { order } = useAppContext();

    const { confirmAlert, AlertUI, ConfirmUI } = useAppAlert({
        vertical: "top",
        horizontal: "center",
    });

    function handleExitCheckout() {
        if (!order || order.length === 0) {
            navigate("/");
            return;
        }

        confirmAlert({
            title: "Almost there!",
            message:
                "You are so close to finishing your order. Are you sure you want to exit?",
            confirmText: "Yes, exit",
            cancelText: "No, stay",
            onConfirm: () => navigate("/"),
            onCancel: () => { },
            onDismiss: () => { },
        });
    }

    return (
        <>
            {AlertUI}
            {ConfirmUI}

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
                        position: "relative",
                        height: { xs: 65, md: 77.7 },
                        px: {
                            xs: 2,
                            sm: 2.5,
                            md: 3,
                        },
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "flex-start",
                    }}
                >
                    <Box
                        component="img"
                        src={FastFuelCheckoutLogo}
                        alt=""
                        aria-hidden="true"
                        sx={{
                            width: { xs: 58, md: 76 },
                            height: { xs: 58, md: 76 },
                            objectFit: "contain",
                            opacity: 0.55,
                            pointerEvents: "none",
                            userSelect: "none",
                            transform: "scaleX(1.08)",
                            ml: -2.9,
                        }}
                    />

                    {showExit && (
                        <Button
                            variant="contained"
                            onClick={handleExitCheckout}
                            onPointerUp={(event) =>
                                (event.currentTarget as HTMLButtonElement).blur()
                            }
                            startIcon={<ExitToAppIcon />}
                            sx={{
                                position: "absolute",
                                right: {
                                    xs: 16,
                                    sm: 20,
                                    md: 24,
                                },
                                minWidth: "unset",
                                height: {
                                    xs: 38,
                                    sm: 40,
                                    md: 42,
                                },
                                px: {
                                    xs: 1.4,
                                    sm: 1.7,
                                    md: 2,
                                },
                                mr: -1,
                                borderRadius: 2,
                                bgcolor: "#e65100",
                                color: "#ffe0c7",
                                fontWeight: 800,
                                fontSize: {
                                    xs: "0.72rem",
                                    md: "0.82rem",
                                },
                                letterSpacing: "0.06em",
                                textTransform: "uppercase",
                                WebkitTapHighlightColor: "transparent",

                                "& .MuiButton-startIcon": {
                                    mr: {
                                        xs: "3px",
                                        md: "5px",
                                    },

                                    "& svg": {
                                        fontSize: {
                                            xs: 18,
                                            md: 20,
                                        },
                                    },
                                },

                                "@media (hover: hover) and (pointer: fine)": {
                                    "&:hover": {
                                        bgcolor: "#b33f00",
                                    },
                                },

                                "@media (hover: none) and (pointer: coarse)": {
                                    "&:focus, &:focus-visible, &.Mui-focusVisible": {
                                        bgcolor: "#e65100",
                                    },
                                },
                            }}
                        >
                            Exit
                        </Button>
                    )}
                </Box>
            </Box>
        </>
    );
}