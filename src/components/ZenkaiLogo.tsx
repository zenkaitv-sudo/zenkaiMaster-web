interface ZenkaiLogoMarkProps {
  size?: number;
  className?: string;
}

// precision geometric zenkai crest matching studio emblem artwork across ui scales
export function ZenkaiLogoMark({ size = 32, className }: ZenkaiLogoMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect
        x="2"
        y="2"
        width="60"
        height="60"
        rx="10"
        fill="#0D0F13"
        stroke="#F2F2ED"
        strokeOpacity="0.18"
        strokeWidth="1.5"
      />
      <path d="M20 15H37L29 23H21L25 27H19L14 21Z" fill="#F2F2ED" />
      <path d="M40 15H41V21L18 44H15V40Z" fill="#F2F2ED" />
      <path d="M42 25H49L25 49H18Z" fill="#F2F2ED" />
      <path d="M44 49H27L35 41H43L39 37H45L50 43Z" fill="#F2F2ED" />
      <rect x="44" y="15" width="6" height="6" fill="#C81E1E" />
    </svg>
  );
}
