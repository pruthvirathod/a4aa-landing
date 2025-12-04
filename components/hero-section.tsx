import React from "react"
import { Button } from "@/components/ui/button"
import { Header } from "./header"
import Link from "next/link"

export function HeroSection() {
  return (
    <section
      className="flex flex-col items-center text-center relative mx-auto rounded-2xl my-6 py-0 px-4
         w-full h-[400px] md:w-[1220px] md:h-[600px] lg:h-[810px] md:px-0"
    >
      {/* SVG Background */}
      <div className="absolute inset-0 z-0">
        <svg
          width="100%"
          height="100%"
          viewBox="0 0 1220 810"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="xMidYMid slice"
        >
          <g clipPath="url(#clip0_186_1134)">
            <mask
              id="mask0_186_1134"
              style={{ maskType: "alpha" }}
              maskUnits="userSpaceOnUse"
              x="10"
              y="-1"
              width="1200"
              height="812"
            >
              <rect x="10" y="-0.84668" width="1200" height="811.693" fill="url(#paint0_linear_186_1134)" />
            </mask>
            <g mask="url(#mask0_186_1134)">
              {[...Array(30)].map((_, i) => (
                <React.Fragment key={`row-${i}`}>
                  {[...Array(25)].map((_, j) => {
                    const x = 40 + i * 40 + (j % 2) * 20
                    const y = 40 + j * 35
                    const size = 18

                    return (
                      <polygon
                        key={`hex-${i}-${j}`}
                        points={`${x},${y - size} ${x + size * 0.866},${y - size * 0.5} ${x + size * 0.866},${y + size * 0.5} ${x},${y + size} ${x - size * 0.866},${y + size * 0.5} ${x - size * 0.866},${y - size * 0.5}`}
                        stroke="url(#hexStroke)"
                        strokeOpacity="0.4"
                        strokeWidth="0.8"
                        fill="none"
                      />
                    )
                  })}
                </React.Fragment>
              ))}

              <g filter="url(#glow1)">
                <polygon
                  points="600,88 612,94 612,106 600,112 588,106 588,94"
                  fill="url(#hexGlow1)"
                  fillOpacity="0.9"
                />
              </g>

              <g filter="url(#glow2)">
                <polygon
                  points="202.5,140 202.5,155 189.5,162.5 176.5,155 176.5,140 189.5,132.5"
                  fill="url(#hexGlow2)"
                  fillOpacity="0.6"
                />
              </g>

              <g filter="url(#glow3)">
                <polygon
                  points="1030.5,140 1030.5,155 1017.5,162.5 1004.5,155 1004.5,140 1017.5,132.5"
                  fill="url(#hexGlow3)"
                  fillOpacity="0.7"
                />
              </g>

              <g filter="url(#glow1)">
                <polygon
                  points="130.5,212 130.5,227 117.5,234.5 104.5,227 104.5,212 117.5,204.5"
                  fill="url(#hexGlow1)"
                  fillOpacity="0.5"
                />
              </g>

              <g filter="url(#glow2)">
                <polygon
                  points="1102.5,212 1102.5,227 1089.5,234.5 1076.5,227 1076.5,212 1089.5,204.5"
                  fill="url(#hexGlow2)"
                  fillOpacity="0.6"
                />
              </g>

              <g filter="url(#glow3)">
                <polygon
                  points="958.5,284 958.5,299 945.5,306.5 932.5,299 932.5,284 945.5,276.5"
                  fill="url(#hexGlow3)"
                  fillOpacity="0.8"
                />
              </g>

              <g filter="url(#glow1)">
                <polygon
                  points="238.5,320 238.5,335 225.5,342.5 212.5,335 212.5,320 225.5,312.5"
                  fill="url(#hexGlow1)"
                  fillOpacity="0.4"
                />
              </g>

              <g filter="url(#glow2)">
                <polygon
                  points="310.5,392 310.5,407 297.5,414.5 284.5,407 284.5,392 297.5,384.5"
                  fill="url(#hexGlow2)"
                  fillOpacity="0.5"
                />
              </g>

              <g filter="url(#glow3)">
                <polygon
                  points="94.5,392 94.5,407 81.5,414.5 68.5,407 68.5,392 81.5,384.5"
                  fill="url(#hexGlow3)"
                  fillOpacity="0.7"
                />
              </g>

              <g filter="url(#glow1)">
                <polygon
                  points="526.5,392 526.5,407 513.5,414.5 500.5,407 500.5,392 513.5,384.5"
                  fill="url(#hexGlow1)"
                  fillOpacity="0.6"
                />
              </g>

              <g filter="url(#glow2)">
                <polygon
                  points="778.5,392 778.5,407 765.5,414.5 752.5,407 752.5,392 765.5,384.5"
                  fill="url(#hexGlow2)"
                  fillOpacity="0.8"
                />
              </g>

              <g filter="url(#glow3)">
                <polygon
                  points="598.5,464 598.5,479 585.5,486.5 572.5,479 572.5,464 585.5,456.5"
                  fill="url(#hexGlow3)"
                  fillOpacity="0.5"
                />
              </g>

              <g filter="url(#glow1)">
                <polygon
                  points="457.5,187 457.5,202 444.5,209.5 431.5,202 431.5,187 444.5,179.5"
                  fill="url(#hexGlow1)"
                  fillOpacity="0.3"
                />
              </g>

              <g filter="url(#glow2)">
                <polygon
                  points="807.5,287 807.5,302 794.5,309.5 781.5,302 781.5,287 794.5,279.5"
                  fill="url(#hexGlow2)"
                  fillOpacity="0.4"
                />
              </g>

              <g filter="url(#glow3)">
                <polygon
                  points="357.5,487 357.5,502 344.5,509.5 331.5,502 331.5,487 344.5,479.5"
                  fill="url(#hexGlow3)"
                  fillOpacity="0.6"
                />
              </g>
            </g>

            <g filter="url(#filter0_f_186_1134)">
              <path
                d="M1447.45 -87.0203V-149.03H1770V1248.85H466.158V894.269C1008.11 894.269 1447.45 454.931 1447.45 -87.0203Z"
                fill="url(#paint1_linear_186_1134)"
                fillOpacity="0.8"
              />
            </g>

            <g filter="url(#filter1_f_186_1134)">
              <path
                d="M1383.45 -151.02V-213.03H1706V1184.85H402.158V830.269C944.109 830.269 1383.45 390.931 1383.45 -151.02Z"
                fill="url(#paint2_linear_186_1134)"
                fillOpacity="0.6"
              />
            </g>

            <g style={{ mixBlendMode: "lighten" }} filter="url(#filter2_f_186_1134)">
              <path
                d="M1567.45 -231.02V-293.03H1890V1104.85H586.158V750.269C1128.11 750.269 1567.45 310.931 1567.45 -231.02Z"
                fill="url(#paint3_linear_186_1134)"
                fillOpacity="0.4"
              />
            </g>

            <g style={{ mixBlendMode: "overlay" }} filter="url(#filter3_f_186_1134)">
              <path
                d="M65.625 750.269H284.007C860.205 750.269 1327.31 283.168 1327.31 -293.03H1650V1104.85H65.625V750.269Z"
                fill="url(#paint4_radial_186_1134)"
                fillOpacity="0.5"
              />
            </g>

            <g style={{ mixBlendMode: "soft-light" }} filter="url(#filter4_f_186_1134)">
              <ellipse cx="610" cy="300" rx="400" ry="200" fill="url(#honeyGlow)" fillOpacity="0.3" />
            </g>
          </g>

          <rect
            x="0.5"
            y="0.5"
            width="1219"
            height="809"
            rx="15.5"
            stroke="url(#borderGradient)"
            strokeOpacity="0.3"
            strokeWidth="1"
          />

          <defs>
            <filter id="glow1" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="3" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            <filter id="glow2" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="4" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            <filter id="glow3" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="5" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            <filter
              id="filter4_f_186_1134"
              x="-50"
              y="-50"
              width="1320"
              height="700"
              filterUnits="userSpaceOnUse"
              colorInterpolationFilters="sRGB"
            >
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
              <feGaussianBlur stdDeviation="80" result="effect1_foregroundBlur_186_1134" />
            </filter>

            <linearGradient id="hexStroke" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FAC61D" stopOpacity="0.6" />
              <stop offset="50%" stopColor="#FFA500" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#FFD700" stopOpacity="0.3" />
            </linearGradient>

            <radialGradient id="hexGlow1" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FAC61D" />
              <stop offset="70%" stopColor="#FFA500" />
              <stop offset="100%" stopColor="#FF8C00" />
            </radialGradient>

            <radialGradient id="hexGlow2" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFD700" />
              <stop offset="70%" stopColor="#FAC61D" />
              <stop offset="100%" stopColor="#FFA500" />
            </radialGradient>

            <radialGradient id="hexGlow3" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFF8DC" />
              <stop offset="70%" stopColor="#FFD700" />
              <stop offset="100%" stopColor="#FAC61D" />
            </radialGradient>

            <radialGradient id="honeyGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FAC61D" />
              <stop offset="50%" stopColor="#FFA500" />
              <stop offset="100%" stopColor="#FF8C00" />
            </radialGradient>

            <linearGradient id="borderGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FAC61D" />
              <stop offset="50%" stopColor="#FFA500" />
              <stop offset="100%" stopColor="#FFD700" />
            </linearGradient>

            <linearGradient
              id="paint0_linear_186_1134"
              x1="35.0676"
              y1="23.6807"
              x2="903.8"
              y2="632.086"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#07080f" stopOpacity="0.1" />
              <stop offset="1" stopColor="#FAC61D" stopOpacity="0.3" />
            </linearGradient>
            <linearGradient
              id="paint1_linear_186_1134"
              x1="1118.08"
              y1="-149.03"
              x2="1118.08"
              y2="1248.85"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#FAC61D" />
              <stop offset="0.578125" stopColor="#FFA500" />
              <stop offset="1" stopColor="#FF8C00" />
            </linearGradient>
            <linearGradient
              id="paint2_linear_186_1134"
              x1="1054.08"
              y1="-213.03"
              x2="1054.08"
              y2="1184.85"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#FFD700" />
              <stop offset="0.578125" stopColor="#FAC61D" />
              <stop offset="1" stopColor="#FFA500" />
            </linearGradient>
            <linearGradient
              id="paint3_linear_186_1134"
              x1="1238.08"
              y1="-293.03"
              x2="1238.08"
              y2="1104.85"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#FFF8DC" />
              <stop offset="0.578125" stopColor="#FFD700" />
              <stop offset="1" stopColor="#FAC61D" />
            </linearGradient>
            <radialGradient
              id="paint4_radial_186_1134"
              cx="0"
              cy="0"
              r="1"
              gradientUnits="userSpaceOnUse"
              gradientTransform="translate(989.13 557.24) rotate(47.9516) scale(466.313 471.424)"
            >
              <stop stopColor="#FAC61D" />
              <stop offset="0.157789" stopColor="#FFA500" />
              <stop offset="1" stopColor="#FF8C00" />
            </radialGradient>
            <clipPath id="clip0_186_1134">
              <rect width="1220" height="810" rx="16" fill="none" />
            </clipPath>
          </defs>
        </svg>
      </div>

      {/* Header positioned at top of hero container */}
      <div className="absolute top-0 left-0 right-0 z-20">
        <Header />
      </div>

      <div className="relative z-10 space-y-4 md:space-y-5 lg:space-y-6 mb-6 md:mb-7 lg:mb-9 max-w-md md:max-w-[500px] lg:max-w-[588px] mt-16 md:mt-[120px] lg:mt-[160px] px-4">
        <div className="space-y-2">
          <p className="text-primary/80 text-sm md:text-base font-medium tracking-wide uppercase">
            Your idea. Your app. Done in 12 weeks.
          </p>
          <h1 className="text-foreground text-4xl md:text-5xl lg:text-7xl font-bold leading-tight">
            <span className="bg-gradient-to-r from-primary via-yellow-400 to-orange-400 bg-clip-text text-transparent">
              App
            </span>{" "}
            for an{" "}
            <span className="bg-gradient-to-r from-primary via-yellow-400 to-orange-400 bg-clip-text text-transparent">
              App
            </span>
          </h1>
        </div>
        <p className="text-muted-foreground text-base md:text-lg lg:text-xl font-medium leading-relaxed max-w-lg mx-auto">
          Turn your app idea into reality—without the stress, delays, or hidden costs.
        </p>
      </div>

      <div className="relative z-10 flex flex-col sm:flex-row gap-4 items-center">
        <Link href="https://a4a-a.vercel.app/alpha/cost-calculator">
          <Button className="bg-secondary text-secondary-foreground hover:bg-secondary/90 px-8 py-3 rounded-full font-medium text-base shadow-lg ring-1 ring-white/10">
            Get Estimate
          </Button>
        </Link>
        <Link href="https://a4a-a.vercel.app/auth/signin">
          <Button
            variant="outline"
            className="border-primary/30 text-foreground hover:bg-primary/10 px-8 py-3 rounded-full font-medium text-base bg-transparent"
          >
            Log In
          </Button>
        </Link>
      </div>
    </section>
  )
}
