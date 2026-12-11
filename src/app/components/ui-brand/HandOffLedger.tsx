const items = ["Inbox and calendar", "Customer replies", "CRM clean-up", "Invoice follow-ups"];

/* The hero's one animated moment: everyday tasks struck off in gold, one after another.
   On phones each strike follows the scroll instead, since the card starts below the fold.
   With reduced motion the lines are simply already drawn (see theme.css). */
export function HandOffLedger({ className = "" }: { className?: string }) {
  return (
    <div className={`rounded-lg bg-cloud px-6 py-5 text-charcoal shadow-[0_24px_48px_-20px_rgba(23,27,24,0.55)] ${className}`}>
      <p className="text-[1.15rem]" style={{ fontFamily: "var(--font-display)", fontWeight: 600 }}>
        Off your plate
      </p>
      <ul className="mt-3 divide-y divide-charcoal/12 text-[1rem]">
        {items.map((item, i) => (
          <li key={item} className="py-2.5">
            <span className="ledger-strike" style={{ animationDelay: `${0.7 + i * 0.45}s` }}>
              {item}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
