import React from 'react';
import logo from '../../../assets/images/sagor.png';
import { FaUser, FaShoppingCart } from 'react-icons/fa';

const MidHeader = () => {
  return (
    <div>
      <div className="mid-header flex justify-between items-center p-4 container mx-auto">
        <div>
          <img src={logo} alt="" />
          <p>Logo</p>
        </div>
        {/* search fild */}
        <div>
          <label className="input">
            <svg
              className="h-[1em] opacity-50"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
            >
              <g
                strokeLinejoin="round"
                strokeLinecap="round"
                strokeWidth="2.5"
                fill="none"
                stroke="currentColor"
              >
                <circle cx="11" cy="11" r="8"></circle>
                <path d="m21 21-4.3-4.3"></path>
              </g>
            </svg>
            <input type="search" required placeholder="Search" />
          </label>
        </div>

        {/* header right fild */}
        <div className="flex gap-2 items-center justify-between">
          <div className="flex items-center gap-2 justify-center">
            <FaUser />
            <p>Account</p>
            <p>
              <a href="#">LOGIN / REGISTER</a>
            </p>
          </div>
          <div className="flex items-center gap-2 justify-center">
            <FaShoppingCart />
            <p>Cart</p>
            <p>
              <a href="#">LOGIN</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MidHeader;
