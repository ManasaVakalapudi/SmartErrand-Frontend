import React from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";

const Navbar = () => {
  const { user, logout } = useAuth();
  const router = useRouter();
  const menuItems = [
    { name: "Home", path: "/" },
    { name: "Create Errand", path: "/create-errand" },
    { name: "Dashboard", path: `/${user?.role}/dashboard` },
    { name: "Profile", path: "/profile" },
    { name: "Logout", path: "/logout" },
  ];
  const handleMenuNavigation = (path: string) => {
    console.log(`Navigate to ${path}`);
    if (path === "/logout") {
      logout();
      router.push("/login");
    } else {
      router.push(path);
    }
  };
  return (
    <div>
      <div className="bg-blue-500 text-white h-20 flex items-center md:px-4">
        <div>
          <h1 className="md:text-2xl md:font-bold">Swift Errand</h1>
        </div>
        <ul className="flex md:space-x-4 justify-end flex-1">
          {menuItems.map((item) => (
            <li
              key={item.name}
              className="px-4 py-2 hover:bg-blue-700 cursor-pointer"
              onClick={() => handleMenuNavigation(item.path)}
            >
              {item.name}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Navbar;
