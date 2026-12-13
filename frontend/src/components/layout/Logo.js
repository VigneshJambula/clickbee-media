// Transparent cut of the supplied logo (black plate and corner watermark removed).
export const Logo = ({ className = "", testId = "logo" }) => (
  <img src="/brand/clickbee-logo.png" alt="ClickBee Media" data-testid={testId} width="1732" height="554" className={`block h-auto ${className}`} />
);
