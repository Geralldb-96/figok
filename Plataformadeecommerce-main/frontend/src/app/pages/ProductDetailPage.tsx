import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { ArrowLeft, ShoppingCart, Star } from "lucide-react";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Card, CardContent } from "../components/ui/card";
import { useCart } from "../context/CartContext";
import { toast } from "sonner";

interface ProductoDetalle {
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

const formatToCOP = (value: number) => {
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    minimumFractionDigits: 0,
  }).format(value);
};

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [product, setProduct] = useState<ProductoDetalle | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await fetch(`http://localhost:3002/api/productos/${id}`);

        if (!response.ok) {
          throw new Error("No se pudo obtener el producto");
        }

        const data: ProductoDetalle = await response.json();
        setProduct(data);
      } catch (err) {
        setError("No se pudo cargar el detalle del producto");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchProduct();
    }
  }, [id]);

  const handleAddToCart = () => {
    if (!product) return;

    addToCart({
      id: product.id_producto,
      name: product.nombre,
      price: Number(product.precio),
      image: product.imagen_url || "/Imagenes/asus_vivobook.png",
      category: product.categoria,
    });

    toast.success(`${product.nombre} agregado al carrito`);
  };

  if (loading) {
    return (
      <section className="bg-background py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <p className="text-center text-lg font-medium text-primary">
            Cargando detalle del producto...
          </p>
        </div>
      </section>
    );
  }

  if (error || !product) {
    return (
      <section className="bg-background py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <p className="mb-4 text-lg font-medium text-red-500">
            {error || "Producto no encontrado"}
          </p>
          <Button onClick={() => navigate("/productos")}>
            Volver al catálogo
          </Button>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-background py-16 lg:py-24">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="mb-8">
          <Button
            variant="outline"
            className="gap-2"
            onClick={() => navigate("/productos")}
          >
            <ArrowLeft className="size-4" />
            Volver al catálogo
          </Button>
        </div>

        <Card className="overflow-hidden border-border bg-white shadow-sm">
          <CardContent className="grid gap-8 p-6 lg:grid-cols-2 lg:p-10">
            <div className="flex items-center justify-center rounded-2xl bg-white p-6">
              <img
                src={product.imagen_url || "/Imagenes/asus_vivobook.png"}
                alt={product.nombre}
                className="max-h-[420px] w-full object-contain"
              />
            </div>

            <div className="flex flex-col justify-center">
              <div className="mb-4 flex items-center gap-3">
                <Badge className="bg-accent text-white">{product.categoria}</Badge>
                <Badge variant="outline">{product.estado}</Badge>
              </div>

              <h1 className="mb-3 text-3xl font-bold text-primary lg:text-4xl">
                {product.nombre}
              </h1>

              <div className="mb-4 flex items-center gap-1">
                <Star className="size-4 fill-accent text-accent" />
                <span className="text-sm font-medium text-foreground">4.8</span>
                <span className="text-sm text-muted-foreground">(250+ reseñas)</span>
              </div>

              <p className="mb-6 text-3xl font-bold text-primary">
                {formatToCOP(Number(product.precio))}
              </p>

              <div className="mb-6 space-y-3 text-sm text-muted-foreground">
                <p>
                  <span className="font-semibold text-foreground">Marca:</span>{" "}
                  {product.marca || "No disponible"}
                </p>
                <p>
                  <span className="font-semibold text-foreground">Stock:</span>{" "}
                  {product.stock}
                </p>
                <p>
                  <span className="font-semibold text-foreground">Descripción:</span>{" "}
                  {product.descripcion || "Sin descripción disponible"}
                </p>
              </div>

              <Button
                className="w-full bg-accent transition-all duration-300 hover:bg-accent/90 lg:w-auto"
                onClick={handleAddToCart}
              >
                <ShoppingCart className="mr-2 size-4" />
                Agregar al carrito
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}