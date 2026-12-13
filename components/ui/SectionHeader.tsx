import Reveal from "@/components/ui/Reveal";

interface SectionHeaderProps {
  tag: string;
  title: string;
  lead?: string;
  align?: "center" | "left";
}

export default function SectionHeader({ tag, title, lead, align = "center" }: SectionHeaderProps) {
  return (
    <Reveal className={`section-header section-header--${align}`}>
      <span className="section-tag">{tag}</span>
      <h2 className="section-title">{title}</h2>
      {lead ? <p className="section-lead">{lead}</p> : null}
    </Reveal>
  );
}
