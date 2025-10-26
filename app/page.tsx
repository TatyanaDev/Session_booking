import Image from 'next/image';
import React from 'react';

export default function BookingPage() {
  return (
    <>
      <header className="hidden md:block backdrop-blur-[68px] pt-5 pb-[26px] px-5 bg-[#00000033] border-b border-[#FFFFFF66]">
        <h1 className="text-white text-[22px] font-semibold max-w-[1170px] w-full mx-auto">6037 Venture Partnership</h1>
      </header>

      <main className="flex items-center justify-center min-h-screen md:min-h-[calc(100vh-80px)] px-5 md:items-center md:justify-center">
        <section aria-labelledby="booking-title" className="bg-white w-full px-5 md:px-6 pt-8 pb-3 md:py-10 bottom-0 left-0 right-0 fixed md:static rounded-t-3xl md:rounded-2xl md:max-w-[568px] md:shadow-[0px_20px_52px_0px_#00000040]">
          <header className="flex items-center md:justify-center gap-x-5 mb-8 md:mb-10">
            <Image src="/images/avatar.webp" alt="Your stylist" className="hidden md:block" width={120} height={120} />
            <div className="max-w-[344px] md:max-w-[309px]">
              <h2 id="booking-title" className="text-[28px] text-(--text-primary) font-(family-name:--font-kaisei) font-bold mb-2">
                Book a Session
              </h2>
              <p className="text-(--text-secondary) text-[16px] md:text-[14px]">Choose a date and time that is convenient for you to e-meet your stylist</p>
            </div>
          </header>
        </section>
      </main>
    </>
  );
}
