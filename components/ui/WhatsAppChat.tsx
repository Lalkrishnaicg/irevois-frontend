'use client';

import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react';
import { site } from '@/content/site';
import { Icon } from './Icon';
import styles from './WhatsAppChat.module.css';

const { chat } = site;
const number = chat.number.replace(/\D/g, '');

const WhatsAppMark = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
  </svg>
);

/**
 * Chat window that hands the conversation over to WhatsApp.
 * A website cannot send a WhatsApp message by itself: the visitor presses send in WhatsApp, and the reply arrives there.
 */
export function WhatsAppChat() {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState<{ text: string; url: string }[]>([]);
  const toggle = useRef<HTMLButtonElement>(null);
  const field = useRef<HTMLTextAreaElement>(null);
  const log = useRef<HTMLDivElement>(null);

  const close = () => {
    setOpen(false);
    toggle.current?.focus({ preventScroll: true });
  };

  // On touch screens the field is left alone, so the keyboard does not cover the window as it opens.
  useEffect(() => {
    if (open && window.matchMedia('(pointer: fine)').matches) field.current?.focus({ preventScroll: true });
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: globalThis.KeyboardEvent) => event.key === 'Escape' && close();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  useEffect(() => {
    if (sent.length) log.current?.scrollTo({ top: log.current.scrollHeight });
  }, [sent]);

  if (!number && process.env.NODE_ENV === 'production') return null;

  const send = (event?: FormEvent) => {
    event?.preventDefault();
    const text = message.trim();
    if (!text) return field.current?.focus();
    const url = `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    setSent([...sent, { text, url }]);
    setMessage('');
  };

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key !== 'Enter' || event.shiftKey || event.nativeEvent.isComposing) return;
    event.preventDefault();
    send();
  };

  const last = sent.at(-1);

  return (
    <div className={styles.chat} data-chat="">
      <section id="chat-window" role="dialog" aria-label={`${site.name} chat`} className={`${styles.window} ${open ? styles.open : ''}`}>
        <header className={styles.header}>
          <span className={styles.mark}>
            <WhatsAppMark />
          </span>
          <div>
            <p className={styles.title}>{chat.title}</p>
            <p className={styles.subtitle}>{chat.subtitle}</p>
          </div>
          <button type="button" className={styles.close} aria-label="Close chat" onClick={close} />
        </header>

        <div ref={log} className={styles.log} aria-live="polite">
          {chat.greeting.map((line) => (
            <p key={line} className={styles.bubble}>
              {line}
            </p>
          ))}
          {sent.map((item, i) => (
            <p key={i} className={`${styles.bubble} ${styles.own}`}>
              {item.text}
            </p>
          ))}
          {last ? (
            <p className={styles.note}>
              {chat.sent}{' '}
              <a href={last.url} target="_blank" rel="noopener noreferrer">
                {chat.retry}
              </a>
            </p>
          ) : (
            <ul className={styles.topics}>
              {chat.topics.map((topic) => (
                <li key={topic.label}>
                  <button
                    type="button"
                    onClick={() => {
                      setMessage(topic.message);
                      field.current?.focus({ preventScroll: true });
                    }}
                  >
                    {topic.label}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <form className={styles.form} onSubmit={send}>
          <textarea
            ref={field}
            rows={2}
            maxLength={1000}
            aria-label={chat.placeholder}
            placeholder={chat.placeholder}
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            onKeyDown={onKeyDown}
          />
          <button type="submit" className={styles.send} aria-label="Send on WhatsApp" disabled={!message.trim()}>
            <Icon name="arrow" />
          </button>
        </form>
      </section>

      <button
        ref={toggle}
        type="button"
        className={styles.toggle}
        aria-expanded={open}
        aria-controls="chat-window"
        aria-label={open ? 'Close chat' : 'Chat with us on WhatsApp'}
        onClick={() => setOpen(!open)}
      >
        <WhatsAppMark />
      </button>
    </div>
  );
}
