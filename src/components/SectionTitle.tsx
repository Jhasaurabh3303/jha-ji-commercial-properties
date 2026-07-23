type SectionTitleProps = {
  title: string;
  subtitle?: string;
};

export default function SectionTitle({
  title,
  subtitle,
}: SectionTitleProps) {
  return (
    <div
      style={{
        textAlign: "center",
        marginBottom: "50px",
      }}
    >
      <h2
        style={{
          color: "#d4af37",
          fontSize: "42px",
          fontWeight: 700,
          marginBottom: "12px",
        }}
      >
        {title}
      </h2>

      {subtitle && (
        <p
          style={{
            color: "#bfbfbf",
            fontSize: "18px",
          }}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}