export const Picture = ({ sources, imgAttr }) => {
  return (
    <picture>
      {sources &&
        sources.map((s, index) => <source key={`source-${index}`} {...s} />)}
      {imgAttr && <img {...imgAttr} alt={imgAttr?.alt || "Картинка"} />}
    </picture>
  );
};
