import { Link } from "react-router-dom";
import logoImage from "@/src/assets/AF.png";

export default function Logo({ withLink = true }) {
  const content = (
    <img
      src={logoImage}
      alt="Maison Adham"
      className="h-14 w-auto object-contain sm:h-16"
    />
  );

  if (!withLink) {
    return content;
  }

  return <Link to="/">{content}</Link>;
}
