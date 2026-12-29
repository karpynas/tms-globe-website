import type { ButtonAction } from "@/content/types";
import { DialogButton } from "@/components/dialogs/DialogProvider";
import { SmartLink } from "./SmartLink";
import { buttonClass } from "./buttonClass";
import styles from "./ui.module.css";

type Props = { action: ButtonAction; size?: "medium" | "large"; className?: string };

/** Mygtukas, kuris pagal turinį atveria puslapį arba langą su forma. */
export function Button({ action, size, className }: Props) {
  const cls = buttonClass(action.variant, size, className);
  return action.dialog ? (
    <DialogButton dialog={action.dialog} className={cls}>
      {action.label}
    </DialogButton>
  ) : (
    <SmartLink href={action.href ?? "/lt/"} className={cls}>
      {action.label}
    </SmartLink>
  );
}

export function Actions({ actions, className = "" }: { actions?: ButtonAction[]; className?: string }) {
  if (!actions?.length) return null;
  return (
    <div className={`${styles.actions} ${className}`}>
      {actions.map((action) => (
        <Button key={action.label} action={action} />
      ))}
    </div>
  );
}
