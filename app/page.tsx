'use client';

import React, {
  useEffect, useRef, useState, useSyncExternalStore, MouseEventHandler, JSX,
} from 'react';
import { getUnixTime } from 'date-fns';
import clsx from 'clsx';
import AvatarHeader from './components/AvatarHeader';
import MobileHero from './components/MobileHero';
import TimePicker from './components/TimePicker';
import DatePicker from './components/DatePicker';
import { updateScroll } from './utils/scroll';
import { ScrollState } from './interfaces';

const subscribe = () => () => { };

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

  // The page is prerendered at build time, so dates are rendered only in the visitor's browser
  const isClient = useSyncExternalStore(subscribe, () => true, () => false);

  const dateScrollRef = useRef<HTMLDivElement | null>(null);
  const timeScrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    updateScroll(dateScrollRef, setDateScroll);
    updateScroll(timeScrollRef, setTimeScroll);
  }, [selectedDate]);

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
    <main className="flex flex-col sm:flex-row min-h-dvh sm:px-5 sm:items-center sm:justify-center">
      <MobileHero />

      <section aria-labelledby="booking-title" className="booking-card bg-white w-full pl-5 pr-0 sm:px-6 pt-8 pb-3 sm:py-10 relative sm:static flex flex-col grow sm:block sm:grow-0 -mt-6 sm:mt-0 rounded-t-3xl sm:rounded-2xl sm:max-w-[568px] sm:shadow-[0px_20px_52px_0px_#00000040]">
        <AvatarHeader />

        <div className="space-y-6 relative">
          <div className="hidden sm:block absolute top-2 right-[21px] min-w-[97px] h-full pointer-events-none z-20 bg-[linear-gradient(270deg,#ffffff_0%,rgba(255,255,255,0)_100%)]" />

          {isClient ? (
            <DatePicker
              selectedDate={selectedDate}
              dateScrollRef={dateScrollRef}
              dateScroll={dateScroll}
              setDateScroll={setDateScroll}
              handleDateSelect={handleDateSelect}
            />
          ) : <div className="h-[89px] mb-8 sm:mb-10" />}

          {selectedDate && (
            <TimePicker
              selectedDate={selectedDate}
              selectedTime={selectedTime}
              setSelectedTime={setSelectedTime}
              timeScrollRef={timeScrollRef}
              timeScroll={timeScroll}
              setTimeScroll={setTimeScroll}
            />
          )}
        </div>

        <div className="flex justify-center pr-5 sm:pr-0 mt-auto">
          <button type="button" onClick={handleConfirm} disabled={!selectedDate || !selectedTime} className={clsx('w-full sm:max-w-[370px] text-white font-semibold text-[16px] rounded-full py-[18px]', selectedDate && selectedTime ? 'bg-(--text-primary) cursor-pointer' : 'bg-[#dadbe8] cursor-not-allowed')}>
            Confirm
          </button>
        </div>
      </section>
    </main>
  );
}
