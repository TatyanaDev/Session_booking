import {
  addDays, addMinutes, isBefore, isToday,
} from 'date-fns';
import type { DateWithMeta } from '../interfaces';

export const INTERVAL_MINUTES = 15;
export const WEEKS_TO_SHOW = 6;

export const generateDates = (today: Date): DateWithMeta[] => {
  const dates: DateWithMeta[] = [];

  for (let i = 0; i <= WEEKS_TO_SHOW * 7; i += 1) {
    const date = addDays(today, i);
    const nextDate = addDays(today, i + 1);
    const isFirstOfMonth = date.getDate() === 1;
    const isLastOfMonth = nextDate.getDate() === 1;
    const showMonthLabel = isFirstOfMonth || isLastOfMonth || i === 0;

    dates.push({ date, showMonthLabel });
  }

  return dates;
};

export const generateTimeSlots = (date: Date): Date[] => {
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
