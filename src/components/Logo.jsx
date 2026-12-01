export default function Logo({ className = '', onClick }) {
  return (
    <a
      className={`logo ${className}`.trim()}
      href="#top"
      aria-label="VANTA — back to top"
      onClick={onClick}
    >
      <svg className="logo__mark" viewBox="0 0 32 30" fill="none" aria-hidden="true" focusable="false">
        <path d="M2 3h7.4l6.6 16.2L22.6 3H30L19.4 27h-6.8L2 3Z" fill="currentColor" />
      </svg>
      <span className="logo__word">VANTA</span>
    </a>
  );
}
