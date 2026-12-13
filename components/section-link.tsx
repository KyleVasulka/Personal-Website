import type { ComponentProps } from "react";

type SectionLinkProps = Omit<ComponentProps<"a">, "href"> & {
  section: "Home" | "Work" | "About" | "Contact";
};

// Native navigation replaces the initial fragment even on a deep-linked visit.
// The App Router can otherwise append the next one, e.g. /#work#about.
export function SectionLink({ section, ...props }: SectionLinkProps) {
  const target = section === "Home" ? "top" : section.toLowerCase();
  return <a {...props} href={`/#${target}`} />;
}
