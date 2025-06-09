"use server";

import { stripe } from "@/lib/stripe";
import { CartItem } from "@/store/cart-store";
import { redirect } from "next/navigation";

export const checkoutAction = async(formData: FormData):Promise<void> => {


    const itemsJson = formData.get("items") as string;
    const items = JSON.parse(itemsJson);
    const line_items = items.map((item: CartItem) => {
        return {
            price_data: {
                currency: "crc",
                product_data: {name: item.name,},
                unit_amount: item.price
            },
            quantity: item.quantity,
        }});
    
        const session = await stripe.checkout.sessions.create({
            payment_method_types: ["card", "paypal"],
            line_items,
            mode: "payment",
            shipping_options: [
                {
                    shipping_rate: 'shr_1RY7iXDWApD4qAEnKpohexSW', // ID de tu tarifa de envío en Stripe
                },
            ],
            success_url: `${process.env.NEXT_PUBLIC_BASE_URL}/success`,
            cancel_url: `${process.env.NEXT_PUBLIC_BASE_URL}/checkout`,
        });

        redirect(session.url!);
};