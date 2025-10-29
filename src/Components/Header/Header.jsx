import React from 'react';
import { FaFacebookF } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa6";
import { FaLinkedinIn } from "react-icons/fa";
import logo from '../../assets/log-Dc-JXeFD.jpg'
import { IoSearch } from "react-icons/io5";
import { FaCartShopping } from "react-icons/fa6";
import { TiThMenu } from "react-icons/ti";

const Header = () => {
    return (
        <div>
           <div className="navbar bg-linear-to-r from-[#9083DA] to-[#f182b0] container mx-auto px-30  py-3 flex  justify-between items-center">
  
  {/* Left side icons */}
  <div className="flex items-center gap-6 text-white text-[21px]  ">
    <p><FaFacebookF /></p>
    <p><FaYoutube /></p>
    <p><FaInstagram /></p>
    <p><FaLinkedinIn /></p>
  </div>

  {/* Right side menu */}
  <div className=" hidden md:flex  items-center gap-4 md:gap-8 font-medium text-[18px] text-white">
    <p className="hover:underline cursor-pointer">About Us</p>
    <p className="hover:underline cursor-pointer">Contact Us</p>
    <p className="hover:underline cursor-pointer">Success Story</p>
  </div>
          </div>

            <div className="navbar bg-base-100 shadow-md container flex justify-between items-center mx-auto lg:px-30 px-8">
  <div className="navbar-start">
       <img className='w-31' src={logo} alt="" srcset="" />
  </div>
        <div className="navbar-end hidden  md:flex sticky items-center gap-7 text-[#18181B] font-medium">
    <p>Home</p>
    <p> Story</p>
    <p>About</p>
    <p>Blog</p>
    <p>Contact</p>
    <a className="btn bg-[#FB5875] text-[#ffffff]">Join Now </a>
    <p className='text-[21px]'><IoSearch /></p>
    <p className='text-[21px]'><FaCartShopping /></p>
   
        </div>
        <p className='text-[21px] lg:hidden'> <TiThMenu /></p>
            </div>
            
        </div>
    );
};

export default Header;