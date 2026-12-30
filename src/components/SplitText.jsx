const SplitText = ({ text, as: Tag = "span", className = "", charClassName = "" }) => (
  <Tag className={className} aria-label={text}>
    {[...text].map((char, index) => (
      <span
        key={`${char}-${index}`}
        aria-hidden="true"
        className={`split-char inline-block whitespace-pre ${charClassName}`}
      >
        {char === " " ? "\u00A0" : char}
      </span>
    ))}
  </Tag>
);

export default SplitText;
