export default function Button({
  text,
  bgColor = "transparent",
  textColor,
  borderColor = "transparent",
  className = "",
}) {
  return (
    //m-2 px-10 py-4
    <button
      className={`text-sm rounded-3xl font-[Josefin-Sans] font-semibold tracking-widest uppercase transition-all duration-300 hover:px-12  cursor-pointer ${className}`}
      style={{
        border: `2px solid ${borderColor}`,
        backgroundColor: bgColor,
        color: textColor,
      }}
    >
      {text}
    </button>
  );
}
