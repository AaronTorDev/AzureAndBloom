"use client"

import { Button } from "@/components/ui/button";
import { useCartStore } from "@/store/cart-store";
import Link from "next/link";
import { use, useEffect } from "react";


export default function SuccessPage() {
    const {clearCart} = useCartStore();
    useEffect(() => {
        clearCart();
    }, [clearCart])
    return(
        <div className="container mx-auto px-4 py-8 text-center flex flex-col items-center justify-center h-120 gap-3">
            <h1 className="text-3xl font-bold mb-4">Pago Completado Exitosamente</h1>
            <p className="text-lg mb-4">
                ¡Gracias Por tu Compra! Tu orden está siendo procesada.
            </p>
            <p className="text-sm">
                Recibirás un correo electrónico de confirmación en breve.
            </p>
            <Button  className="mt-4 hover:bg-primary hover:text-white" variant={"outline"}>
            <Link href={"/products"}>Volver a la Pagina</Link>
            </Button>

        </div>
    )
}