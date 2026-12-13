import { Footer } from "@/components/footer";
import "./projects.css";

export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <main className="wrap projects">{children}</main>
      <Footer />
    </>
  );
}
