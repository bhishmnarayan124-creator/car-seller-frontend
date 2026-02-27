const MainLayout = ({ children }) => {
  return (
    <div>
      <header>Navbar</header>
      <main>{children}</main>
    </div>
  );
};

export default MainLayout;