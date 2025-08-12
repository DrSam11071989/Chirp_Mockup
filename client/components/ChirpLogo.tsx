import { cn } from "@/lib/utils";

interface ChirpLogoProps {
  variant?: "full" | "compact" | "icon";
  className?: string;
}

const CHIRP_LOGO_URL = "https://cdn.builder.io/api/v1/image/assets%2F9809ce3db71b46988f3b13c6c2f8b323%2F5bdfc3d04a2943b7b110d934274f499d?format=webp&width=800";

export default function ChirpLogo({ variant = "full", className }: ChirpLogoProps): JSX.Element {
  const getImageDimensions = () => {
    switch (variant) {
      case "icon":
        return { width: "auto", height: "32px" };
      case "compact":
        return { width: "auto", height: "40px" };
      case "full":
      default:
        return { width: "auto", height: "48px" };
    }
  };

  const dimensions = getImageDimensions();

  return (
    <div className={cn("chirp-logo-container inline-block", className)}>
      <img
        src={CHIRP_LOGO_URL}
        alt="Chirp - Elite Club Platform"
        className={cn(
          "chirp-logo object-contain",
          variant === "icon" ? "h-8" : variant === "compact" ? "h-10" : "h-12"
        )}
        style={{
          width: dimensions.width,
          height: dimensions.height,
          maxWidth: "none"
        }}
        role="img"
        aria-label="Chirp Logo"
        data-testid="chirp-logo"
      />
    </div>
  );
}

// Export the logo URL for use in other components
export { CHIRP_LOGO_URL };
