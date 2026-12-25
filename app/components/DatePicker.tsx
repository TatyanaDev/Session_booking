import React, { Dispatch, RefObject, SetStateAction } from 'react';
import { format, isSameDay } from 'date-fns';
import clsx from 'clsx';
import { generateDates, generateTimeSlots } from '../utils/date';
import { updateScroll } from '../utils/scroll';
import { ScrollState } from '../interfaces';
import ScrollButton from './ScrollButton';

interface DatePickerProps {
  selectedDate: Date | null;
  dateScrollRef: RefObject<HTMLDivElement | null>;
  dateScroll: ScrollState;
  setDateScroll: Dispatch<SetStateAction<ScrollState>>;
  handleDateSelect: (date: Date) => void;
}

function DatePicker({
  selectedDate, dateScrollRef, dateScroll, setDateScroll, handleDateSelect,
}: DatePickerProps) {
  const today: Date = new Date();
  // Late in the evening today has no time slots left, so it is shown but can't be selected
  const isTodayOver: boolean = !generateTimeSlots(today).length;

  return (
    <div className="flex items-center mb-8 sm:mb-10">
      <ScrollButton direction="left" scrollRef={dateScrollRef} disabled={!dateScroll.canScrollLeft} className="mr-6 mt-6" />

      <div ref={dateScrollRef} onScroll={() => updateScroll(dateScrollRef, setDateScroll)} className="flex gap-x-2 overflow-x-auto no-scrollbar">
        {generateDates(today).map(({ date, showMonthLabel }) => (
          <div key={date.toISOString()} className="flex flex-col min-w-16">
            <div className="h-[21px] text-[14px] text-(--text-secondary) mb-1">{showMonthLabel ? format(date, 'MMM') : null}</div>
            <button type="button" onClick={() => handleDateSelect(date)} disabled={isTodayOver && isSameDay(date, today)} className={clsx('min-h-16 rounded-lg border flex flex-col items-center justify-center text-[16px] cursor-pointer disabled:cursor-not-allowed disabled:text-(--text-disabled)', selectedDate && isSameDay(date, selectedDate) ? 'border-(--bg-selected) bg-(--bg-selected) text-(--text-accent) font-medium' : 'border-(--border-primary) text-(--text-primary)')}>
              <span>{format(date, 'EEE')}</span>
              <span>{format(date, 'd')}</span>
            </button>
          </div>
        ))}
      </div>

      <ScrollButton direction="right" scrollRef={dateScrollRef} disabled={!dateScroll.canScrollRight} className="ml-6 mt-6" />
    </div>
  );
}

export default DatePicker;
