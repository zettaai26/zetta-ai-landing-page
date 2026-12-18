const WA =
  "https://wa.me/50760353636?text=Hola%2C%20quiero%20un%20asistente%20de%20WhatsApp%20para%20mi%20negocio"

export function DemoVideo() {
  return (
    <section id="demo" className="py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-2">
        <div className="text-center lg:text-left">
          <span className="text-xs font-medium uppercase tracking-[0.2em] text-primary">Ejemplo real de uso</span>
          <h2 className="mt-4 text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
            Mira cómo atiende a una clínica dental
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground lg:mx-0">
            Son las 10 de la noche y la clínica está cerrada. El paciente escribe por WhatsApp y el
            asistente le responde al instante: le da el precio, le agenda la cita y le envía un
            recordatorio al día siguiente. Funciona igual para restaurantes, spas, tiendas y cualquier
            negocio que reciba mensajes.
          </p>
          <a
            href={WA}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-7 py-4 text-base font-semibold text-black transition-transform hover:scale-[1.03]"
          >
            Quiero uno para mi negocio
          </a>
        </div>
        <div className="mx-auto w-full max-w-[340px]">
          <video
            src="/zetta-demo.mp4"
            poster="/zetta-demo-poster.jpg"
            controls
            playsInline
            preload="none"
            className="aspect-[9/16] w-full rounded-[2rem] border border-border bg-black shadow-2xl"
          />
        </div>
      </div>
    </section>
  )
}
