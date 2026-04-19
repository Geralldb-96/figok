import { Box, Network, Layers, GitBranch, Container, Activity } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";

export function ArchitectureSection() {
  return (
    <section className="py-16 lg:py-24 bg-muted">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl lg:text-5xl font-bold text-primary">
            Arquitectura de Microservicios
          </h2>
          <p className="mx-auto max-w-3xl text-lg text-muted-foreground">
            Nuestra plataforma está construida siguiendo los mejores patrones de diseño y arquitectura moderna,
            garantizando escalabilidad, disponibilidad y rendimiento óptimo.
          </p>
        </div>

        <div className="mb-16">
          <div className="relative rounded-xl bg-white p-8 shadow-lg">
            <div className="flex flex-col items-center gap-8 lg:flex-row lg:justify-around">
              <div className="flex flex-col items-center">
                <div className="mb-4 rounded-full bg-accent/10 p-6">
                  <Network className="size-12 text-accent" />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-primary">API Gateway</h3>
                <p className="text-center text-sm text-muted-foreground">Punto de entrada unificado</p>
              </div>

              <div className="hidden lg:block text-4xl text-secondary">→</div>

              <div className="flex flex-col items-center">
                <div className="mb-4 rounded-full bg-accent/10 p-6">
                  <Layers className="size-12 text-accent" />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-primary">Microservicios</h3>
                <p className="text-center text-sm text-muted-foreground">Servicios independientes</p>
              </div>

              <div className="hidden lg:block text-4xl text-secondary">→</div>

              <div className="flex flex-col items-center">
                <div className="mb-4 rounded-full bg-accent/10 p-6">
                  <Box className="size-12 text-accent" />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-primary">Base de Datos</h3>
                <p className="text-center text-sm text-muted-foreground">Almacenamiento distribuido</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <Card className="border-border bg-white shadow-md hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="mb-4 inline-block rounded-lg bg-[#0db7ed]/10 p-3">
                <Container className="size-8 text-[#0db7ed]" />
              </div>
              <CardTitle className="text-xl">Docker Containers</CardTitle>
              <CardDescription>
                Contenedores ligeros que encapsulan cada microservicio con sus dependencias
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-accent">•</span>
                  <span>Aislamiento de aplicaciones</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent">•</span>
                  <span>Despliegue rápido y consistente</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent">•</span>
                  <span>Portabilidad entre entornos</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card className="border-border bg-white shadow-md hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="mb-4 inline-block rounded-lg bg-[#326ce5]/10 p-3">
                <svg className="size-8" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M12 2L3 7V12C3 16.97 6.84 21.23 12 22C17.16 21.23 21 16.97 21 12V7L12 2Z"
                    fill="#326ce5"
                    opacity="0.2"
                  />
                  <path
                    d="M12 2L3 7V12C3 16.97 6.84 21.23 12 22C17.16 21.23 21 16.97 21 12V7L12 2Z"
                    stroke="#326ce5"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="12" cy="12" r="3" fill="#326ce5" />
                </svg>
              </div>
              <CardTitle className="text-xl">Kubernetes</CardTitle>
              <CardDescription>
                Orquestación automática de contenedores para alta disponibilidad
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-accent">•</span>
                  <span>Auto-scaling horizontal</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent">•</span>
                  <span>Load balancing inteligente</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent">•</span>
                  <span>Auto-recuperación de fallos</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card className="border-border bg-white shadow-md hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="mb-4 inline-block rounded-lg bg-accent/10 p-3">
                <GitBranch className="size-8 text-accent" />
              </div>
              <CardTitle className="text-xl">Patrones de Diseño</CardTitle>
              <CardDescription>
                Arquitectura basada en patrones probados de la industria
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-accent">•</span>
                  <span>Circuit Breaker</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent">•</span>
                  <span>Event-Driven Architecture</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent">•</span>
                  <span>CQRS y Event Sourcing</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card className="border-border bg-white shadow-md hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="mb-4 inline-block rounded-lg bg-accent/10 p-3">
                <Activity className="size-8 text-accent" />
              </div>
              <CardTitle className="text-xl">Service Mesh</CardTitle>
              <CardDescription>
                Comunicación segura entre microservicios
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-accent">•</span>
                  <span>Observabilidad completa</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent">•</span>
                  <span>Traffic management</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent">•</span>
                  <span>Security policies</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card className="border-border bg-white shadow-md hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="mb-4 inline-block rounded-lg bg-accent/10 p-3">
                <Network className="size-8 text-accent" />
              </div>
              <CardTitle className="text-xl">API Gateway</CardTitle>
              <CardDescription>
                Punto de entrada centralizado y seguro
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-accent">•</span>
                  <span>Rate limiting</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent">•</span>
                  <span>Authentication & Authorization</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent">•</span>
                  <span>Request/Response transformation</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card className="border-border bg-white shadow-md hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="mb-4 inline-block rounded-lg bg-accent/10 p-3">
                <Box className="size-8 text-accent" />
              </div>
              <CardTitle className="text-xl">Database per Service</CardTitle>
              <CardDescription>
                Cada microservicio con su propia base de datos
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-accent">•</span>
                  <span>Independencia de datos</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent">•</span>
                  <span>Escalabilidad granular</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent">•</span>
                  <span>Tecnología específica por servicio</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
