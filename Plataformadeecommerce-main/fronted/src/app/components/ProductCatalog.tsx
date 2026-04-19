import { useEffect, useMemo, useState } from "react";
import { ShoppingCart, Star, Eye } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent, CardFooter } from "./ui/card";
import { Badge } from "./ui/badge";
import { useCart } from "../context/CartContext";
import { toast } from "sonner";
import { useNavigate } from "react-router";


interface ProductoBackend {
  id_producto: number;
  nombre: string;
  descripcion: string;
  precio: string;
  stock: number;
  marca: string;
  imagen_url: string;
  estado: string;
  fecha_creacion?: string;
  id_categoria: number;
  categoria: string;
}

interface CategoriaBackend {
  id_categoria: number;
  nombre: string;
  descripcion?: string;
}

interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  rating: number;
  image: string;
  specs: string[];
  description: string;
  stock: number;
}

const formatToCOP = (value: number) => {
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    minimumFractionDigits: 0,
  }).format(value);
};

export function ProductCatalog() {
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<CategoriaBackend[]>([]);
  const [selectedCategory, setSelectedCategory] = useState("Todas");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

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

  const handleViewDetail = (product: Product) => {
  navigate(`/productos/${product.id}`);
};

  useEffect(() => {
    const fetchData = async () => {
  try {
    // Productos SIEMPRE deben cargar
    const productsResponse = await fetch("http://localhost:3002/api/productos");

    if (!productsResponse.ok) {
      throw new Error("No se pudieron obtener los productos");
    }

    const productsData = await productsResponse.json();

    // Categorías intentamos cargarlas, pero no rompemos todo si fallan
    let categoriesData = [];

    try {
      const categoriesResponse = await fetch("http://localhost:3001/api/categorias");
      if (categoriesResponse.ok) {
        categoriesData = await categoriesResponse.json();
      }
    } catch (err) {
      console.warn("No se pudieron cargar las categorías, continuando...");
    }

    // Mapear productos
    const mappedProducts = productsData.map((producto: any) => ({
      id: producto.id_producto,
      name: producto.nombre,
      category: producto.categoria,
      price: Number(producto.precio),
      rating: 4.8,
      image: producto.imagen_url || "/Imagenes/asus_vivobook.png",
      specs: [
        producto.marca ? `Marca: ${producto.marca}` : "Marca no disponible",
        `Stock: ${producto.stock}`,
        producto.descripcion || "Producto tecnológico",
      ],
    }));

    setProducts(mappedProducts);
    setCategories(categoriesData);

  } catch (err) {
    setError("No se pudieron cargar los productos");
    console.error(err);
  } finally {
    setLoading(false);
  }
};

    fetchData();
  }, []);

  const filteredProducts = useMemo(() => {
    if (selectedCategory === "Todas") {
      return products;
    }
    return products.filter((product) => product.category === selectedCategory);
  }, [products, selectedCategory]);

  if (loading) {
    return (
      <section className="bg-background py-16 lg:py-24">
        <div className="container mx-auto px-4 text-center lg:px-8">
          <h2 className="text-2xl font-bold text-primary">Cargando productos...</h2>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="bg-background py-16 lg:py-24">
        <div className="container mx-auto px-4 text-center lg:px-8">
          <h2 className="text-2xl font-bold text-red-500">{error}</h2>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-background py-16 lg:py-24">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold text-primary lg:text-5xl">
            Catálogo de Tecnología
          </h2>
          <p className="mx-auto max-w-3xl text-lg text-muted-foreground">
            Encuentra lo último en periféricos, computadores y gadgets para tu setup.
          </p>
        </div>

        <div className="mb-8 flex flex-wrap items-center justify-center gap-3">
          <Button
            variant={selectedCategory === "Todas" ? "default" : "outline"}
            className={selectedCategory === "Todas" ? "bg-accent hover:bg-accent/90" : ""}
            onClick={() => setSelectedCategory("Todas")}
          >
            Todas
          </Button>

          {categories.map((category) => (
            <Button
              key={category.id_categoria}
              variant={selectedCategory === category.nombre ? "default" : "outline"}
              className={selectedCategory === category.nombre ? "bg-accent hover:bg-accent/90" : ""}
              onClick={() => setSelectedCategory(category.nombre)}
            >
              {category.nombre}
            </Button>
          ))}
        </div>

        {filteredProducts.length === 0 ? (
          <div className="text-center">
            <p className="text-lg text-muted-foreground">
              No hay productos para esta categoría.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => (
              <Card
                key={product.id}
                className="group overflow-hidden border-border bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
              >
                <div className="relative flex aspect-video items-center justify-center overflow-hidden bg-white">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-contain p-4 transition-transform duration-500 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-black/0 transition-all duration-300 group-hover:bg-black/10" />

                  <Badge className="absolute right-3 top-3 bg-accent text-white">
                    {product.category}
                  </Badge>

                  <Button
                    size="sm"
                    className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 shadow-lg transition-all duration-300 group-hover:opacity-100 bg-white text-primary hover:bg-white/90"
                    onClick={() => handleViewDetail(product)}
                  >
                    <Eye className="mr-2 size-4" />
                    Ver detalle
                  </Button>
                </div>

                <CardContent className="p-6">
                  <h3 className="mb-2 text-xl font-semibold text-primary transition-colors group-hover:text-accent">
                    {product.name}
                  </h3>

                  <div className="mb-3 flex items-center gap-1">
                    <Star className="size-4 fill-accent text-accent" />
                    <span className="text-sm font-medium text-foreground">
                      {product.rating}
                    </span>
                    <span className="text-sm text-muted-foreground">
                      (250+ reseñas)
                    </span>
                  </div>

                  <ul className="mb-4 space-y-1">
                    {product.specs.map((spec, index) => (
                      <li
                        key={index}
                        className="flex items-center gap-2 text-sm text-muted-foreground"
                      >
                        <span className="text-accent">•</span>
                        {spec}
                      </li>
                    ))}
                  </ul>

                  <div className="text-2xl font-bold text-primary">
                    {formatToCOP(product.price)}
                  </div>
                </CardContent>

                <CardFooter className="p-6 pt-0">
                  <Button
                    className="w-full bg-accent transition-all duration-300 hover:scale-105 hover:bg-accent/90 active:scale-95"
                    onClick={() => handleAddToCart(product)}
                  >
                    <ShoppingCart className="mr-2 size-4" />
                    Agregar al Carrito
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}