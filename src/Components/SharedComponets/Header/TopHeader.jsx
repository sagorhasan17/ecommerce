import React from 'react';
import { FaPhone, FaWhatsapp } from 'react-icons/fa';

const TopHeader = () => {
  return (
    <div className="top-header bg-gray-800 py-2 text-sm flex items-center justify-center">
      <div className="container mx-auto w-full bg-gray-400 text-white flex items-center justify-between">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <FaPhone /> <p className='mr-2'>+8801704-572442</p>
          </div>

          <div className="flex items-center gap-2">
            <FaWhatsapp /> <p>+8801704-572442</p>
          </div>
        </div>
        <div>
          <p>this is the beges shop in bangladesh</p>
        </div>
        <div className="flex justify-between items-center gap-4">
          <span>Help?</span>
          <span>FAQs</span>
          <span>Track Order</span>
          <span>Return Order</span>
        </div>
      </div>
    </div>
  );
};

export default TopHeader;

