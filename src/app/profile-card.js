"use client";

import Image from "next/image";
import { useState } from "react";
import zerihunPhoto from "../../public/zerihun.jpg";

const profile = {
  name: "Zerihun Belete",
  role: "Branch Manager",
  organization: "Abay Bank",
  branch: "Yeka Abado Branch",
  location: "Yeka Abado, Addis Ababa",
  email: "beletezerihun08@gmail.com",
  phone: "0911494025",
  website: "https://www.abaybanksc.com",
  socials: [
    { type: "telegram", label: "Telegram", url: "https://t.me/Justmezer" },
    {
      type: "x",
      label: "X",
      url: "https://x.com/BeleteZerihunB1",
    },
    {
      type: "facebook",
      label: "Facebook",
      url: "https://www.facebook.com/share/1LFJqz9Ycq/",
    },
    {
      type: "whatsapp",
      label: "WhatsApp",
      url: "https://wa.me/251911494025?s=t",
    },
    {
      type: "instagram",
      label: "Instagram",
      url: "https://www.instagram.com/z.beyene?lqvp=ZXoyY3k1YzlsYnMy",
    },
  ],
};

function Icon({ name }) {
  const paths = {
    mail: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </>
    ),
    phone: (
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.69 2.8a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.33 1.85.56 2.81.69A2 2 0 0 1 22 16.92Z" />
    ),
    globe: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
      </>
    ),
    download: (
      <>
        <path d="M12 3v12m0 0 4-4m-4 4-4-4" />
        <path d="M5 21h14" />
      </>
    ),
    nfc: (
      <>
        <path d="M7 8.5a5.3 5.3 0 0 1 0 7" />
        <path d="M10 6a8.5 8.5 0 0 1 0 12" />
        <path d="M13 3.5a11.5 11.5 0 0 1 0 17" />
      </>
    ),
    telegram: (
      <>
        <path d="M21.5 4.5 2.5 11.8l6 2.2 2.3 6.5 3.2-4 4.8 3.5 2.7-15.5Z" />
        <path d="m8.5 14 12-8.5" />
      </>
    ),
    facebook: (
      <>
        <path d="M14 21v-8h3l.5-3H14V8.5c0-.9.3-1.5 1.6-1.5H18V4.2c-.5-.1-1.5-.2-2.6-.2-2.6 0-4.4 1.6-4.4 4.5V10H8v3h3v8" />
      </>
    ),
    whatsapp: (
      <>
        <path d="M20.5 11.7a8.5 8.5 0 0 1-12.6 7.4L3 20.5l1.4-4.8A8.5 8.5 0 1 1 20.5 11.7Z" />
        <path d="M8.5 7.5c.3-.7.6-.7.9-.7h.6c.2 0 .5.1.7.6l1 2.4c.1.3.1.5-.1.8l-.7.8c-.2.2-.3.4-.1.7.4.8 1.1 1.5 2.1 2.1.3.2.5.1.7-.1l.9-1.1c.2-.3.5-.3.8-.2l2.2 1c.3.1.5.3.5.5 0 .3-.2 1.5-1.1 2.1-.8.6-1.9.8-3.1.4-1.2-.4-2.8-1.1-4.4-2.7-1.3-1.3-2.2-2.8-2.5-4.1-.3-1.2.1-2.1.6-2.5Z" />
      </>
    ),
    instagram: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r=".8" fill="currentColor" stroke="none" />
      </>
    ),
    x: <path d="M4 4l16 16M20 4 4 20" />,
  };

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  );
}

function downloadContact() {
  const vcard = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `FN:${profile.name}`,
    `TITLE:${profile.role}`,
    `ORG:${profile.organization};${profile.branch}`,
    `TEL;TYPE=CELL:${profile.phone}`,
    `EMAIL;TYPE=INTERNET:${profile.email}`,
    `URL:${profile.website}`,
    // One URL line per social profile, so they are saved with the contact.
    ...profile.socials.map((s) => `URL;TYPE=${s.label}:${s.url}`),
    "END:VCARD",
  ].join("\r\n");

  const blob = new Blob([vcard], { type: "text/vcard;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "zerihun-belete.vcf";
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

export default function ProfileCard() {
  const [saved, setSaved] = useState(false);

  function handleSave() {
    downloadContact();
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2200);
  }

  return (
    <section className="profile-card" aria-labelledby="profile-name">
      <div className="card-accent" aria-hidden="true" />

      <header className="profile-header">
        <div className="nfc-status">
          <span className="nfc-icon">
            <Icon name="nfc" />
          </span>
          NFC profile
        </div>

        <div className="avatar" aria-label="Zerihun Belete profile portrait">
          <Image
            src={zerihunPhoto}
            alt="Zerihun Belete"
            fill
            sizes="118px"
            priority
          />
          <div className="online-dot" aria-label="Available" />
        </div>

        <p className="eyebrow">Hello, I&apos;m</p>
        <h1 id="profile-name">{profile.name}</h1>
        <p className="role">
          {profile.role} · {profile.organization}
        </p>
        <p className="location">
          <span aria-hidden="true">●</span>
          {profile.branch}
        </p>
      </header>

      <div className="divider" />

      <p className="bio">
        Leading customer service and banking operations at Abay Bank&apos;s Yeka
        Abado Branch with a focus on trust, care, and results.
      </p>

      <div className="actions">
        <a
          className="action-button primary"
          href={`tel:${profile.phone.replace(/\D/g, "")}`}
        >
          <Icon name="phone" />
          <span>
            <small>Call me</small>
            {profile.phone}
          </span>
        </a>

        <a className="action-button" href={`mailto:${profile.email}`}>
          <Icon name="mail" />
          <span>
            <small>Email me</small>
            {profile.email}
          </span>
        </a>

        <a
          className="action-button"
          href={profile.website}
          target="_blank"
          rel="noreferrer"
        >
          <Icon name="globe" />
          <span>
            <small>Visit website</small>
            Abay Bank
          </span>
        </a>
      </div>

      <button className="save-button" type="button" onClick={handleSave}>
        <Icon name="download" />
        {saved ? "Contact saved" : "Save contact"}
      </button>

      {profile.socials.length > 0 && (
        <nav className="socials" aria-label="Social links">
          {profile.socials.map((social) => (
            <a
              key={social.type}
              className="social-link"
              href={social.url}
              target="_blank"
              rel="noreferrer"
              aria-label={social.label}
            >
              <Icon name={social.type} />
            </a>
          ))}
        </nav>
      )}

      <footer>
        <span>Tap. Connect. Keep in touch.</span>
      </footer>
    </section>
  );
}
