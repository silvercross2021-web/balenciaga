import React from 'react';

const ShippingPage = () => {
  return (
    <div className="min-h-screen bg-white pt-16">
      <div className="max-w-4xl mx-auto px-4 py-16">
        <h1 className="text-4xl font-bold tracking-wider text-center mb-12">
          LIVRAISON & RETOURS
        </h1>

        <div className="space-y-12">
          <section>
            <h2 className="text-2xl font-bold tracking-wider mb-6">LIVRAISON</h2>
            
            <h3 className="text-lg font-bold mb-3">Options de livraison</h3>
            <div className="space-y-4 mb-6">
              <div className="border-l-4 border-black pl-4">
                <h4 className="font-medium mb-1">Livraison Standard</h4>
                <p className="text-sm text-gray-600">3-5 jours ouvrables</p>
                <p className="text-sm text-gray-600">Gratuite pour les commandes supérieures à 200€</p>
                <p className="text-sm text-gray-600">15€ pour les commandes inférieures à 200€</p>
              </div>
              <div className="border-l-4 border-black pl-4">
                <h4 className="font-medium mb-1">Livraison Express</h4>
                <p className="text-sm text-gray-600">1-2 jours ouvrables</p>
                <p className="text-sm text-gray-600">25€</p>
              </div>
            </div>

            <h3 className="text-lg font-bold mb-3">Pays de livraison</h3>
            <p className="text-gray-700 mb-4">
              Nous livrons dans plus de 100 pays à travers le monde. Les frais et délais de livraison varient 
              selon la destination. Consultez les options disponibles lors de votre commande.
            </p>

            <h3 className="text-lg font-bold mb-3">Suivi de commande</h3>
            <p className="text-gray-700">
              Vous recevrez un email de confirmation avec un numéro de suivi dès l'expédition de votre commande. 
              Vous pouvez suivre votre colis en temps réel depuis votre compte.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold tracking-wider mb-6">RETOURS</h2>
            
            <h3 className="text-lg font-bold mb-3">Politique de retour</h3>
            <p className="text-gray-700 mb-4">
              Vous disposez de 30 jours à compter de la date de réception pour retourner un article. 
              Les articles doivent être retournés dans leur état d'origine, non portés, avec toutes les étiquettes attachées.
            </p>

            <h3 className="text-lg font-bold mb-3">Comment effectuer un retour ?</h3>
            <ol className="list-decimal list-inside space-y-2 text-gray-700 mb-4">
              <li>Connectez-vous à votre compte et accédez à vos commandes</li>
              <li>Sélectionnez l'article que vous souhaitez retourner</li>
              <li>Imprimez l'étiquette de retour fournie</li>
              <li>Emballez l'article dans son emballage d'origine</li>
              <li>Déposez le colis dans un point relais</li>
            </ol>

            <h3 className="text-lg font-bold mb-3">Remboursement</h3>
            <p className="text-gray-700">
              Une fois votre retour reçu et vérifié, nous procéderons au remboursement sous 5-7 jours ouvrables. 
              Le montant sera crédité sur votre moyen de paiement d'origine.
            </p>
          </section>

          <section className="bg-gray-50 p-6">
            <h3 className="text-lg font-bold mb-3">Besoin d'aide ?</h3>
            <p className="text-gray-700 mb-4">
              Notre service client est disponible pour répondre à toutes vos questions concernant 
              la livraison et les retours.
            </p>
            <a
              href="/contact"
              className="inline-block bg-black text-white px-6 py-3 text-sm font-medium tracking-wider hover:bg-gray-800 transition-colors"
            >
              NOUS CONTACTER
            </a>
          </section>
        </div>
      </div>
    </div>
  );
};

export default ShippingPage;
