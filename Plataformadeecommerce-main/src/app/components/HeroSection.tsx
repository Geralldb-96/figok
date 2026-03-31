import { ArrowRight, Server, Shield, Zap } from "lucide-react";
import { Link } from "react-router";
import { Button } from "./ui/button";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary via-primary to-secondary py-24 lg:py-32">
      <div className="absolute inset-0 opacity-10">
        <img
          src="https://images.unsplash.com/photo-1762163516269-3c143e04175c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZXJ2ZXIlMjBoYXJkd2FyZSUyMGRhdGElMjBjZW50ZXJ8ZW58MXx8fHwxNzc0ODE1NDI2fDA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Data Center"
          className="size-full object-cover"
        />
      </div>

      <div className="container relative mx-auto px-4 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col justify-center">
            <h1 className="mb-6 text-4xl lg:text-6xl font-bold text-white leading-tight">
              Infraestructura Cloud de Nueva Generación
            </h1>
            <p className="mb-8 text-lg lg:text-xl text-white/90 leading-relaxed">
              Soluciones empresariales de hardware y software diseñadas para escalar con tu negocio. 
              Arquitectura basada en microservicios y contenedores.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link to="/productos">
                <Button size="lg" className="bg-accent hover:bg-accent/90 text-white">
                  Ver Productos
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
                <p className="text-sm text-white/80">99.9% Uptime</p>
              </div>
              <div className="text-center">
                <Shield className="mx-auto mb-2 size-8 text-accent" />
                <p className="text-sm text-white/80">Seguridad Enterprise</p>
              </div>
              <div className="text-center">
                <Zap className="mx-auto mb-2 size-8 text-accent" />
                <p className="text-sm text-white/80">Alto Rendimiento</p>
              </div>
            </div>
          </div>

          <div className="relative hidden lg:block">
            <div className="grid grid-cols-2 gap-4">
              <img
                src="https://images.unsplash.com/photo-1771575521518-cb727084a9bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB0ZWNobm9sb2d5JTIwZGV2aWNlcyUyMHByb2Zlc3Npb25hbHxlbnwxfHx8fDE3NzQ4MTU0Mjd8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Modern Technology"
                className="rounded-lg shadow-2xl"
              />
              <img
                src="https://images.unsplash.com/photo-1770393698717-fbbebdeccd5d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZXR3b3JrJTIwcm91dGVyJTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3NzQ3NjM0ODV8MA&ixlib=rb-4.1.0&q=80&w=1080"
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
