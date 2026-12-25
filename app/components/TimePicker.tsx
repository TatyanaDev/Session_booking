import React, { Dispatch, RefObject, SetStateAction } from 'react';
import { format } from 'date-fns';
import clsx from 'clsx';
import { scrollByAmount, updateScroll } from '../utils/scroll';
import { generateTimeSlots } from '../utils/date';
import { ScrollState } from '../interfaces';

interface TimePickerProps {
  selectedDate: Date;
  selectedTime: string | null;
  setSelectedTime: (time: string) => void;
  timeScrollRef: RefObject<HTMLDivElement | null>;
  timeScroll: ScrollState;
  setTimeScroll: Dispatch<SetStateAction<ScrollState>>;
}

const SCROLL_AMOUNT = 212;

function TimePicker({
  selectedDate, selectedTime, setSelectedTime, timeScrollRef, timeScroll, setTimeScroll,
}: TimePickerProps) {
  const handleScroll = (direction: 'left' | 'right'): void => scrollByAmount(timeScrollRef, direction, SCROLL_AMOUNT);

  return (
    <div className="flex items-center mb-[89px] sm:mb-[146px]">
      <button type="button" className="hidden sm:flex shrink-0 w-6 h-6 items-center justify-center z-10 mr-6 cursor-pointer" onClick={() => handleScroll('left')} disabled={!timeScroll.canScrollLeft} aria-label="Scroll left">
        <svg width="9" height="17" viewBox="0 0 9 17" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0.186834 7.90112C-0.062273 8.15022 -0.062273 8.56005 0.186834 8.80915L7.90112 16.5234C8.15023 16.7725 8.56005 16.7725 8.80916 16.5234C9.05826 16.2743 9.05826 15.8645 8.80916 15.6154L1.54889 8.35513L8.80916 1.09487C9.05826 0.845759 9.05826 0.435938 8.80916 0.18683C8.56005 -0.0622768 8.15023 -0.0622768 7.90112 0.18683L0.186834 7.90112Z" fill={timeScroll.canScrollLeft ? 'var(--text-primary)' : '#C0C1D1'} />
        </svg>
      </button>

      <div ref={timeScrollRef} onScroll={() => updateScroll(timeScrollRef, setTimeScroll)} className="flex gap-x-2 overflow-x-auto no-scrollbar">
        {generateTimeSlots(selectedDate).map((time) => {
          const timeLabel = format(time, 'h:mm a');
          const formatted = format(time, 'HH:mm');
          const isSelected = selectedTime === formatted;

          return (
            <button key={time.toISOString()} type="button" onClick={() => setSelectedTime(formatted)} className={clsx('min-h-[45px] min-w-[81px] rounded-full border text-[14px] whitespace-nowrap cursor-pointer', isSelected ? 'border-[#f7f7fc] bg-[#f7f7fc] text-(--text-accent) font-medium' : 'border-[#e8ebf4] text-(--text-primary)')}>
              {timeLabel}
            </button>
          );
        })}
      </div>

      <button type="button" className="hidden sm:flex shrink-0 w-6 h-6 items-center justify-center z-10 ml-6 cursor-pointer" onClick={() => handleScroll('right')} disabled={!timeScroll.canScrollRight} aria-label="Scroll right">
        <svg width="9" height="17" viewBox="0 0 9 17" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M8.80915 7.90112C9.05826 8.15022 9.05826 8.56005 8.80915 8.80915L1.09487 16.5234C0.845759 16.7725 0.435938 16.7725 0.18683 16.5234C-0.0622768 16.2743 -0.0622768 15.8645 0.18683 15.6154L7.4471 8.35513L0.18683 1.09487C-0.0622768 0.845759 -0.0622768 0.435938 0.18683 0.18683C0.435938 -0.0622768 0.845759 -0.0622768 1.09487 0.18683L8.80915 7.90112Z" fill={timeScroll.canScrollRight ? 'var(--text-primary)' : '#C0C1D1'} />
        </svg>
      </button>
    </div>
  );
}

export default TimePicker;
