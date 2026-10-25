import {
  ArrowLeft as PhosphorArrowLeft,
  ArrowUpLeft as PhosphorArrowUpLeft,
  CaretDown as PhosphorCaretDown,
  Heart as PhosphorHeart,
  InstagramLogo as PhosphorInstagramLogo,
  List as PhosphorList,
  Minus as PhosphorMinus,
  MagnifyingGlass as PhosphorMagnifyingGlass,
  Moon as PhosphorMoon,
  PinterestLogo as PhosphorPinterestLogo,
  Plus as PhosphorPlus,
  ShoppingBag as PhosphorShoppingBag,
  Sparkle as PhosphorSparkle,
  Sun as PhosphorSun,
  TelegramLogo as PhosphorTelegramLogo,
  Ticket as PhosphorTicket,
  User as PhosphorUser,
  X as PhosphorX,
} from '@phosphor-icons/react';
import type { Icon, IconProps } from '@phosphor-icons/react';

const regular = (IconComponent: Icon) => function RegularIcon(props: IconProps) {
  return <IconComponent {...props} weight="regular" />;
};

export const ArrowLeft = regular(PhosphorArrowLeft);
export const ArrowUpLeft = regular(PhosphorArrowUpLeft);
export const CaretDown = regular(PhosphorCaretDown);
export const ChevronDown = CaretDown;
export const Heart = regular(PhosphorHeart);
export const InstagramLogo = regular(PhosphorInstagramLogo);
export const Menu = regular(PhosphorList);
export const Minus = regular(PhosphorMinus);
export const Moon = regular(PhosphorMoon);
export const PinterestLogo = regular(PhosphorPinterestLogo);
export const Plus = regular(PhosphorPlus);
export const Search = regular(PhosphorMagnifyingGlass);
export const ShoppingBag = regular(PhosphorShoppingBag);
export const Sparkles = regular(PhosphorSparkle);
export const Sun = regular(PhosphorSun);
export const TelegramLogo = regular(PhosphorTelegramLogo);
export const Ticket = regular(PhosphorTicket);
export const UserRound = regular(PhosphorUser);
export const X = regular(PhosphorX);
