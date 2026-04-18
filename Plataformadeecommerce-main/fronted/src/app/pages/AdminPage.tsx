import { useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Shield, Package, Users, TrendingUp, Activity, Settings } from "lucide-react";
import { useEffect } from "react";

export default function AdminPage() {
  const { isAdmin } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAdmin) {
      navigate("/login");
    }
  }, [isAdmin, navigate]);

  if (!isAdmin) {
    return null;
  }

  return (
    <div className="min-h-screen bg-muted py-16">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <Shield className="size-8 text-accent" />
            <h1 className="text-3xl lg:text-4xl font-bold text-primary">
              Panel de Administración
            </h1>
          </div>
          <p className="text-lg text-muted-foreground">
            Gestión completa de la plataforma TechCloud
          </p>
        </div>

        <div className="mb-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <Card className="border-border bg-white shadow-sm">
            <CardHeader className="pb-3">
              <CardDescription>Total Usuarios</CardDescription>
              <CardTitle className="text-3xl text-primary">1,247</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Users className="size-4 text-accent" />
                <span className="text-green-600">+18% este mes</span>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border bg-white shadow-sm">
            <CardHeader className="pb-3">
              <CardDescription>Productos Activos</CardDescription>
              <CardTitle className="text-3xl text-primary">156</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Package className="size-4 text-accent" />
                <span>6 categorías</span>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border bg-white shadow-sm">
            <CardHeader className="pb-3">
              <CardDescription>Ventas del Mes</CardDescription>
              <CardTitle className="text-3xl text-primary">$487K</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <TrendingUp className="size-4 text-green-500" />
                <span className="text-green-600">+24% vs mes anterior</span>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border bg-white shadow-sm">
            <CardHeader className="pb-3">
              <CardDescription>Sistema</CardDescription>
              <CardTitle className="text-3xl text-primary">100%</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Activity className="size-4 text-green-500" />
                <span className="text-green-600">Operacional</span>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="border-border bg-white shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Package className="size-5 text-accent" />
                Gestión de Productos
              </CardTitle>
              <CardDescription>Administrar catálogo y inventario</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="rounded-lg border border-border bg-muted/50 p-4">
                <h4 className="font-medium text-primary mb-2">Productos más vendidos</h4>
                <ul className="space-y-2 text-sm">
                  <li className="flex justify-between">
                    <span className="text-muted-foreground">Enterprise Server Rack</span>
                    <span className="font-medium text-foreground">234 ventas</span>
                  </li>
                  <li className="flex justify-between">
                    <span className="text-muted-foreground">Cloud Workstation Pro</span>
                    <span className="font-medium text-foreground">189 ventas</span>
                  </li>
                  <li className="flex justify-between">
                    <span className="text-muted-foreground">AI Processing Unit</span>
                    <span className="font-medium text-foreground">156 ventas</span>
                  </li>
                </ul>
              </div>

              <div className="rounded-lg border border-border bg-muted/50 p-4">
                <h4 className="font-medium text-primary mb-2">Inventario bajo</h4>
                <ul className="space-y-2 text-sm">
                  <li className="flex justify-between">
                    <span className="text-muted-foreground">Network Router Enterprise</span>
                    <span className="font-medium text-amber-600">12 unidades</span>
                  </li>
                  <li className="flex justify-between">
                    <span className="text-muted-foreground">Edge Computing Device</span>
                    <span className="font-medium text-amber-600">8 unidades</span>
                  </li>
                </ul>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border bg-white shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="size-5 text-accent" />
                Gestión de Usuarios
              </CardTitle>
              <CardDescription>Administrar cuentas y permisos</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="rounded-lg border border-border bg-muted/50 p-4">
                <h4 className="font-medium text-primary mb-2">Usuarios recientes</h4>
                <ul className="space-y-3 text-sm">
                  <li className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-foreground">Carlos Rodríguez</p>
                      <p className="text-xs text-muted-foreground">carlos@empresa.com</p>
                    </div>
                    <span className="text-xs text-muted-foreground">Hace 2h</span>
                  </li>
                  <li className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-foreground">María González</p>
                      <p className="text-xs text-muted-foreground">maria@startup.com</p>
                    </div>
                    <span className="text-xs text-muted-foreground">Hace 5h</span>
                  </li>
                  <li className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-foreground">Pedro Sánchez</p>
                      <p className="text-xs text-muted-foreground">pedro@tech.com</p>
                    </div>
                    <span className="text-xs text-muted-foreground">Hace 1d</span>
                  </li>
                </ul>
              </div>

              <div className="rounded-lg border border-border bg-muted/50 p-4">
                <h4 className="font-medium text-primary mb-2">Estadísticas</h4>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">Activos hoy</p>
                    <p className="text-2xl font-bold text-accent">342</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Nuevos esta semana</p>
                    <p className="text-2xl font-bold text-accent">47</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border bg-white shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="size-5 text-accent" />
                Monitoreo de Sistema
              </CardTitle>
              <CardDescription>Estado de servicios y microservicios</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between rounded-lg border border-green-200 bg-green-50 p-3">
                <div className="flex items-center gap-3">
                  <div className="size-2 rounded-full bg-green-500" />
                  <div>
                    <p className="text-sm font-medium text-green-900">API Gateway</p>
                    <p className="text-xs text-green-700">Respuesta: 45ms</p>
                  </div>
                </div>
                <span className="text-xs font-medium text-green-600">Activo</span>
              </div>

              <div className="flex items-center justify-between rounded-lg border border-green-200 bg-green-50 p-3">
                <div className="flex items-center gap-3">
                  <div className="size-2 rounded-full bg-green-500" />
                  <div>
                    <p className="text-sm font-medium text-green-900">Base de Datos</p>
                    <p className="text-xs text-green-700">Carga: 32%</p>
                  </div>
                </div>
                <span className="text-xs font-medium text-green-600">Activo</span>
              </div>

              <div className="flex items-center justify-between rounded-lg border border-green-200 bg-green-50 p-3">
                <div className="flex items-center gap-3">
                  <div className="size-2 rounded-full bg-green-500" />
                  <div>
                    <p className="text-sm font-medium text-green-900">Kubernetes Cluster</p>
                    <p className="text-xs text-green-700">12 pods activos</p>
                  </div>
                </div>
                <span className="text-xs font-medium text-green-600">Activo</span>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border bg-white shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="size-5 text-accent" />
                Configuración
              </CardTitle>
              <CardDescription>Ajustes de la plataforma</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="rounded-lg border border-border bg-muted/50 p-4">
                <h4 className="font-medium text-primary mb-2">Configuración General</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center justify-between">
                    <span>Modo mantenimiento</span>
                    <span className="font-medium text-green-600">Desactivado</span>
                  </li>
                  <li className="flex items-center justify-between">
                    <span>Registro de usuarios</span>
                    <span className="font-medium text-green-600">Habilitado</span>
                  </li>
                  <li className="flex items-center justify-between">
                    <span>Notificaciones</span>
                    <span className="font-medium text-green-600">Activas</span>
                  </li>
                </ul>
              </div>

              <div className="rounded-lg border border-border bg-muted/50 p-4">
                <h4 className="font-medium text-primary mb-2">Seguridad</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center justify-between">
                    <span>SSL/TLS</span>
                    <span className="font-medium text-green-600">Activo</span>
                  </li>
                  <li className="flex items-center justify-between">
                    <span>2FA</span>
                    <span className="font-medium text-green-600">Recomendado</span>
                  </li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
