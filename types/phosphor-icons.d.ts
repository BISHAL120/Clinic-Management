/* eslint-disable */
// @phosphor-icons/react v2.1.10 has a packaging issue with pnpm
// where dist/icons/ directory is missing but the .d.ts references it.
// This declaration re-exports all the icons we use.

declare module "@phosphor-icons/react" {
  import { FC, SVGProps, ForwardRefExoticComponent, RefAttributes } from "react"

  type IconWeight = "thin" | "light" | "regular" | "bold" | "fill" | "duotone"
  interface IconProps extends SVGProps<SVGSVGElement> {
    weight?: IconWeight
    size?: number | string
    mirrored?: boolean
  }
  type Icon = ForwardRefExoticComponent<IconProps & RefAttributes<SVGSVGElement>>

  export const IconContext: React.Context<{
    color?: string
    size?: number | string
    weight?: IconWeight
    mirrored?: boolean
  }>
  export const IconBase: FC<IconProps & { weights: Record<string, string> }>

  // Icons used in the project
  export const CalendarCheck: Icon
  export const List: Icon
  export const Queue: Icon
  export const Funnel: Icon
  export const DotsThreeVertical: Icon
  export const Plus: Icon
  export const MagnifyingGlass: Icon
  export const DownloadSimple: Icon
  export const ArrowLeft: Icon
  export const FloppyDisk: Icon
  export const Tooth: Icon
  export const WarningCircle: Icon
  export const ChatText: Icon
  export const ClipboardText: Icon
  export const CurrencyCircleDollar: Icon
  export const FileText: Icon
  export const FirstAid: Icon
  export const Gear: Icon
  export const Graph: Icon
  export const Package: Icon
  export const ShieldCheck: Icon
  export const Users: Icon
  export const UsersThree: Icon
  export const UserCircle: Icon
  export const CalendarDots: Icon
  export const CalendarBlank: Icon
  export const CheckCircle: Icon

  // Icon-suffixed names used by Shadcn
  export const SidebarIcon: Icon
  export const CheckIcon: Icon
  export const XIcon: Icon
  export const CaretDownIcon: Icon
  export const CaretUpIcon: Icon
  export const CaretLeftIcon: Icon
  export const CaretRightIcon: Icon
  export const MagnifyingGlassIcon: Icon
  export const MinusIcon: Icon
  export const SpinnerIcon: Icon
  export const WarningIcon: Icon
  export const InfoIcon: Icon
  export const CheckCircleIcon: Icon
  export const XCircleIcon: Icon
  export const ArrowDownIcon: Icon
  export const DotsThreeIcon: Icon
  export const DotsThreeCircleIcon: Icon

  export const Prohibit: Icon
  export const ProhibitInset: Icon
  export const CheckCircle: Icon
  export const ChartBar: Icon
  export const Coin: Icon
  export const Note: Icon
  export const Clock: Icon
  export const ArrowRight: Icon
  export const Flag: Icon
  export const SignOut: Icon
  export const Megaphone: Icon
  export const Eye: Icon
  export const EyeSlash: Icon
  export const Warning: Icon
  export const User: Icon
  export const ClockCounterClockwise: Icon
  export const Bell: Icon
  export const Phone: Icon
  export const Envelope: Icon
  export const CheckCircle: Icon
  export const ArrowRight: Icon

  export namespace SSR {
    export const CalendarCheck: Icon
    export const List: Icon
    export const Queue: Icon
    // etc.
  }
}
