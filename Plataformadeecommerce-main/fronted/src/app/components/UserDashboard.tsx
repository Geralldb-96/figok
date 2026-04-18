import { Container, Activity, CheckCircle2, Clock, TrendingUp, Server, Package, AlertCircle } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";

interface ServiceStatus {
  name: string;
  status: "running" | "stopped" | "pending";
  cpu: number;
  memory: number;
  uptime: string;
}

const services: ServiceStatus[] = [
  { name: "auth-service", status: "running", cpu: 23, memory: 45, uptime: "15d 6h" },
  { name: "product-service", status: "running", cpu: 67, memory: 72, uptime: "15d 6h" },
  { name: "order-service", status: "running", cpu: 45, memory: 58, uptime: "15d 6h" },
  { name: "payment-service", status: "running", cpu: 12, memory: 28, uptime: "15d 6h" },
  { name: "notification-service", status: "pending", cpu: 0, memory: 0, uptime: "0h" },
  { name: "analytics-service", status: "running", cpu: 88, memory: 91, uptime: "15d 6h" },
];

const orders = [
  { id: "#ORD-2847", product: "Enterprise Server Rack", status: "En Tránsito", date: "2026-03-25" },
  { id: "#ORD-2846", product: "Cloud Workstation Pro", status: "Entregado", date: "2026-03-20" },
  { id: "#ORD-2845", product: "Network Router Enterprise", status: "Procesando", date: "2026-03-28" },
];

export function UserDashboard() {
  return (
    <div className="min-h-screen bg-muted py-16">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="mb-8">
          <h1 className="mb-2 text-3xl lg:text-4xl font-bold text-primary">
            Dashboard de Gestión
          </h1>
          <p className="text-lg text-muted-foreground">
            Monitoreo en tiempo real de microservicios y pedidos
          </p>
        </div>

        <div className="mb-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <Card className="border-border bg-white shadow-sm">
            <CardHeader className="pb-3">
              <CardDescription>Contenedores Activos</CardDescription>
              <CardTitle className="text-3xl text-primary">12</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <TrendingUp className="size-4 text-green-500" />
                <span className="text-green-600">+2 esta semana</span>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border bg-white shadow-sm">
            <CardHeader className="pb-3">
              <CardDescription>CPU Promedio</CardDescription>
              <CardTitle className="text-3xl text-primary">42%</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Activity className="size-4 text-accent" />
                <span>Estado normal</span>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border bg-white shadow-sm">
            <CardHeader className="pb-3">
              <CardDescription>Pedidos Activos</CardDescription>
              <CardTitle className="text-3xl text-primary">8</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Package className="size-4 text-accent" />
                <span>3 en tránsito</span>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border bg-white shadow-sm">
            <CardHeader className="pb-3">
              <CardDescription>Uptime Total</CardDescription>
              <CardTitle className="text-3xl text-primary">99.9%</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <CheckCircle2 className="size-4 text-green-500" />
                <span className="text-green-600">Óptimo</span>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="border-border bg-white shadow-sm">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2 text-xl">
                    <Container className="size-5 text-[#0db7ed]" />
                    Estado de Microservicios
                  </CardTitle>
                  <CardDescription>Contenedores en Kubernetes</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {services.map((service) => (
                  <div key={service.name} className="rounded-lg border border-border bg-muted/50 p-4">
                    <div className="mb-3 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Server className="size-5 text-secondary" />
                        <div>
                          <p className="font-medium text-primary">{service.name}</p>
                          <p className="text-xs text-muted-foreground">Uptime: {service.uptime}</p>
                        </div>
                      </div>
                      <Badge
                        variant={
                          service.status === "running"
                            ? "default"
                            : service.status === "pending"
                            ? "secondary"
                            : "destructive"
                        }
                        className={
                          service.status === "running"
                            ? "bg-green-500 hover:bg-green-600"
                            : service.status === "pending"
                            ? "bg-yellow-500 hover:bg-yellow-600"
                            : ""
                        }
                      >
                        {service.status === "running" ? "Running" : service.status === "pending" ? "Pending" : "Stopped"}
                      </Badge>
                    </div>

                    {service.status === "running" && (
                      <div className="space-y-2">
                        <div>
                          <div className="mb-1 flex items-center justify-between text-xs">
                            <span className="text-muted-foreground">CPU</span>
                            <span className="font-medium text-foreground">{service.cpu}%</span>
                          </div>
                          <Progress value={service.cpu} className="h-2" />
                        </div>
                        <div>
                          <div className="mb-1 flex items-center justify-between text-xs">
                            <span className="text-muted-foreground">Memoria</span>
                            <span className="font-medium text-foreground">{service.memory}%</span>
                          </div>
                          <Progress value={service.memory} className="h-2" />
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="space-y-6">
            <Card className="border-border bg-white shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-xl">
                  <Package className="size-5 text-accent" />
                  Pedidos Recientes
                </CardTitle>
                <CardDescription>Seguimiento de órdenes</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {orders.map((order) => (
                    <div key={order.id} className="flex items-start justify-between rounded-lg border border-border bg-muted/50 p-4">
                      <div className="flex-1">
                        <p className="mb-1 font-medium text-primary">{order.id}</p>
                        <p className="mb-2 text-sm text-muted-foreground">{order.product}</p>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <Clock className="size-3" />
                          {order.date}
                        </div>
                      </div>
                      <Badge
                        variant={
                          order.status === "Entregado"
                            ? "default"
                            : order.status === "En Tránsito"
                            ? "secondary"
                            : "outline"
                        }
                        className={
                          order.status === "Entregado"
                            ? "bg-green-500 hover:bg-green-600"
                            : order.status === "En Tránsito"
                            ? "bg-accent hover:bg-accent/90"
                            : ""
                        }
                      >
                        {order.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="border-border bg-white shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-xl">
                  <AlertCircle className="size-5 text-accent" />
                  Alertas del Sistema
                </CardTitle>
                <CardDescription>Notificaciones importantes</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-start gap-3 rounded-lg border border-yellow-200 bg-yellow-50 p-3">
                    <AlertCircle className="size-5 text-yellow-600" />
                    <div>
                      <p className="text-sm font-medium text-yellow-900">Alta utilización de CPU</p>
                      <p className="text-xs text-yellow-700">
                        El servicio analytics-service está usando 88% de CPU
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 rounded-lg border border-blue-200 bg-blue-50 p-3">
                    <Activity className="size-5 text-blue-600" />
                    <div>
                      <p className="text-sm font-medium text-blue-900">Nuevo contenedor iniciado</p>
                      <p className="text-xs text-blue-700">
                        notification-service en modo pending
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
