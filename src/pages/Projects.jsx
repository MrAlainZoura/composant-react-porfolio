import ProjectCard from "../components/ProjectCard";

export default function Projects() {
  const projects = [
    {
      title: "Dashboard Analytics",
      description: "Application de visualisation de données en temps réel.",
      tech: "React, Node.js, MongoDB",
      link: "#"
    },
    {
      title: "E-commerce API",
      description: "API REST pour gérer produits et commandes.",
      tech: "Express, MongoDB",
      link: "#"
    }
  ];

  return (
    <section className="grid gap-6 p-10 md:grid-cols-2">
      {projects.map((p, i) => (
        <ProjectCard key={i} {...p} />
      ))}
    </section>
  );
}
