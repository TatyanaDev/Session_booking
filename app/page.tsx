'use client';

import React, {
  useEffect, useRef, useState, RefObject, Dispatch, SetStateAction, MouseEventHandler, JSX,
} from 'react';
import {
  addDays, addMinutes, format, getUnixTime, isBefore, isSameDay, isToday,
} from 'date-fns';
import Image from 'next/image';
import clsx from 'clsx';

type ScrollState = {
  canScrollLeft: boolean;
  canScrollRight: boolean;
};

type DateWithMeta = {
  date: Date;
  showMonthLabel: boolean;
};

const INTERVAL_MINUTES = 15;
const WEEKS_TO_SHOW = 6;

export default function BookingPage(): JSX.Element {
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [dateScroll, setDateScroll] = useState<ScrollState>({
    canScrollLeft: false,
    canScrollRight: true,
  });
  const [timeScroll, setTimeScroll] = useState<ScrollState>({
    canScrollLeft: false,
    canScrollRight: true,
  });

  const dateScrollRef = useRef<HTMLDivElement | null>(null);
  const timeScrollRef = useRef<HTMLDivElement | null>(null);

  const updateScroll = (
    ref: RefObject<HTMLDivElement | null>,
    setState: Dispatch<SetStateAction<ScrollState>>,
  ): void => {
    const el = ref.current;
    if (!el) {
      return;
    }

    setState({
      canScrollLeft: el.scrollLeft > 0,
      canScrollRight: el.scrollLeft + el.clientWidth < el.scrollWidth - 1,
    });
  };

  useEffect(() => {
    updateScroll(dateScrollRef, setDateScroll);
    updateScroll(timeScrollRef, setTimeScroll);
  }, []);

  const today: Date = new Date();
  const dates: DateWithMeta[] = [];

  for (let i = 0; i <= WEEKS_TO_SHOW * 7; i += 1) {
    const date = addDays(today, i);
    const nextDate = addDays(today, i + 1);
    const isFirstOfMonth = date.getDate() === 1;
    const isLastOfMonth = nextDate.getDate() === 1;
    const showMonthLabel = isFirstOfMonth || isLastOfMonth || i === 0;

    dates.push({ date, showMonthLabel });
  }

  const generateTimeSlots = (date: Date): Date[] => {
    const slots: Date[] = [];
    const now = new Date();

    const start = new Date(date);
    start.setHours(8, 0, 0, 0);

    const end = new Date(date);
    end.setHours(20, 0, 0, 0);

    let time = new Date(start);

    while (time < end) {
      if (!isToday(date) || !isBefore(time, now)) {
        slots.push(new Date(time));
      }
      time = addMinutes(time, INTERVAL_MINUTES);
    }

    return slots;
  };

  const scrollByAmount = (ref: React.RefObject<HTMLDivElement | null>, direction: 'left' | 'right', amount: number): void => {
    if (!ref.current) {
      return;
    }

    ref.current.scrollBy({
      left: direction === 'left' ? -amount : amount,
      behavior: 'smooth',
    });
  };

  const handleScroll = (direction: 'left' | 'right'): void => scrollByAmount(dateScrollRef, direction, 212);
  const handleSlotScroll = (direction: 'left' | 'right'): void => scrollByAmount(timeScrollRef, direction, 212);

  const handleDateSelect = (date: Date) => {
    setSelectedDate(date);
    setSelectedTime(null);
  };

  const handleConfirm: MouseEventHandler<HTMLButtonElement> = () => {
    if (selectedDate && selectedTime) {
      const [hours, minutes] = selectedTime.split(':').map(Number);
      const timestamp = new Date(selectedDate);
      timestamp.setHours(hours, minutes, 0);
      // eslint-disable-next-line no-console
      console.log('timestamp:', getUnixTime(timestamp));
    }
  };

  return (
    <>
      <header className="hidden md:block backdrop-blur-[68px] pt-5 pb-[26px] px-5 bg-[#00000033] border-b border-[#FFFFFF66]">
        <h1 className="text-white text-[22px] font-semibold max-w-[1170px] w-full mx-auto">6037 Venture Partnership</h1>
      </header>

      <main className="flex items-center justify-center min-h-screen md:min-h-[calc(100vh-80px)] px-5 md:items-center md:justify-center">
        <section aria-labelledby="booking-title" className="bg-white w-full pl-5 pr-0 md:px-6 pt-8 pb-3 md:py-10 bottom-0 left-0 right-0 fixed md:static rounded-t-3xl md:rounded-2xl md:max-w-[568px] md:shadow-[0px_20px_52px_0px_#00000040]">
          <header className="flex items-center md:justify-center gap-x-5 mb-8 md:mb-10">
            <Image src="/images/avatar.webp" alt="Your stylist" className="hidden md:block" width={120} height={120} loading="eager" />
            <div className="max-w-[344px] md:max-w-[309px]">
              <h2 id="booking-title" className="text-[28px] text-(--text-primary) font-(family-name:--font-kaisei) font-bold mb-2">
                Book a Session
              </h2>
              <p className="text-(--text-secondary) text-[16px] md:text-[14px]">Choose a date and time that is convenient for you to e-meet your stylist</p>
            </div>
          </header>

          <div className="space-y-6 relative">
            <div className="hidden md:block absolute top-2 right-[21px] min-w-[97px] h-full pointer-events-none z-20 bg-[linear-gradient(270deg,#ffffff_0%,rgba(255,255,255,0)_100%)]" />

            <div className="flex items-center mb-8 md:mb-10">
              <button type="button" className="hidden md:flex shrink-0 w-6 h-6 items-center justify-center z-10 mr-6 cursor-pointer mt-6" onClick={() => handleScroll('left')} disabled={!dateScroll.canScrollLeft} aria-label="Scroll left">
                <svg width="9" height="17" viewBox="0 0 9 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M0.186834 7.90112C-0.062273 8.15022 -0.062273 8.56005 0.186834 8.80915L7.90112 16.5234C8.15023 16.7725 8.56005 16.7725 8.80916 16.5234C9.05826 16.2743 9.05826 15.8645 8.80916 15.6154L1.54889 8.35513L8.80916 1.09487C9.05826 0.845759 9.05826 0.435938 8.80916 0.18683C8.56005 -0.0622768 8.15023 -0.0622768 7.90112 0.18683L0.186834 7.90112Z" fill={dateScroll.canScrollLeft ? 'var(--text-primary)' : '#C0C1D1'} />
                </svg>
              </button>

              <div ref={dateScrollRef} onScroll={() => updateScroll(dateScrollRef, setDateScroll)} className="flex gap-x-2 overflow-x-auto no-scrollbar">
                {dates.map(({ date, showMonthLabel }) => (
                  <div key={date.toISOString()} className="flex flex-col min-w-16">
                    <div className="h-[21px] text-[14px] text-(--text-secondary) mb-1">{showMonthLabel ? format(date, 'MMM') : null}</div>
                    <button type="button" onClick={() => handleDateSelect(date)} className={clsx('min-h-16 rounded-lg border flex flex-col items-center justify-center text-[16px] cursor-pointer', selectedDate && isSameDay(date, selectedDate) ? 'border-[#f7f7fc] bg-[#f7f7fc] text-(--text-accent) font-medium' : 'border-[#e8e8f4] text-(--text-primary)')}>
                      <span>{format(date, 'EEE')}</span>
                      <span>{format(date, 'd')}</span>
                    </button>
                  </div>
                ))}
              </div>

              <button type="button" className="hidden md:flex shrink-0 w-6 h-6 items-center justify-center z-10 ml-6 cursor-pointer mt-6" onClick={() => handleScroll('right')} disabled={!dateScroll.canScrollRight} aria-label="Scroll right">
                <svg width="9" height="17" viewBox="0 0 9 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M8.80915 7.90112C9.05826 8.15022 9.05826 8.56005 8.80915 8.80915L1.09487 16.5234C0.845759 16.7725 0.435938 16.7725 0.18683 16.5234C-0.0622768 16.2743 -0.0622768 15.8645 0.18683 15.6154L7.4471 8.35513L0.18683 1.09487C-0.0622768 0.845759 -0.0622768 0.435938 0.18683 0.18683C0.435938 -0.0622768 0.845759 -0.0622768 1.09487 0.18683L8.80915 7.90112Z" fill={dateScroll.canScrollRight ? '#16171B' : '#C0C1D1'} />
                </svg>
              </button>
            </div>

            {selectedDate && (
              <div className="flex items-center mb-[89px] md:mb-[146px]">
                <button type="button" className="hidden md:flex shrink-0 w-6 h-6 items-center justify-center z-10 mr-6 cursor-pointer" onClick={() => handleSlotScroll('left')} disabled={!timeScroll.canScrollLeft} aria-label="Scroll left">
                  <svg width="9" height="17" viewBox="0 0 9 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M0.186834 7.90112C-0.062273 8.15022 -0.062273 8.56005 0.186834 8.80915L7.90112 16.5234C8.15023 16.7725 8.56005 16.7725 8.80916 16.5234C9.05826 16.2743 9.05826 15.8645 8.80916 15.6154L1.54889 8.35513L8.80916 1.09487C9.05826 0.845759 9.05826 0.435938 8.80916 0.18683C8.56005 -0.0622768 8.15023 -0.0622768 7.90112 0.18683L0.186834 7.90112Z" fill={timeScroll.canScrollLeft ? '#16171B' : '#C0C1D1'} />
                  </svg>
                </button>

                <div ref={timeScrollRef} onScroll={() => updateScroll(timeScrollRef, setTimeScroll)} className="flex gap-x-2 overflow-x-auto no-scrollbar">
                  {generateTimeSlots(selectedDate).map((time) => {
                    const timeLabel = format(time, 'h:mm a');
                    const formatted = format(time, 'HH:mm');
                    const isSelected = selectedTime === formatted;

                    return (
                      <button key={time.toISOString()} type="button" onClick={() => setSelectedTime(formatted)} className={clsx('min-h-[45px] min-w-[81px] rounded-full border text-[14px] whitespace-nowrap cursor-pointer', isSelected ? 'border-[#f7f7fc] bg-[#f7f7fc] text-(--text-accent) font-medium' : 'border-[#e8e8f4] text-(--text-primary)')}>
                        {timeLabel}
                      </button>
                    );
                  })}
                </div>

                <button type="button" className="hidden md:flex shrink-0 w-6 h-6 items-center justify-center z-10 ml-6 cursor-pointer" onClick={() => handleSlotScroll('right')} disabled={!timeScroll.canScrollRight} aria-label="Scroll right">
                  <svg width="9" height="17" viewBox="0 0 9 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M8.80915 7.90112C9.05826 8.15022 9.05826 8.56005 8.80915 8.80915L1.09487 16.5234C0.845759 16.7725 0.435938 16.7725 0.18683 16.5234C-0.0622768 16.2743 -0.0622768 15.8645 0.18683 15.6154L7.4471 8.35513L0.18683 1.09487C-0.0622768 0.845759 -0.0622768 0.435938 0.18683 0.18683C0.435938 -0.0622768 0.845759 -0.0622768 1.09487 0.18683L8.80915 7.90112Z" fill={timeScroll.canScrollRight ? '#16171B' : '#C0C1D1'} />
                  </svg>
                </button>
              </div>
            )}
          </div>

          <div className="flex justify-center pr-5 md:pr-0">
            <button type="button" onClick={handleConfirm} disabled={!selectedDate || !selectedTime} className={clsx('w-full md:max-w-[370px] text-white font-semibold text-[16px] rounded-full py-[18px]', selectedDate && selectedTime ? 'bg-(--text-primary) cursor-pointer' : 'bg-[#dadbe8] cursor-not-allowed')}>
              Confirm
            </button>
          </div>
        </section>
      </main>
    </>
  );
}
