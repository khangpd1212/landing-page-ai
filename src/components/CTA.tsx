import { AnimatedSection } from './ui/AnimatedSection'

export default function CTA() {
  return (
    <section className="w-full pt-12 sm:pt-20 md:pt-40 pb-8 sm:pb-10 md:pb-20 px-4 sm:px-5 max-w-[1320px] mx-auto relative flex flex-col items-center overflow-visible">
      {/* SVG teal glow from top-center */}
      <div className="absolute inset-0 top-[-90px] pointer-events-none">
        <svg
          className="w-full h-full"
          viewBox="0 0 1388 825"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="xMidYMid slice"
        >
          <mask
            id="cta_mask"
            style={{ maskType: 'alpha' }}
            maskUnits="userSpaceOnUse"
            x="269"
            y="27"
            width="850"
            height="493"
          >
            <rect x="269.215" y="27.4062" width="849.57" height="492.311" fill="url(#cta_grad0)" />
          </mask>
          <g mask="url(#cta_mask)">
            <g filter="url(#cta_blur)">
              <ellipse
                cx="694"
                cy="-93.0414"
                rx="670.109"
                ry="354.908"
                fill="url(#cta_radial)"
                fillOpacity="0.8"
              />
            </g>
            <ellipse cx="694" cy="-91.5385" rx="670.109" ry="354.908" fill="url(#cta_linear1)" />
            <ellipse cx="694" cy="-93.0414" rx="670.109" ry="354.908" fill="url(#cta_linear2)" />
          </g>
          <defs>
            <filter id="cta_blur" x="-234" y="-706" width="1856" height="1226" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
              <feGaussianBlur stdDeviation="129" result="effect1_foregroundBlur" />
            </filter>
            <linearGradient id="cta_grad0" x1="1119" y1="273" x2="269" y2="273" gradientUnits="userSpaceOnUse">
              <stop stopColor="#0f1211" stopOpacity="0" />
              <stop offset="0.2" stopColor="#0f1211" stopOpacity="0.8" />
              <stop offset="0.8" stopColor="#0f1211" stopOpacity="0.8" />
              <stop offset="1" stopColor="#0f1211" stopOpacity="0" />
            </linearGradient>
            <radialGradient id="cta_radial" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(683 246) rotate(-3.79) scale(469 248)">
              <stop offset="0.13" stopColor="#00ffb6" />
              <stop offset="0.23" stopColor="#78fcd6" />
              <stop offset="0.3" stopColor="#78fcd6" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="cta_linear1" x1="694" y1="-446" x2="694" y2="263" gradientUnits="userSpaceOnUse">
              <stop stopColor="white" stopOpacity="0" />
              <stop offset="1" stopColor="white" stopOpacity="0.06" />
            </linearGradient>
            <linearGradient id="cta_linear2" x1="694" y1="-448" x2="694" y2="262" gradientUnits="userSpaceOnUse">
              <stop stopColor="#0f1211" />
              <stop offset="1" stopColor="#0f1211" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <AnimatedSection animation="scale-in" className="relative z-10 flex flex-col items-center gap-6 sm:gap-9 max-w-4xl w-full mx-auto text-center">
        <div className="flex flex-col items-center gap-3 sm:gap-4">
          <h2 className="text-[#e7eceb] font-semibold leading-tight max-w-[700px] text-center" style={{ fontSize: 'clamp(2rem, 1.25rem + 3.75vw, 4.25rem)' }}>
            Coding made effortless
          </h2>
          <p className="text-[#e7eceb]/60 font-medium max-w-xl leading-relaxed px-2" style={{ fontSize: 'clamp(0.8125rem, 0.75rem + 0.31vw, 1rem)' }}>
            Hear how developers ship products faster, collaborate seamlessly, and build
            with confidence using Synapse&apos;s powerful AI tools.
          </p>
        </div>
        <a
          href="#"
          className="px-6 sm:px-8 py-3 bg-[#e7eceb] text-[#141a18] text-sm sm:text-base font-medium rounded-full shadow-[0_0_0_4px_rgba(255,255,255,0.10)] hover:bg-[#d0d8d5] transition-all duration-200 min-h-[48px] inline-flex items-center"
        >
          Signup for free
        </a>
      </AnimatedSection>
    </section>
  )
}
