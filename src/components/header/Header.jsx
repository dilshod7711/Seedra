import React from "react";
import seedra from "../../assets/seedra.svg";
import insta from "../../assets/insta.svg";
import { NavLink, useNavigate } from "react-router-dom";
import { CiSearch } from "react-icons/ci";
import { CiHeart } from "react-icons/ci";
import { IoCartOutline } from "react-icons/io5";

const Header = () => {
  const navigate = useNavigate();
  function handlaNavigate() {
    navigate("/");
  }
  const navLinkStyle =
    "text-[14px] text-[#70737C] hover:text-green-600 transition duration-150";

  return (
    <header className="bg-white border-b border-gray-100">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="flex justify-between items-center h-16">
          <div>
            <img
              onClick={handlaNavigate}
              src={seedra}
              alt="Seedra Logo"
              className="h-6"
            />
          </div>

          <div className="flex items-center space-x-8">
            <div className="hidden lg:flex items-center space-x-[32px]">
              <NavLink className={navLinkStyle}>ALL PRODUCTS</NavLink>
              <NavLink className={navLinkStyle}>ABOUT SEEDRA</NavLink>
              <NavLink className={navLinkStyle}>OUR BLOG</NavLink>
              <NavLink className={navLinkStyle}>CONTACTS</NavLink>
            </div>

            <div className="flex items-center space-x-4">
              <a href="#" aria-label="Instagram">
                <img src={insta} alt="Instagram" className="w-12 h-12" />
              </a>

              <div className="flex items-center border border-gray-200 rounded-full py-1 px-3 bg-gray-50">
                <input
                  type="text"
                  placeholder="Search"
                  className="w-[285px] text-sm bg-transparent focus:outline-none placeholder-gray-400"
                />
                <CiSearch className="w-5 h-5 text-gray-400 cursor-pointer" />
              </div>

              <div className="flex items-center space-x-3">
                <CiHeart className="w-6 h-6 text-gray-600 hover:text-green-600 cursor-pointer" />

                <IoCartOutline className="w-6 h-6 text-gray-600 hover:text-green-600 cursor-pointer" />
              </div>
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;
