import { Users, ArrowRight, Package, BarChart3 } from "lucide-react";

const modules = [
  {
    title: "Usuarios",
    description: "Administra los usuarios del sistema: crea, edita y controla accesos.",
    icon: Users,
    href: "/usuarios",
    gradient: "from-indigo-500 to-violet-600",
    accent: "bg-indigo-50 text-indigo-700 border-indigo-200",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <main className="flex-1 overflow-y-auto">
        <div className="flex flex-col justify-center min-h-screen px-4 sm:py-16 max-w-3xl mx-auto">

          {/* Header */}
          <div className="mb-12">
            <p className="text-xs font-semibold tracking-widest text-indigo-500 uppercase mb-3">
              Panel de administración
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 leading-tight mb-3">
              ¿Qué deseas gestionar hoy?
            </h1>
            <p className="text-slate-500 text-lg">
              Selecciona un módulo para comenzar.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            {modules.map((mod) => (
              <a
                key={mod.title}
                href={mod.href}
                className="group flex items-center gap-5 bg-white border border-slate-200 rounded-2xl px-6 py-5 shadow-md hover:shadow-md hover:border-slate-300 transition-all duration-200"
              >
                {/* Icon */}
                <div
                  className={`shrink-0 w-12 h-12 rounded-xl bg-linear-to-br ${mod.gradient} flex items-center justify-center shadow-md group-hover:scale-105 transition-transform duration-200`}
                >
                  <mod.icon className="h-6 w-6 text-white" />
                </div>

                {/* Text */}
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-slate-900 text-base">{mod.title}</p>
                  <p className="text-sm text-slate-500 truncate">{mod.description}</p>
                </div>

                {/* Arrow */}
                <ArrowRight className="h-5 w-5 text-slate-300 group-hover:text-slate-500 group-hover:translate-x-1 transition-all duration-200 shrink-0" />
              </a>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}