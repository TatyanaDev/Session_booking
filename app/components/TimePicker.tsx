import React, { Dispatch, RefObject, SetStateAction } from 'react';
import { format } from 'date-fns';
import clsx from 'clsx';
import { generateTimeSlots } from '../utils/date';
import { updateScroll } from '../utils/scroll';
import { ScrollState } from '../interfaces';
import ScrollButton from './ScrollButton';

interface TimePickerProps {
  selectedDate: Date;
  selectedTime: string | null;
  setSelectedTime: (time: string) => void;
  timeScrollRef: RefObject<HTMLDivElement | null>;
  timeScroll: ScrollState;
  setTimeScroll: Dispatch<SetStateAction<ScrollState>>;
}

function TimePicker({
  selectedDate, selectedTime, setSelectedTime, timeScrollRef, timeScroll, setTimeScroll,
}: TimePickerProps) {
  return (
    <div className="flex items-center mb-[89px] sm:mb-[146px]">
      <ScrollButton direction="left" scrollRef={timeScrollRef} disabled={!timeScroll.canScrollLeft} className="mr-6" />

      <div ref={timeScrollRef} onScroll={() => updateScroll(timeScrollRef, setTimeScroll)} className="flex gap-x-2 overflow-x-auto no-scrollbar">
        {generateTimeSlots(selectedDate).map((time) => {
          const timeLabel = format(time, 'h:mm a');
          const formatted = format(time, 'HH:mm');
          const isSelected = selectedTime === formatted;

          return (
            <button key={time.toISOString()} type="button" onClick={() => setSelectedTime(formatted)} className={clsx('min-h-[45px] min-w-[81px] rounded-full border text-[14px] whitespace-nowrap cursor-pointer', isSelected ? 'border-(--bg-selected) bg-(--bg-selected) text-(--text-accent) font-medium' : 'border-(--border-primary) text-(--text-primary)')}>
              {timeLabel}
            </button>
          );
        })}
      </div>

      <ScrollButton direction="right" scrollRef={timeScrollRef} disabled={!timeScroll.canScrollRight} className="ml-6" />
    </div>
  );
}

export default TimePicker;
