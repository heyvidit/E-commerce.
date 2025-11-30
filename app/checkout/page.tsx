// app/checkout/page.tsx
"use client";

import React, { useState, ChangeEvent } from "react";
import { useCart } from "@/app/context/CartContext";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";
import axios from "axios";
import { toast } from "react-hot-toast";

// -----------------------------
// Types
// -----------------------------
type PaymentMethod = "razorpay" | "stripe" | "cod";

type CustomerInfo = {
  name: string;
  email: string;
  phone: string;
};

type ShippingInfo = {
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
};

type CartItemType = {
  _id: string;
  name: string;
  price: number;
  quantity: number;
  thumbnail?: string;
};

type OrderResponse = {
  message: string;
  orderId: string;
  orderNumber: string;
};

// -----------------------------
// Fake Payment Simulation
// -----------------------------
const simulatePayment = async (method: PaymentMethod) => {
  return new Promise<{ success: boolean; transactionId: string }>((resolve) =>
    setTimeout(
      () =>
        resolve({
          success: true,
          transactionId: `TXN_${method.toUpperCase()}_${Date.now()}`,
        }),
      1500
    )
  );
};

// -----------------------------
// CheckoutPage Component
// -----------------------------
export default function CheckoutPage() {
  const { state: cartItems, clearCart, loaded: cartLoaded } = useCart();
  const router = useRouter();
  const { theme } = useTheme();

  const [customer, setCustomer] = useState<CustomerInfo>({
    name: "",
    email: "",
    phone: "",
  });

  const [shipping, setShipping] = useState<ShippingInfo>({
    addressLine1: "",
    addressLine2: "",
    city: "",
    state: "",
    postalCode: "",
    country: "India",
  });

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("razorpay");
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{ [key: string]: boolean }>({});

  const totalPrice = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  const mainBg = theme === "dark" ? "bg-neutral-950" : "bg-white";
  const mainText = theme === "dark" ? "text-white" : "text-gray-900";
  const sectionBg = theme === "dark" ? "bg-neutral-900" : "bg-gray-50";
  const headingColor = theme === "dark" ? "text-yellow-400" : "text-orange-500";

  // -----------------------------
  // Handle Place Order
  // -----------------------------
  const handlePlaceOrder = async () => {
    if (!cartLoaded) {
      toast.loading("Loading cart, please wait...");
      return;
    }

    if (cartItems.length === 0) {
      toast.error("Your cart is empty");
      return;
    }

    const newErrors: { [key: string]: boolean } = {};

    // -----------------
    // Validation
    // -----------------
    if (!customer.name.trim()) newErrors["name"] = true;
    if (!customer.email.trim() || !/\S+@\S+\.\S+/.test(customer.email))
      newErrors["email"] = true;
    if (!customer.phone.trim()) newErrors["phone"] = true;
    if (!shipping.addressLine1.trim()) newErrors["addressLine1"] = true;
    if (!shipping.city.trim()) newErrors["city"] = true;
    if (!shipping.state.trim()) newErrors["state"] = true;
    if (!shipping.postalCode.trim()) newErrors["postalCode"] = true;
    if (!shipping.country.trim()) newErrors["country"] = true;

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      Object.keys(newErrors).forEach((field) => {
        switch (field) {
          case "name":
            toast.error("Full Name is required");
            break;
          case "email":
            toast.error("Valid Email is required");
            break;
          case "phone":
            toast.error("Phone Number is required");
            break;
          case "addressLine1":
            toast.error("Address Line 1 is required");
            break;
          case "city":
            toast.error("City is required");
            break;
          case "state":
            toast.error("State is required");
            break;
          case "postalCode":
            toast.error("Postal Code is required");
            break;
          case "country":
            toast.error("Country is required");
            break;
        }
      });
      return;
    }

    setErrors({});
    setLoading(true);

    try {
      // Simulate Payment
      const paymentResponse = await simulatePayment(paymentMethod);
      if (!paymentResponse.success) {
        toast.error("Payment failed. Try again.");
        setLoading(false);
        return;
      }

      // -----------------
      // Prepare API Payload
      // -----------------
      const orderPayload = {
        cartItems: cartItems.map(({ _id, name, price, quantity, thumbnail }) => ({
          productId: _id,
          name,
          price,
          quantity,
          thumbnail,
        })),
        customerName: customer.name,
        email: customer.email,
        phone: customer.phone,
        address: `${shipping.addressLine1}, ${shipping.addressLine2 || ""}, ${shipping.city}, ${shipping.state}, ${shipping.postalCode}, ${shipping.country}`,
        total: totalPrice,
        paymentMethod,
        transactionId: paymentResponse.transactionId,
      };

      const response = await axios.post<OrderResponse>("/api/orders", orderPayload);

      toast.success("Order placed successfully!");
      clearCart();
      router.push(`/order/${response.data.orderId}`);
    } catch (err: unknown) {
      console.error("Order error:", err);
      if (axios.isAxiosError(err)) {
        toast.error(err.response?.data?.message || "Failed to place order");
      } else {
        toast.error("Unexpected error occurred");
      }
    } finally {
      setLoading(false);
    }
  };

  // -----------------------------
  // Input Handlers
  // -----------------------------
  const handleCustomerChange =
    (key: keyof CustomerInfo) => (e: ChangeEvent<HTMLInputElement>) =>
      setCustomer({ ...customer, [key]: e.target.value });

  const handleShippingChange =
    (key: keyof ShippingInfo) => (e: ChangeEvent<HTMLInputElement>) =>
      setShipping({ ...shipping, [key]: e.target.value });

  // -----------------------------
  // JSX
  // -----------------------------
  return (
    <>
      <Navbar />
      <main
        className={cn(
          mainBg,
          mainText,
          "min-h-screen px-4 sm:px-6 lg:px-10 py-10"
        )}
      >
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-10">
          {/* Customer & Shipping */}
          <section className={cn(sectionBg, "p-8 rounded-2xl shadow-lg")}>
            <h2 className={cn("text-3xl font-bold mb-6", headingColor)}>
              Customer Details
            </h2>
            <div className="flex flex-col gap-4">
              <input
                type="text"
                placeholder="Full Name"
                value={customer.name}
                onChange={handleCustomerChange("name")}
                className={cn(
                  "p-3 rounded-lg border focus:outline-none focus:ring-2",
                  errors["name"]
                    ? "border-red-500 focus:ring-red-400"
                    : "border-gray-300 focus:ring-yellow-400",
                  "dark:bg-neutral-900 dark:text-white dark:border-neutral-700"
                )}
              />
              <input
                type="email"
                placeholder="Email Address"
                value={customer.email}
                onChange={handleCustomerChange("email")}
                className={cn(
                  "p-3 rounded-lg border focus:outline-none focus:ring-2",
                  errors["email"]
                    ? "border-red-500 focus:ring-red-400"
                    : "border-gray-300 focus:ring-yellow-400",
                  "dark:bg-neutral-900 dark:text-white dark:border-neutral-700"
                )}
              />
              <input
                type="tel"
                placeholder="Phone Number"
                value={customer.phone}
                onChange={handleCustomerChange("phone")}
                className={cn(
                  "p-3 rounded-lg border focus:outline-none focus:ring-2",
                  errors["phone"]
                    ? "border-red-500 focus:ring-red-400"
                    : "border-gray-300 focus:ring-yellow-400",
                  "dark:bg-neutral-900 dark:text-white dark:border-neutral-700"
                )}
              />
            </div>

            <h3 className="text-2xl font-semibold mt-6 mb-2 text-gray-700 dark:text-gray-200">
              Shipping Address
            </h3>
            <div className="flex flex-col gap-4">
              <input
                type="text"
                placeholder="Address Line 1"
                value={shipping.addressLine1}
                onChange={handleShippingChange("addressLine1")}
                className={cn(
                  "p-3 rounded-lg border focus:outline-none focus:ring-2",
                  errors["addressLine1"]
                    ? "border-red-500 focus:ring-red-400"
                    : "border-gray-300 focus:ring-yellow-400",
                  "dark:bg-neutral-900 dark:text-white dark:border-neutral-700"
                )}
              />
              <input
                type="text"
                placeholder="Address Line 2"
                value={shipping.addressLine2 || ""}
                onChange={handleShippingChange("addressLine2")}
                className="p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-400 dark:bg-neutral-900 dark:border-neutral-700 dark:text-white"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="City"
                  value={shipping.city}
                  onChange={handleShippingChange("city")}
                  className={cn(
                    "p-3 rounded-lg border focus:outline-none focus:ring-2",
                    errors["city"]
                      ? "border-red-500 focus:ring-red-400"
                      : "border-gray-300 focus:ring-yellow-400",
                    "dark:bg-neutral-900 dark:text-white dark:border-neutral-700"
                  )}
                />
                <input
                  type="text"
                  placeholder="State"
                  value={shipping.state}
                  onChange={handleShippingChange("state")}
                  className={cn(
                    "p-3 rounded-lg border focus:outline-none focus:ring-2",
                    errors["state"]
                      ? "border-red-500 focus:ring-red-400"
                      : "border-gray-300 focus:ring-yellow-400",
                    "dark:bg-neutral-900 dark:text-white dark:border-neutral-700"
                  )}
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="Postal Code"
                  value={shipping.postalCode}
                  onChange={handleShippingChange("postalCode")}
                  className={cn(
                    "p-3 rounded-lg border focus:outline-none focus:ring-2",
                    errors["postalCode"]
                      ? "border-red-500 focus:ring-red-400"
                      : "border-gray-300 focus:ring-yellow-400",
                    "dark:bg-neutral-900 dark:text-white dark:border-neutral-700"
                  )}
                />
                <input
                  type="text"
                  placeholder="Country"
                  value={shipping.country}
                  onChange={handleShippingChange("country")}
                  className={cn(
                    "p-3 rounded-lg border focus:outline-none focus:ring-2",
                    errors["country"]
                      ? "border-red-500 focus:ring-red-400"
                      : "border-gray-300 focus:ring-yellow-400",
                    "dark:bg-neutral-900 dark:text-white dark:border-neutral-700"
                  )}
                />
              </div>
            </div>
          </section>

          {/* Order Summary */}
          <aside className={cn(sectionBg, "p-8 rounded-2xl shadow-lg flex flex-col")}>
            <h2 className={cn("text-3xl font-bold mb-6", headingColor)}>
              Order Summary
            </h2>

            <div className="flex-1 overflow-y-auto mb-6">
              {cartItems.map(({ _id, name, price, quantity, thumbnail }) => (
                <div key={_id} className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    {thumbnail && (
                      <img
                        src={thumbnail}
                        alt={name}
                        className="w-16 h-16 rounded-lg object-cover border border-gray-200 dark:border-neutral-700"
                      />
                    )}
                    <div>
                      <p className="font-medium">{name}</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        {quantity} × ₹{price.toLocaleString()}
                      </p>
                    </div>
                  </div>
                  <p className="font-semibold">₹{(price * quantity).toLocaleString()}</p>
                </div>
              ))}
              {!cartLoaded && <p>Loading cart...</p>}
              {cartLoaded && cartItems.length === 0 && <p>Your cart is empty</p>}
            </div>

            <div className="mb-6">
              <h3 className="text-xl font-semibold mb-3">Payment Method</h3>
              <div className="flex flex-col gap-3">
                {["razorpay", "stripe", "cod"].map((method) => (
                  <label
                    key={method}
                    className={`flex items-center gap-3 p-3 border rounded-lg cursor-pointer transition ${
                      paymentMethod === method
                        ? "border-yellow-400 bg-yellow-50 dark:bg-neutral-800"
                        : "border-gray-300 dark:border-neutral-700"
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value={method}
                      checked={paymentMethod === method}
                      onChange={() =>
                        setPaymentMethod(method as PaymentMethod)
                      }
                    />
                    <span className="capitalize">
                      {method === "cod" ? "Cash on Delivery" : method}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            <div className="border-t border-gray-300 dark:border-neutral-700 pt-4 mt-4 mb-4">
              <div className="flex justify-between font-bold text-xl mb-4">
                <span>Total:</span>
                <span>₹{totalPrice.toLocaleString()}</span>
              </div>

              <Button
                onClick={handlePlaceOrder}
                disabled={loading || !cartLoaded || cartItems.length === 0}
                className="w-full bg-yellow-400 text-black hover:bg-yellow-500 py-3 text-lg"
              >
                {loading ? "Processing Payment..." : "Place Order"}
              </Button>
            </div>
          </aside>
        </div>
      </main>
      <Footer />
    </>
  );
}
