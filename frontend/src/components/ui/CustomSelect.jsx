import { useCallback, useEffect, useRef, useState } from 'react';

export default function CustomSelect({
  ref,
  id,
  name,
  labelId,
  value,
  options,
  placeholder = '-- Chọn --',
  onChange,
  hasError = false,
  ariaInvalid = false,
  ariaDescribedBy,
  required = false,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  const containerRef = useRef(null);
  const buttonRef = useRef(null);
  const optionRefs = useRef([]);

  const listboxId = `${id}-listbox`;
  const selectedIndex = options.indexOf(value);

  const setButtonRef = useCallback(
    (node) => {
      buttonRef.current = node;
      if (typeof ref === 'function') {
        ref(node);
      } else if (ref) {
        ref.current = node;
      }
    },
    [ref]
  );

  const openMenu = useCallback(() => {
    setActiveIndex(selectedIndex >= 0 ? selectedIndex : 0);
    setIsOpen(true);
  }, [selectedIndex]);

  const closeMenu = useCallback(() => {
    setIsOpen(false);
    setActiveIndex(-1);
  }, []);

  const selectOption = useCallback(
    (optionValue) => {
      onChange?.(optionValue);
      closeMenu();
      buttonRef.current?.focus();
    },
    [onChange, closeMenu]
  );

  useEffect(() => {
    if (!isOpen) return undefined;

    const handlePointerDownOutside = (event) => {
      if (
        id &&
        event.target instanceof Element &&
        event.target.closest(`label[for="${CSS.escape(id)}"]`)
      ) {
        return;
      }
      if (!containerRef.current?.contains(event.target)) {
        closeMenu();
      }
    };

    document.addEventListener('mousedown', handlePointerDownOutside);
    document.addEventListener('touchstart', handlePointerDownOutside);

    return () => {
      document.removeEventListener('mousedown', handlePointerDownOutside);
      document.removeEventListener('touchstart', handlePointerDownOutside);
    };
  }, [id, isOpen, closeMenu]);

  useEffect(() => {
    if (!isOpen || activeIndex < 0) return;
    optionRefs.current[activeIndex]?.scrollIntoView({ block: 'nearest' });
  }, [isOpen, activeIndex]);

  const handleButtonClick = () => {
    if (isOpen) {
      closeMenu();
    } else {
      openMenu();
    }
  };

  const handleButtonKeyDown = (event) => {
    if (!isOpen) {
      if (event.key === 'ArrowDown') {
        event.preventDefault();
        openMenu();
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        setActiveIndex(selectedIndex >= 0 ? selectedIndex : options.length - 1);
        setIsOpen(true);
      }
      return;
    }

    switch (event.key) {
      case 'Escape':
        event.preventDefault();
        closeMenu();
        buttonRef.current?.focus();
        break;
      case 'Tab':
        closeMenu();
        break;
      case 'ArrowDown':
        event.preventDefault();
        setActiveIndex((prev) =>
          prev < options.length - 1 ? prev + 1 : options.length - 1
        );
        break;
      case 'ArrowUp':
        event.preventDefault();
        setActiveIndex((prev) => (prev > 0 ? prev - 1 : 0));
        break;
      case 'Home':
        event.preventDefault();
        setActiveIndex(0);
        break;
      case 'End':
        event.preventDefault();
        setActiveIndex(options.length - 1);
        break;
      case 'Enter':
      case ' ':
        event.preventDefault();
        if (activeIndex >= 0 && options[activeIndex] !== undefined) {
          selectOption(options[activeIndex]);
        } else {
          closeMenu();
        }
        break;
      default:
        break;
    }
  };

  const borderClass = hasError
    ? 'border-danger'
    : isOpen
      ? 'border-brand-primary dark:border-brand-lime'
      : 'border-border-strong';

  const activeOptionId =
    isOpen && activeIndex >= 0 ? `${id}-option-${activeIndex}` : undefined;

  return (
    <div ref={containerRef} className="relative w-full min-w-0">
      {name && <input type="hidden" name={name} value={value} />}

      <button
        ref={setButtonRef}
        type="button"
        id={id}
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={listboxId}
        aria-labelledby={labelId}
        aria-activedescendant={activeOptionId}
        aria-invalid={ariaInvalid}
        aria-describedby={ariaDescribedBy}
        aria-required={required}
        onClick={handleButtonClick}
        onKeyDown={handleButtonKeyDown}
        className={`flex min-h-[46px] w-full cursor-pointer items-center justify-between gap-3 rounded-sm border bg-bg-paper px-[14px] py-2.5 text-left text-base leading-[1.5] transition-[border-color,background-color] duration-200 ease-out focus-visible:border-brand-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2 dark:bg-bg-cream dark:focus-visible:border-brand-lime ${borderClass}`}
      >
        <span
          className={`min-w-0 flex-1 whitespace-normal break-words text-left text-base leading-[1.5] ${
            value ? 'text-text-primary' : 'text-text-placeholder'
          }`}
        >
          {value || placeholder}
        </span>

        <svg
          width="18"
          height="18"
          viewBox="0 0 20 20"
          fill="none"
          aria-hidden="true"
          className={`shrink-0 transition-transform duration-200 ${
            isOpen
              ? 'rotate-180 text-brand-primary dark:text-brand-lime'
              : 'text-text-muted'
          }`}
        >
          <path
            d="M5 7.5L10 12.5L15 7.5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {isOpen && (
        <ul
          id={listboxId}
          role="listbox"
          aria-labelledby={labelId}
          tabIndex={-1}
          className="absolute top-[calc(100%+6px)] left-0 z-20 m-0 max-h-72 w-full list-none overflow-y-auto rounded-sm border border-border-strong bg-bg-paper p-1.5 shadow-md"
        >
          {options.map((option, index) => {
            const isSelected = option === value;
            const isActive = index === activeIndex;

            return (
              <li
                key={option}
                ref={(node) => {
                  optionRefs.current[index] = node;
                }}
                id={`${id}-option-${index}`}
                role="option"
                aria-selected={isSelected}
                onMouseEnter={() => setActiveIndex(index)}
                onClick={() => selectOption(option)}
                className={`flex w-full cursor-pointer items-start justify-between gap-2 rounded-[6px] px-3 py-2.5 text-left text-base leading-[1.5] whitespace-normal break-words transition-colors duration-150 ${
                  isSelected
                    ? 'bg-bg-tint font-semibold text-brand-primary dark:text-brand-lime'
                    : isActive
                      ? 'bg-bg-cream-dark text-brand-primary dark:bg-bg-tint/60 dark:text-brand-lime'
                      : 'text-text-primary hover:bg-bg-cream-dark hover:text-brand-primary dark:hover:bg-bg-tint/60 dark:hover:text-brand-lime'
                }`}
              >
                <span className="min-w-0 flex-1 whitespace-normal break-words text-left">
                  {option}
                </span>
                {isSelected && (
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 20 20"
                    fill="none"
                    aria-hidden="true"
                    className="mt-[3px] shrink-0 text-brand-primary dark:text-brand-lime"
                  >
                    <path
                      d="M4.5 10.5L8.2 14.2L15.5 6.8"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
