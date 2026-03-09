import React from 'react'
import { siteConfig } from '@/config/site'
import { AnimatedSection } from './ui/AnimatedSection'
import { Button } from './ui/Button'

export default function Hero() {
  const { hero } = siteConfig
  const brands = hero.trustedByBrands ?? []
  return (
    <>
      {/* Hero container — rounded box with SVG grid background. No padding on outer so inset-0 background fills entire box. */}
      <AnimatedSection
        trigger="load"
        animation="scale-in"
        delay={100}
        className="flex flex-col items-center text-center relative mx-auto rounded-2xl overflow-hidden isolate my-4 sm:my-6 w-[calc(100%-2rem)] sm:w-[calc(100%-3rem)] max-w-[1220px]"
        style={{ transitionDuration: '1s' }}
      >
        {/* SVG Background — fills full hero area (no padding on parent) */}
        <div className="absolute inset-0 z-0 overflow-hidden rounded-2xl">
          <svg
            width="100%"
            height="100%"
            viewBox="0 0 1220 810"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="xMidYMid slice"
            overflow="hidden"
            style={{ isolation: 'isolate' }}
          >
            <g clipPath="url(#hero_clip)">
              <mask
                id="hero_mask"
                style={{ maskType: 'alpha' }}
                maskUnits="userSpaceOnUse"
                x="10"
                y="-1"
                width="1200"
                height="812"
              >
                <rect
                  x="10"
                  y="-0.84668"
                  width="1200"
                  height="811.693"
                  fill="url(#hero_grad0)"
                />
              </mask>
              <g mask="url(#hero_mask)">
                {/* Dashed grid */}
                {[...Array(35)].map((_, i) => (
                  <React.Fragment key={`grid-col-${i}`}>
                    {[9, 45, 81, 117, 153, 189, 225, 261, 297, 333, 369, 405, 441, 477, 513, 549, 585, 621, 657, 693, 729, 765].map((y) => (
                      <rect
                        key={y}
                        x={-20.0891 + i * 36}
                        y={y + 0.2}
                        width="35.6"
                        height="35.6"
                        style={{ stroke: 'rgb(var(--color-fg))' }}
                        strokeOpacity="0.08"
                        strokeWidth="0.4"
                        strokeDasharray="2 2"
                      />
                    ))}
                  </React.Fragment>
                ))}
                {/* Highlighted cells */}
                <rect x="699.711" y="81" width="36" height="36" fill="rgb(var(--color-fg))" fillOpacity="0.06" />
                <rect x="195.711" y="153" width="36" height="36" fill="rgb(var(--color-fg))" fillOpacity="0.07" />
                <rect x="1023.71" y="153" width="36" height="36" fill="rgb(var(--color-fg))" fillOpacity="0.07" />
                <rect x="123.711" y="225" width="36" height="36" fill="rgb(var(--color-fg))" fillOpacity="0.07" />
                <rect x="1095.71" y="225" width="36" height="36" fill="rgb(var(--color-fg))" fillOpacity="0.07" />
                <rect x="951.711" y="297" width="36" height="36" fill="rgb(var(--color-fg))" fillOpacity="0.07" />
                <rect x="231.711" y="333" width="36" height="36" fill="rgb(var(--color-fg))" fillOpacity="0.05" />
                <rect x="303.711" y="405" width="36" height="36" fill="rgb(var(--color-fg))" fillOpacity="0.05" />
              </g>

              {/* Teal glow from top-right */}
              <g filter="url(#hero_blur0)">
                <path
                  d="M1447.45 -87.02V-149.03H1770V1248.85H466.158V894.269C1008.11 894.269 1447.45 454.931 1447.45 -87.02Z"
                  fill="url(#hero_grad1)"
                />
              </g>
              <g filter="url(#hero_blur1)">
                <path
                  d="M1383.45 -151.02V-213.03H1706V1184.85H402.158V830.269C944.109 830.269 1383.45 390.931 1383.45 -151.02Z"
                  fill="url(#hero_grad2)"
                  fillOpacity="0.69"
                />
              </g>
              <g style={{ mixBlendMode: 'lighten' }} filter="url(#hero_blur2)">
                <path
                  d="M1567.45 -231.02V-293.03H1890V1104.85H586.158V750.269C1128.11 750.269 1567.45 310.931 1567.45 -231.02Z"
                  fill="url(#hero_grad3)"
                />
              </g>
            </g>

            <rect
              x="0.5"
              y="0.5"
              width="1219"
              height="809"
              rx="15.5"
              stroke="rgb(var(--color-fg))"
              strokeOpacity="0.06"
            />

            <defs>
              <filter id="hero_blur0" x="147" y="-468" width="1942" height="2036" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
                <feGaussianBlur stdDeviation="159" result="effect1_foregroundBlur" />
              </filter>
              <filter id="hero_blur1" x="-554" y="-1169" width="3217" height="3311" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
                <feGaussianBlur stdDeviation="478" result="effect1_foregroundBlur" />
              </filter>
              <filter id="hero_blur2" x="427" y="-452" width="1623" height="1717" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
                <feGaussianBlur stdDeviation="80" result="effect1_foregroundBlur" />
              </filter>
              <linearGradient id="hero_grad0" x1="35" y1="24" x2="904" y2="632" gradientUnits="userSpaceOnUse">
                <stop stopColor="rgb(var(--color-fg))" stopOpacity="0" />
                <stop offset="1" stopColor="rgb(var(--color-fg))" stopOpacity="0.7" />
              </linearGradient>
              <linearGradient id="hero_grad1" x1="1118" y1="-149" x2="1118" y2="1249" gradientUnits="userSpaceOnUse">
                <stop stopColor="rgb(var(--color-fg))" />
                <stop offset="0.578" stopColor="rgb(var(--color-accent-light))" />
                <stop offset="1" stopColor="rgb(var(--color-accent))" />
              </linearGradient>
              <linearGradient id="hero_grad2" x1="1054" y1="-213" x2="1054" y2="1185" gradientUnits="userSpaceOnUse">
                <stop stopColor="rgb(var(--color-fg))" />
                <stop offset="0.578" stopColor="rgb(var(--color-accent-light))" />
                <stop offset="1" stopColor="rgb(var(--color-accent))" />
              </linearGradient>
              <linearGradient id="hero_grad3" x1="1238" y1="-293" x2="1238" y2="1105" gradientUnits="userSpaceOnUse">
                <stop stopColor="rgb(var(--color-fg))" />
                <stop offset="0.578" stopColor="rgb(var(--color-accent-light))" />
                <stop offset="1" stopColor="rgb(var(--color-accent))" />
              </linearGradient>
              <clipPath id="hero_clip">
                <rect width="1220" height="810" rx="16" fill="rgb(var(--color-fg))" />
              </clipPath>
            </defs>
          </svg>
        </div>

        {/* Inner wrapper: padding so content is inset; background already covers full hero */}
        <div className="relative z-10 flex flex-col items-center w-full px-4 pt-12 sm:pt-16 md:pt-[120px] lg:pt-[160px] pb-12 sm:pb-16 md:pb-[120px] lg:pb-[160px] md:px-0">
        {/* Hero content */}
        <AnimatedSection
          trigger="load"
          animation="fade-up"
          delay={300}
          className="relative z-10 space-y-3 sm:space-y-4 md:space-y-5 lg:space-y-6 mb-6 max-w-[calc(100%-1rem)] sm:max-w-sm md:max-w-[500px] lg:max-w-[650px] px-2 sm:px-4"
        >
          <h1 className="text-fg font-semibold leading-tight text-fluid-5xl">
            {hero.headline}
          </h1>
          <p className="text-fg/70 font-medium leading-relaxed max-w-lg mx-auto text-fluid-base">
            {hero.description}
          </p>
        </AnimatedSection>

        <AnimatedSection trigger="load" animation="fade-up" delay={500} className="relative z-10">
          <Button href={hero.ctaHref ?? '/'} variant="primary" size="lg" className="shadow-lg ring-1 ring-white/10">
            {hero.ctaText}
          </Button>
        </AnimatedSection>
        </div>
      </AnimatedSection>

      {/* Social proof */}
      <AnimatedSection trigger="load" animation="fade-up" delay={700} className="max-w-[1320px] mx-auto px-4 sm:px-6 mt-8 sm:mt-12 md:mt-16">
        {hero.trustedByLabel && (
          <p className="text-center text-fg/50 text-xs sm:text-sm font-medium mb-4 sm:mb-6">
            {hero.trustedByLabel}
          </p>
        )}
        <div className="flex flex-wrap items-center justify-center gap-5 sm:gap-8 md:gap-12">
          {brands.map((name) => (
            <span key={name} className="text-xs sm:text-sm font-semibold tracking-wide uppercase text-fg/30">
              {name}
            </span>
          ))}
        </div>
      </AnimatedSection>
    </>
  )
}
