import { useId } from "react";
type Props = {
  title: string;
  children: React.ReactNode;
  expanded: boolean;
  onToggle: () => void;
  feature?: boolean;
};
export function Disclosure({
  title,
  children,
  expanded,
  onToggle,
  feature,
}: Props) {
  const id = useId();
  const state = expanded || undefined;
  return (
    <div
      data-hide-separator="true"
      data-slot="accordion-item"
      data-expanded={state}
      className={
        "accordion__item border-b border-hairline border-solid" +
        (feature ? " scroll-mt-20 last:border-b-0" : "")
      }
    >
      <h3 className="accordion__heading" data-slot="accordion-heading">
        <button
          type="button"
          id={id}
          data-slot="accordion-trigger"
          className="accordion__trigger gap-4 px-0 py-5 hover:bg-transparent"
          aria-expanded={expanded}
          aria-controls={id + "-body"}
          onClick={onToggle}
        >
          <span className="flex-1 text-ink text-base font-medium tracking-tight">
            {title}
          </span>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className="accordion__indicator group rotate-0 text-ink"
            data-expanded={state}
            data-slot="accordion-indicator"
          >
            <path d="M5 12h14" />
            <path
              className="origin-center transition-transform duration-200 ease-out [transform-box:fill-box] group-data-[expanded=true]:scale-y-0 motion-reduce:transition-none"
              d="M12 5v14"
            />
          </svg>
        </button>
      </h3>
      <div
        id={id + "-body"}
        role="group"
        aria-labelledby={id}
        aria-hidden={!expanded}
        data-expanded={state}
        inert={!expanded}
        className="accordion__panel"
        data-slot="accordion-panel"
      >
        <div className="accordion__body" data-slot="accordion-body">
          <div className="accordion__body-inner px-0 pt-0 pb-6 text-smd! leading-6 text-muted">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
