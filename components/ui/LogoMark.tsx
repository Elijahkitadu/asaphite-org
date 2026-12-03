export default function LogoMark({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M16 4 5 27h5l2.2-5h7.6l2.2 5h5L16 4Zm0 9.5 2.4 5.5h-4.8L16 13.5Z" fill="#0F172A" />
      <circle cx="16" cy="26.5" r="1.6" fill="#0F172A" />
    </svg>
  )
}
