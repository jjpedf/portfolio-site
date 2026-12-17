/** A conveyor of the metrics this work is about. Decorative, CSS only. */
export default function Ticker({ items }: { items: string[] }) {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {items.map((item) => (
        <li key={item} className="flex items-center whitespace-nowrap px-6 font-mono text-[0.78rem] font-medium uppercase tracking-[0.14em] text-muted">
          <span aria-hidden className="mr-6 inline-block h-2.5 w-4 rounded-[3px] border border-blue/50 bg-blue-soft" />
          {item}
        </li>
      ))}
    </ul>
  )
  return (
    <div className="overflow-hidden border-y border-line bg-panel py-4 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
      <div className="animate-ticker flex w-max">
        {row(false)}
        {row(true)}
      </div>
    </div>
  )
}
