import { Link } from "react-router";
import { ShoppingCart, Trash2, Plus, Minus, ArrowLeft } from "lucide-react";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Separator } from "../components/ui/separator";
import { useCart } from "../context/CartContext";
import { toast } from "sonner";

export default function CartPage() {
  const { items, removeFromCart, updateQuantity, clearCart, totalPrice } = useCart();

  const handleRemove = (id: number, name: string) => {
    removeFromCart(id);
    toast.success(`${name} eliminado del carrito`);
  };

  const handleCheckout = () => {
    toast.success("Procesando pedido...");
    setTimeout(() => {
      clearCart();
      toast.success("¡Pedido realizado exitosamente!");
    }, 1000);
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-muted py-16">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <ShoppingCart className="mb-4 size-16 text-muted-foreground" />
            <h2 className="mb-2 text-2xl font-bold text-primary">Tu carrito está vacío</h2>
            <p className="mb-6 text-muted-foreground">
              Agrega productos para empezar a comprar
            </p>
            <Link to="/productos">
              <Button className="bg-accent hover:bg-accent/90">
                <ArrowLeft className="mr-2 size-4" />
                Ir a Productos
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-muted py-16">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl lg:text-4xl font-bold text-primary">Carrito de Compras</h1>
            <p className="text-muted-foreground">
              {items.length} {items.length === 1 ? "producto" : "productos"} en tu carrito
            </p>
          </div>
          <Link to="/productos">
            <Button variant="outline">
              <ArrowLeft className="mr-2 size-4" />
              Seguir Comprando
            </Button>
          </Link>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <Card key={item.id} className="border-border bg-white shadow-sm">
                <CardContent className="p-6">
                  <div className="flex gap-6">
                    <div className="relative size-32 overflow-hidden rounded-lg bg-muted flex-shrink-0">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="size-full object-cover"
                      />
                    </div>

                    <div className="flex flex-1 flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between">
                          <div>
                            <h3 className="text-lg font-semibold text-primary">
                              {item.name}
                            </h3>
                            <p className="text-sm text-muted-foreground">{item.category}</p>
                          </div>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="text-destructive hover:bg-destructive/10"
                            onClick={() => handleRemove(item.id, item.name)}
                          >
                            <Trash2 className="size-4" />
                          </Button>
                        </div>

                        <div className="mt-4 text-xl font-bold text-primary">
                          ${item.price.toLocaleString()}
                        </div>
                      </div>

                      <div className="mt-4 flex items-center gap-3">
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          disabled={item.quantity <= 1}
                        >
                          <Minus className="size-4" />
                        </Button>
                        <span className="w-12 text-center font-medium text-foreground">
                          {item.quantity}
                        </span>
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        >
                          <Plus className="size-4" />
                        </Button>
                        <span className="ml-auto text-lg font-semibold text-primary">
                          ${(item.price * item.quantity).toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div>
            <Card className="sticky top-24 border-border bg-white shadow-lg">
              <CardHeader>
                <CardTitle>Resumen del Pedido</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-medium text-foreground">
                    ${totalPrice.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Envío</span>
                  <span className="font-medium text-green-600">Gratis</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">IVA (19%)</span>
                  <span className="font-medium text-foreground">
                    ${Math.round(totalPrice * 0.19).toLocaleString()}
                  </span>
                </div>

                <Separator />

                <div className="flex justify-between text-lg">
                  <span className="font-semibold text-primary">Total</span>
                  <span className="font-bold text-primary">
                    ${Math.round(totalPrice * 1.19).toLocaleString()}
                  </span>
                </div>
              </CardContent>
              <CardFooter className="flex flex-col gap-3">
                <Button
                  className="w-full bg-accent hover:bg-accent/90"
                  size="lg"
                  onClick={handleCheckout}
                >
                  Proceder al Pago
                </Button>
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => {
                    clearCart();
                    toast.success("Carrito vaciado");
                  }}
                >
                  Vaciar Carrito
                </Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
