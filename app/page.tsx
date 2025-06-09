
import Image from "next/image";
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
    <div suppressHydrationWarning>
      <section className="rouded bg-nopaleta py-8 sm:py-12">
        <div suppressHydrationWarning className="mx-auto grid grid-cols-1 items-center justify-items-center gap-6 px-8 sm:px-16 md:grid-cols-2">
          <div suppressHydrationWarning className="max-w-md space-y-0">
            <h2 className="text-3xl text-paletaa font-bold tracking-tight md:text-4xl hover:text-paleta">
              <span>
                <Image
                  suppressHydrationWarning
                  src="azureb.png"
                  alt="storelogo"
                  className="ml-10 h-60 w-60 rounded-full  hover:scale-105 transition-transform duration-300"
                />
              </span> <span className="text-center">Azure & Bloom</span>
            </h2>
            <p className="text-neutral-600 pt-4">
              Bienvenido a nuestra tienda de productos de belleza y Swimsuits. 
              Todos nuestros productos son amigables con el ambiente y apoyando al comercio local
            </p>
            <Button
             asChild 
             variant="default"
             className="inline-flex items-center justify-center rounded-full px-6 py-3 mt-5 bg-paletaa text-white hover:bg-paleta"
             >
              <Link 
                href="/products"
                className="inline-flex items-center justify-center rounded-full px-6 py-3 color-white hover:bg-paleta"
              > Ver Productos
              </Link>
            </Button>
          </div>
          <div suppressHydrationWarning className="relative h-100 w-120">
            <Carousel products={products.data} />
          </div>
          {/* <Image alt="Hero Image"
           width={450} 
           height={450} 
           src={products.data[4].images[0]}
           /> */}
        </div>
      </section>
      <section>
          <div suppressHydrationWarning className="mx-auto flex flex-col items-center justify-center text-center py-8 sm:py-12">
            <hr className="border-paleta w-3/4" />
            <h2 className="text-3xl text-paletaa font-bold tracking-tight md:text-4xl mt-8 hover:text-paleta">Sobre Nosotros</h2>
          </div>
          <div suppressHydrationWarning className="mx-auto grid grid-cols-3 gap-8 px-8 sm:px-16 md:grid-cols-2">
            <p className="max-w-2xl mx-auto text-neutral-600 text-left px-4 sm:px-8">
              ¡Hola! Imagina por un momento la frustración de buscar el traje de baño perfecto.
               ¿Te suena familiar? Para Valery y Adriana, fundadoras de Azure & Bloom,
                esta búsqueda se convirtió en una revelación.
                ¿Por qué conformarse con tallas estándar cuando cada cuerpo es una obra de arte única?
                <br/> <br/>
                Así nació Azure & Bloom, una experiencia que va más allá de la simple compra de un traje de baño.
                 Nosotras creamos piezas únicas, hechas a la medida de cada mujer utilizando materiales ecológicos que acarician la piel y respetan nuestro planeta.
                  Pero aquí viene lo fascinante: en nuestra web, tú te conviertes en la diseñadora. 
                  Gracias a nuestro innovador maniquí virtual, puedes ingresar tus medidas exactas, 
                  visualizar cómo te quedará ese diseño soñado y, ¡voilà!, adiós a las dudas sobre el tallaje.
            </p>
            <p className="max-w-2xl mx-auto text-neutral-600 text-right px-4 sm:px-8">
              Pero la historia no termina ahí. 
              Inspiradas en la riqueza de nuestra tierra, 
              hemos tejido alianzas con talentosos artesanos de Palmares. 
              Sus manos expertas crean accesorios ecológicos que complementan a la perfección nuestros trajes de baño: 
              collares que evocan la serenidad del océano, aretes que florecen con colores vibrantes, 
              lentes de sol con conciencia ambiental, sandalias que abrazan cada paso y bolsos con alma sostenible
              <br/> <br/>
              Azure & Bloom no es solo moda de baño; es una invitación a celebrar la individualidad,
              a vestir con responsabilidad y a conectar con la belleza artesanal de Costa Rica.
              ¿Lista para descubrir una nueva forma de vivir el verano? 
            </p>
          </div>
      </section>
    </div>
  );
}
