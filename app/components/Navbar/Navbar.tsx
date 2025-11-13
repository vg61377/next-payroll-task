"use client";

import React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Button, IconButton, Badge } from "@mui/material";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import LogoutIcon from "@mui/icons-material/Logout";
import { storage } from "@/utils/storage";
import { useSelector } from "react-redux";
import { RootState } from "@/store";

const Navbar = () => {
  const router = useRouter();
  const pathname = usePathname();

  const cartCount = useSelector((state: RootState) =>
    state.cart.items.reduce((total, item) => total + item.quantity, 0)
  );

  const handleLogout = () => {
    storage.removeToken();
    router.push("/login");
  };

  const navLinks = [
    { label: "Home", href: "/home" },
    { label: "Category", href: "/category" },
  ];

  return (
    <nav className="flex items-center justify-between px-6 py-3 bg-white border-b border-b-gray-500">
      <div className="text-3xl text-blue-600">Logo</div>
      <div className="flex items-center gap-6">
        {navLinks.map((link) => {
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`font-semibold transition ${
                isActive
                  ? "text-blue-800 border-b-3 border-blue-800 pb-1"
                  : "text-blue-600 hover:text-blue-800"
              }`}
            >
              {link.label}
            </Link>
          );
        })}
      </div>

      <div className="flex items-center gap-4">
        <Link href="/cart">
          <IconButton sx={{ color: "#fff" }}>
            <Badge badgeContent={cartCount} color="error">
              <ShoppingCartIcon color="primary" />
            </Badge>
          </IconButton>
        </Link>

        <Button
          variant="contained"
          size="small"
          startIcon={<LogoutIcon />}
          onClick={handleLogout}
          sx={{
            backgroundColor: "#DC2626",
            color: "#fff",
            "&:hover": {
              backgroundColor: "#B91C1C",
            },
            fontWeight: 600,
            textTransform: "none",
            borderRadius: "8px",
            boxShadow: "none",
          }}
        >
          Logout
        </Button>
      </div>
    </nav>
  );
};

export default Navbar;
