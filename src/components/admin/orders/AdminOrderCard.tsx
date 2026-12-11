import { useEffect, useState } from "react";
import {
    Box,
    Button,
    Paper,
    Checkbox,
    Stack,
    Typography,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import {
    safeParseJson,
    cleanProductName,
    addressToLines,
} from "./adminOrdersUtils";

type SnapshotItem = {
    id: string;
    name: string;
    price: number;
    category: string | null;
    image: string | null;
    qty: number;
};

type Sale = {
    id: number;
    order_code: string;
    user_id: number | null;
    customer_name: string | null;
    customer_email: string | null;
    items_snapshot: any;
    discount: number;
    total: number;
    status: "received" | "in_progress" | "sent" | "completed";
    delivery_address: any;
    payment_status: string | null;
    payment_method: string | null;
    created_at: string;
};

type Props = {
    order: Sale;
    activeKey: "received" | "in_progress" | "completed";

    selected: boolean;
    onToggleSelected: (id: number) => void;

    onOpenTimeline: (
        e: React.MouseEvent<HTMLElement>,
        orderId: number
    ) => void;
};

export default function AdminOrderCard({
    order: o,
    activeKey,
    selected,
    onToggleSelected,
    onOpenTimeline,
}: Props) {
    const snap = safeParseJson(o.items_snapshot) as SnapshotItem[];
    const addrLines = addressToLines(o.delivery_address);

    const paymentStatus = String(o.payment_status ?? "-");
    const paymentMethod = String(o.payment_method ?? "-");

    const list = Array.isArray(snap) ? snap : [];

    const lines = list.map((it, idx) => ({
        key: `${o.id}-${idx}`,
        name: cleanProductName(it?.name),
        qty: Number(it?.qty ?? 1),
    }));

    const isSelectable =
        (activeKey === "received" && o.status === "received") ||
        (activeKey === "in_progress" && o.status === "in_progress");

    const [isNewOrder, setIsNewOrder] = useState(false);

    useEffect(() => {
        if (activeKey !== "received" || o.status !== "received") {
            setIsNewOrder(false);
            return;
        }

        const createdAt = new Date(o.created_at).getTime();
        const expiresAt = createdAt + 60 * 60 * 1000;
        const remaining = expiresAt - Date.now();

        if (remaining <= 0) {
            setIsNewOrder(false);
            return;
        }

        setIsNewOrder(true);

        const timer = window.setTimeout(() => {
            setIsNewOrder(false);
        }, remaining);

        return () => {
            window.clearTimeout(timer);
        };
    }, [o.created_at, o.status, activeKey]);

    return (
        <Paper
            elevation={0}
            sx={{
                position: "relative",
                p: 2,
                borderRadius: 2,
                border: "1px solid rgba(230, 81, 0, 0.28)",
                bgcolor: "#fff4e1",
                overflow: "visible",
            }}
        >
            <Stack
                sx={{
                    mt: { xs: 0, sm: -0.2, md: -0.2 },
                }}
            >
                {/* HEADER MOBILE */}
                <Stack
                    sx={{
                        display: { xs: "flex", sm: "none" },
                        gap: 0.8,
                    }}
                >
                    <Stack
                        direction="row"
                        alignItems="center"
                        justifyContent="space-between"
                        gap={1}
                    >
                        <Typography
                            sx={{
                                fontSize: 18.5,
                                fontWeight: 900,
                                color: "#1e5bb8",
                                lineHeight: 1.1,
                                minWidth: 0,
                                flex: 1,
                            }}
                        >
                            Order: {o.order_code}

                            <Box
                                component="span"
                                sx={{
                                    color: "rgba(0,0,0,0.40)",
                                    fontWeight: 800,
                                    fontSize: "0.78rem",
                                }}
                            >
                                {" "}• #{o.id}
                            </Box>

                            {activeKey === "in_progress" &&
                                o.status === "sent" && (
                                    <>
                                        <Box
                                            component="span"
                                            sx={{
                                                ml: 0.8,
                                                color: "rgba(0,0,0,0.35)",
                                                fontWeight: 800,
                                                fontSize: "0.72rem",
                                                verticalAlign: "middle",
                                            }}
                                        >
                                            •
                                        </Box>

                                        <Box
                                            component="span"
                                            sx={{
                                                ml: 0.8,
                                                color: "#f06612",
                                                fontWeight: 800,
                                                fontSize: {
                                                    xs: "0.58rem",
                                                    sm: "0.66rem",
                                                },
                                                letterSpacing: "0.06em",
                                                textTransform: "uppercase",
                                                verticalAlign: "middle",
                                                whiteSpace: "nowrap",
                                            }}
                                        >
                                            Awaiting delivery confirmation
                                        </Box>
                                    </>
                                )}

                            {isNewOrder && (
                                <Box
                                    component="span"
                                    sx={{
                                        ml: 0.8,
                                        color: "#2e7d32",
                                        fontWeight: 900,
                                        fontSize: "0.62rem",
                                        letterSpacing: "0.10em",
                                        textTransform: "uppercase",
                                        verticalAlign: "middle",
                                    }}
                                >
                                    New
                                </Box>
                            )}
                        </Typography>

                        <Stack
                            direction="row"
                            alignItems="center"
                            gap={0.3}
                        >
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
                                    transform: "translateY(-5px)",
                                    color: "rgba(0,0,0,0.65)",

                                    "& .MuiButton-endIcon": {
                                        marginLeft: "2px",
                                        marginTop: "-2px",
                                    },
                                }}
                            >
                                Timeline
                            </Button>

                            {isSelectable && (
                                <Checkbox
                                    checked={selected}
                                    onChange={() => onToggleSelected(o.id)}
                                    size="small"
                                    sx={{
                                        p: 0.2,
                                        color: "#1e5bb8",
                                        transform: "translateY(-5px)",

                                        "&.Mui-checked": {
                                            color: "#1e5bb8",
                                        },
                                    }}
                                />
                            )}
                        </Stack>
                    </Stack>
                </Stack>

                {/* HEADER DESKTOP */}
                <Stack
                    direction="row"
                    alignItems="center"
                    justifyContent="space-between"
                    gap={1}
                    sx={{
                        display: { xs: "none", sm: "flex" },
                    }}
                >
                    <Typography
                        sx={{
                            fontSize: 19,
                            fontWeight: 900,
                            color: "#1e5bb8",
                        }}
                    >
                        Order: {o.order_code}

                        <Box
                            component="span"
                            sx={{
                                color: "rgba(0,0,0,0.40)",
                                fontWeight: 800,
                                fontSize: "0.84rem",
                            }}
                        >
                            {" "}• #{o.id}
                        </Box>

                        {activeKey === "in_progress" &&
                            o.status === "sent" && (
                                <>
                                    <Box
                                        component="span"
                                        sx={{
                                            ml: 0.8,
                                            color: "rgba(0,0,0,0.35)",
                                            fontWeight: 800,
                                            fontSize: "0.72rem",
                                            verticalAlign: "middle",
                                        }}
                                    >
                                        •
                                    </Box>

                                    <Box
                                        component="span"
                                        sx={{
                                            ml: 0.8,
                                            color: "#f06612",
                                            fontWeight: 800,
                                            fontSize: {
                                                xs: "0.58rem",
                                                sm: "0.66rem",
                                            },
                                            letterSpacing: "0.06em",
                                            textTransform: "uppercase",
                                            verticalAlign: "middle",
                                            whiteSpace: "nowrap",
                                        }}
                                    >
                                        Awaiting delivery confirmation
                                    </Box>
                                </>
                            )}

                        {isNewOrder && (
                            <Box
                                component="span"
                                sx={{
                                    ml: 0.8,
                                    color: "#2e7d32",
                                    fontWeight: 900,
                                    fontSize: "0.66rem",
                                    letterSpacing: "0.10em",
                                    textTransform: "uppercase",
                                    verticalAlign: "middle",
                                }}
                            >
                                New
                            </Box>
                        )}
                    </Typography>

                    <Stack
                        direction="row"
                        alignItems="center"
                        gap={0.6}
                    >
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
                                transform: "translateY(-6px)",

                                "& .MuiButton-endIcon": {
                                    marginLeft: "3px",
                                    marginTop: "-2px",
                                },
                            }}
                        >
                            Timeline
                        </Button>

                        {isSelectable && (
                            <Checkbox
                                checked={selected}
                                onChange={() => onToggleSelected(o.id)}
                                size="small"
                                sx={{
                                    p: 0.3,
                                    color: "#1e5bb8",
                                    transform: "translateY(-6px)",

                                    "&.Mui-checked": {
                                        color: "#1e5bb8",
                                    },
                                }}
                            />
                        )}
                    </Stack>
                </Stack>

                {/* CUSTOMER + DELIVERY */}
                <Box sx={{ mt: 1.1 }}>
                    <Stack spacing={0.15}>
                        <Typography
                            sx={{
                                fontSize: "0.92rem",
                                lineHeight: 1.3,
                            }}
                        >
                            <b>{o.customer_name ?? "Guest"}</b>

                            {o.customer_email
                                ? ` • ${o.customer_email}`
                                : ""}

                            {o.user_id
                                ? ` • User ID: ${o.user_id}`
                                : " • Guest order"}
                        </Typography>

                        <Typography
                            sx={{
                                fontSize: "0.86rem",
                                lineHeight: 1.3,
                                color: "#333",
                                overflowWrap: "anywhere",
                            }}
                        >
                            <b>Delivery:</b>{" "}
                            {addrLines
                                ? [addrLines.line1, addrLines.line2]
                                    .filter(Boolean)
                                    .join(", ")
                                : "-"}
                        </Typography>
                    </Stack>
                </Box>

                {/* ITEMS */}
                {lines.length > 0 && (
                    <Box sx={{ mt: 0.8 }}>
                        <Typography
                            sx={{
                                fontSize: "0.6rem",
                                fontWeight: 900,
                                letterSpacing: "0.10em",
                                textTransform: "uppercase",
                                color: "rgba(0,0,0,0.55)",
                                mb: 0.3,
                            }}
                        >
                            Items
                        </Typography>

                        <Box>
                            {lines.map((p) => (
                                <Typography
                                    key={p.key}
                                    sx={{
                                        fontSize: "0.9rem",
                                        color: "#333",
                                    }}
                                >
                                    • {p.name} <b>x{p.qty}</b>
                                </Typography>
                            ))}
                        </Box>
                    </Box>
                )}

                {/* TOTAL + ACTION */}
                <Stack
                    direction="row"
                    alignItems="center"
                    justifyContent="space-between"
                    gap={1.5}
                    sx={{
                        mt: 1.1,
                        mb: -0.1,
                    }}
                >
                    <Typography
                        sx={{
                            fontSize: "0.92rem",
                            color: "#333",
                            minWidth: 0,
                        }}
                    >
                        <b>
                            Total: ${Number(o.total).toFixed(2)}
                        </b>

                        {Number(o.discount) > 0 && (
                            <span>
                                {" "}
                                (Discount:
                                -${Number(o.discount).toFixed(2)})
                            </span>
                        )}

                        <span
                            style={{
                                color: "rgba(0,0,0,0.65)",
                            }}
                        >
                            {" "}• {paymentStatus}
                            {" "}• {paymentMethod}
                        </span>
                    </Typography>
                </Stack>
            </Stack>
        </Paper>
    );
}