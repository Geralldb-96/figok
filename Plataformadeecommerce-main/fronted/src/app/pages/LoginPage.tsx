import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Button } from "../components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { useAuth } from "../context/AuthContext";
import { toast } from "sonner";
import { Lock, Mail, User as UserIcon, Shield } from "lucide-react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const { login, loginAdmin, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  if (isAuthenticated) {
    navigate("/");
  }

  const handleUserLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const success = await login(email, password);
    setLoading(false);

    if (success) {
      toast.success("¡Bienvenido de vuelta!");
      navigate("/");
    } else {
      toast.error("Credenciales incorrectas");
    }
  };

  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const success = await loginAdmin(email, password);
    setLoading(false);

    if (success) {
      toast.success("¡Bienvenido, Administrador!");
      navigate("/admin");
    } else {
      toast.error("Credenciales de administrador incorrectas");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-primary via-primary to-secondary py-12 px-4">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-white">Iniciar Sesión</h1>
          <p className="mt-2 text-white/80">Accede a tu cuenta de TechCloud</p>
        </div>

        <Tabs defaultValue="user" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="user">
              <UserIcon className="mr-2 size-4" />
              Usuario
            </TabsTrigger>
            <TabsTrigger value="admin">
              <Shield className="mr-2 size-4" />
              Administrador
            </TabsTrigger>
          </TabsList>

          <TabsContent value="user">
            <Card className="border-border bg-white shadow-xl">
              <CardHeader>
                <CardTitle>Acceso de Usuario</CardTitle>
                <CardDescription>
                  Ingresa tus credenciales o{" "}
                  <Link to="/registro" className="text-accent hover:underline">
                    regístrate aquí
                  </Link>
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleUserLogin} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="user-email">Correo Electrónico</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3 size-4 text-muted-foreground" />
                      <Input
                        id="user-email"
                        type="email"
                        placeholder="usuario@techcloud.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="pl-10"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="user-password">Contraseña</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-3 size-4 text-muted-foreground" />
                      <Input
                        id="user-password"
                        type="password"
                        placeholder="••••••••"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="pl-10"
                        required
                      />
                    </div>
                  </div>

                  <div className="rounded-lg bg-muted p-3 text-sm">
                    <p className="font-medium text-foreground">Cuenta de prueba:</p>
                    <p className="text-muted-foreground">Email: user@techcloud.com</p>
                    <p className="text-muted-foreground">Contraseña: user123</p>
                  </div>

                  <Button type="submit" className="w-full bg-accent hover:bg-accent/90" disabled={loading}>
                    {loading ? "Iniciando sesión..." : "Iniciar Sesión"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="admin">
            <Card className="border-border bg-white shadow-xl">
              <CardHeader>
                <CardTitle>Acceso de Administrador</CardTitle>
                <CardDescription>
                  Panel de administración de TechCloud
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleAdminLogin} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="admin-email">Correo Electrónico</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3 size-4 text-muted-foreground" />
                      <Input
                        id="admin-email"
                        type="email"
                        placeholder="admin@techcloud.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="pl-10"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="admin-password">Contraseña</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-3 size-4 text-muted-foreground" />
                      <Input
                        id="admin-password"
                        type="password"
                        placeholder="••••••••"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="pl-10"
                        required
                      />
                    </div>
                  </div>

                  <div className="rounded-lg bg-amber-50 border border-amber-200 p-3 text-sm">
                    <p className="font-medium text-amber-900">Cuenta de administrador:</p>
                    <p className="text-amber-700">Email: admin@techcloud.com</p>
                    <p className="text-amber-700">Contraseña: admin123</p>
                  </div>

                  <Button type="submit" className="w-full bg-accent hover:bg-accent/90" disabled={loading}>
                    {loading ? "Verificando..." : "Acceder como Admin"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
