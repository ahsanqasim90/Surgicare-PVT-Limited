export default function Brand({ dark = false }) {
  return (
    <div className={`brand brand-lockup ${dark ? 'brand-dark' : ''}`}>
      <img
        className="brand-logo-lockup"
        src="/images/brand/surgicare-letterhead-logo.png"
        alt="Surgicare — Empowering Healthcare Through Quality"
      />
    </div>
  );
}
