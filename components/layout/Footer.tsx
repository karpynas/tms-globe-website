import { contacts, externalLinks, footerColumns, footerText } from "@/content/navigation";
import { DialogButton } from "@/components/dialogs/DialogProvider";
import { Icon } from "@/components/ui/Icon";
import { SmartLink } from "@/components/ui/SmartLink";
import { LanguageMenu } from "./LanguageMenu";
import { Logo } from "./Logo";
import styles from "./layout.module.css";

export function Footer() {
  return (
    <footer className={styles.footer} data-tone="dark">
      <div className={styles.footerTop}>
        <div className={styles.footerAbout}>
          <Logo />
          <p>{footerText}</p>
        </div>
        <nav className={styles.footerNav} aria-label="Poraštės meniu">
          {footerColumns.map((column) => (
            <div key={column.title}>
              <p>{column.title}</p>
              <ul>
                {column.links.map((link) => (
                  <li key={link.href}>
                    <SmartLink href={link.href}>{link.label}</SmartLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
      <div className={styles.footerContacts}>
        <a href={contacts.email.href}>
          <Icon name="mail" />
          {contacts.email.label}
        </a>
        <a href={contacts.phone.href}>
          <Icon name="phone" />
          {contacts.phone.label}
        </a>
        <LanguageMenu placement="footer" />
        <SmartLink href={externalLinks.privacy} className={styles.legal}>
          Privatumo politika
        </SmartLink>
        <DialogButton dialog="cookies" className={styles.legal}>
          Slapukų nustatymai
        </DialogButton>
      </div>
      <p className={styles.copyright}>© TMS Globe. Visos teisės saugomos.</p>
    </footer>
  );
}
