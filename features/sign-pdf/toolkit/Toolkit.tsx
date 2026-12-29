import { icons } from "./icons";
import { popularTools, toolColumns, type ToolLink } from "./tools";

function Tool({
  label,
  href,
  icon,
  color,
  popular = false,
}: ToolLink & { popular?: boolean }) {
  return (
    <a
      href={href}
      className={
        popular
          ? "group border-hairline text-foreground bg-surface rounded-xl flex w-full items-center gap-3 border px-4.5 py-4 text-left no-underline transition-all duration-200 ease-in-out hover:border-hairline-strong hover:bg-surface-quiet motion-reduce:transition-none"
          : "group text-foreground -mx-2 flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-left no-underline transition-colors duration-150 hover:bg-surface-quiet motion-reduce:transition-none"
      }
    >
      <div
        className={
          (popular
            ? "flex shrink-0 items-center justify-center [&>svg]:size-5.5"
            : "flex shrink-0 items-center justify-center [&>svg]:size-5") +
          " " +
          color
        }
      >
        {icons[icon]}
      </div>
      <span
        className={
          popular
            ? "text-smd leading-tight font-medium"
            : "text-smd leading-snug"
        }
      >
        {label}
      </span>
    </a>
  );
}
export function Toolkit() {
  return (
    <div className="cv-auto">
      <section className="py-16 lg:py-24">
        <div className="mx-auto w-full max-w-[clamp(1148px,83.333%_-_57.33px,1223px)] px-4 sm:px-6">
          <h2 className="text-foreground text-h2-sm md:text-4xl lg:text-h2 mx-auto text-center leading-[1.15] font-medium tracking-tight pb-3">
            Try Our Complete Toolkit
          </h2>
          <p className="text-muted mx-auto text-center text-base max-w-[640px] pb-12">
            Find the right tool for any job.
          </p>
          <p className="eyebrow-label mb-3.5">Most popular</p>
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {popularTools.map((tool) => (
              <Tool key={tool.href} {...tool} popular />
            ))}
          </div>
          <div className="mt-13 grid grid-cols-2 gap-x-8 gap-y-11 lg:grid-cols-4">
            {toolColumns.map((column) => (
              <div className="flex flex-col gap-9" key={column[0].heading}>
                {column.map(({ heading, tools }) => (
                  <div key={heading}>
                    <p className="eyebrow-label mb-2.5">{heading}</p>
                    <div className="flex flex-col">
                      {tools.map((tool) => (
                        <Tool key={tool.href} {...tool} />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
