export default function MovieMeterLogo({
  className = "h-5 w-auto",
  variant = "light",
}) {
  return (
    <img
      src={`/api/logo?variant=${variant}`}
      alt="Logo MOVIEMETER"
      className={`object-contain select-none ${className}`}
    />
  );
}
