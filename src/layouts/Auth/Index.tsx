import Footer from "./Footer";
import Header from "./Header";

type AuthLayoutType = {
  children: React.ReactNode;
};
const AuthLayout: React.FC<AuthLayoutType> = ({ children }) => {
  return (
    <div className="h-full min-h-screen flex flex-col justify-between">
      <Header />

      <main className="h-full">{children}</main>

      <Footer />
    </div>
  );
};

export default AuthLayout;
