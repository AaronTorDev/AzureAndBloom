"use client";


import Stripe from "stripe";
import { Card, CardContent, CardTitle } from "@/components/ui/card";
import { useEffect, useState } from "react";
import Image from "next/image";

interface Props {
    products: Stripe.Product[];
}

export const Carousel = ({ products }: Props) => {
    const [current, setCurrent] = useState <number>(0);

    useEffect(() => {

        const interval = setInterval(() => {
            setCurrent((prev) => (prev + 1) % products.length);
        }, 3000); // Change slide every 3 seconds

        return () => clearInterval(interval);

    }, [products.length]);

    const currentProduct = products[current];

    const price = currentProduct.default_price as Stripe.Price;


    return(
        <Card className="relative overflow-hidden rounded-lg shadow-md border-paletaaa bg-nopaleta">
            {currentProduct.images && currentProduct.images[0] && (
                <div suppressHydrationWarning className="relative h-80 w-full">
                    <Image 
                    alt={currentProduct.name} 
                    src={currentProduct.images[0]} 
                    layout="fill"
                    objectFit="cover"
                    className="transition-opacity duration-500 ease-in-out"
                    />
                </div>
            )}
            <CardContent className="border-radius">
                <CardTitle className="text-l font-bold text-paletaa text-center mb-1">{currentProduct.name}</CardTitle>
                {price && price.unit_amount && 
                <p className="text-s text-paletaa mb-1 text-center"> 
                    ₡ { (price.unit_amount / 100).toFixed(2)}
                     </p>}
            </CardContent>
        </Card>
    );
}