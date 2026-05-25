interface MikiLogoProps {
  size?: number;
  sub?: boolean;
  onClick?: () => void;
}

export function MikiLogo({ size = 32, sub = true, onClick }: MikiLogoProps) {
  const handleClick = (e: React.MouseEvent) => {
    if (onClick) {
      e.preventDefault();
      onClick();
    }
  };
  return (
    <a className="logo-wrap" href="#top" onClick={handleClick} style={{ textAlign: "center" }}>
      <span className="logo-mark" style={{ fontSize: size }}>
        <span>M</span>
        <span style={{ fontStyle: "italic" }}>i</span>
        <span className="dot" style={{ width: size * 0.18, height: size * 0.18 }}></span>
        <span style={{ fontStyle: "italic" }}>K</span>
        <span>i</span>
      </span>
      {sub && <span className="logo-sub">Ballroom Atelier</span>}
    </a>
  );
}
