import React from "react";
import CheckoutOrderSummary from "./CheckoutOrderSummary";
import CheckoutContactSection from "./CheckoutContactSection";
import CheckoutDeliverySection from "./CheckoutDeliverySection";
import CheckoutPaymentSection from "./CheckoutPaymentSection";
import CheckoutMobileFooter from "./CheckoutMobileFooter";
import ProductsTitleBar from "../TitleBar";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import type { StripePaymentHandle } from "./CheckoutPaymentSection";
import CheckoutFormSummary from "./CheckoutFormSummary";
import type { Meal } from "../../context/context";
import { Typography } from "@mui/material";

type AddressState = {
    street: string;
    city: string;
    apt: string;
    state: string;
    zip: string;
    country: string;
};

type CheckoutMobileFormProps = {
    order: Meal[];
    totalItems: number;
    subtotalLabel: string;
    discount: number;
    discountLabel: string;
    taxLabel: string;
    deliveryFee: number;
    deliveryLabel: string;
    grandTotalLabel: string;
    resolveImgSrc: (img?: string) => string;
    imageStylesByIdOrderSummary: Record<string, React.CSSProperties>;
    cleanProductName: (name: string) => string;
    incItem: (productId: string) => void;
    decItem: (productId: string) => void;
    handleClearCart: () => void;
    fullName: string;
    email: string;
    isLogged: boolean;
    tfBlueLabelSx: any;
    onFullNameChange: (value: string) => void;
    onEmailChange: (value: string) => void;
    address: AddressState;
    streetText: string;
    onStreetTextChange: (value: string) => void;
    onAddressChange: React.Dispatch<React.SetStateAction<AddressState>>;
    submitting: boolean;
    orderLength: number;
    onPay: () => void;
    isEditingForm: boolean;
    clientSecret: string;
    paymentLoading: boolean;
    paymentRef: React.RefObject<StripePaymentHandle>;
    onStripeFocusChange: (focused: boolean) => void;
};

const stripePromise = loadStripe(
    import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY,
    {
        developerTools: {
            assistant: {
                enabled: false,
            },
        },
    }
);

export default function CheckoutMobileForm({
    order,
    totalItems,
    subtotalLabel,
    discount,
    discountLabel,
    taxLabel,
    deliveryFee,
    deliveryLabel,
    grandTotalLabel,
    resolveImgSrc,
    imageStylesByIdOrderSummary,
    cleanProductName,
    incItem,
    decItem,
    handleClearCart,
    fullName,
    email,
    isLogged,
    tfBlueLabelSx,
    onFullNameChange,
    onEmailChange,
    address,
    streetText,
    onStreetTextChange,
    onAddressChange,
    submitting,
    orderLength,
    onPay,
    isEditingForm,
    clientSecret,
    paymentLoading,
    paymentRef,
    onStripeFocusChange,
}: CheckoutMobileFormProps) {

    const [keyboardOpen, setKeyboardOpen] = React.useState(false);

    React.useEffect(() => {
        const viewport = window.visualViewport;

        if (!viewport) return;

        const handleViewportResize = () => {
            const keyboardHeight =
                window.innerHeight - viewport.height;

            setKeyboardOpen(keyboardHeight > 150);
        };

        handleViewportResize();

        viewport.addEventListener("resize", handleViewportResize);

        return () => {
            viewport.removeEventListener(
                "resize",
                handleViewportResize
            );
        };
    }, []);

    return (
        <Box
            sx={{
                minHeight: "100svh",
                display: "flex",
                flexDirection: "column",
                bgcolor: "#fff",
                position: "relative",
            }}
        >
            <Box
                sx={{
                    display: isEditingForm ? "none" : "block",
                }}
            >
                <ProductsTitleBar title="Checkout" />
            </Box>

            <Box
                sx={{
                    position: "relative",
                    zIndex: 1,
                    px: 2.5,
                    pt: isEditingForm
                        ? "calc(env(safe-area-inset-top) + 70px)"
                        : "160px",
                    pb: isEditingForm
                        ? keyboardOpen
                            ? 0
                            : 2
                        : "calc(110px + env(safe-area-inset-bottom))",
                    width: "100%",
                    maxWidth: 490,
                    mx: "auto",
                }}
            >
                {!isEditingForm && (
                    <Box sx={{ pb: 2 }}>
                        <CheckoutOrderSummary
                            order={order}
                            totalItems={totalItems}
                            subtotalLabel={subtotalLabel}
                            discount={discount}
                            discountLabel={discountLabel}
                            taxLabel={taxLabel}
                            deliveryFee={deliveryFee}
                            deliveryLabel={deliveryLabel}
                            grandTotalLabel={grandTotalLabel}
                            resolveImgSrc={resolveImgSrc}
                            imageStylesByIdOrderSummary={imageStylesByIdOrderSummary}
                            cleanProductName={cleanProductName}
                            incItem={incItem}
                            decItem={decItem}
                            handleClearCart={handleClearCart}
                        />
                    </Box>
                )}

                <CheckoutContactSection
                    fullName={fullName}
                    email={email}
                    isLogged={isLogged}
                    isEditingForm={isEditingForm}
                    tfBlueLabelSx={tfBlueLabelSx}
                    mobile
                    onFullNameChange={onFullNameChange}
                    onEmailChange={onEmailChange}
                />

                <CheckoutDeliverySection
                    address={address}
                    streetText={streetText}
                    tfBlueLabelSx={tfBlueLabelSx}
                    mobile
                    onStreetTextChange={onStreetTextChange}
                    onAddressChange={onAddressChange}
                />

                {clientSecret ? (
                    <Elements
                        key={clientSecret}
                        stripe={stripePromise}
                        options={{
                            clientSecret,
                        }}
                    >
                        <CheckoutPaymentSection
                            ref={paymentRef}
                            mobile
                            onFocusChange={onStripeFocusChange}
                        />
                    </Elements>
                ) : paymentLoading ? (
                    <Box
                        sx={{
                            py: 2,
                            textAlign: "center",
                            color: "text.secondary",
                            fontSize: "0.85rem",
                        }}
                    >
                        Loading payment...
                    </Box>
                ) : order.length === 0 ? null : (
                    <Typography
                        align="center"
                        sx={{
                            py: 2,
                            color: "error.main",
                            fontSize: "0.85rem",
                        }}
                    >
                        Payment could not be loaded.
                    </Typography>
                )}

                {isEditingForm && (
                    <CheckoutFormSummary
                        totalItems={totalItems}
                        subtotalLabel={subtotalLabel}
                        discount={discount}
                        discountLabel={discountLabel}
                        taxLabel={taxLabel}
                        deliveryFee={deliveryFee}
                        deliveryLabel={deliveryLabel}
                        grandTotalLabel={grandTotalLabel}
                    />
                )}

                {isEditingForm && (
                    <Button
                        fullWidth
                        variant="contained"
                        disabled={
                            submitting ||
                            paymentLoading ||
                            !clientSecret ||
                            orderLength === 0
                        }
                        onClick={onPay}
                        sx={{
                            mt: 2,
                            height: 46,
                            borderRadius: 2,
                            textTransform: "uppercase",
                            bgcolor: "#1e5bb8",
                            color: "#fff",
                            letterSpacing: "0.12em",
                            fontWeight: 900,
                            fontSize: "0.84rem",

                            "&:hover": {
                                bgcolor: "#164a99",
                            },

                            "&.Mui-disabled": {
                                bgcolor: "rgba(30, 91, 184, 0.35)",
                                color: "rgba(255,255,255,0.75)",
                            },
                        }}
                    >
                        {submitting
                            ? "Processing..."
                            : `Submit Payment ${grandTotalLabel}`}
                    </Button>
                )}
            </Box>

            <CheckoutMobileFooter
                grandTotalLabel={grandTotalLabel}
                submitting={submitting}
                orderLength={orderLength}
                onPay={onPay}
                isEditingForm={isEditingForm}
            />
        </Box>
    );
}