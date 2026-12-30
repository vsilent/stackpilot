export default function Logo({ size = 32 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <rect width="64" height="64" rx="16" fill="#1d2bd8" />
      <path d="M8 22c0-4 10.7-8 24-8s24 4 24 8l-6 13H14z" fill="#fff" />
      <path d="M14 35h36v4H14z" fill="#0b1180" />
      <path d="M15 39h34c0 5-7.6 9-17 9s-17-4-17-9z" fill="#0b1180" />
      <path d="M18 42c3.5 2.4 8.4 3.6 14 3.6s10.5-1.2 14-3.6" stroke="#4f5bff" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      <path d="M32 21.5c-2 0-3.2 1.4-3.2 3.2S30 28 32 28s3.2-1.5 3.2-3.3-1.2-3.2-3.2-3.2z" fill="#1d2bd8" />
      <path d="M28.6 25.2c-3.4-.3-6.8-1.4-10.6-3.5 2.7 3.4 6.4 5.3 10.6 5.6zM35.4 25.2c3.4-.3 6.8-1.4 10.6-3.5-2.7 3.4-6.4 5.3-10.6 5.6z" fill="#1d2bd8" />
    </svg>
  );
}
