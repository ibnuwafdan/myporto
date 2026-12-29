export default function Footer() {
  return (
    <footer className="w-full border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)] py-8 mt-auto text-center text-xs sm:text-sm text-[var(--ink-muted)]">
      <div className="site-container">
        <p>© {new Date().getFullYear()} Muhammad Ibnu Wafdan™. All Rights Reserved.</p>
      </div>
    </footer>
  );
}
