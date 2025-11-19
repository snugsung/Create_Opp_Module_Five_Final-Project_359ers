const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="text-center py-3 mt-5">&copy; {year} 359sports</footer>
  );
};

export default Footer;
