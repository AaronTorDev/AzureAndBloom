
import Image from "next/image";
import styles from "./page.module.css";
import { stripe } from "@/lib/stripe";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Carousel } from "@/components/carousel";

export default async function Home() {
  const products = await stripe.products.list({
    expand: ["data.default_price"],
    limit: 5,
  });

  console.log(products);
  return (
    <div>
      <section className="rouded bg-neutral-100 py-8 sm:py-12">
        <div className="mx-auto grid grid-cols-1 items-center justify-items-center gap-8 px-8 sm:px-16 md:grid-cols-2">
          <div className="max-w-md space-y-4">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
              Azure & Bloom
            </h2>
            <p className="text-neutral-600">
              Bienvenido a nuestra tienda de productos de belleza y Swimsuits. 
              Todos nuestros productos son amigables con el ambiente y apoyando al comercio local
            </p>
            <Button
             asChild 
             variant="default"
             className="inline-flex items-center justify-center rounded-full px-6 py-3 bg-black text-white hover:text-blue"
             >
              <Link 
                href="/products"
                className="inline-flex items-center justify-center rounded-full px-6 py-3 color-white hover:text-blue"
              > Ver Productos
              </Link>
            </Button>
          </div>
          <Image alt="Hero Image"
           width={450} 
           height={450} 
           src={products.data[4].images[0]}
           />
        </div>
      </section>
      <section className="py-8">
        <Carousel products={products.data}/>
      </section>
    </div>
  );
}
