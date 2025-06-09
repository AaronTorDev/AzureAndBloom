"use client";

import Stripe from "stripe";
import {ProductCard } from "@/components/product-card";
import { useState } from "react";

interface Props{
    products: Stripe.Product[];
    exclude: string;
}


export const ProductList = ({ products, exclude } : Props) => {
    const [searchTerm, setSearchTerm] = useState<string>("");
    
    const filteredProduct = products.filter((product) => {
        const term = searchTerm.toLowerCase();
        const nameMatch = product.name.toLowerCase().includes(term);
        const descriptionMatch = product.description
        ? product.description.toLowerCase().includes(term) 
        : false;
        // Exclude products based on the exclude prop
        if (
            exclude &&
            product.description &&
            product.description.toLowerCase().includes(exclude.toLowerCase())
        ) {
            return false; // Exclude this product
        }
        
        
        return nameMatch || descriptionMatch;
    })

    return (
        <div suppressHydrationWarning>
            {""}
            <div suppressHydrationWarning className="mb-6 flex justify-center">
                <input 
                type="text" 
                value={searchTerm}
                onChange={(e) => {
                    setSearchTerm(e.target.value);
                }}
                placeholder="Buscar productos..." 
                className="w-full max-w-md rounded border border-paletaaaaa px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
            </div>

            <ul className="mt-6 ml-10 mr-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {filteredProduct.map((product, key) =>{
                    return(
                        <li key={key}>
                            <ProductCard product={product} exclude ='zulema' />
                        </li>
                    )
                })}
            </ul>
        </div>
    )
}