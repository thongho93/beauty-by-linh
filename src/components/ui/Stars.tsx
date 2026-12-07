export default function Stars({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 90 16" className={className} aria-hidden="true">
      {[0, 18, 36, 54, 72].map((x) => (
        <path
          key={x}
          transform={`translate(${x})`}
          d="M8 1l2 4.6 5 .5-3.8 3.3 1.1 4.9L8 11.7l-4.3 2.6 1.1-4.9L1 6.1l5-.5z"
        />
      ))}
    </svg>
  );
}
