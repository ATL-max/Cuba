const sections = [
  {
    href: "/index01.html",
    label: "на шорной",
    icon: (
      <>
        <path d="M20 10c0 5.9-8 12-8 12S4 15.9 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.9" />
      </>
    ),
  },
  {
    href: "/index02.html",
    label: "купи запчасти",
    icon: (
      <>
        <path d="M10 2h4l.5 1.8 1.6.7 1.7-.9 2.6 2.6-.9 1.7.7 1.6L22 10v4l-1.8.5-.7 1.6.9 1.7-2.6 2.6-1.7-.9-1.6.7L14 22h-4l-.5-1.8-1.6-.7-1.7.9-2.6-2.6.9-1.7-.7-1.6L2 14v-4l1.8-.5.7-1.6-.9-1.7 2.6-2.6 1.7.9 1.6-.7Z" />
        <circle cx="12" cy="12" r="3.6" />
      </>
    ),
  },
  {
    href: "/index03.html",
    label: "запись на кубу",
    icon: (
      <>
        <rect x="3" y="4.5" width="18" height="17" rx="2" />
        <path d="M7 2v4m10-4v4M3 10h18M8.5 15.5l2.5 2.3 4.5-4.5" />
      </>
    ),
  },
];

export default function App() {
  return (
    <main className="poster">
      <h1 className="brand">
        <img className="logo" src="/logo.svg" width="1397" height="848" alt="CUBA" />
        <span className="caption">Автомастерская</span>
      </h1>
      <nav className="mt-[1.8em] grid gap-[0.7em]" aria-label="Разделы автомастерской">
        {sections.map(({ href, label, icon }) => (
          <a className="sign" href={href} key={href}>
            <svg
              className="absolute left-[1.12em] size-[1.32em]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              {icon}
            </svg>
            {label}
          </a>
        ))}
      </nav>
      <footer>&copy; 2026 CUBA</footer>
    </main>
  );
}