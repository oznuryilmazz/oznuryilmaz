interface MarqueeProps {
  items: string[];
  reverse?: boolean;
  speed?: number;
  className?: string;
  separator?: React.ReactNode;
}

/** Infinite CSS marquee. Content is duplicated so the loop is seamless. */
const Marquee = ({ items, reverse, speed = 40, className = "", separator = "✦" }: MarqueeProps) => {
  const group = (hidden: boolean) => (
    <div className="marquee-group" aria-hidden={hidden || undefined}>
      {items.map((item, i) => (
        <span className="marquee-item" key={i}>
          {item}
          <span className="marquee-separator">{separator}</span>
        </span>
      ))}
    </div>
  );

  return (
    <div
      className={`marquee ${reverse ? "is-reverse" : ""} ${className}`}
      style={{ "--marquee-duration": `${speed}s` } as React.CSSProperties}
    >
      {group(false)}
      {group(true)}
    </div>
  );
};

export default Marquee;
