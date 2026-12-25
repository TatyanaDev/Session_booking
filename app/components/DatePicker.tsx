import React, { Dispatch, RefObject, SetStateAction } from 'react';
import { format, isSameDay } from 'date-fns';
import clsx from 'clsx';
import { generateDates, generateTimeSlots } from '../utils/date';
import { scrollByAmount, updateScroll } from '../utils/scroll';
import { ScrollState } from '../interfaces';

interface DatePickerProps {
  selectedDate: Date | null;
  dateScrollRef: RefObject<HTMLDivElement | null>;
  dateScroll: ScrollState;
  setDateScroll: Dispatch<SetStateAction<ScrollState>>;
  handleDateSelect: (date: Date) => void;
}

const SCROLL_AMOUNT = 212;

function DatePicker({
  selectedDate, dateScrollRef, dateScroll, setDateScroll, handleDateSelect,
}: DatePickerProps) {
  const today: Date = new Date();
  // Late in the evening today has no time slots left, so it is shown but can't be selected
  const isTodayOver: boolean = !generateTimeSlots(today).length;

  const handleScroll = (direction: 'left' | 'right'): void => scrollByAmount(dateScrollRef, direction, SCROLL_AMOUNT);

  return (
    <div className="flex items-center mb-8 sm:mb-10">
      <button type="button" className="hidden sm:flex shrink-0 w-6 h-6 items-center justify-center z-10 mr-6 cursor-pointer mt-6" onClick={() => handleScroll('left')} disabled={!dateScroll.canScrollLeft} aria-label="Scroll left">
        <svg width="9" height="17" viewBox="0 0 9 17" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0.186834 7.90112C-0.062273 8.15022 -0.062273 8.56005 0.186834 8.80915L7.90112 16.5234C8.15023 16.7725 8.56005 16.7725 8.80916 16.5234C9.05826 16.2743 9.05826 15.8645 8.80916 15.6154L1.54889 8.35513L8.80916 1.09487C9.05826 0.845759 9.05826 0.435938 8.80916 0.18683C8.56005 -0.0622768 8.15023 -0.0622768 7.90112 0.18683L0.186834 7.90112Z" fill={dateScroll.canScrollLeft ? 'var(--text-primary)' : '#C0C1D1'} />
        </svg>
      </button>

      <div ref={dateScrollRef} onScroll={() => updateScroll(dateScrollRef, setDateScroll)} className="flex gap-x-2 overflow-x-auto no-scrollbar">
        {generateDates(today).map(({ date, showMonthLabel }) => (
          <div key={date.toISOString()} className="flex flex-col min-w-16">
            <div className="h-[21px] text-[14px] text-(--text-secondary) mb-1">{showMonthLabel ? format(date, 'MMM') : null}</div>
            <button type="button" onClick={() => handleDateSelect(date)} disabled={isTodayOver && isSameDay(date, today)} className={clsx('min-h-16 rounded-lg border flex flex-col items-center justify-center text-[16px] cursor-pointer disabled:cursor-not-allowed disabled:text-[#c0c1d1]', selectedDate && isSameDay(date, selectedDate) ? 'border-[#f7f7fc] bg-[#f7f7fc] text-(--text-accent) font-medium' : 'border-[#e8ebf4] text-(--text-primary)')}>
              <span>{format(date, 'EEE')}</span>
              <span>{format(date, 'd')}</span>
            </button>
          </div>
        ))}
      </div>

      <button type="button" className="hidden sm:flex shrink-0 w-6 h-6 items-center justify-center z-10 ml-6 cursor-pointer mt-6" onClick={() => handleScroll('right')} disabled={!dateScroll.canScrollRight} aria-label="Scroll right">
        <svg width="9" height="17" viewBox="0 0 9 17" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M8.80915 7.90112C9.05826 8.15022 9.05826 8.56005 8.80915 8.80915L1.09487 16.5234C0.845759 16.7725 0.435938 16.7725 0.18683 16.5234C-0.0622768 16.2743 -0.0622768 15.8645 0.18683 15.6154L7.4471 8.35513L0.18683 1.09487C-0.0622768 0.845759 -0.0622768 0.435938 0.18683 0.18683C0.435938 -0.0622768 0.845759 -0.0622768 1.09487 0.18683L8.80915 7.90112Z" fill={dateScroll.canScrollRight ? 'var(--text-primary)' : '#C0C1D1'} />
        </svg>
      </button>
    </div>
  );
}

export default DatePicker;
