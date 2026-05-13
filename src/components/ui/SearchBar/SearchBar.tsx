import {
  forwardRef,
  useCallback,
  useId,
  useImperativeHandle,
  useRef,
  type ChangeEvent,
  type FormEvent,
  type InputHTMLAttributes,
} from "react";
import { IconSearch } from "@/components/ui/Icon";
import "./SearchBar.css";

export interface SearchBarProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "onChange" | "onSubmit" | "size"
> {
  value?: string;
  defaultValue?: string;
  placeholder?: string;
  onValueChange?: (value: string) => void;
  onSubmit?: (value: string) => void;
  buttonAriaLabel?: string;
}

export const SearchBar = forwardRef<HTMLInputElement, SearchBarProps>(
  function SearchBar(
    {
      value,
      defaultValue,
      placeholder = "게임명 검색",
      onValueChange,
      onSubmit,
      buttonAriaLabel = "검색",
      className,
      disabled,
      id,
      ...rest
    },
    ref,
  ) {
    const innerRef = useRef<HTMLInputElement>(null);
    useImperativeHandle(ref, () => innerRef.current as HTMLInputElement, []);

    const reactId = useId();
    const inputId = id ?? `searchbar-${reactId}`;

    const handleChange = useCallback(
      (event: ChangeEvent<HTMLInputElement>) => {
        onValueChange?.(event.target.value);
      },
      [onValueChange],
    );

    const handleFormSubmit = useCallback(
      (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (disabled) return;
        const current = innerRef.current?.value ?? "";
        onSubmit?.(current);
      },
      [onSubmit, disabled],
    );

    const classes = ["searchbar", className].filter(Boolean).join(" ");

    return (
      <form
        role="search"
        className={classes}
        onSubmit={handleFormSubmit}
        aria-disabled={disabled || undefined}
      >
        <input
          {...rest}
          ref={innerRef}
          id={inputId}
          type="search"
          className="searchbar__input"
          placeholder={placeholder}
          value={value}
          defaultValue={defaultValue}
          disabled={disabled}
          onChange={handleChange}
        />
        <button
          type="submit"
          className="searchbar__button"
          aria-label={buttonAriaLabel}
          disabled={disabled}
        >
          <IconSearch size={24} aria-hidden />
        </button>
      </form>
    );
  },
);
