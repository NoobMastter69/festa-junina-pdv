// inverted=true → diamante branco com curvas teal (para fundo teal)
// inverted=false (padrão) → diamante teal com curvas brancas (logo real)
export default function PixIcon({ size = 22, inverted = false }) {
  const fill   = inverted ? '#ffffff' : '#32BCAD'
  const stroke = inverted ? '#32BCAD' : '#ffffff'

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
      style={{ flexShrink: 0 }}
    >
      <defs>
        <clipPath id="pix-diamond">
          <polygon points="50,0 100,50 50,100 0,50" />
        </clipPath>
      </defs>

      <g clipPath="url(#pix-diamond)">
        <polygon points="50,0 100,50 50,100 0,50" fill={fill} />

        {/* Curva-S NW → SE */}
        <path
          d="M25,25 C25,50 50,50 50,50 C50,50 75,50 75,75"
          fill="none" stroke={stroke} strokeWidth="9" strokeLinecap="round"
        />
        {/* Curva-S NE → SW */}
        <path
          d="M75,25 C75,50 50,50 50,50 C50,50 25,50 25,75"
          fill="none" stroke={stroke} strokeWidth="9" strokeLinecap="round"
        />
      </g>
    </svg>
  )
}
