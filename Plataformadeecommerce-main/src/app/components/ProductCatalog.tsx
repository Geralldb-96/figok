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

const products: Product[] = [
  {
    id: 1,
    name: "Enterprise Server Rack",
    category: "Servidores",
    price: 12499,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1762163516269-3c143e04175c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZXJ2ZXIlMjBoYXJkd2FyZSUyMGRhdGElMjBjZW50ZXJ8ZW58MXx8fHwxNzc0ODE1NDI2fDA&ixlib=rb-4.1.0&q=80&w=1080",
    specs: ["128GB RAM", "2x Intel Xeon", "8TB NVMe"],
  },
  {
    id: 2,
    name: "Cloud Workstation Pro",
    category: "Workstations",
    price: 3899,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1759752394755-1241472b589d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbG91ZCUyMGNvbXB1dGluZyUyMGxhcHRvcHxlbnwxfHx8fDE3NzQ4MTU0Mjh8MA&ixlib=rb-4.1.0&q=80&w=1080",
    specs: ["64GB RAM", "RTX 4090", "2TB SSD"],
  },
  {
    id: 3,
    name: "Network Router Enterprise",
    category: "Networking",
    price: 2199,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1770393698717-fbbebdeccd5d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZXR3b3JrJTIwcm91dGVyJTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3NzQ3NjM0ODV8MA&ixlib=rb-4.1.0&q=80&w=1080",
    specs: ["10Gb Ethernet", "Layer 3 Switch", "PoE+"],
  },
  {
    id: 4,
    name: "Storage Array 100TB",
    category: "Almacenamiento",
    price: 8999,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1762163516269-3c143e04175c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbnRlcnByaXNlJTIwc3RvcmFnZSUyMGhhcmR3YXJlfGVufDF8fHx8MTc3NDgxNTQyOHww&ixlib=rb-4.1.0&q=80&w=1080",
    specs: ["100TB Capacity", "RAID 10", "Hot-swap"],
  },
  {
    id: 5,
    name: "AI Processing Unit",
    category: "Hardware",
    price: 15999,
    rating: 5.0,
    image: "https://images.unsplash.com/photo-1760539165416-62fd69fcf02d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21wdXRlciUyMHByb2Nlc3NvciUyMGNoaXB8ZW58MXx8fHwxNzc0ODAzNzExfDA&ixlib=rb-4.1.0&q=80&w=1080",
    specs: ["320 TOPS", "16GB HBM3", "PCIe 5.0"],
  },
  {
    id: 6,
    name: "Edge Computing Device",
    category: "IoT",
    price: 1299,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1771575521518-cb727084a9bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB0ZWNobm9sb2d5JTIwZGV2aWNlcyUyMHByb2Zlc3Npb25hbHxlbnwxfHx8fDE3NzQ4MTU0Mjd8MA&ixlib=rb-4.1.0&q=80&w=1080",
    specs: ["ARM Cortex-A78", "8GB RAM", "Wi-Fi 6E"],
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
            Catálogo de Productos
          </h2>
          <p className="mx-auto max-w-3xl text-lg text-muted-foreground">
            Hardware de última generación para empresas que necesitan el máximo rendimiento y confiabilidad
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
                  <span className="text-sm text-muted-foreground">(250+ reviews)</span>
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
                  ${product.price.toLocaleString()}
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