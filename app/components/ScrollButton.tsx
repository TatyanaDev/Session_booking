import React, { RefObject } from 'react';
import clsx from 'clsx';
import { scrollByAmount } from '../utils/scroll';

interface ScrollButtonProps {
  direction: 'left' | 'right';
  scrollRef: RefObject<HTMLDivElement | null>;
  disabled: boolean;
  className: string;
}

const SCROLL_AMOUNT = 212;

function ScrollButton({
  direction, scrollRef, disabled, className,
}: ScrollButtonProps) {
  return (
    <button type="button" className={clsx('hidden sm:flex shrink-0 w-6 h-6 items-center justify-center z-10 cursor-pointer text-(--text-primary) disabled:text-(--text-disabled)', className)} onClick={() => scrollByAmount(scrollRef, direction, SCROLL_AMOUNT)} disabled={disabled} aria-label={`Scroll ${direction}`}>
      <svg className={clsx(direction === 'left' && '-scale-x-100')} width="9" height="17" viewBox="0 0 9 17" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M8.80915 7.90112C9.05826 8.15022 9.05826 8.56005 8.80915 8.80915L1.09487 16.5234C0.845759 16.7725 0.435938 16.7725 0.18683 16.5234C-0.0622768 16.2743 -0.0622768 15.8645 0.18683 15.6154L7.4471 8.35513L0.18683 1.09487C-0.0622768 0.845759 -0.0622768 0.435938 0.18683 0.18683C0.435938 -0.0622768 0.845759 -0.0622768 1.09487 0.18683L8.80915 7.90112Z" fill="currentColor" />
      </svg>
    </button>
  );
}

export default ScrollButton;
