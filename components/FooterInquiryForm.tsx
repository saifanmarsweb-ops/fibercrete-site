'use client';

import type { FormEvent } from 'react';

const countries = [
  'Australia',
  'Bangladesh',
  'Canada',
  'China',
  'Germany',
  'India',
  'Indonesia',
  'Japan',
  'Malaysia',
  'Nepal',
  'Netherlands',
  'Oman',
  'Qatar',
  'Saudi Arabia',
  'Singapore',
  'South Africa',
  'Sri Lanka',
  'Thailand',
  'United Arab Emirates',
  'United Kingdom',
  'United States',
];

export default function FooterInquiryForm() {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const getValue = (name: string) => String(formData.get(name) ?? '').trim();
    const firstName = getValue('firstName');
    const lastName = getValue('lastName');
    const name = `${firstName} ${lastName}`.trim();
    const subject = `Fibercrete website inquiry from ${name}`;
    const body = [
      `First name: ${firstName}`,
      `Last name: ${lastName}`,
      `Phone: ${getValue('phone')}`,
      `Email: ${getValue('email')}`,
      `Company: ${getValue('company')}`,
      `Country: ${getValue('country')}`,
    ].join('\n');

    window.location.href = `mailto:info@fibercrete.in?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <form
      className="site-footer__form"
      aria-label="Project inquiry form"
      onSubmit={handleSubmit}
      data-reveal
    >
      <label className="site-footer__form-field">
        <span>First name</span>
        <input name="firstName" type="text" autoComplete="given-name" required />
      </label>
      <label className="site-footer__form-field">
        <span>Last name</span>
        <input name="lastName" type="text" autoComplete="family-name" required />
      </label>
      <label className="site-footer__form-field">
        <span>Phone</span>
        <input name="phone" type="tel" autoComplete="tel" required />
      </label>
      <label className="site-footer__form-field">
        <span>Email</span>
        <input name="email" type="email" autoComplete="email" required />
      </label>
      <label className="site-footer__form-field site-footer__form-field--company">
        <span>Company</span>
        <input name="company" type="text" autoComplete="organization" />
      </label>
      <label className="site-footer__form-field site-footer__form-field--country">
        <span>Country</span>
        <select name="country" autoComplete="country-name" defaultValue="" required>
          <option value="" disabled>
            Select your country
          </option>
          {countries.map((country) => (
            <option key={country} value={country}>
              {country}
            </option>
          ))}
          <option value="Other">Other</option>
        </select>
      </label>
      <button className="site-footer__form-submit liquid-button" type="submit">
        <span>Email inquiry</span> <span aria-hidden="true">→</span>
      </button>
      {/* <p className="site-footer__form-note">
        Opens your email app so you can send this inquiry. We&apos;ll only use
        your details to respond — no spam.
      </p> */}
    </form>
  );
}
