"use client";

import { useState } from "react";
import CartIndicator from "@/components/commerce/CartIndicator";
import CheckoutOverlay from "@/components/commerce/CheckoutOverlay";
import { useCart } from "@/context/CartContext";

export default function CartDock() {
  const { items } = useCart();
  const [open, setOpen] = useState(false);

  return (
    <>
      {items.length > 0 && <CartIndicator onOpen={() => setOpen(true)} />}
      {open && <CheckoutOverlay onClose={() => setOpen(false)} />}
    </>
  );
}
