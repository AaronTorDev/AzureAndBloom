"use client"
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useCartStore } from "@/store/cart-store";
import Link from "next/link";
import { checkoutAction } from "@/app/checkout/chekout-action";
import numeral from 'numeral';
import { Span } from "next/dist/trace";


export default function CheckoutPage() {

  const { items, removeItem, addItem, clearCart } = useCartStore();
  const total = items.reduce(
    (acc, item) => acc + item.price * item.quantity,
   0);


   if (total === 0 || items.length === 0) {
    return (
      <div suppressHydrationWarning className="container mx-auto px-4 py-8 text-center flex flex-col items-center justify-center h-120">
        <p className="text-3xl text-paleta font-bold mb-4">Tu Carrito Está Vacío.</p>
        <Button variant="outline" className="mb-4 text-white bg-paleta border-paletaa hover:bg-nopaleta hover:text-black">
        <Link href="/" className="">Volver a la tienda</Link>
        </Button>
      </div>
    );
    
   };

     return (
       <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8 text-center">Orden de Compra</h1>
        <Card className="max-w-md mx-auto mb-8">
          <CardHeader>
            <CardTitle className="text-xl font-bold">Resumen del Pedido</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-4">
              {items.map((item, key) => (
                <li key={key} className="flex flex-col gap-3 border-b pb-2">
                  <div className="flex justify-between">
                    <span className="font-bold text-sm"> {item.name} </span>
                    <span className="font-semibold whitespace-nowrap">
                     ₡ {numeral(((item.price * item.quantity) / 100)).format('0,0.00')} CRC
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" className="hover:bg-primary hover:text-white" size="sm" onClick={() => removeItem(item.id)}>-</Button>
                    <span className="text-lg font-semibold">{item.quantity}</span>
                    <Button variant="outline" className="hover:bg-primary hover:text-white" size="sm" onClick={() => addItem({...item, quantity: 1})}>+</Button>
                  </div>
                </li>
              ))}
               <li className="flex flex-col gap-2 border-b pb-2">
                 <div className="flex justify-between">
                   <span className="font-semibold text-sm">Envío</span>
                   <span className="font-semibold">
                     ₡ 5000 CRC
                   </span>
                 </div>
               </li>
            </ul>
             <div className="mt-4 border-t pt-2 text-sm font-semibold justifi-between">
               Subtotal : <span className="font-semibold align-right">₡ {numeral(total / 100).format('0,0.00')} CRC</span>
             </div>
            <div className="mt-4 border-t pt-2 text-lg font-semibold">
              Total : ₡ {numeral((total / 100)+(5000)).format('0,0.00') } CRC
            </div>
          </CardContent>
        </Card>
        <form action={checkoutAction} className="max-w-md mx-auto flex flex-col gap-4">
          <input type="hidden" name="items" value={JSON.stringify(items)} />
          <Button type="submit" variant={'default'} className="w-full hover:bg-green-600">
            Proceder Al Pago 
          </Button>

          <Button onClick={() => clearCart()} variant={'default'} className="w-full hover:bg-red-600 hover:text-white">
            Limpiar Carrito 
          </Button>
        </form>
       </div>
     );


}