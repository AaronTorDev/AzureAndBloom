import { stripe } from "@/lib/stripe";
import { ProductList } from "@/components/product-list";

export default  async function ProductsPage() {

  const products = await stripe.products.list({
    expand: ["data.default_price"],
  });


  return (
    <div suppressHydrationWarning className="pb-8">
      <h1 className="text-3xl font-bold leading-none tracking-tight text-paletaa text-center mb-8">
        Productos Artesanales
      </h1>
      <ProductList products ={products.data} exclude={'Azure'}/>
    </div>
  );
}