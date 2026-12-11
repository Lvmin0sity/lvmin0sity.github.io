export function Star({ size = 24, className }: { size?: number; className?: string }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 32 32" fill="none" className={className}>
      <path d="M16 0.8c.8 10.4 1.8 12.3 14.8 15.2C18.6 17.8 17 20.3 16 31.2 14.7 20.6 13.5 18.1 1.2 16 13.1 13.9 14.8 11.3 16 .8Z" fill="currentColor" />
      <path d="m6.5 6.5 6.4 4.4-2 2Zm19 19-6.4-4.4 2-2Zm0-19-4.4 6.4-2-2Zm-19 19 4.4-6.4 2 2Z" fill="currentColor" opacity=".72" />
    </svg>
  );
}
