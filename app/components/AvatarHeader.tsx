import Image from 'next/image';
import React from 'react';

function AvatarHeader() {
  return (
    <header className="flex items-center sm:justify-center gap-x-5 mb-8 sm:mb-10">
      <Image src="/images/avatar.webp" alt="Your stylist" className="hidden sm:block" width={120} height={120} loading="eager" />
      <div className="max-w-[344px] sm:max-w-[309px]">
        <h2 id="booking-title" className="text-[28px] text-(--text-primary) font-(family-name:--font-kaisei) font-bold mb-2">
          Book a Session
        </h2>
        <p className="text-(--text-secondary) text-[16px] sm:text-[14px]">Choose a date and time that is convenient for you to e-meet your stylist</p>
      </div>
    </header>
  );
}

export default AvatarHeader;
