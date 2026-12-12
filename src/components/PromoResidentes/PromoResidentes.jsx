import Image from "next/image";
import { useTranslations } from "next-intl";
import styles from "./PromoResidentes.module.css";

const WPP_NUMBER = "5492902405455";

export default function PromoResidentes() {
  const t = useTranslations();
  const wppHref = `https://wa.me/${WPP_NUMBER}?text=${encodeURIComponent(t("promo_res_wpp_text"))}`;

  return (
    <section className={styles.promo} aria-labelledby="promo-residentes-title">
      <div className={styles.imageWrapper}>
        <Image
          src="/images/promo_residentes_suite.webp"
          alt={t("promo_res_img_alt")}
          fill
          style={{ objectFit: "cover" }}
          sizes="(max-width: 1024px) 90vw, 50vw"
          loading="lazy"
        />
      </div>

      <div className={styles.content}>
        <p className={styles.eyebrow}>{t("promo_res_eyebrow")}</p>
        <h2 id="promo-residentes-title" className={styles.title}>{t("promo_res_title")}</h2>

        <p className={styles.price}>
          <span className={styles.currency}>USD</span>
          <span className={styles.amount}>150</span>
        </p>
        <p className={styles.perNight}>{t("promo_res_per_night")}</p>

        <a
          className={styles.cta}
          href={wppHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t("promo_res_cta_aria")}
        >
          <span>{t("promo_res_cta")}</span>
          <span className={styles.ctaPhone}>+54 9 2902 40-5455</span>
        </a>

        <small className={styles.terms}>{t("promo_res_terms")}</small>
      </div>
    </section>
  );
}
