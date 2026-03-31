"use client";

const contacts = [
  {
    href: "https://www.linkedin.com/in/marvelch/",
    icon: "devicon-linkedin-plain",
    label: "LinkedIn",
    handle: "marvelch",
    color: "#0a66c2",
  },
  {
    href: "https://www.instagram.com/marvelwowiling",
    icon: "fa-brands fa-instagram",
    label: "Instagram",
    handle: "@marvelwowiling",
    color: "#e1306c",
  },
  {
    href: "https://www.facebook.com/marvel.wowiling.5",
    icon: "devicon-facebook-plain",
    label: "Facebook",
    handle: "marvel.wowiling.5",
    color: "#1877f2",
  },
  {
    href: "mailto:mr.marvel.christevan@gmail.com",
    icon: "devicon-google-plain",
    label: "Email",
    handle: "mr.marvel.christevan",
    color: "#ea4335",
  },
];

export default function Contact() {
  return (
    <div className="contact-grid">
      {contacts.map((c, i) => (
        <a
          key={i}
          href={c.href}
          target="_blank"
          rel="noopener noreferrer"
          className="contact-card"
        >
          <i
            className={`${c.icon} contact-icon`}
            style={{ color: c.color }}
          />
          <span className="contact-label">{c.label}</span>
          <span className="contact-handle">{c.handle}</span>
        </a>
      ))}
    </div>
  );
}
