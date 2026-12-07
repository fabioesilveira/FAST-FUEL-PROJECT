import {
    Box,
    Button,
    Paper,
    Stack,
    Typography,
} from "@mui/material";

import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

import type { Sale } from "../types";

import {
    safeParseItems,
    cleanProductName,
    formatPayment,
} from "../../../utils/orderHelpers";

type Props = {
    order: Sale;
    activeKey: "in_progress" | "completed";
    isMobile: boolean;

    onOpenTimeline: (
        e: React.MouseEvent<HTMLElement>,
        orderId: number
    ) => void;

    onConfirmReceived: (order: Sale) => void;
    onNotReceivedYet: () => void;
};

function normalizeCountry(v?: string) {
    const s = String(v || "").trim().toLowerCase();

    if (!s) return "USA";

    if (
        ["usa", "us", "u.s.", "u.s.a."].includes(s)
    ) {
        return "USA";
    }

    if (s.includes("united states")) {
        return "USA";
    }

    return String(v).trim();
}

function onlyStreet(v?: string) {
    return String(v || "")
        .split(",")[0]
        .trim();
}

function addressToLines(addr: any) {
    let a = addr;

    if (typeof addr === "string") {
        try {
            a = JSON.parse(addr);
        } catch {
            a = null;
        }
    }

    if (!a) return null;

    const street = onlyStreet(
        a.street ?? a.line1 ?? ""
    );

    const aptRaw = String(
        a.apt ?? a.line2 ?? ""
    ).trim();

    const apt = aptRaw
        ? `Apt ${aptRaw
            .replace(/^apt\s*/i, "")
            .trim()}`
        : "";

    const city = String(a.city ?? "").trim();
    const state = String(
        a.state ?? a.region ?? ""
    ).trim();

    const zip = String(
        a.zip ?? a.postalCode ?? ""
    ).trim();

    const country = normalizeCountry(
        a.country ?? ""
    );

    const line1 = [street, apt]
        .filter(Boolean)
        .join(" • ");

    const line2 = [
        city,
        state,
        zip,
        country,
    ]
        .filter(Boolean)
        .join(", ");

    return {
        line1: line1 || "-",
        line2,
    };
}

function addressOneLine(
    parts: {
        line1: string;
        line2?: string;
    } | null
) {
    if (!parts) return "-";

    return [parts.line1, parts.line2]
        .filter(Boolean)
        .join(", ");
}

export default function LoggedOrderCard({
    order: o,
    activeKey,
    isMobile,
    onOpenTimeline,
    onConfirmReceived,
    onNotReceivedYet,
}: Props) {
    const snap = safeParseItems(
        (o as any).items_snapshot
    );

    const cart = safeParseItems(o.items);

    const list =
        Array.isArray(snap) && snap.length > 0
            ? snap
            : Array.isArray(cart)
                ? cart
                : [];

    const addrLines = addressToLines(
        (o as any).delivery_address
    );

    const paymentText = formatPayment(
        (o as any).payment_method,
        (o as any).payment_status
    );

    const lines = list.map(
        (it: any, idx: number) => {
            const rawName = String(
                it?.name ??
                it?.product_name ??
                it?.title ??
                "Item"
            );

            return {
                key: `${o.id}-${idx}`,
                name: cleanProductName(rawName),
                qty: Number(
                    it?.qty ??
                    it?.quantity ??
                    it?.quantidade ??
                    1
                ),
            };
        }
    );

    const showReceivedPrompt =
        activeKey === "in_progress" &&
        o.status === "sent" &&
        !o.received_confirmed_at;

    const orderStatus = (() => {
        if (o.status === "received") {
            return {
                label: "New",
                color: "#2e7d32",
            };
        }

        if (o.status === "in_progress") {
            return {
                label: "Making",
                color: "#e65100",
            };
        }

        if (o.status === "sent") {
            return {
                label: "Sent",
                color: "#1e5bb8",
            };
        }

        return {
            label: "Delivered",
            color: "rgba(0,0,0,0.38)",
        };
    })();

    const statusLabel = (
        <Box
            component="span"
            sx={{
                ml: 0.8,
                color: orderStatus.color,
                fontWeight: 900,
                fontSize: {
                    xs: "0.62rem",
                    sm: "0.66rem",
                },
                letterSpacing: "0.10em",
                textTransform: "uppercase",
                display: "inline-block",
                transform: "translateY(-3px)",
            }}
        >
            {orderStatus.label}
        </Box>
    );

    return (
        <Paper
            key={o.id}
            elevation={0}
            sx={{
                position: "relative",
                p: isMobile ? 1.5 : 2,
                borderRadius: 2,
                border:
                    "1px solid rgba(230, 81, 0, 0.28)",
                bgcolor: "#fff4e1",
                overflow: "visible",
            }}
        >
            <Stack
                sx={{
                    mt: {
                        xs: 0,
                        sm: -0.2,
                        md: -0.2,
                    },
                }}
            >
                {/* HEADER MOBILE */}
                <Stack
                    direction="row"
                    alignItems="center"
                    justifyContent="space-between"
                    gap={1}
                    sx={{
                        display: {
                            xs: "flex",
                            sm: "none",
                        },
                    }}
                >
                    <Typography
                        sx={{
                            fontSize: 18.5,
                            fontWeight: 900,
                            color: "#1e5bb8",
                            lineHeight: 1.1,
                            minWidth: 0,
                        }}
                    >
                        Order: {o.order_code}

                        {statusLabel}
                    </Typography>

                    <Button
                        size="small"
                        onClick={(e) =>
                            onOpenTimeline(e, o.id)
                        }
                        endIcon={<ExpandMoreIcon />}
                        sx={{
                            minHeight: 22,
                            px: 0.6,
                            py: 0,
                            fontSize: "0.64rem",
                            letterSpacing: "0.06em",
                            textTransform: "uppercase",
                            fontWeight: 900,
                            color: "rgba(0,0,0,0.65)",
                            transform:
                                "translateY(-4px)",

                            "& .MuiButton-endIcon": {
                                marginLeft: "2px",
                                marginTop: "-2px",
                            },
                        }}
                    >
                        Timeline
                    </Button>
                </Stack>

                {/* HEADER DESKTOP */}
                <Stack
                    direction="row"
                    alignItems="center"
                    justifyContent="space-between"
                    gap={1}
                    sx={{
                        display: {
                            xs: "none",
                            sm: "flex",
                        },
                    }}
                >
                    <Typography
                        sx={{
                            fontSize: 19,
                            fontWeight: 900,
                            color: "#1e5bb8",
                            lineHeight: 1.1,
                        }}
                    >
                        Order: {o.order_code}

                        {statusLabel}
                    </Typography>

                    <Button
                        size="small"
                        onClick={(e) =>
                            onOpenTimeline(e, o.id)
                        }
                        endIcon={
                            <ExpandMoreIcon
                                sx={{ fontSize: 18 }}
                            />
                        }
                        sx={{
                            minHeight: 22,
                            px: 1,
                            py: 0,
                            fontSize: "0.68rem",
                            letterSpacing: "0.08em",
                            textTransform: "uppercase",
                            fontWeight: 900,
                            color: "rgba(0,0,0,0.65)",
                            transform:
                                "translateY(-6px)",

                            "& .MuiButton-endIcon": {
                                marginLeft: "3px",
                                marginTop: "-2px",
                            },
                        }}
                    >
                        Timeline
                    </Button>
                </Stack>

                {/* CUSTOMER + DELIVERY */}
                <Box sx={{ mt: 1.1 }}>
                    <Stack spacing={0.15}>
                        <Typography
                            sx={{
                                fontSize: "0.9rem",
                                lineHeight: 1.25,
                            }}
                        >
                            <b>
                                {o.customer_name ??
                                    "Guest"}
                            </b>
                        </Typography>

                        {(() => {
                            const addr =
                                addressOneLine(
                                    addrLines
                                );

                            return (
                                <Box sx={{ mt: 0 }}>
                                    <Typography
                                        sx={{
                                            display: {
                                                xs: "none",
                                                sm: "block",
                                            },
                                            fontSize:
                                                "0.86rem",
                                            lineHeight: 1.25,
                                            color: "#333",
                                            whiteSpace:
                                                "nowrap",
                                            overflow:
                                                "hidden",
                                            textOverflow:
                                                "ellipsis",
                                        }}
                                        title={addr}
                                    >
                                        <b>
                                            Delivery:
                                        </b>{" "}
                                        <span
                                            style={{
                                                color:
                                                    "rgba(0,0,0,0.72)",
                                            }}
                                        >
                                            {addr}
                                        </span>
                                    </Typography>

                                    <Typography
                                        sx={{
                                            display: {
                                                xs: "block",
                                                sm: "none",
                                            },
                                            fontSize:
                                                "0.86rem",
                                            lineHeight: 1.3,
                                            color: "#333",
                                            overflowWrap:
                                                "anywhere",
                                            wordBreak:
                                                "break-word",
                                            hyphens: "auto",
                                        }}
                                    >
                                        <b>
                                            Delivery:
                                        </b>{" "}
                                        <span
                                            style={{
                                                color:
                                                    "rgba(0,0,0,0.72)",
                                            }}
                                        >
                                            {addr}
                                        </span>
                                    </Typography>
                                </Box>
                            );
                        })()}
                    </Stack>
                </Box>

                {/* ITEMS */}
                {lines.length > 0 && (
                    <Box sx={{ mt: 0.8 }}>
                        <Typography
                            sx={{
                                fontSize: "0.6rem",
                                fontWeight: 900,
                                letterSpacing:
                                    "0.10em",
                                textTransform:
                                    "uppercase",
                                color:
                                    "rgba(0,0,0,0.55)",
                                mb: 0.3,
                                lineHeight: 1.1,
                            }}
                        >
                            Items
                        </Typography>

                        <Box>
                            {lines.map((p) => (
                                <Typography
                                    key={p.key}
                                    sx={{
                                        fontSize:
                                            "0.9rem",
                                        color: "#333",
                                        lineHeight: 1.35,
                                    }}
                                >
                                    • {p.name}{" "}
                                    <b>x{p.qty}</b>
                                </Typography>
                            ))}
                        </Box>
                    </Box>
                )}

                {/* TOTAL */}
                <Box sx={{ mt: 1.1, mb: -0.05 }}>
                    <Typography
                        sx={{
                            fontSize: "0.88rem",
                            lineHeight: 1.35,
                            color: "#333",
                        }}
                    >
                        <Box
                            component="span"
                            sx={{ fontWeight: 900 }}
                        >
                            Total: $
                            {Number(
                                o.total
                            ).toFixed(2)}
                        </Box>

                        {Number(o.discount) > 0
                            ? ` (Discount: -$${Number(
                                o.discount
                            ).toFixed(2)})`
                            : ""}{" "}
                        • {paymentText}
                    </Typography>
                </Box>
            </Stack>

            {/* DELIVERY CONFIRMATION POPUP */}
            {showReceivedPrompt && (
                <Box
                    sx={{
                        position: "absolute",
                        inset: 0,
                        zIndex: 5,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        px: 2,
                        pointerEvents: "none",
                    }}
                >
                    <Paper
                        elevation={8}
                        sx={{
                            width: {
                                xs:
                                    "calc(100% - 32px)",
                                sm: 330,
                            },
                            maxWidth: 330,
                            px: {
                                xs: 2,
                                sm: 2.4,
                            },
                            py: {
                                xs: 1.6,
                                sm: 1.8,
                            },
                            borderRadius: 2.5,
                            border:
                                "1px solid rgba(13, 71, 161, 0.16)",
                            bgcolor: "#ffffff",
                            boxShadow:
                                "0 10px 28px rgba(0,0,0,0.18)",
                            pointerEvents: "auto",
                        }}
                    >
                        <Typography
                            sx={{
                                color: "#0d47a1",
                                fontSize: {
                                    xs: "0.9rem",
                                    sm: "0.98rem",
                                },
                                fontWeight: 900,
                                textAlign: "center",
                                lineHeight: 1.25,
                            }}
                        >
                            Did you receive your order?
                        </Typography>

                        <Stack
                            direction="row"
                            justifyContent="center"
                            spacing={1}
                            sx={{ mt: 1.4 }}
                        >
                            <Button
                                variant="outlined"
                                size="small"
                                onClick={
                                    onNotReceivedYet
                                }
                                sx={{
                                    minWidth: 72,
                                    height: 30,
                                    px: 1.6,
                                    borderRadius: 999,
                                    borderColor:
                                        "#1e5bb8",
                                    color: "#1e5bb8",
                                    fontSize:
                                        "0.7rem",
                                    fontWeight: 800,
                                    textTransform:
                                        "none",

                                    "&:hover": {
                                        borderColor:
                                            "#164a96",
                                        color:
                                            "#164a96",
                                    },
                                }}
                            >
                                No
                            </Button>

                            <Button
                                variant="contained"
                                size="small"
                                onClick={() =>
                                    onConfirmReceived(o)
                                }
                                sx={{
                                    minWidth: 72,
                                    height: 30,
                                    px: 1.6,
                                    borderRadius: 999,
                                    bgcolor: "#1e5bb8",
                                    color: "#ffffff",
                                    fontSize:
                                        "0.7rem",
                                    fontWeight: 800,
                                    textTransform:
                                        "none",

                                    "&:hover": {
                                        bgcolor:
                                            "#164a96",
                                    },
                                }}
                            >
                                Yes
                            </Button>
                        </Stack>
                    </Paper>
                </Box>
            )}
        </Paper>
    );
}