import { Coffee } from "lucide-react";

export default function SupportSection() {
  return (
    <>
      <h2>Support my work</h2>
      <div data-reveal className="self-center">
        <a href="https://buymeacoffee.com/ApexYash11" target="_blank" rel="noopener noreferrer"
          className="hero-link w-fit gap-2 text-primary">
          <Coffee size={18} aria-hidden /> Buy me a coffee
        </a>
      </div>
    </>
  );
}
