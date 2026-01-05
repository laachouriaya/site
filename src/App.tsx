import {
  Bot,
  Clock,
  Users,
  TrendingUp,
  MessageSquare,
  Brain,
  Zap,
  ShoppingBag,
  Building2,
  Stethoscope,
  Hotel,
  CheckCircle2,
  ChevronDown
} from 'lucide-react';
import { useState } from 'react';
import ContactForm from './components/ContactForm';

function App() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const scrollToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-sm z-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Bot className="h-8 w-8 text-blue-600" />
              <span className="text-xl font-bold text-gray-900">L'Atelier Intelligent</span>
            </div>
            <div className="hidden md:flex space-x-8">
              <a href="#avantages" className="text-gray-600 hover:text-blue-600 transition-colors">Avantages</a>
              <a href="#fonctionnalites" className="text-gray-600 hover:text-blue-600 transition-colors">Fonctionnalités</a>
              <a href="#secteurs" className="text-gray-600 hover:text-blue-600 transition-colors">Secteurs</a>
              <a href="#tarifs" className="text-gray-600 hover:text-blue-600 transition-colors">Tarifs</a>
              <a href="#faq" className="text-gray-600 hover:text-blue-600 transition-colors">FAQ</a>
            </div>
            <button
              onClick={scrollToContact}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              Demander une démo
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-100 via-blue-50 to-cyan-100">
        <div className="max-w-4xl mx-auto">
          <div className="text-center">
            <div className="inline-block mb-4 px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
              Intelligence Artificielle de nouvelle génération
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Boostez votre business
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Offrez une expérience client exceptionnelle 24/7. Nos réceptionnistes IA comprennent,
              répondent et orientent vos clients avec une précision humaine.
            </p>
            <div>
              <button
                onClick={scrollToContact}
                className="bg-blue-600 text-white px-8 py-4 rounded-lg hover:bg-blue-700 transition-all transform hover:scale-105 font-semibold text-lg shadow-lg"
              >
                Demander une démo
              </button>
            </div>
            <div className="mt-12 flex items-center justify-center space-x-8">
              <div>
                <div className="text-3xl font-bold text-gray-900">100%</div>
                <div className="text-gray-600">Satisfaction client</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-gray-900">24/7</div>
                <div className="text-gray-600">Disponibilité</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Value Proposition Section */}
      <section id="avantages" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Pourquoi choisir nos réceptionnistes IA ?</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Transformez votre accueil client avec une technologie de pointe qui ne dort jamais
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-2xl border border-blue-100 hover:shadow-xl transition-shadow">
              <div className="h-14 w-14 bg-blue-600 rounded-xl flex items-center justify-center mb-6">
                <Clock className="h-7 w-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Disponibilité 24/7</h3>
              <p className="text-gray-600">
                Vos clients obtiennent des réponses instantanées à toute heure, tous les jours de l'année.
              </p>
            </div>
            <div className="bg-gradient-to-br from-cyan-50 to-white p-8 rounded-2xl border border-cyan-100 hover:shadow-xl transition-shadow">
              <div className="h-14 w-14 bg-cyan-600 rounded-xl flex items-center justify-center mb-6">
                <Zap className="h-7 w-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Temps d'attente zéro</h3>
              <p className="text-gray-600">
                Éliminez les files d'attente et offrez une prise en charge immédiate de chaque demande.
              </p>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-2xl border border-blue-100 hover:shadow-xl transition-shadow">
              <div className="h-14 w-14 bg-blue-600 rounded-xl flex items-center justify-center mb-6">
                <Users className="h-7 w-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Accueil personnalisé</h3>
              <p className="text-gray-600">
                Chaque interaction est adaptée au profil et à l'historique de vos clients.
              </p>
            </div>
            <div className="bg-gradient-to-br from-cyan-50 to-white p-8 rounded-2xl border border-cyan-100 hover:shadow-xl transition-shadow">
              <div className="h-14 w-14 bg-cyan-600 rounded-xl flex items-center justify-center mb-6">
                <TrendingUp className="h-7 w-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Gain de productivité</h3>
              <p className="text-gray-600">
                Libérez vos équipes des tâches répétitives pour qu'elles se concentrent sur la valeur ajoutée.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="fonctionnalites" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-100 via-blue-50 to-cyan-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Fonctionnalités principales</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Une technologie avancée au service de votre excellence opérationnelle
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-lg transition-shadow">
              <MessageSquare className="h-10 w-10 text-blue-600 mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-3">Compréhension naturelle</h3>
              <p className="text-gray-600">
                Traitement avancé du langage naturel pour comprendre les intentions même complexes de vos clients.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-lg transition-shadow">
              <Zap className="h-10 w-10 text-blue-600 mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-3">Intégration CRM</h3>
              <p className="text-gray-600">
                Connexion fluide avec vos outils existants pour une synchronisation parfaite des données.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-lg transition-shadow">
              <Brain className="h-10 w-10 text-blue-600 mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-3">Apprentissage continu</h3>
              <p className="text-gray-600">
                L'IA s'améliore constamment en apprenant de chaque interaction pour des réponses toujours plus précises.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Use Cases / Sectors Section */}
      <section id="secteurs" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Secteurs d'activité</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Des solutions adaptées à chaque industrie
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-gradient-to-br from-blue-600 to-cyan-600 p-8 rounded-2xl text-white hover:scale-105 transition-transform">
              <Building2 className="h-12 w-12 mb-4" />
              <h3 className="text-2xl font-bold mb-3">PME & Startups</h3>
              <p className="text-blue-50">
                Offrez un service client professionnel dès le premier jour sans recruter une équipe complète.
              </p>
            </div>
            <div className="bg-gradient-to-br from-blue-600 to-cyan-600 p-8 rounded-2xl text-white hover:scale-105 transition-transform">
              <ShoppingBag className="h-12 w-12 mb-4" />
              <h3 className="text-2xl font-bold mb-3">E-commerce</h3>
              <p className="text-blue-50">
                Accompagnez vos clients dans leur parcours d'achat et réduisez les abandons de panier.
              </p>
            </div>
            <div className="bg-gradient-to-br from-blue-600 to-cyan-600 p-8 rounded-2xl text-white hover:scale-105 transition-transform">
              <Stethoscope className="h-12 w-12 mb-4" />
              <h3 className="text-2xl font-bold mb-3">Santé</h3>
              <p className="text-blue-50">
                Gérez les prises de rendez-vous et les demandes d'information médicale en toute sécurité.
              </p>
            </div>
            <div className="bg-gradient-to-br from-blue-600 to-cyan-600 p-8 rounded-2xl text-white hover:scale-105 transition-transform">
              <Hotel className="h-12 w-12 mb-4" />
              <h3 className="text-2xl font-bold mb-3">Hôtellerie</h3>
              <p className="text-blue-50">
                Améliorez l'expérience de vos clients avec un concierge virtuel disponible en permanence.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-100 via-blue-50 to-cyan-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Ils nous font confiance</h2>
            <p className="text-xl text-gray-600">
              Rejoignez des centaines d'entreprises qui ont transformé leur accueil client
            </p>
          </div>

          {/* Testimonials */}
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm">
              <div className="flex items-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="h-5 w-5 text-yellow-400 fill-current" viewBox="0 0 20 20">
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                  </svg>
                ))}
              </div>
              <p className="text-gray-700 mb-6 italic">
                "Une solution qui a révolutionné notre service client. Nos clients sont ravis de la réactivité et nous avons gagné un temps précieux."
              </p>
              <div className="flex items-center">
                <div className="h-12 w-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                  MC
                </div>
                <div className="ml-4">
                  <div className="font-semibold text-gray-900">Marie Dubois</div>
                </div>
              </div>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm">
              <div className="flex items-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="h-5 w-5 text-yellow-400 fill-current" viewBox="0 0 20 20">
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                  </svg>
                ))}
              </div>
              <p className="text-gray-700 mb-6 italic">
                "L'intégration a été simple et rapide. Le ROI est impressionnant, nous avons réduit nos coûts de support de 40%."
              </p>
              <div className="flex items-center">
                <div className="h-12 w-12 bg-cyan-600 rounded-full flex items-center justify-center text-white font-bold">
                  PL
                </div>
                <div className="ml-4">
                  <div className="font-semibold text-gray-900">Pierre Lefebvre</div>
                </div>
              </div>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm">
              <div className="flex items-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="h-5 w-5 text-yellow-400 fill-current" viewBox="0 0 20 20">
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                  </svg>
                ))}
              </div>
              <p className="text-gray-700 mb-6 italic">
                "Nos patients apprécient particulièrement la disponibilité 24/7 pour prendre rendez-vous. Un vrai plus pour notre clinique."
              </p>
              <div className="flex items-center">
                <div className="h-12 w-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                  SB
                </div>
                <div className="ml-4">
                  <div className="font-semibold text-gray-900">Sophie Bernard</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="tarifs" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Nos offres</h2>
            <p className="text-xl text-gray-600">
              Une solution complète pour votre accueil client
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto items-center">
            {/* Custom Plan - Featured */}
            <div className="relative md:order-2 order-1">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
                <span className="bg-gradient-to-r from-amber-400 to-orange-500 text-white px-6 py-2 rounded-full text-sm font-bold shadow-lg">
                  La plus populaire
                </span>
              </div>
              <div className="bg-gradient-to-br from-cyan-600 via-blue-700 to-blue-900 rounded-2xl p-10 text-white shadow-2xl border-4 border-amber-400 ring-4 ring-amber-200">
                <h3 className="text-3xl font-bold mb-2">Pro</h3>
                <p className="text-blue-100 mb-4">Pour des besoins avancés</p>
                <div className="mb-8">
                  <span className="text-5xl font-bold">800€</span>
                  <p className="text-blue-100 mt-2 text-lg">Maintenance : 400€ / mois</p>
                </div>
                <ul className="space-y-4 mb-8">
                  <li className="flex items-start">
                    <CheckCircle2 className="h-6 w-6 text-amber-300 mr-3 flex-shrink-0 mt-1" />
                    <span className="text-lg">Volume d'appels élevé</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="h-6 w-6 text-amber-300 mr-3 flex-shrink-0 mt-1" />
                    <span className="text-lg">Large base de clients actifs</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="h-6 w-6 text-amber-300 mr-3 flex-shrink-0 mt-1" />
                    <span className="text-lg">Accueil automatisé 24h/24 – 7j/7</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="h-6 w-6 text-amber-300 mr-3 flex-shrink-0 mt-1" />
                    <span className="text-lg">Prise de rendez-vous avancés</span>
                  </li>
                </ul>
                <button
                  onClick={scrollToContact}
                  className="w-full bg-gradient-to-r from-amber-400 to-orange-500 text-white py-4 rounded-lg hover:from-amber-500 hover:to-orange-600 transition-all font-bold text-lg shadow-xl transform hover:scale-105"
                >
                  Commencer maintenant
                </button>
              </div>
            </div>

            {/* Starter Plan */}
            <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl p-10 text-gray-800 shadow-lg border-2 border-gray-300 md:order-1 order-2">
              <h3 className="text-3xl font-bold mb-2">Starter</h3>
              <p className="text-gray-600 mb-4">Pour des besoins limités</p>
              <div className="mb-8">
                <span className="text-5xl font-bold">500€</span>
                <p className="text-gray-600 mt-2 text-lg">Maintenance : 300€ / mois</p>
              </div>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start">
                  <CheckCircle2 className="h-6 w-6 text-gray-600 mr-3 flex-shrink-0 mt-1" />
                  <span className="text-lg">Faible volume d'appels</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="h-6 w-6 text-gray-600 mr-3 flex-shrink-0 mt-1" />
                  <span className="text-lg">Petite base de clients actifs</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="h-6 w-6 text-gray-600 mr-3 flex-shrink-0 mt-1" />
                  <span className="text-lg">Accueil automatisé 24h/24 – 7j/7</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="h-6 w-6 text-gray-600 mr-3 flex-shrink-0 mt-1" />
                  <span className="text-lg">Prise de rendez-vous simple</span>
                </li>
              </ul>
              <button
                onClick={scrollToContact}
                className="w-full bg-gray-700 text-white py-4 rounded-lg hover:bg-gray-800 transition-colors font-semibold text-lg shadow-lg"
              >
                Commencer maintenant
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 via-cyan-50 to-blue-100">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent mb-4">Questions fréquentes</h2>
            <p className="text-xl text-blue-700">
              Tout ce que vous devez savoir sur nos réceptionnistes IA
            </p>
          </div>
          <div className="space-y-4">
            {[
              {
                question: "Comment l'IA comprend-elle les demandes complexes ?",
                answer: "Notre technologie utilise des modèles de traitement du langage naturel de dernière génération qui analysent le contexte, les intentions et les nuances de chaque demande. L'IA est entraînée sur des millions de conversations pour comprendre même les requêtes les plus complexes."
              },
              {
                question: "Mes données sont-elles sécurisées ?",
                answer: "Absolument. Nous appliquons les normes de sécurité les plus strictes (chiffrement end-to-end, conformité RGPD, hébergement sécurisé). Vos données ne sont jamais partagées avec des tiers et vous gardez le contrôle total sur leur utilisation."
              },
              {
                question: "Comment se passe l'intégration avec mes outils existants ?",
                answer: "L'intégration est simple et rapide. Nous proposons des connecteurs natifs pour les principaux CRM, plateformes e-commerce et outils de communication. Notre équipe vous accompagne dans le déploiement pour une mise en place sans friction."
              },
              {
                question: "Puis-je personnaliser les réponses de l'IA ?",
                answer: "Oui, totalement. Vous pouvez définir le ton, le vocabulaire, les informations spécifiques à votre entreprise et même créer des scripts personnalisés pour des situations particulières. L'IA s'adapte à votre image de marque."
              },
            ].map((faq, index) => (
              <div key={index} className="bg-white rounded-xl shadow-md overflow-hidden border-2 border-blue-200 hover:border-blue-400 transition-all">
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full px-8 py-6 text-left flex justify-between items-center hover:bg-blue-50 transition-colors"
                >
                  <span className="text-lg font-semibold text-blue-900">{faq.question}</span>
                  <ChevronDown
                    className={`h-6 w-6 text-blue-600 transition-transform ${
                      openFaq === index ? 'transform rotate-180' : ''
                    }`}
                  />
                </button>
                {openFaq === index && (
                  <div className="px-8 pb-6 bg-blue-50">
                    <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-600 to-cyan-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Prêt à transformer votre accueil client ?
          </h2>
          <p className="text-xl text-blue-100 mb-10">
            Rejoignez des centaines d'entreprises qui ont choisi l'excellence avec nos réceptionnistes IA
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={scrollToContact}
              className="border-2 border-white text-white px-8 py-4 rounded-lg hover:bg-white/10 transition-all font-semibold text-lg"
            >
              Planifier une démonstration
            </button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <ContactForm />
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 mb-12">
            <div className="text-center">
              <h4 className="text-white font-semibold mb-4">Produit</h4>
              <ul className="space-y-3">
                <li><a href="#fonctionnalites" className="hover:text-blue-500 transition-colors">Fonctionnalités</a></li>
                <li><a href="#tarifs" className="hover:text-blue-500 transition-colors">Tarifs</a></li>
                <li><a href="#faq" className="hover:text-blue-500 transition-colors">FAQ</a></li>
              </ul>
            </div>
            <div className="text-center">
              <h4 className="text-white font-semibold mb-4">Contact</h4>
              <ul className="space-y-3">
                <li>
                  <a href="mailto:latelierintelligent@gmail.com" className="hover:text-blue-500 transition-colors">
                    latelierintelligent@gmail.com
                  </a>
                </li>
                <li>
                  <a href="tel:0777704446" className="hover:text-blue-500 transition-colors">
                    07 77 70 44 46
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm mb-4 md:mb-0">
              © {new Date().getFullYear()} L'Atelier Intelligent. Tous droits réservés.
            </p>
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-gray-400 hover:text-blue-500 transition-colors">Mentions légales</a>
              <a href="#" className="text-gray-400 hover:text-blue-500 transition-colors">Politique de confidentialité</a>
              <a href="#" className="text-gray-400 hover:text-blue-500 transition-colors">CGV</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
