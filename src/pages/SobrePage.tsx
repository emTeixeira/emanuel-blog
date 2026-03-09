const SobrePage = () => (
  <div className="mx-auto max-w-reading px-6 py-12 md:py-16 animate-fade-in">
    <h1 className="font-display text-3xl font-bold mb-8">Sobre</h1>

    <div className="flex flex-col md:flex-row gap-8 items-start">
      {/* Foto */}
      <img
        src="/Emanuel.png"
        alt="Emanuel Teixeira"
        className="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover flex-shrink-0"
      />

      <div className="space-y-4">
        <p className="leading-relaxed">
          Escrevo porque algumas ideias não querem permanecer apenas na minha cabeça. Este blog é um espaço para registrar e compartilhar pensamentos, poemas e reflexões.
        </p>
        <p className="leading-relaxed">
          O meu nome é Emanuel Teixeira. As palavras, para mim, têm o poder de criar pontes entre pessoas, de transformar o meu silêncio em sentido e de dar forma ao que sinto mas não consigo dizer.
        </p>
        <p className="leading-relaxed text-muted-foreground">
          Se alguma palavra escrita aqui tocar o coração de alguém, então este espaço já cumpriu o seu propósito.
        </p>
      </div>
    </div>
  </div>
);

export default SobrePage;
