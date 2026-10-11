import { Box, ClipboardList, Cpu, Stethoscope, Info } from 'lucide-react'
import { Reveal } from '../hooks/useReveal'
import { featuredTalk, focusTopics } from '../data/site'

const icons = { cube: Box, plan: ClipboardList, chip: Cpu, clinic: Stethoscope }

export default function Focus() {
  return (
    <section id="focus" aria-labelledby="focus-title" className="on-dark relative overflow-hidden bg-navy py-20 text-white lg:py-32">
      <img
        src="/assets/img/overlay-dark.webp"
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="pointer-events-none absolute -right-32 top-1/2 h-[140%] w-auto -translate-y-1/2 opacity-25 lg:opacity-60"
      />
      <div className="relative mx-auto grid max-w-[1440px] items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1fr_0.9fr] lg:px-12">
        <div>
          <Reveal><p className="eyebrow">Innovation · Planification 3D</p></Reveal>
          <Reveal delay={80}>
            <h2 id="focus-title" className="h-section mt-5 max-w-[36rem]">
              Planification 3D de l’arthroplastie <span className="text-gold">TMC</span>
            </h2>
          </Reveal>
          <Reveal delay={140}>
            <p className="mt-5 font-serif text-[1.8rem] text-gold">{featuredTalk.speaker}</p>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-5 max-w-[34rem] text-[1.02rem] text-white/75">
              Une réflexion autour des possibilités offertes par la représentation anatomique tridimensionnelle et les outils de planification préopératoire appliqués à l’arthroplastie trapézo-métacarpienne.
            </p>
          </Reveal>

          <ul className="mt-10 grid gap-4 sm:grid-cols-2">
            {focusTopics.map((t, i) => {
              const I = icons[t.icon]
              return (
                <Reveal
                  as="li"
                  key={t.title}
                  delay={i * 90}
                  className="group flex items-start gap-4 rounded-xl border border-white/12 bg-white/[0.03] p-5 transition duration-500 hover:-translate-y-1 hover:border-gold/60 hover:bg-white/[0.06]"
                >
                  <I className="mt-0.5 shrink-0 text-gold" size={30} strokeWidth={1.1} />
                  <div>
                    <h3 className="font-sans text-[0.98rem] font-medium leading-snug tracking-normal">{t.title}</h3>
                    <p className="mt-1 text-[0.82rem] leading-snug text-white/60">{t.text}</p>
                  </div>
                </Reveal>
              )
            })}
          </ul>

          <Reveal delay={200}>
            <p className="mt-8 flex items-center gap-3 border-t border-white/12 pt-5 text-[0.84rem] text-white/70">
              <Info size={18} className="shrink-0 text-gold" />
              Horaire et contenu détaillé à confirmer.
            </p>
          </Reveal>
        </div>

        <Reveal delay={100} className="relative mx-auto w-full max-w-[34rem]">
          <img
            src="/assets/img/thumb-joint.webp"
            alt="Illustration anatomique 3D de la base du pouce et de l’articulation trapézo-métacarpienne"
            loading="lazy"
            width="1100"
            height="1375"
            className="fade-edges float-slow relative z-10 mx-auto max-h-[44rem] w-auto drop-shadow-[0_40px_60px_rgba(0,0,0,0.45)]"
          />
        </Reveal>
      </div>
    </section>
  )
}
