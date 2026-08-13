import { useId, type InputHTMLAttributes, type TextareaHTMLAttributes } from "react";
import { cn } from "../../lib/utils";

interface FloatingInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

export function FloatingInput({ label, className, id, ...props }: FloatingInputProps) {
  const autoId = useId();
  const inputId = id ?? autoId;

  return (
    <div className="relative">
      <input
        id={inputId}
        placeholder=" "
        className={cn(
          "peer w-full border border-border bg-espresso/50 px-4 pb-2 pt-6 text-cream transition-all duration-300 input-glow min-h-[52px]",
          className,
        )}
        {...props}
      />
      <label
        htmlFor={inputId}
        className="pointer-events-none absolute left-4 top-4 text-sm text-muted transition-all duration-300 peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-focus:top-2 peer-focus:text-xs peer-focus:text-gold peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-xs"
      >
        {label}
      </label>
    </div>
  );
}

interface FloatingTextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
}

export function FloatingTextarea({
  label,
  className,
  id,
  ...props
}: FloatingTextareaProps) {
  const autoId = useId();
  const inputId = id ?? autoId;

  return (
    <div className="relative">
      <textarea
        id={inputId}
        placeholder=" "
        rows={4}
        className={cn(
          "peer w-full resize-none border border-border bg-espresso/50 px-4 pb-2 pt-6 text-cream transition-all duration-300 input-glow min-h-[120px]",
          className,
        )}
        {...props}
      />
      <label
        htmlFor={inputId}
        className="pointer-events-none absolute left-4 top-4 text-sm text-muted transition-all duration-300 peer-placeholder-shown:top-4 peer-focus:top-2 peer-focus:text-xs peer-focus:text-gold peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-xs"
      >
        {label}
      </label>
    </div>
  );
}
