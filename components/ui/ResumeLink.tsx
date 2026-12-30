import { Download } from "lucide-react";
import { profile } from "@/data/profile";

export function ResumeLink({ className = "button quiet", label = "Download resume" }: { className?: string; label?: string }) {
  return (
    <a className={className} href={profile.resume} download="Shaili-Saini-Resume.pdf">
      <Download size={18} aria-hidden="true" />
      {label}
    </a>
  );
}
