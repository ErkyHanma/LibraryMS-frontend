import Logo from "@/components/shared/Logo";
import { Link, useLocation } from "react-router";

const Footer = () => {
  const { pathname } = useLocation();

  if (pathname === "/profile") return null;

  return (
    <footer className="bg-ink text-background/70 w-full px-6 pt-16 md:px-16 lg:px-24 xl:px-32">
      <div className="border-background/10 flex w-full flex-col justify-between gap-10 border-b pb-10 md:flex-row">
        <div className="md:max-w-96">
          <Logo route="/" color="text-background" />
          <p className="mt-6 text-sm leading-6">
            LibraryMs is a modern university library management system designed
            to empower learning. Discover, organize, and access academic
            resources effortlessly with our comprehensive platform.
          </p>
        </div>
        <div className="flex flex-1 items-start gap-20 md:justify-end">
          <div>
            <h2 className="text-marigold mb-5 font-semibold">Navigation</h2>
            <ul className="space-y-3 text-sm">
              <li>
                <Link
                  to="/home"
                  className="hover:text-background transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/search"
                  className="hover:text-background transition-colors"
                >
                  Search
                </Link>
              </li>
              <li>
                <Link
                  to="/profile"
                  className="hover:text-background transition-colors"
                >
                  Profile
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h2 className="text-marigold mb-5 font-semibold">Get in touch</h2>
            <div className="space-y-3 text-sm">
              <p>+1-809-302-0207</p>
              <p>yenzel.bt@gmail.com</p>
            </div>
          </div>
        </div>
      </div>
      <p className="text-background/55 py-8 text-center text-xs md:text-sm">
        Copyright {new Date().getFullYear()} © LibraryMs. All Rights Reserved.
      </p>
    </footer>
  );
};

export default Footer;
