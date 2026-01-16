import React from 'react';

const AboutPage = () => {
  return (
    <div className="min-h-screen bg-white pt-16">
      <div className="max-w-4xl mx-auto px-4 py-16">
        <h1 className="text-4xl font-bold tracking-wider text-center mb-12">
          NOTRE HISTOIRE
        </h1>

        <div className="space-y-12">
          <section>
            <h2 className="text-2xl font-bold tracking-wider mb-4">L'HÉRITAGE</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Fondée en 1919, Balenciaga est reconnue comme l'une des plus importantes maisons de couture du XXe siècle. 
              Son fondateur, Cristóbal Balenciaga, a révolutionné la mode avec ses créations avant-gardistes et son approche 
              sculpturale unique.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Aujourd'hui, la maison continue de repousser les limites de la créativité tout en honorant son riche patrimoine, 
              créant des pièces qui définissent l'esthétique contemporaine.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold tracking-wider mb-4">INNOVATION & SAVOIR-FAIRE</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Chaque création Balenciaga est le résultat d'un savoir-faire exceptionnel transmis de génération en génération. 
              Nos ateliers combinent techniques traditionnelles et innovations contemporaines pour créer des pièces 
              d'exception qui transcendent les tendances.
            </p>
            <p className="text-gray-700 leading-relaxed">
              De la conception à la réalisation, chaque étape est minutieusement orchestrée par nos artisans pour garantir 
              la qualité et l'originalité qui caractérisent la maison Balenciaga.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold tracking-wider mb-4">ENGAGEMENT DURABLE</h2>
            <p className="text-gray-700 leading-relaxed">
              Balenciaga s'engage à créer un impact positif sur l'environnement et la société. Nous travaillons 
              continuellement à améliorer nos pratiques durables, de la sélection des matériaux à la production, 
              en passant par la distribution de nos créations.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
