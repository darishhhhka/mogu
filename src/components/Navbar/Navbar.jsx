import "./Navbar.scss";

export const Navbar = () => {
  const links = [
    {
      label: "О нас",
      href: "#aboutUs",
    },
    {
      label: "Кейсы",
      href: "#cases",
    },
    {
      label: "Обратная связь",
      href: "#feedback",
    },
  ];
  return (
    <nav className="navbar">
      {links.map((link, index) => (
        <a className="navbar__link" key={`link-${index}`} href={link.href}>
          {link.label}
        </a>
      ))}
    </nav>
  );
};
