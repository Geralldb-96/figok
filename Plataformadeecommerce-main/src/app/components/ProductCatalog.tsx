import { ShoppingCart, Star } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent, CardFooter } from "./ui/card";
import { Badge } from "./ui/badge";
import { useCart } from "../context/CartContext";
import { toast } from "sonner";

interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  rating: number;
  image: string;
  specs: string[];
}

const formatToCOP = (value: number) => {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: 0,
  }).format(value);
};

const products: Product[] = [
  {
    id: 1,
    name: "Monitor Gamer 27\" Curvo 165Hz",
    category: "Monitores",
    price: 1250000,
    rating: 4.8,
    image: "https://i.pinimg.com/736x/f1/97/50/f197500a2cd601c09e937e0f0136a938.jpg",
    specs: ["Resolución QHD", "1ms de respuesta", "Panel VA"],
  },
  {
    id: 2,
    name: "Teclado Mecánico RGB Switch Blue",
    category: "Teclados",
    price: 350000,
    rating: 4.9,
    image: "https://i.pinimg.com/736x/c6/9f/30/c69f303ab03ce42bcfa45f379db761cd.jpg",
    specs: ["Layout en Español", "Teclas Anti-ghosting", "Cable trenzado"],
  },
  {
    id: 3,
    name: "Mouse Gamer Inalámbrico Pro",
    category: "Mouses",
    price: 280000,
    rating: 4.7,
    image: "https://i.pinimg.com/1200x/38/5f/34/385f34711d8931515acb17274e6641c1.jpg",
    specs: ["26.000 DPI", "Batería de 80h", "Sensor Óptico"],
  },
  {
    id: 4,
    name: "Memoria RAM 16GB DDR4 3200MHz",
    category: "Memorias",
    price: 220000,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1562976540-1502c2145186?q=80&w=1080&auto=format&fit=crop",
    specs: ["Disipador de calor", "Latencia CL16", "Dual Channel ready"],
  },
  {
    id: 5,
    name: "Lámpara de Escritorio Inteligente RGB",
    category: "Smart Home",
    price: 320000,
    rating: 5.0,
    image: "https://i.pinimg.com/1200x/88/92/d8/8892d8553c005979d9889b13c5597d2d.jpg",
    specs: ["Control por App y Voz", "16 Millones de colores", "Modo lectura descanso0"],
  },
  {
    id: 6,
    name: "Cerradura Biométrica con Wi-Fi",
    category: "Seguridad",
    price: 850000,
    rating: 4.6,
    image: "https://eifox.com/cdn/shop/files/2000x2000portada.jpg?v=1769026938&width=990",
    specs: ["Huella dactilar", "Código numérico", "Registro de apertura"],
  },
];

export function ProductCatalog() {
  const { addToCart } = useCart();

  const handleAddToCart = (product: Product) => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      category: product.category,
    });
    toast.success(`${product.name} agregado al carrito`);
  };

  return (
    <section className="py-16 lg:py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl lg:text-5xl font-bold text-primary">
            Catálogo de Tecnología
          </h2>
          <p className="mx-auto max-w-3xl text-lg text-muted-foreground">
            Encuentra lo último en periféricos y gadgets para tu setup y hogar inteligente con la mejor garantía.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <Card key={product.id} className="group overflow-hidden border-border bg-white shadow-sm hover:shadow-xl transition-all">
              <div className="relative aspect-video overflow-hidden bg-muted">
                <img
                  src={product.image}
                  alt={product.name}
                  className="size-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <Badge className="absolute top-3 right-3 bg-accent text-white">
                  {product.category}
                </Badge>
              </div>

              <CardContent className="p-6">
                <h3 className="mb-2 text-xl font-semibold text-primary">
                  {product.name}
                </h3>

                <div className="mb-3 flex items-center gap-1">
                  <Star className="size-4 fill-accent text-accent" />
                  <span className="text-sm font-medium text-foreground">{product.rating}</span>
                  {/* Cambio: de "reviews" a "reseñas" */}
                  <span className="text-sm text-muted-foreground">(250+ reseñas)</span>
                </div>

                <ul className="mb-4 space-y-1">
                  {product.specs.map((spec, index) => (
                    <li key={index} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <span className="text-accent">•</span>
                      {spec}
                    </li>
                  ))}
                </ul>

                <div className="text-2xl font-bold text-primary">
                  {/* Cambio: Formato de moneda colombiana */}
                  {new Intl.NumberFormat('es-CO', {
                    style: 'currency',
                    currency: 'COP',
                    minimumFractionDigits: 0,
                  }).format(product.price)}
                </div>
              </CardContent>

              <CardFooter className="p-6 pt-0">
                <Button 
                  className="w-full bg-accent hover:bg-accent/90"
                  onClick={() => handleAddToCart(product)}
                >
                  <ShoppingCart className="mr-2 size-4" />
                  Agregar al Carrito
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
);
}