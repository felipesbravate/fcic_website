// dropdown (175:840), dropdown-item (175:865) and dropdown-menu (175:893).
// A button that opens a listbox. States Default / Hover / Pressed / Focus /
// Disabled come from CSS; Open is aria-expanded. Keyboard: Enter / Space /
// ArrowDown open it, arrows move, Enter picks, Escape closes.
import { useEffect, useId, useRef, useState } from "react";

const SIZE = { Medium: "md", Small: "sm", Tiny: "xs" };
const ICON = { Medium: 16, Small: 14, Tiny: 12 };

function Chevron({ size }) {
  return (
    <svg className="dropdown__chevron" width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M14.5654 5.68186L8 11.2827L1.43457 5.68186L2.56543 4.71729L8 9.35274L13.4346 4.71729L14.5654 5.68186Z" fill="currentColor" />
    </svg>
  );
}

/** dropdown-item. state comes from `selected`, `disabled` and hover. */
export function DropdownItem({ size = "Medium", selected = false, disabled = false, active = false, label, ...rest }) {
  return (
    <li role="option" aria-selected={selected} aria-disabled={disabled || undefined}
      className={`dropdown-item dropdown-item--${SIZE[size]}${active ? " is-active" : ""}`} {...rest}>
      {label}
    </li>
  );
}

/**
 * dropdown. options: [{ value, label, disabled? }]; value: the selected value;
 * label: what the button shows (defaults to the selected option's label);
 * ariaLabel: what it is for, for screen readers.
 */
export function Dropdown({ size = "Medium", options, value, onChange, label, ariaLabel, disabled = false, className }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const root = useRef(null);
  const listId = useId();
  const selected = options.find((o) => o.value === value);

  useEffect(() => {
    if (!open) return;
    const close = (e) => { if (!root.current?.contains(e.target)) setOpen(false); };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, [open]);

  const show = () => { setOpen(true); setActive(Math.max(0, options.findIndex((o) => o.value === value))); };
  const pick = (o) => { if (o.disabled) return; onChange?.(o.value); setOpen(false); };
  const move = (dir) => {
    for (let i = 1; i <= options.length; i++) {
      const next = (active + dir * i + options.length) % options.length;
      if (!options[next].disabled) { setActive(next); return; }
    }
  };
  const onKeyDown = (e) => {
    if (!open) {
      if (["Enter", " ", "ArrowDown", "ArrowUp"].includes(e.key)) { e.preventDefault(); show(); }
      return;
    }
    if (e.key === "Escape") { e.preventDefault(); setOpen(false); }
    else if (e.key === "ArrowDown") { e.preventDefault(); move(1); }
    else if (e.key === "ArrowUp") { e.preventDefault(); move(-1); }
    else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); if (options[active]) pick(options[active]); }
    else if (e.key === "Tab") setOpen(false);
  };

  return (
    <div ref={root} className={`dropdown dropdown--${SIZE[size]}${className ? ` ${className}` : ""}`}>
      <button type="button" className="dropdown__button" disabled={disabled}
        aria-haspopup="listbox" aria-expanded={open} aria-controls={open ? listId : undefined}
        aria-activedescendant={open && active >= 0 ? `${listId}-${active}` : undefined}
        onClick={() => (open ? setOpen(false) : show())} onKeyDown={onKeyDown}>
        <span className="dropdown__label">{label ?? selected?.label}</span>
        <Chevron size={ICON[size]} />
      </button>
      {open && (
        <ul id={listId} role="listbox" className={`dropdown-menu dropdown-menu--${SIZE[size]}`} aria-label={ariaLabel}>
          {options.map((o, i) => (
            <DropdownItem key={o.value} id={`${listId}-${i}`} size={size} label={o.label} selected={o.value === value}
              disabled={o.disabled} active={i === active}
              onMouseEnter={() => setActive(i)} onClick={() => pick(o)} />
          ))}
        </ul>
      )}
    </div>
  );
}
