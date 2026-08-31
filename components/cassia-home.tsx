'use client'

import Image from 'next/image'
import { useEffect, useState, type ReactNode } from 'react'
import {
  ArrowDown,
  ArrowUpRight,
  MapPin,
  Menu,
  X,
} from 'lucide-react'

const WHATSAPP_URL = '#'
const MAP_URL = '#'

const images = {
  hero: '/cassia-hero.webp',
  crumb: '/cassia-masa-madre.webp',
  croissant: '/cassia-croissants.webp',
  roll: '/cassia-rollos.webp',
  coffee: '/cassia-cafe.webp',
  dough: '/cassia-proceso.webp',
  savory: '/cassia-salado.webp',
  interior: '/cassia-interior.webp',
}

function EditorialImage({
  src,
  alt,
  className = '',
  priority = false,
}: {
  src: string
  alt: string
  className?: string
  priority?: boolean
}) {
  return (
    <Image
      src={src}
      alt={alt}
      fill
      priority={priority}
      className={`object-cover transition duration-700 ease-out group-hover:scale-[1.04] ${className}`}
      sizes="(max-width: 768px) 100vw, 50vw"
    />
  )
}

function SectionHeading({
  eyebrow,
  title,
  light = false,
}: {
  eyebrow: string
  title: ReactNode
  light?: boolean
}) {
  return (
    <div
      className={`flex flex-col gap-4 ${
        light
          ? 'text-primary-foreground'
          : 'text-foreground'
      }`}
    >
      <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.24em] text-accent">
        {eyebrow}
      </span>

      <h2 className="font-serif text-5xl leading-[0.94] tracking-[-0.04em] text-balance md:text-7xl">
        {title}
      </h2>
    </div>
  )
}

function useScrollReveal() {
  useEffect(() => {
    const root = document.documentElement
    root.classList.add('motion-enabled')

    const elements = Array.from(
      document.querySelectorAll<HTMLElement>('[data-animate]')
    )

    if (!elements.length) return

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('is-visible'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return

          const element = entry.target as HTMLElement
          element.classList.add('is-visible')
          observer.unobserve(element)
        })
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -8% 0px',
      }
    )

    elements.forEach((element) => observer.observe(element))

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        document
          .querySelectorAll<HTMLElement>('[data-animate="hero"]')
          .forEach((element) => element.classList.add('is-visible'))
      })
    })

    return () => observer.disconnect()
  }, [])
}

export function CassiaHome() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useScrollReveal()

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24)
    }

    window.addEventListener('scroll', onScroll)

    return () => {
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  const nav = [
    {
      label: 'Inicio',
      href: '#inicio',
    },
    {
      label: 'Masa Madre',
      href: '#masa-madre',
    },
    {
      label: 'Favoritos',
      href: '#favoritos',
    },
    {
      label: 'Locales',
      href: '#locales',
    },
    {
      label: 'Contacto',
      href: '#contacto',
    },
  ]

  return (
    <main
      id="inicio"
      className="overflow-hidden bg-background"
    >
      {/* =====================================================
          HEADER
      ===================================================== */}

      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'border-b border-border/80 bg-background/95 text-foreground shadow-[0_8px_30px_rgba(49,37,31,0.06)] backdrop-blur-xl'
            : 'text-cream'
        }`}
      >
        <div className="mx-auto flex h-[78px] max-w-[1380px] items-center justify-between px-6 md:h-[88px] md:px-10 lg:px-12">
          <a
            href="#inicio"
            className="relative block h-10 w-32 shrink-0 md:h-12 md:w-36"
            aria-label="Cassia Bakery, inicio"
          >
            <Image
              src="/cassia-logo.png"
              alt="Cassia Bakery"
              fill
              priority
              className={`object-contain object-left transition-all duration-500 ${
                scrolled ? '' : 'invert'
              }`}
              sizes="144px"
            />
          </a>

          <nav
            className="hidden items-center gap-7 lg:flex"
            aria-label="Navegación principal"
          >
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="font-sans text-[10px] font-semibold uppercase tracking-[0.18em] opacity-75 transition duration-300 hover:opacity-100"
              >
                {item.label}
              </a>
            ))}

            <a
              href="#locales"
              className={`ml-2 border px-5 py-3 font-sans text-[10px] font-bold uppercase tracking-[0.16em] transition duration-300 ${
                scrolled
                  ? 'border-espresso/30 hover:bg-espresso hover:text-cream'
                  : 'border-cream/55 bg-black/10 backdrop-blur-sm hover:bg-cream hover:text-espresso'
              }`}
            >
              Encontrar mi Cassia
            </a>
          </nav>

          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center lg:hidden"
            onClick={() => setMenuOpen((current) => !current)}
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {menuOpen && (
          <nav
            className="border-t border-border bg-background px-6 py-7 text-foreground shadow-xl lg:hidden"
            aria-label="Navegación móvil"
          >
            <div className="mx-auto flex max-w-[1380px] flex-col">
              {nav.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="border-b border-border/70 py-4 font-serif text-3xl leading-none"
                >
                  {item.label}
                </a>
              ))}

              <a
                href="#locales"
                onClick={() => setMenuOpen(false)}
                className="mt-6 w-fit bg-espresso px-5 py-3 font-sans text-[10px] font-bold uppercase tracking-[0.16em] text-cream"
              >
                Encontrar mi Cassia
              </a>
            </div>
          </nav>
        )}
      </header>

      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="relative isolate min-h-[760px] overflow-hidden bg-espresso sm:min-h-[780px] md:min-h-[100svh]">
        <Image
          src={images.hero}
          alt="Hogazas de pan artesanal recién horneadas"
          fill
          priority
          className="object-cover object-[64%_center] md:object-center"
          sizes="100vw"
        />

        {/* La fotografía ocupa todo el hero; estos velos controlan el contraste
            sin volver a dividir la pantalla en dos bloques rígidos. */}
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(28,19,15,0.94)_0%,rgba(28,19,15,0.82)_28%,rgba(28,19,15,0.48)_54%,rgba(28,19,15,0.18)_76%,rgba(28,19,15,0.26)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(18,12,9,0.30)_0%,rgba(18,12,9,0.02)_35%,rgba(18,12,9,0.38)_100%)]" />

        {/* Logo protagonista del hero. Está separado del navbar para que la
            identidad de Cassia forme parte real de la composición principal. */}
        <div
          className="pointer-events-none absolute left-10 top-[120px] z-10 hidden h-[112px] w-[290px] md:block lg:left-12 lg:top-[126px] lg:h-[124px] lg:w-[320px]"
          data-animate="hero"
          data-delay="0"
        >
          <Image
            src="/cassia-logo.png"
            alt=""
            fill
            priority
            aria-hidden="true"
            className="object-contain object-left invert drop-shadow-[0_8px_24px_rgba(0,0,0,0.18)]"
            sizes="(max-width: 1024px) 290px, 320px"
          />
        </div>

        <div className="relative mx-auto flex min-h-[760px] max-w-[1380px] items-end px-6 pb-10 pt-28 sm:min-h-[780px] md:min-h-[100svh] md:px-10 md:pb-12 md:pt-32 lg:px-12 lg:pb-14">
          <div className="w-full text-cream">
            {/* En móvil el logo forma parte del flujo para que nunca se cruce
                con la línea “Panadería artesanal · Cuenca”. */}
            <div
              className="relative mb-5 h-[88px] w-[230px] sm:h-[94px] sm:w-[245px] md:hidden"
              data-animate="hero"
              data-delay="0"
            >
              <Image
                src="/cassia-logo.png"
                alt=""
                fill
                priority
                aria-hidden="true"
                className="object-contain object-left invert drop-shadow-[0_8px_24px_rgba(0,0,0,0.18)]"
                sizes="(max-width: 640px) 230px, 245px"
              />
            </div>

            <div
              className="mb-6 flex items-center gap-4 md:mb-8"
              data-animate="hero"
              data-delay="1"
            >
              <span className="h-px w-10 bg-wheat/80 md:w-14" aria-hidden="true" />
              <p className="font-sans text-[9px] font-bold uppercase tracking-[0.28em] text-wheat md:text-[10px]">
                Panadería artesanal · Cuenca
              </p>
            </div>

            <div className="grid items-end gap-8 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-16 xl:grid-cols-[minmax(0,1fr)_390px]">
              <div data-animate="hero" data-delay="2">
                <h1 className="max-w-[900px] font-serif text-[clamp(3.65rem,7.6vw,8.6rem)] leading-[0.82] tracking-[-0.055em] text-balance">
                  <span className="block">Hay panes</span>
                  <span className="block">que necesitan</span>
                  <span className="block">tiempo.</span>
                </h1>
              </div>

              <div
                className="max-w-md lg:pb-2"
                data-animate="hero"
                data-delay="3"
              >
                <p className="font-serif text-[clamp(1.55rem,2.1vw,2.15rem)] leading-[1.05] italic text-cream">
                  Y momentos que merecen quedarse.
                </p>

                <div className="my-6 h-px w-full bg-cream/25" />

                <p className="max-w-sm font-sans text-sm leading-6 text-cream/70">
                  Masa madre, café y repostería artesanal hecha para disfrutar
                  sin prisa.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
                  <a
                    href="#masa-madre"
                    className="bg-wheat px-6 py-4 font-sans text-[10px] font-bold uppercase tracking-[0.17em] text-espresso transition duration-300 hover:bg-cream"
                  >
                    Descubrir Cassia
                  </a>

                  <a
                    href="#locales"
                    className="group flex items-center gap-2 border-b border-cream/50 pb-2 font-sans text-[10px] font-semibold uppercase tracking-[0.16em] text-cream transition hover:border-cream"
                  >
                    Ver nuestros locales
                    <ArrowUpRight
                      size={14}
                      className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </a>
                </div>
              </div>
            </div>

            <div
              className="mt-9 flex items-center justify-between border-t border-cream/20 pt-5 md:mt-11"
              data-animate="hero"
              data-delay="4"
            >
              <p className="font-sans text-[9px] uppercase tracking-[0.18em] text-cream/60">
                Masa madre · café · repostería
              </p>

              <a
                href="#locales"
                className="hidden items-center gap-4 font-sans text-[9px] uppercase tracking-[0.2em] text-cream/60 transition hover:text-cream sm:flex"
              >
                <span>03 locales en Cuenca</span>
                <ArrowDown size={13} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          MANIFIESTO
      ===================================================== */}

      <section className="px-6 py-24 md:px-10 md:py-32 lg:py-36">
        <div className="mx-auto max-w-[1180px]">
          <div
            className="mb-12 flex items-center justify-between border-b border-border pb-5 md:mb-16"
            data-animate="up"
          >
            <span className="font-sans text-[9px] font-bold uppercase tracking-[0.22em] text-accent">
              01 · Nuestra forma de hacer pan
            </span>
            <span className="hidden font-sans text-[9px] uppercase tracking-[0.18em] text-muted-foreground md:block">
              Tiempo · oficio · buenos ingredientes
            </span>
          </div>

          <div className="grid gap-10 md:grid-cols-[1.15fr_0.85fr] md:items-start md:gap-20">
            <h2
              className="max-w-2xl font-serif text-6xl leading-[0.88] tracking-[-0.05em] md:text-7xl lg:text-8xl"
              data-animate="up"
              data-delay="1"
            >
              El buen pan
              <br />
              no tiene prisa.
            </h2>

            <div
              className="max-w-md md:pt-4"
              data-animate="up"
              data-delay="2"
            >
              <p className="font-sans text-sm leading-7 text-muted-foreground">
                Creemos en el tiempo, en los buenos ingredientes y en ese aroma
                que anuncia que algo acaba de salir del horno. En Cassia, cada
                día comienza con masa madre, oficio y ganas de compartir algo
                bien hecho.
              </p>

              <div className="mt-8 flex items-center gap-4">
                <span className="h-px w-10 bg-accent/60" aria-hidden="true" />
                <span className="font-serif text-lg italic text-accent">
                  Pan artesanal · café · repostería
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          MASA MADRE
      ===================================================== */}

      <section
        id="masa-madre"
        className="bg-espresso px-6 py-24 text-primary-foreground md:px-10 md:py-36"
      >
        <div className="mx-auto grid max-w-295 gap-14 md:grid-cols-[0.9fr_1.1fr] md:items-center">
          <div
            className="group relative aspect-[4/5] overflow-hidden"
            data-animate="left"
          >
            <EditorialImage
              src={images.crumb}
              alt="Miga abierta de pan de masa madre"
            />
          </div>

          <div data-animate="right" data-delay="1">
            <SectionHeading
              eyebrow="Nuestra esencia"
              title="Masa madre. Tiempo convertido en sabor."
              light
            />

            <p className="mt-8 max-w-md font-sans text-sm leading-7 text-cream/70">
              Fermentación, buenos ingredientes y
              paciencia. Una forma más artesanal de volver
              al pan de todos los días.
            </p>

            <div className="mt-12 border-t border-cream/20">
              {[
                'Hogaza Tradicional',
                'Centeno & Malta',
                'Avena con Nuez',
                'Campesino',
                'Orégano, Tomillo & Albahaca',
              ].map((item, index) => (
                <div
                  key={item}
                  className="flex items-center justify-between border-b border-cream/20 py-5"
                >
                  <span className="font-serif text-2xl text-cream">
                    {item}
                  </span>

                  <span className="font-sans text-[10px] text-wheat">
                    0{index + 1}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          FAVORITOS
      ===================================================== */}

      <section
        id="favoritos"
        className="bg-background px-6 py-24 md:px-10 md:py-32 lg:px-[5vw] lg:py-36"
      >
        <div className="w-full">
          <div
            className="grid gap-10 border-b border-border pb-10 lg:grid-cols-12 lg:items-end lg:gap-8 lg:pb-12"
            data-animate="up"
          >
            <div className="lg:col-span-7">
              <p className="font-sans text-[10px] font-bold uppercase tracking-[0.24em] text-accent">
                Favoritos de la casa
              </p>

              <h2 className="mt-5 max-w-[900px] font-serif text-[clamp(4.25rem,6.3vw,7.6rem)] leading-[0.86] tracking-[-0.055em] text-foreground">
                Recién salido
                <br />
                del horno.
              </h2>
            </div>

            <div className="lg:col-span-5 lg:flex lg:justify-end lg:pb-2">
              <div className="max-w-lg">
                <p className="font-sans text-sm leading-7 text-muted-foreground md:text-base">
                  Dulce, salado o algo para acompañar el café. Siempre hay una
                  buena excusa.
                </p>

                <div className="mt-7 flex items-center gap-4">
                  <span className="h-px w-12 bg-accent/60" aria-hidden="true" />
                  <span className="font-sans text-[9px] font-semibold uppercase tracking-[0.2em] text-accent">
                    Cuatro formas de antojarse
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10 grid gap-y-12 lg:mt-14 lg:grid-cols-12 lg:gap-x-7 lg:gap-y-16">
            <EditorialTile
              className="lg:col-span-7"
              mediaClassName="aspect-[4/3] lg:h-[clamp(430px,34vw,660px)] lg:aspect-auto"
              dataDelay="1"
              image={images.croissant}
              category="Croissants"
              text="Capas doradas, rellenos dulces y salados."
            />

            <EditorialTile
              className="lg:col-span-5 lg:pt-20"
              mediaClassName="aspect-[4/3] lg:h-[clamp(360px,27vw,520px)] lg:aspect-auto"
              dataDelay="2"
              image={images.roll}
              category="Rollos"
              text="Suaves, generosos y hechos para compartir."
            />

            <EditorialTile
              className="lg:col-span-5"
              mediaClassName="aspect-[4/3] lg:h-[clamp(380px,30vw,560px)] lg:aspect-auto"
              dataDelay="3"
              image={images.coffee}
              category="Café"
              text="Porque todo buen pan merece compañía."
            />

            <EditorialTile
              className="lg:col-span-7 lg:pt-12"
              mediaClassName="aspect-[4/3] lg:h-[clamp(470px,36vw,700px)] lg:aspect-auto"
              dataDelay="4"
              image={images.dough}
              category="Masa madre"
              text="Hogazas para llevar a casa."
            />
          </div>
        </div>
      </section>

      {/* =====================================================
          DULCE VS SALADO
      ===================================================== */}

      <section className="grid md:grid-cols-2">
        <SplitPanel
          image={images.roll}
          dataDelay="0"
          title="¿Team dulce?"
          copy="Sabores que cambian, antojos que vuelven."
        />

        <SplitPanel
          image={images.savory}
          dataDelay="1"
          title="¿O team salado?"
          copy="A veces la respuesta correcta es ambos."
        />
      </section>

      {/* =====================================================
          CAFÉ / MAÑANAS
      ===================================================== */}

      <section className="relative min-h-[620px] overflow-hidden px-6 py-28 md:px-10">
        <Image
          src={images.interior}
          alt="Interior cálido de una cafetería"
          fill
          className="object-cover"
          sizes="100vw"
        />

        <div className="absolute inset-0 bg-espresso/55" />

        <div className="relative mx-auto flex max-w-295 items-center">
          <div
            className="max-w-xl text-primary-foreground"
            data-animate="up"
          >
            <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.25em] text-wheat">
              Café · desayunos · panadería · para llevar
            </p>

            <h2 className="mt-7 font-serif text-6xl leading-[0.9] tracking-[-0.05em] md:text-8xl">
              Las mañanas saben mejor por aquí.
            </h2>

            <p className="mt-8 max-w-sm font-sans text-sm leading-7 text-cream/80">
              Un café, algo recién horneado y unos minutos
              sin apuro.
            </p>

            <a
              href="#locales"
              className="mt-9 inline-flex items-center gap-2 border-b border-cream pb-2 font-sans text-[10px] font-semibold uppercase tracking-[0.16em]"
            >
              Ven a visitarnos
              <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      </section>

      {/* =====================================================
          LOCALES
      ===================================================== */}

      <section
        id="locales"
        className="px-6 py-28 md:px-10 md:py-40"
      >
        <div className="mx-auto max-w-295">
          <div data-animate="up">
            <SectionHeading
              eyebrow="Encuéntranos"
              title="Siempre hay un Cassia cerca."
            />

            <p className="mt-7 max-w-md font-sans text-sm leading-7 text-muted-foreground">
              Tres rincones de Cuenca. El mismo aroma a pan
              recién horneado.
            </p>
          </div>

          <div className="mt-16 grid gap-0 border-t border-border md:grid-cols-3">
            {[
              [
                'Centro Histórico',
                'Sucre 11-24 y General Torres',
              ],
              [
                'Narancay',
                'Isaac Albéniz y Panamericana Sur',
              ],
              [
                'Ricaurte',
                'Av. 25 de Marzo y Eloy Guambaña',
              ],
            ].map(([name, address], index) => (
              <div
                key={name}
                className="flex min-h-64 flex-col justify-between border-b border-border py-8 md:border-r md:px-7 md:first:pl-0 md:last:border-r-0"
                data-animate="up"
                data-delay={String(index + 1)}
              >
                <div className="flex justify-between">
                  <span className="font-sans text-[10px] font-bold tracking-[0.2em] text-accent">
                    0{index + 1}
                  </span>

                  <MapPin
                    size={17}
                    strokeWidth={1.4}
                  />
                </div>

                <div>
                  <h3 className="font-serif text-3xl capitalize">
                    {name}
                  </h3>

                  <p className="mt-3 max-w-[210px] font-sans text-sm leading-6 text-muted-foreground">
                    {address}
                  </p>
                </div>

                <a
                  href={MAP_URL}
                  className="mt-6 flex w-fit items-center gap-2 border-b border-foreground pb-1 font-sans text-[10px] font-bold uppercase tracking-[0.15em]"
                >
                  Cómo llegar
                  <ArrowUpRight size={13} />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          FAVORITOS QUE SE REPITEN
      ===================================================== */}

      <section className="bg-cream px-6 py-24 md:px-10 md:py-32">
        <div className="mx-auto max-w-295" data-animate="up">
          <SectionHeading
            eyebrow="Lo que se repite"
            title={
              <>
                Hay favoritos que
                <br />
                se repiten.
              </>
            }
          />

          <p className="mt-7 max-w-md font-sans text-sm leading-7 text-muted-foreground">
            Son algunos de los sabores que más aparecen
            cuando quienes nos visitan cuentan su
            experiencia.
          </p>

          <div className="mt-14 flex flex-wrap gap-x-8 gap-y-3 border-t border-border pt-7 font-serif text-2xl text-espresso md:gap-x-14 md:text-4xl">
            {[
              'Masa madre',
              'Croissants',
              'Rollos de canela',
              'Café',
              'Repostería',
            ].map((item) => (
              <span key={item}>
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          CTA
      ===================================================== */}

      <section
        id="contacto"
        className="bg-espresso px-6 py-28 text-primary-foreground md:px-10 md:py-40"
      >
        <div
          className="mx-auto flex max-w-295 flex-col items-start justify-between gap-12 md:flex-row md:items-end"
          data-animate="up"
        >
          <div>
            <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.25em] text-wheat">
              Para llevar · compartir · disfrutar
            </p>

            <h2 className="mt-6 max-w-2xl font-serif text-6xl leading-[0.88] tracking-[-0.05em] md:text-8xl">
              ¿Se te antojó?
            </h2>

            <p className="mt-8 max-w-sm font-sans text-sm leading-7 text-cream/70">
              Pregunta qué salió del horno hoy y haz tu
              pedido directamente.
            </p>
          </div>

          <div className="flex flex-wrap gap-5">
            <a
              href={WHATSAPP_URL}
              className="bg-wheat px-6 py-4 font-sans text-[10px] font-bold uppercase tracking-[0.16em] text-espresso"
            >
              Escribir por WhatsApp
            </a>

            <a
              href="#locales"
              className="flex items-center gap-2 border-b border-cream pb-2 font-sans text-[10px] font-semibold uppercase tracking-[0.16em]"
            >
              Encontrar un local
              <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      </section>

      {/* =====================================================
          FOOTER
      ===================================================== */}

      <footer className="bg-espresso px-6 pb-8 text-primary-foreground md:px-10">
        <div
          className="mx-auto max-w-295 border-t border-cream/20 pt-10"
          data-animate="up"
        >
          <div className="flex flex-col justify-between gap-12 md:flex-row">
            <div>
              <a
                href="#inicio"
                className="relative block h-16 w-48"
                aria-label="Cassia Bakery, inicio"
              >
                <Image
                  src="/cassia-logo.png"
                  alt="Cassia Bakery"
                  fill
                  className="object-contain object-left invert"
                  sizes="192px"
                />
              </a>

              <p className="mt-4 font-sans text-xs text-cream/60">
                Panadería artesanal · Cuenca, Ecuador
              </p>
            </div>

            <div className="flex flex-wrap gap-x-8 gap-y-3 font-sans text-[10px] uppercase tracking-[0.15em] text-cream/70">
              <a href="#masa-madre">
                Masa Madre
              </a>

              <a href="#favoritos">
                Favoritos
              </a>

              <a href="#locales">
                Locales
              </a>

              <a href="#">
                Instagram
              </a>

              <a href="#">
                Facebook
              </a>
            </div>
          </div>

          <div className="mt-16 flex flex-col justify-between gap-3 border-t border-cream/20 pt-5 font-sans text-[10px] uppercase tracking-[0.14em] text-cream/45 md:flex-row">
            <span>
              Centro Histórico · Narancay · Ricaurte
            </span>

            <span>
              Hecho con tiempo. Compartido con gusto. ·{' '}
              {new Date().getFullYear()}
            </span>
          </div>
        </div>
      </footer>
    </main>
  )
}

/* =========================================================
   EDITORIAL TILE
========================================================= */

function EditorialTile({
  image,
  category,
  text,
  className = '',
  mediaClassName = '',
  dataDelay,
}: {
  image: string
  category: string
  text: string
  className?: string
  mediaClassName?: string
  dataDelay?: string
}) {
  return (
    <article
      className={`group min-w-0 ${className}`}
      data-animate="up"
      data-delay={dataDelay}
    >
      <div
        className={`relative overflow-hidden bg-muted ${mediaClassName || 'aspect-[4/3]'}`}
      >
        <EditorialImage
          src={image}
          alt={`${category} artesanal`}
        />
      </div>

      <div className="flex items-start justify-between gap-6 border-t border-border/80 pt-5">
        <div>
          <p className="font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-accent">
            {category}
          </p>

          <p className="mt-2 max-w-md font-serif text-[clamp(1.65rem,2.1vw,2.45rem)] leading-[1.02] tracking-[-0.025em]">
            {text}
          </p>
        </div>

        <ArrowUpRight
          className="mt-1 shrink-0 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
          size={19}
          strokeWidth={1.4}
        />
      </div>
    </article>
  )
}

/* =========================================================
   SPLIT PANEL
========================================================= */

function SplitPanel({
  image,
  title,
  copy,
  dataDelay,
}: {
  image: string
  title: string
  copy: string
  dataDelay?: string
}) {
  return (
    <article
      className="group relative min-h-[500px] overflow-hidden"
      data-animate="up"
      data-delay={dataDelay}
    >
      <EditorialImage
        src={image}
        alt={title}
      />

      <div className="absolute inset-0 bg-espresso/35 transition group-hover:bg-espresso/50" />

      <div className="absolute inset-x-0 bottom-0 p-8 text-primary-foreground md:p-12">
        <h2 className="font-serif text-5xl tracking-[-0.04em] md:text-6xl">
          {title}
        </h2>

        <p className="mt-3 font-sans text-sm text-cream/80">
          {copy}
        </p>
      </div>
    </article>
  )
}

export default CassiaHome