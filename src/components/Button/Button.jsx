import "./Button.scss";

export const Button = ({
  children,
  color,
  size,
  borderRadius,
  className,
  ...btnAttr
}) => {
  return (
    <button
      className={`button button_${color} button_size_${size} button_radius_${borderRadius} ${className}`}
      {...btnAttr}
    >
      {children}
    </button>
  );
};
