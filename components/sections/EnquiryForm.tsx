'use client';

import { useSearchParams } from 'next/navigation';
import { useId, useState, type FormEvent } from 'react';
import { SubmitButton } from '@/components/ui/Button';
import { programmes } from '@/content/shared/programmes';
import type { ContactContent } from '@/content/types';
import styles from './EnquiryForm.module.css';

type Props = { content: ContactContent['form']; interest?: string; message?: string };

/** Fills in the programme named in the address, as in /contact-us?programme=Greece. Unknown names are ignored. */
export function EnquiryFormFromLink({ content }: Props) {
  const name = useSearchParams().get('programme');
  const programme = programmes.regions.flatMap((region) => region.programmes).find((item) => item.nation === name);
  if (!programme) return <EnquiryForm content={content} />;
  const [citizenship, residency] = content.interests;
  return (
    <EnquiryForm
      key={programme.nation}
      content={content}
      interest={programme.route === 'Citizenship' ? citizenship : residency}
      message={`I am interested in ${programme.nation} (${programme.route}).`}
    />
  );
}

/**
 * There is no mail service behind the site yet, so the form writes the enquiry into an email
 * in the visitor's own email app. To send from the site instead, replace the body of `send`.
 */
export function EnquiryForm({ content, interest, message }: Props) {
  const id = useId();
  const [opened, setOpened] = useState(false);

  const send = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const value = (name: string) => String(data.get(name) ?? '').trim();
    const lines = [
      `Name: ${value('name')}`,
      `Email: ${value('email')}`,
      `Telephone: ${value('telephone')}`,
      `Country of residence: ${value('country')}`,
      `Interested in: ${value('interest')}`,
      `Preferred meeting: ${value('meeting')}`,
      '',
      value('message'),
    ];
    const subject = encodeURIComponent(`Private consultation — ${value('name')}`);
    window.location.href = `mailto:${content.email}?subject=${subject}&body=${encodeURIComponent(lines.join('\r\n'))}`;
    setOpened(true);
  };

  return (
    <form id="enquiry" className={styles.form} onSubmit={send}>
      <h2 className={styles.title}>{content.title}</h2>
      <div className={styles.fields}>
        <p>
          <label htmlFor={`${id}-name`}>Full name</label>
          <input id={`${id}-name`} name="name" autoComplete="name" placeholder="Your name" required />
        </p>
        <p>
          <label htmlFor={`${id}-email`}>Email</label>
          <input id={`${id}-email`} name="email" type="email" autoComplete="email" placeholder="you@email.com" required />
        </p>
        <p>
          <label htmlFor={`${id}-telephone`}>Telephone</label>
          <input id={`${id}-telephone`} name="telephone" type="tel" autoComplete="tel" placeholder="+" />
        </p>
        <p>
          <label htmlFor={`${id}-country`}>Country of residence</label>
          <input id={`${id}-country`} name="country" autoComplete="country-name" placeholder="Where you live today" />
        </p>
        <p className={styles.wide}>
          <label htmlFor={`${id}-interest`}>I am interested in</label>
          <select id={`${id}-interest`} name="interest" defaultValue={interest}>
            {content.interests.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </p>
        <p className={styles.wide}>
          <label htmlFor={`${id}-meeting`}>Preferred meeting</label>
          <select id={`${id}-meeting`} name="meeting">
            {content.meetings.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </p>
        <p className={styles.wide}>
          <label htmlFor={`${id}-message`}>Tell us about your family and timing</label>
          <textarea id={`${id}-message`} name="message" defaultValue={message} rows={3} maxLength={1500} placeholder="Share only what you wish." />
        </p>
      </div>
      <SubmitButton>{content.button}</SubmitButton>
      <p role="status" className={styles.note}>
        {opened && (
          <>
            {content.note} <a href={`mailto:${content.email}`}>{content.email}</a>.
          </>
        )}
      </p>
    </form>
  );
}
