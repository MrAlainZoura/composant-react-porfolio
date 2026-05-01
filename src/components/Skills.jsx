export default function Skills() {
  const skills = ["React", "Node.js", "Express", "MongoDB", "TailwindCSS"];

  return (
    <section className="p-10">
      <h2 className="text-3xl font-bold mb-4">Compétences</h2>
      <div className="flex flex-wrap gap-4">
        {skills.map((skill, i) => (
          <span
            key={i}
            className="rounded bg-blue-100 px-4 py-2 text-blue-700 font-semibold"
          >
            {skill}
          </span>
        ))}
      </div>
    </section>
  );
}