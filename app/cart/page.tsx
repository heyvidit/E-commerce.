"use client";

import { useCart } from "@/app/context/CartContext";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";
import { useRouter } from "next/navigation";

export default function CartPage() {
  const { state: cartItems, updateCartItem, removeFromCart } = useCart();
  const { theme } = useTheme();
  const router = useRouter();

  const totalPrice = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const mainBg = theme === "dark" ? "bg-neutral-950" : "bg-white";
  const mainText = theme === "dark" ? "text-white" : "text-gray-900";
  const sectionBg = theme === "dark" ? "bg-neutral-900" : "bg-gray-50";
  const headingColor = theme === "dark" ? "text-yellow-400" : "text-orange-500";
  const subTextColor = theme === "dark" ? "text-gray-400" : "text-gray-700";
  const cardBg = theme === "dark" ? "bg-neutral-900" : "bg-white";
  const cardBorder = theme === "dark" ? "border-neutral-800" : "border-gray-300";

  const handleCheckout = () => {
    if (cartItems.length === 0) return;
    router.push("/checkout"); // Navigate to checkout page
  };

  return (
    <>
      <Navbar />
      <main className={cn(mainBg, mainText, "min-h-screen px-6 py-10")}>
        <div className="max-w-5xl mx-auto">
          <h2 className={cn("text-4xl font-bold mb-8", headingColor)}>Your Cart 🛒</h2>

          {cartItems.length === 0 ? (
            <p className={cn("text-lg", subTextColor)}>Your cart is empty.</p>
          ) : (
            <>
              <div className="flex flex-col gap-4 mb-8">
                {cartItems.map(({ _id, name, price, quantity, thumbnail }) => (
                  <div
                    key={_id}
                    className={cn(
                      cardBg,
                      "rounded-xl p-5 shadow-lg flex items-center gap-4 hover:shadow-yellow-500/20 transition-shadow"
                    )}
                  >
                    <img
                      src={thumbnail}
                      alt={name}
                      className={cn("w-24 h-24 object-cover rounded-lg border", cardBorder)}
                    />
                    <div className="flex-1">
                      <h3 className={cn("text-xl font-semibold mb-1", mainText)}>{name}</h3>
                      <p className={cn("text-sm", subTextColor)}>
                        ₹{price.toLocaleString()} × {quantity} ={" "}
                        <span className="text-yellow-400 font-medium">
                          ₹{(price * quantity).toLocaleString()}
                        </span>
                      </p>
                    </div>
                    <div className="flex gap-2 items-center">
                      <Button
                        size="sm"
                        onClick={() => updateCartItem(_id, quantity + 1)}
                        className="bg-yellow-400 text-black hover:bg-yellow-500 text-xl"
                      >
                        +
                      </Button>
                      <Button
                        size="sm"
                        onClick={() =>
                          quantity > 1 ? updateCartItem(_id, quantity - 1) : removeFromCart(_id)
                        }
                        className="bg-yellow-400 text-black hover:bg-yellow-500 text-xl"
                      >
                        -
                      </Button>
                      <Button
                        size="sm"
                        onClick={() => removeFromCart(_id)}
                        className="bg-red-600 text-white hover:bg-red-700"
                      >
                        Remove
                      </Button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex justify-between items-center border-t border-neutral-800 pt-6">
                <div className={cn("text-xl font-semibold", headingColor)}>
                  Total: ₹{totalPrice.toLocaleString()}
                </div>
                <Button
                  className="bg-yellow-400 text-black hover:bg-yellow-500"
                  onClick={handleCheckout}
                >
                  Checkout
                </Button>
              </div>
            </>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
