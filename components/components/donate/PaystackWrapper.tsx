"use client";
import React from "react";
// note: react-paystack is dynamically imported on the client to avoid SSR/window issues

export interface PaystackConfig {
  reference: string;
  email: string;
  firstname?: string;
  lastname?: string;
  // aliases for existing components using camelCase
  firstName?: string;
  lastName?: string;
  phone?: string;
  label?: string;
  amount: number; // in smallest currency unit
  publicKey?: string;
  currency?: string;
  onSuccess?: (res: any) => void;
  onClose?: () => void;
}

const PaystackWrapper: React.FC<PaystackConfig> = (props) => {
  const publicKey =
    props.publicKey ||
    (process.env.NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY as string) ||
    // some environments may have stored the public key under this name
    (process.env.NEXT_PUBLIC_PAYSTACK_SECRET_KEY as string) ||
    "";

  // react-paystack expects a specific prop shape; cast to any to avoid strict type coupling
  const paystackProps: any = {
    reference: props.reference,
    email: props.email,
    firstname: props.firstname || props.firstName,
    lastname: props.lastname || props.lastName,
    phone: props.phone,
    label: props.label,
    amount: props.amount,
    publicKey,
    currency: props.currency || "KES",
    onSuccess: props.onSuccess,
    onClose: props.onClose,
  };

  const [PaystackBtn, setPaystackBtn] = React.useState<any | null>(null);

  React.useEffect(() => {
    let mounted = true;
    // dynamically import react-paystack only on the client
    import("react-paystack")
      .then((mod) => {
        if (mounted && mod && mod.PaystackButton)
          setPaystackBtn(() => mod.PaystackButton);
      })
      .catch(() => {
        // ignore; we'll fallback to inline flow
      });
    return () => {
      mounted = false;
    };
  }, []);

  // Inline script loader fallback (used if react-paystack isn't available yet)
  const loadPaystackScript = (): Promise<void> => {
    return new Promise((resolve, reject) => {
      if (typeof window === "undefined") return reject();
      if ((window as any).PaystackPop) return resolve();
      const script = document.createElement("script");
      script.src = "https://js.paystack.co/v1/inline.js";
      script.async = true;
      script.onload = () => resolve();
      script.onerror = () =>
        reject(new Error("Failed to load Paystack script"));
      document.body.appendChild(script);
    });
  };

  if (PaystackBtn) {
    if (!publicKey) {
      console.error(
        "Missing Paystack public key. Set NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY or pass publicKey prop."
      );
      return (
        <button
          disabled
          className="w-full bg-gray-300 text-white py-3 px-6 rounded-lg font-semibold"
          title="Missing Paystack public key"
        >
          {props.label || "Payment unavailable"}
        </button>
      );
    }
    // react-paystack's PaystackButton expects a `text` prop (not `label`) and
    // accepts `publicKey`, `email`, `amount`, `metadata`, `reference`, `onSuccess`, `onClose`.
    const rpProps: any = {
      email: paystackProps.email,
      amount: paystackProps.amount,
      publicKey: publicKey,
      reference: paystackProps.reference,
      metadata: {
        ...((paystackProps.metadata as any) || {}),
        custom_fields: [
          {
            display_name: "Donor",
            variable_name: "donor_name",
            value:
              `${paystackProps.firstname || ""} ${paystackProps.lastname || ""}`.trim(),
          },
        ],
      },
      currency: paystackProps.currency,
      onSuccess: paystackProps.onSuccess,
      onClose: paystackProps.onClose,
      text: props.label || "Continue to payment",
      className:
        "w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700 transition",
    };

    return <PaystackBtn {...rpProps} />;
  }

  // fallback: render a button that uses inline script
  const handleClick = async () => {
    try {
      if (!publicKey) {
        console.error(
          "Missing Paystack public key. Set NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY or pass publicKey prop."
        );
        alert("Payment is temporarily unavailable. Contact support.");
        return;
      }
      await loadPaystackScript();
      const handler = (window as any).PaystackPop.setup({
        key: publicKey,
        email: props.email,
        amount: props.amount,
        currency: props.currency || "KES",
        ref: props.reference,
        metadata: {
          custom_fields: [
            {
              display_name: "Donor",
              variable_name: "donor_name",
              value:
                `${props.firstname || props.firstName || ""} ${props.lastname || props.lastName || ""}`.trim(),
            },
          ],
        },
        onClose: () => {
          if (props.onClose) props.onClose();
        },
        callback: (res: any) => {
          if (props.onSuccess) props.onSuccess(res);
        },
      });
      handler.openIframe();
    } catch (err) {
      console.error("Paystack fallback failed", err);
    }
  };

  return (
    <button
      onClick={handleClick}
      className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700 transition"
    >
      {props.label || "Continue to payment"}
    </button>
  );
};

export default PaystackWrapper;
