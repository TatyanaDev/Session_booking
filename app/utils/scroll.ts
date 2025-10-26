import { Dispatch, RefObject, SetStateAction } from 'react';
import type { ScrollState } from '../interfaces';

export const updateScroll = (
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

export const scrollByAmount = (ref: React.RefObject<HTMLDivElement | null>, direction: 'left' | 'right', amount: number): void => {
  if (!ref.current) {
    return;
  }

  ref.current.scrollBy({
    left: direction === 'left' ? -amount : amount,
    behavior: 'smooth',
  });
};
