'use client';

/**
 * Select
 * ---------------------------------------------------------------------------
 * The one dropdown used everywhere on the site. A native <select> cannot be
 * themed - browsers paint the option list themselves, so a grey Windows menu
 * would drop out of an ivory-and-gold form - therefore this is a custom
 * listbox that follows the temple palette: ivory panel, gold hairline border,
 * and the chosen row in burgundy with a gold tick.
 *
 * It behaves like the real control it replaces:
 *   - the trigger carries `name`, so RegistrationForm's "focus the first
 *     invalid field" lookup ([name="..."]) still finds and focuses it;
 *   - full keyboard support - Enter/Space/Arrows to open, Up/Down/Home/End to
 *     move, type a letter to jump, Enter to pick, Escape/Tab to close;
 *   - ARIA combobox + listbox wiring with aria-activedescendant, so screen
 *     readers announce the value and the highlighted option.
 */
import { useEffect, useId, useMemo, useRef, useState } from 'react';

export interface SelectOption {
  value: string;
  label: string;
}

interface SelectProps {
  id: string;
  name: string;
  /** Plain strings are fine when value and label are the same. */
  options: readonly (string | SelectOption)[];
  value: string;
  onChange: (value: string) => void;
  /** Shown when nothing is chosen yet, and as the "clear" first row. */
  placeholder?: string;
  disabled?: boolean;
  className?: string;
  'aria-invalid'?: boolean;
  'aria-describedby'?: string;
}

const toOption = (option: string | SelectOption): SelectOption =>
  typeof option === 'string' ? { value: option, label: option } : option;

/** Gold chevron; rotates when the panel is open. */
function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`h-[1.1rem] w-[1.1rem] shrink-0 text-gold transition-transform duration-300 ${
        open ? '-rotate-180' : ''
      }`}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

export default function Select({
  id,
  name,
  options,
  value,
  onChange,
  placeholder = 'Select',
  disabled = false,
  className = '',
  'aria-invalid': ariaInvalid,
  'aria-describedby': ariaDescribedBy,
}: SelectProps) {
  const items = useMemo(() => options.map(toOption), [options]);
  const listId = `${useId()}-listbox`;

  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  /** Panel opens upwards when the field sits near the bottom of the window. */
  const [dropUp, setDropUp] = useState(false);

  const wrapRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const typed = useRef({ text: '', at: 0 });

  const selectedIndex = items.findIndex((item) => item.value === value);
  const selected = selectedIndex >= 0 ? items[selectedIndex] : null;

  /** Close on a click anywhere outside, and whenever the page scrolls away. */
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!wrapRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [open]);

  /** Keep the highlighted row in view while arrowing through a long list. */
  useEffect(() => {
    if (!open || active < 0) return;
    listRef.current?.children[active]?.scrollIntoView({ block: 'nearest' });
  }, [open, active]);

  function openPanel(startAt = selectedIndex >= 0 ? selectedIndex : 0) {
    const box = triggerRef.current?.getBoundingClientRect();
    if (box) {
      const below = window.innerHeight - box.bottom;
      // Only flip upwards when there is genuinely more room above.
      setDropUp(below < 260 && box.top > below);
    }
    setActive(startAt);
    setOpen(true);
  }

  function pick(index: number) {
    const item = items[index];
    if (item) onChange(item.value);
    setOpen(false);
    triggerRef.current?.focus();
  }

  /** Jump to the next option starting with the typed letters. */
  function typeAhead(key: string) {
    const now = performance.now();
    typed.current.text = now - typed.current.at > 600 ? key : typed.current.text + key;
    typed.current.at = now;

    const query = typed.current.text.toLowerCase();
    const from = active >= 0 && typed.current.text.length === 1 ? active + 1 : Math.max(active, 0);
    const order = [...items.slice(from), ...items.slice(0, from)];
    const hit = order.find((item) => item.label.toLowerCase().startsWith(query));
    if (hit) setActive(items.indexOf(hit));
  }

  function onKeyDown(event: React.KeyboardEvent) {
    const { key } = event;

    if (!open) {
      if (key === 'Enter' || key === ' ' || key === 'ArrowDown' || key === 'ArrowUp') {
        event.preventDefault();
        openPanel();
      }
      return;
    }

    switch (key) {
      case 'Escape':
        event.preventDefault();
        setOpen(false);
        break;
      case 'Tab':
        setOpen(false);
        break;
      case 'Enter':
      case ' ':
        event.preventDefault();
        if (active >= 0) pick(active);
        break;
      case 'ArrowDown':
        event.preventDefault();
        setActive((current) => Math.min(current + 1, items.length - 1));
        break;
      case 'ArrowUp':
        event.preventDefault();
        setActive((current) => Math.max(current - 1, 0));
        break;
      case 'Home':
        event.preventDefault();
        setActive(0);
        break;
      case 'End':
        event.preventDefault();
        setActive(items.length - 1);
        break;
      default:
        if (key.length === 1 && /\S/.test(key)) {
          event.preventDefault();
          typeAhead(key);
        }
    }
  }

  return (
    <div ref={wrapRef} className={`select-shell ${className}`}>
      <button
        ref={triggerRef}
        type="button"
        id={id}
        name={name}
        disabled={disabled}
        className={`field-input select-trigger ${selected ? '' : 'is-placeholder'} ${open ? 'is-open' : ''}`}
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        aria-activedescendant={open && active >= 0 ? `${listId}-${active}` : undefined}
        aria-invalid={ariaInvalid}
        aria-describedby={ariaDescribedBy}
        onClick={() => (open ? setOpen(false) : openPanel())}
        onKeyDown={onKeyDown}
      >
        <span className="select-value">{selected ? selected.label : placeholder}</span>
        <Chevron open={open} />
      </button>

      {open && (
        <ul
          ref={listRef}
          id={listId}
          role="listbox"
          aria-labelledby={id}
          className={`select-panel ${dropUp ? 'is-up' : ''}`}
          tabIndex={-1}
        >
          {items.map((item, index) => {
            const isSelected = item.value === value;
            return (
              <li
                key={item.value || 'placeholder'}
                id={`${listId}-${index}`}
                role="option"
                aria-selected={isSelected}
                className={`select-option ${isSelected ? 'is-selected' : ''} ${
                  index === active ? 'is-active' : ''
                } ${item.value === '' ? 'is-empty' : ''}`}
                onMouseEnter={() => setActive(index)}
                onClick={() => pick(index)}
              >
                <span>{item.label}</span>
                {isSelected && (
                  <svg viewBox="0 0 20 20" className="select-tick" fill="currentColor" aria-hidden="true">
                    <path d="M7.6 13.3 4.4 10.1a.9.9 0 0 1 1.3-1.3l1.9 1.9 5-5a.9.9 0 0 1 1.3 1.3l-5.6 5.7a.9.9 0 0 1-1.3 0Z" />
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
