"use client";

import React, { useRef, useState } from 'react';
import styles from "./contact.module.css"
import toast, { Toaster } from 'react-hot-toast';
import { useTranslations } from 'next-intl';


// Web3Forms (https://web3forms.com): la access key vive en .env
// (NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY). Es pública por diseño.
const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;

const toastOptions = {
    style: {
        border: '1px solid #713200',
        padding: '16px',
        color: '#713200',
    },
    iconTheme: {
        primary: '#713200',
        secondary: '#FFFAEE',
    },
};

function Contact() {
    const t = useTranslations();
    const form = useRef();
    const [isLoading, setIsLoading] = useState(false);

    const sendEmail = async (e) => {
        e.preventDefault();
        setIsLoading(true); // Activamos el estado de carga

        const data = Object.fromEntries(new FormData(form.current).entries());

        try {
            // Web3Forms — sin backend ni SDK: POST directo con la access key
            const res = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                headers: { "Content-Type": "application/json", Accept: "application/json" },
                body: JSON.stringify({
                    access_key: accessKey,
                    subject: `Consulta web — ${data.nombre}`,
                    from_name: "Ayres de Calafate (web)",
                    ...data,
                }),
            });
            const json = await res.json();
            if (!res.ok || !json.success) throw new Error(json.message);
            form.current.reset();
            toast.success("Se ha enviado el mensaje correctamente", toastOptions);
        } catch {
            toast.error("Ha ocurrido un error", toastOptions);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <>
            <form className={styles.form} ref={form} onSubmit={sendEmail}>
                {/* honeypot antispam de Web3Forms: oculto para humanos */}
                <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ display: "none" }} />
                <article className={styles.contactForm_inputs}>
                    <div className={styles.contactForm_input_container}>
                        <span>{t('name')}
                            <small>*</small>
                        </span>
                        <input type="text" name="nombre" placeholder='Jhon Perez' required />
                    </div>
                    <div className={styles.contactForm_input_container}>
                        <span>Email
                            <small>*</small>
                        </span>
                        <input type="email" name="email" placeholder='ayresdecalafate@gmail.com' required />
                    </div>
                    <div className={styles.contactForm_input_container}>
                        <span>{t('phone')}
                            <small>*</small>
                        </span>
                        <input type="tel" name="telefono" placeholder='+549123654489' required />
                    </div>
                    <div className={styles.contactForm_input_container}>
                        <span>{t('message')}
                            <small>*</small>
                        </span>
                        <textarea name="mensaje" placeholder='Esribe tu mensaje aquí...' required></textarea>
                    </div>
                    <div className={styles.contactForm_input_container}>
                        <span>{t('date_in')}</span>
                        <input name="check_in" type="date" />
                    </div>
                    <div className={styles.contactForm_input_container}>
                        <span>{t('date_out')}</span>
                        <input name="check_out" type="date" />
                    </div>
                </article>
                {!isLoading ? (
                    <div className={styles.contactForm_input_container_submit}>
                        <input aria-label='enviar una consulta' type="submit" value={t('send')} style={{ cursor: "pointer" }} />
                    </div>
                ) : (
                    <div className={styles.spinner}>
                        <svg className={styles.throbber} viewBox="0 0 100 100">
                            <defs>
                                <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="0%">
                                    <stop offset="0%" stopColor="#63271c33" />   {/* tono más transparente */}
                                    <stop offset="40%" stopColor="#63271ccc" />  {/* tono medio */}
                                    <stop offset="100%" stopColor="#63271c" />   {/* tono sólido */}
                                </linearGradient>
                            </defs>
                            <circle
                                className={styles.arc}
                                cx="50"
                                cy="50"
                                r="40"
                                stroke="url(#grad1)"
                                fill="none"
                            />
                        </svg>

                    </div>
                )}
            </form>
            <Toaster
                position="bottom-center"
            />
        </>
    )
}

export default Contact