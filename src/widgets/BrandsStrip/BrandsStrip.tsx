import { BRANDS } from "@shared/config/data";

export function BrandsStrip() {
  return (
    <div className="brands">
      {BRANDS.map((b, i) => (
        <span key={i} className="brand-name">
          {b.italic ? <em>{b.name}</em> : b.name}
        </span>
      ))}
    </div>
  );
}
