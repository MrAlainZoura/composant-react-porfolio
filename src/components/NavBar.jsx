export default function Hero() {
  return (
    <section className="bg-gray-100 py-20 text-center">
      <h1 className="text-4xl font-bold">Salut, je suis John Doe</h1>
      <p className="mt-4 text-lg text-gray-600">
        Développeur Fullstack avec 2 ans d'expérience
      </p>
      <a
        href="/projects"
        className="mt-6 inline-block rounded bg-blue-600 px-6 py-2 text-white hover:bg-blue-700"
      >
        Voir mes projets
      </a>
    </section>
  );
}
