import { ArrowRight, Server, Shield, Zap } from "lucide-react";
import { Link } from "react-router";
import { Button } from "./ui/button";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary via-primary to-secondary py-24 lg:py-32">
      <div className="absolute inset-0 opacity-18">
        <img
          src="https://i.pinimg.com/736x/1b/27/2b/1b272bbd63a32f4503847c62f65311d4.jpg"
          alt="Data Center"
          className="size-full object-cover"
        />
      </div>

      <div className="container relative mx-auto px-4 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col justify-center">
            <h1 className="mb-6 text-4xl lg:text-6xl font-bold text-white leading-tight">
              Tu Setup Soñado, a un Clic de Distancia
            </h1>
            <p className="mb-8 text-lg lg:text-xl text-white/90 leading-relaxed">
             "Explora una selección premium de tecnología respaldada por una infraestructura de microservicios ágil y segura."
            </p>

            <div className="flex flex-wrap gap-4">
              <Link to="/productos">
                <Button size="lg" className="bg-accent hover:bg-accent/90 text-white">
                  Explorar Catálogo
                  <ArrowRight className="ml-2 size-5" />
                </Button>
              </Link>
              <Link to="/arquitectura">
                <Button size="lg" variant="outline" className="bg-white/10 border-white/30 text-white hover:bg-white/20">
                  Conocer Arquitectura
                </Button>
              </Link>
            </div>

            <div className="mt-12 grid grid-cols-3 gap-8">
              <div className="text-center">
                <Server className="mx-auto mb-2 size-8 text-accent" />
                <p className="text-sm text-white/80">Garantía Total</p>
              </div>
              <div className="text-center">
                <Shield className="mx-auto mb-2 size-8 text-accent" />
                <p className="text-sm text-white/80">Pagos Seguros</p>
              </div>
              <div className="text-center">
                <Zap className="mx-auto mb-2 size-8 text-accent" />
                <p className="text-sm text-white/80">Envíos Rápidos</p>
              </div>
            </div>
          </div>

          <div className="relative hidden lg:block">
            <div className="grid grid-cols-2 gap-4">
              <img
                src="https://i.pinimg.com/736x/f5/c2/b7/f5c2b789ca3d6d1ea1b5d363d92c61d8.jpg"
                alt="Modern Technology"
                className="rounded-lg shadow-2xl"
              />
              <img
                src="https://i.pinimg.com/1200x/01/d1/b4/01d1b40354e5b2bec22361002678a0ce.jpg"
                alt="Network Router"
                className="rounded-lg shadow-2xl mt-8"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
