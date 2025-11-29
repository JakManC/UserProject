import React from "react";
import { NavLink } from "react-router-dom";

import {
  Disclosure,
  DisclosureButton,
  DisclosurePanel,
  Menu,
  MenuButton,
  MenuItem,
  MenuItems,
} from "@headlessui/react";

import { Bars3Icon, XMarkIcon, BellIcon } from "@heroicons/react/24/outline";

const navigation = [
  { name: "SignUp", href: "/signup" },
  { name: "SignIn", href: "/signin" },
];

function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

function NavBar() {
  return (
    <Disclosure
      as="nav"
      className="
        sticky top-0 z-50 
        backdrop-blur-xl bg-gray-800/40
        border-b border-white/10
        shadow-lg
      "
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* 📱 MOBILE MENU BUTTON */}
          <div className="flex items-center sm:hidden">
            <DisclosureButton className="group p-2 rounded-md text-gray-300 hover:bg-white/10 hover:text-white transition">
              <Bars3Icon className="block size-6 group-data-open:hidden" />
              <XMarkIcon className="hidden size-6 group-data-open:block" />
            </DisclosureButton>
          </div>

          {/* 🎖 LOGO */}
          <div className="flex flex-1 items-center justify-center sm:justify-start">
            <h1 className="text-xl font-bold px-4 py-1 rounded-lg bg-gradient-to-r from-pink-500 to-orange-400 text-white shadow-md">
              SundarMan
            </h1>

            {/* 🖥 FULL MENU */}
            <div className="hidden sm:ml-6 sm:block">
              <div className="flex space-x-3">
                {navigation.map((item) => (
                  <NavLink
                    key={item.name}
                    to={item.href}
                    className={({ isActive }) =>
                      classNames(
                        isActive
                          ? "bg-white/10 text-white"
                          : "text-gray-300 hover:text-white hover:bg-white/10",
                        "rounded-md px-4 py-2 text-sm font-medium transition-all"
                      )
                    }
                  >
                    {item.name}
                  </NavLink>
                ))}
              </div>
            </div>
          </div>

          {/* 🔔 AVATAR + NOTIFICATION + MENU */}
          <div className="flex items-center space-x-4">
            <button className="p-2 rounded-full hover:bg-white/10 text-gray-300 hover:text-white transition">
              <BellIcon className="size-5" />
            </button>

            <Menu as="div" className="relative">
              <MenuButton className="rounded-full bg-orange-600 text-white w-10 h-10 flex items-center justify-center font-bold shadow">
                M
              </MenuButton>

              <MenuItems
                transition
                className="
                  absolute right-0 mt-2 w-48 rounded-xl bg-gray-900/90
                  backdrop-blur-md border border-white/10
                  py-2 shadow-xl origin-top-right
                  transition-all duration-150
                  data-closed:scale-95 data-closed:opacity-0
                "
              >
                <MenuItem>
                  <div className="px-4 py-2 text-gray-200 hover:bg-white/10 cursor-pointer">
                    Your Profile
                  </div>
                </MenuItem>
                <MenuItem>
                  <div className="px-4 py-2 text-gray-200 hover:bg-white/10 cursor-pointer">
                    Settings
                  </div>
                </MenuItem>
                <MenuItem>
                  <div className="px-4 py-2 text-red-400 hover:bg-red-500/20 cursor-pointer">
                    Sign Out
                  </div>
                </MenuItem>
              </MenuItems>
            </Menu>
          </div>
        </div>
      </div>

      {/* 📱 MOBILE PANEL */}
      <DisclosurePanel className="sm:hidden bg-gray-900/70 backdrop-blur-md border-t border-white/10">
        <div className="space-y-1 px-4 py-3">
          {navigation.map((item) => (
            <DisclosureButton
              key={item.name}
              as={NavLink}
              to={item.href}
              className={({ isActive }) =>
                classNames(
                  isActive
                    ? "bg-white/10 text-white"
                    : "text-gray-300 hover:bg-white/10 hover:text-white",
                  "block rounded-md px-4 py-2 text-base font-medium"
                )
              }
            >
              {item.name}
            </DisclosureButton>
          ))}
        </div>
      </DisclosurePanel>
    </Disclosure>
  );
}

export default NavBar;
