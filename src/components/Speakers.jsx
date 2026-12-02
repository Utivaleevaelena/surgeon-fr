import { Reveal } from '../hooks/useReveal'
import { set } from '../data/img'
import { speakers } from '../data/site'

const initials = (name) =>
  name
    .replace(/^(Pr|Dr|Drs)\s+/, '')
    .split(/[\s-]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')

export default function Speakers() {
  return (
    <section id="intervenants" aria-labelledby="spk-title" className="relative overflow-hidden bg-ivory py-20 lg:py-28">
      <img
        src="/assets/img/hand-muscle-900.webp"
        srcSet={set('hand-muscle', [560, 900])}
        sizes="(min-width: 1024px) 30vw, 70vw"
        width="900"
        height="1125"
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="fade-edges pointer-events-none absolute -right-10 -top-10 hidden h-[26rem] w-auto rotate-[8deg] opacity-[0.16] lg:block"
      />
      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <Reveal><p className="eyebrow">Intervenants</p></Reveal>
        <Reveal delay={80}>
          <h2 id="spk-title" className="h-section mt-5 max-w-[38rem]">
            Des experts engagés dans la transmission des savoirs
          </h2>
        </Reveal>
        <Reveal delay={140}>
          <p className="mt-5 max-w-xl text-navy/75">{speakers.intro}</p>
        </Reveal>

        <Reveal delay={160}><p className="eyebrow mt-12">Organisation</p></Reveal>
        <ul className="mt-6 grid gap-6 md:grid-cols-3">
          {speakers.organizers.map((o, i) => (
            <Reveal as="li" key={o.name} delay={i * 90}>
              <article className="group h-full overflow-hidden rounded-2xl bg-white shadow-[0_24px_40px_-28px_rgba(16,42,66,0.45)] ring-1 ring-navy/5 transition duration-500 hover:-translate-y-2 hover:shadow-[0_34px_50px_-28px_rgba(16,42,66,0.55)]">
                <div className="relative aspect-[4/3] overflow-hidden bg-[#e9e3d8]">
                  {o.photo ? (
                    <img
                      src={`/assets/img/${o.photo.name}-640.webp`}
                      srcSet={set(o.photo.name, [640, 960])}
                      sizes="(min-width: 768px) 30vw, 90vw"
                      alt={o.photo.alt}
                      width="640"
                      height="495"
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-top transition duration-[1200ms] group-hover:scale-[1.05]"
                    />
                  ) : (
                    <>
                      <img
                        src={`/assets/img/${speakers.portraits[i % speakers.portraits.length]}-640.webp`}
                        srcSet={set(speakers.portraits[i % speakers.portraits.length], [640, 960])}
                        sizes="(min-width: 768px) 30vw, 90vw"
                        alt=""
                        aria-hidden="true"
                        width="640"
                        height="640"
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover object-top grayscale transition duration-[1200ms] group-hover:scale-[1.05]"
                      />
                      <span className="absolute inset-0 bg-[#d9c9b0]/25 mix-blend-multiply" aria-hidden="true" />
                    </>
                  )}
                </div>
                <div className="p-5">
                  <h3 className="font-serif text-[1.7rem] font-semibold leading-tight">{o.name}</h3>
                  <p className="mt-1 text-[0.9rem] leading-snug text-navy/75">{o.topic}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </ul>

        <Reveal delay={120}><p className="eyebrow mt-14">Intervenants</p></Reveal>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {speakers.list.map((s, i) => (
            <Reveal as="li" key={s.name} delay={(i % 4) * 80}>
              <article className="flex h-full items-start gap-4 rounded-2xl bg-white p-5 ring-1 ring-navy/5 transition duration-500 hover:-translate-y-1 hover:shadow-[0_24px_40px_-28px_rgba(16,42,66,0.45)]">
                {s.photo ? (
                  <img
                    src={`/assets/img/${s.photo.name}-128.webp`}
                    srcSet={`/assets/img/${s.photo.name}-128.webp 128w, /assets/img/${s.photo.name}-256.webp 256w`}
                    sizes="72px"
                    width="256"
                    height="256"
                    alt={s.photo.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-[4.5rem] w-[4.5rem] shrink-0 rounded-full object-cover ring-1 ring-gold/60"
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-gradient-to-br from-ice to-white font-serif text-lg font-semibold text-gold-deep ring-1 ring-gold/50"
                  >
                    {initials(s.name)}
                  </span>
                )}
                <div>
                  <h3 className="font-serif text-[1.35rem] font-semibold leading-tight">{s.name}</h3>
                  <p className="mt-1 text-[0.86rem] leading-snug text-navy/70">{s.topic}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
