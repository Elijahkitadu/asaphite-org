export default function LogoMark({ size = 36 }: { size?: number }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/images/logo-mark.png"
      alt=""
      width={size}
      height={size}
      className="w-9 h-9 rounded-lg object-cover"
      aria-hidden="true"
    />
  )
}
