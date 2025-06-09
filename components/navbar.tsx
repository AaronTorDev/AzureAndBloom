"use client";

import Link from "next/link"
import { ShoppingCartIcon, Bars3Icon, XMarkIcon  } from "@heroicons/react/24/outline"
import { useCartStore } from "@/store/cart-store"
import { useEffect, useState } from "react";
import { Button } from "./ui/button";

export const Navbar = () => {
    const [mobileOpen, setMobileOpen] = useState(false);
    const {items} = useCartStore();
    const cartCount = items.reduce((acc, item) => acc + item.quantity, 0);

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth > 768) {
                setMobileOpen(false);
            }
        };

        window.addEventListener("resize", handleResize);

        return () => {
            window.removeEventListener("resize", handleResize);
        };
    }, []);

    return (
        <nav className="sticky top-0 z-50 bg-nopaleta shadow">
            <div className="container mx-auto flex justify-between items-center px-4 py-4" suppressHydrationWarning>
                <Link href="/" className="text-paleta whitespace-nowrap hover:text-paletaaaa">
                    Azure & Bloom 
                </Link>
                <div className="hidden md:flex space-x-6" suppressHydrationWarning>
                    <Link href="/" className=" text-paleta hover:text-paletaaaa">
                    Inicio
                    </Link>
                    <Link href="/products" className="text-paleta hover:text-paletaaaa">
                    Productos
                    </Link>
                    <Link href="/Artesanos" className="text-paleta hover:text-paletaaaa">
                    Artesanales
                    </Link>
                    <Link href="/checkout" className="text-paleta hover:text-paletaaaa">
                    Pago
                    </Link>
                    <Link href=" https://3c15-2800-860-71be-7e37-a47e-95fb-7312-11f5.ngrok-free.app" className="text-paleta hover:text-paletaaaa">
                    Modelo
                    </Link>
                </div>
                <div className="flex items-center space-x-4" suppressHydrationWarning>
                    <Link href="/checkout" className="relative">
                        <ShoppingCartIcon className="h-6 w-6" />
                        {cartCount > 0 && (
                            <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs text-white" >{cartCount}</span>
                        )}
                    </Link>
                    <Button 
                        className="md:hidden"
                        variant="ghost"
                        onClick={() => setMobileOpen((prev) => !prev)}>

                        {mobileOpen ? 
                        (<XMarkIcon className="h-6 w-6"/>) 
                        : 
                        (<Bars3Icon className="h-6 w-6"/>)
                        }

                    </Button>
                </div>
            </div>
            {mobileOpen && (
                <nav className="md:hidden bg-white shadow-md">
                    {""}
                    <ul className="flex flex-col p-4 space-y-2">
                        {""}
                        <li>
                            <Link href="/" className="block text-paleta hover:text-paletaaaa">
                                Inicio
                            </Link>
                        </li>
                        <li>
                            <Link href="/products" className="block text-paleta hover:text-paletaaaa">
                                Productos
                            </Link>
                            <Link href="/Artesanos" className="block text-paleta hover:text-paletaaaa">
                                Artesanales
                            </Link>
                        </li>
                        <li>
                            <Link href="/checkout" className="block text-paleta hover:text-paletaaaa">
                                Pago
                            </Link>
                            <Link href=" https://3c15-2800-860-71be-7e37-a47e-95fb-7312-11f5.ngrok-free.app" className="block text-paleta hover:text-paletaaaa">
                                Modelo
                            </Link>
                        </li>

                    </ul>
                </nav>
                )}
        </nav>
    )
}
