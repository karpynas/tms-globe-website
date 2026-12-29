import { icons, type IconName } from "./icons";

export function Icon({ name, size = 20, className }: { name: IconName; size?: number; className?: string }) {
  const icon = icons[name];
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox={icon.viewBox}
      fill="none"
      aria-hidden="true"
      focusable="false"
      dangerouslySetInnerHTML={{ __html: icon.body }}
    />
  );
}

export function Chevron({ size = 10, className }: { size?: number; className?: string }) {
  return (
    <svg className={className} width={size} height={size / 2} viewBox="0 0 10 5" fill="none" aria-hidden="true">
      <path d="M.8.8 5 4.2 9.2.8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
