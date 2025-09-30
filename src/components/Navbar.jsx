import React from 'react';

const Navbar = ({ containerStyles, setMenuOpened }) => {
  const navLink = [
    { path: '/', title: 'Home' },
    { path: '/menu', title: 'Menu' },
    { path: '/blog', title: 'Blog' },
    { path: '/contact', title: 'Contact' },
  ];

  return (
    <nav className={containerStyles}>
      {navLink.map((link) => (
        <NavLink
          onClick={() => setMenuOpened(false)}
          key={link.title}
          to={link.path}
          className={({ isActive }) =>
            isActive
              ? 'active-link px-3 py-2 rounded-full uppercase text-sm font-bold'
              : 'px-3 py-2 rounded-full uppercase text-sm font-bold'
          }
        >
          {link.title}
        </NavLink>
      ))}
    </nav>
  );
};

export default Navbar;
