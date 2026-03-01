interface LegalContentProps {
  title: string;
  lastUpdated: string;
  children: React.ReactNode;
}

export default function LegalContent({ title, lastUpdated, children }: LegalContentProps) {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-solvex-dark mb-4">{title}</h1>
        <p className="text-solvex-blue/70">
          Última actualización: {lastUpdated}
        </p>
      </div>

      <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
        <div className="prose prose-lg max-w-none">
          {children}
        </div>
      </div>

      <div className="mt-8 p-6 bg-slate-50 rounded-2xl">
        <h3 className="text-lg font-semibold text-solvex-dark mb-2">¿Tienes preguntas?</h3>
        <p className="text-solvex-blue/70">
          Si tienes alguna duda sobre nuestros términos legales, contáctanos a través de:
        </p>
        <div className="mt-4 flex flex-wrap gap-4">
          <a
            href="mailto:info@solvexamerica.com"
            className="inline-flex items-center text-solvex-cyan hover:text-solvex-sky"
          >
            ✉️ info@solvexamerica.com
          </a>
          <a
            href="https://wa.me/19783878325"
            className="inline-flex items-center text-solvex-green hover:text-solvex-teal"
          >
            💬 +1 (978) 387-8325
          </a>
        </div>
      </div>
    </div>
  );
}