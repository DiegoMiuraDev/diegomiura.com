import { WhatsAppButton } from "./WhatsAppButton";
import styles from "./MobileWhatsAppBar.module.css";

export function MobileWhatsAppBar() {
  return (
    <div className={styles.bar} aria-hidden="false">
      <WhatsAppButton label="Contato via WhatsApp" className={styles.btn} />
    </div>
  );
}
