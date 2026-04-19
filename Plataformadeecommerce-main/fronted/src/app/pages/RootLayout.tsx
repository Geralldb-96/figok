import { Outlet } from "react-router";
import { Header } from "../components/Header";

export default function RootLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <footer className="border-t border-border bg-primary py-8">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid gap-8 md:grid-cols-3">
            <div>
              <h3 className="mb-4 text-lg font-semibold text-white">TechCloud</h3>
              <p className="text-sm text-white/80">
                Soluciones empresariales de infraestructura cloud de última generación.
              </p>
            </div>
            <div>
              <h4 className="mb-4 text-sm font-semibold text-white">Productos</h4>
              <ul className="space-y-2 text-sm text-white/80">
                <li>Servidores</li>
                <li>Almacenamiento</li>
                <li>Networking</li>
                <li>Workstations</li>
              </ul>
            </div>
            <div>
              <h4 className="mb-4 text-sm font-semibold text-white">Recursos</h4>
              <ul className="space-y-2 text-sm text-white/80">
                <li>Documentación</li>
                <li>Soporte Técnico</li>
                <li>Blog</li>
                <li>Contacto</li>
              </ul>
            </div>
          </div>
          <div className="mt-8 border-t border-white/20 pt-8 text-center text-sm text-white/60">
            © 2026 TechCloud. Todos los derechos reservados.
          </div>
        </div>
      </footer>
    </div>
  );
}
