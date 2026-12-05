import type { ReactNode, SVGProps } from 'react'
import type { Category } from '../interfaces/Todo'

// El çizimi hissi veren basit çizgi ikonlar
type IconProps = SVGProps<SVGSVGElement> & { size?: number }

function Svg({ size = 20, children, ...rest }: IconProps & { children: ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...rest}
    >
      {children}
    </svg>
  )
}

export const PencilIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M4.2 19.6c.4-1.6.9-3.3 1.5-4.4L15.6 5.1c.9-.9 2.3-.8 3.1.1.8.9.8 2.2-.1 3L8.9 18.1c-1.2.7-3 1.2-4.7 1.5Z" />
    <path d="M14.1 6.7l3.2 3.1M5.8 15.3c1 .3 2.2 1.3 2.9 2.7" />
  </Svg>
)

export const SneakerIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M3 15.8c0-2.4.3-5.3 1-7.6.9.2 1.9.9 2.7 1.8.9 1 2 1.6 3.2 1.4l3.4 1.6c2.6.8 5.8 1.4 7 2.6.6.6.7 1.6.3 2.3-.4.6-1.1.8-2 .8H4.4c-.9 0-1.4-.5-1.4-1.3Z" />
    <path d="M3.2 15.4h17.9M9.3 11.6l1-1.5M11.5 12.4l1-1.5" />
  </Svg>
)

export const BookIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M12 6.4C10 5 7.3 4.5 4 4.8v13.1c3.2-.3 5.9.2 8 1.6 2.1-1.4 4.8-1.9 8-1.6V4.8c-3.3-.3-6 .2-8 1.6Z" />
    <path d="M12 6.6v12.7M6.5 8.6c1.4 0 2.6.3 3.6.8M6.5 11.6c1.4 0 2.6.3 3.6.8" />
  </Svg>
)

export const CupIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M4.5 9.2h11.6c0 4.4-1.2 8.8-5.8 9-4.6-.2-5.8-4.6-5.8-9Z" />
    <path d="M16 10.6c1.9-.4 3.6.4 3.5 2-.1 1.7-2 2.6-4.1 2.4M3.4 20.6c4.5.4 9.2.4 13.8 0" />
    <path d="M8 3.6c-.7.9.7 1.6 0 2.6M11.2 3.2c-.7.9.7 1.6 0 2.6" />
  </Svg>
)

export const HouseIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M3.6 11.3 12 4.2l8.4 7.1" />
    <path d="M5.8 9.8c-.2 3.3-.1 6.5.2 9.6h12c.3-3.1.4-6.3.2-9.6" />
    <path d="M10 19.3v-4.6c1.3-.3 2.7-.3 4 0v4.6" />
  </Svg>
)

export const BasketIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M3.4 9.6c5.8-.4 11.4-.4 17.2 0l-1.6 9c-.2.9-.9 1.4-1.8 1.4H6.8c-.9 0-1.6-.5-1.8-1.4l-1.6-9Z" />
    <path d="M8 9.4 10.4 4M16 9.4 13.6 4M9 13v3.6M12 13v3.6M15 13v3.6" />
  </Svg>
)

export const GiftIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M4.5 11.4c-.2 2.9-.1 5.6.3 8.2h14.4c.4-2.6.5-5.3.3-8.2" />
    <path d="M3.4 8.2c5.8-.3 11.4-.3 17.2 0v3.2c-5.8.3-11.4.3-17.2 0V8.2ZM12 8.3v11.2" />
    <path d="M12 8c-1.3-2.7-4.7-4.4-5.4-2.4C6 7.4 9.4 8 12 8Zm0 0c1.3-2.7 4.7-4.4 5.4-2.4.6 1.8-2.8 2.4-5.4 2.4Z" />
  </Svg>
)

export const ClockIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M12 3.8c4.6-.1 8.3 3.6 8.2 8.3 0 4.4-3.8 8.2-8.3 8.1-4.5 0-8.1-3.8-8.1-8.3.1-4.4 3.7-8 8.2-8.1Z" />
    <path d="M12 7.6v4.8l3 1.8" />
  </Svg>
)

export const LinkIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M10.2 13.8c1.2 1.3 3.2 1.4 4.5.2l3.2-3.1c1.3-1.3 1.3-3.4 0-4.7-1.3-1.2-3.3-1.2-4.6 0l-1.1 1.1" />
    <path d="M13.8 10.2c-1.2-1.3-3.2-1.4-4.5-.2l-3.2 3.1c-1.3 1.3-1.3 3.4 0 4.7 1.3 1.2 3.3 1.2 4.6 0l1.1-1.1" />
  </Svg>
)

export const CloseIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M6.3 6.1c3.8 3.6 7.6 7.6 11.4 11.8M17.6 6.3c-3.9 3.6-7.7 7.4-11.3 11.6" />
  </Svg>
)

export const SearchIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M10.6 4.2c3.5-.1 6.4 2.8 6.3 6.3 0 3.4-2.9 6.2-6.4 6.2-3.4 0-6.2-2.9-6.1-6.3 0-3.4 2.8-6.1 6.2-6.2Z" />
    <path d="m15.4 15.3 4.6 4.5" />
  </Svg>
)

export const CheckIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M4.8 12.8c1.6 1.2 3 2.7 4.2 4.6 2.6-4.6 5.9-8.4 10.2-11.5" />
  </Svg>
)

const CATEGORY_ICONS: Record<Category, (p: IconProps) => ReactNode> = {
  genel: PencilIcon,
  spor: SneakerIcon,
  okul: BookIcon,
  bulusma: CupIcon,
  ev: HouseIcon,
  alinacaklar: BasketIcon,
  istek: GiftIcon,
}

export function CategoryIcon({ category, ...p }: IconProps & { category: Category }) {
  const Icon = CATEGORY_ICONS[category]
  return <Icon {...p} />
}
