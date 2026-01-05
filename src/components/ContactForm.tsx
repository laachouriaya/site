import { useState, FormEvent } from 'react';
import { createClient } from '@supabase/supabase-js';
import { Mail, Phone, User, Building2, Globe, CheckCircle2 } from 'lucide-react';

const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
);

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  companyName: string;
  companyWebsite: string;
}

interface FormErrors {
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  companyName?: string;
  companyWebsite?: string;
}

export default function ContactForm() {
  const [formData, setFormData] = useState<FormData>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    companyName: '',
    companyWebsite: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePhone = (phone: string): boolean => {
    const phoneRegex = /^(?:(?:\+|00)33|0)\s*[1-9](?:[\s.-]*\d{2}){4}$/;
    return phoneRegex.test(phone.replace(/\s/g, ''));
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName = 'Le prénom est requis';
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Le nom est requis';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'L\'email est requis';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Format d\'email invalide';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Le numéro de téléphone est requis';
    } else if (!validatePhone(formData.phone)) {
      newErrors.phone = 'Format de téléphone invalide';
    }

    if (!formData.companyName.trim()) {
      newErrors.companyName = 'Le nom de l\'entreprise est requis';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const { error } = await supabase.from('demo_requests').insert([
        {
          first_name: formData.firstName,
          last_name: formData.lastName,
          email: formData.email,
          phone: formData.phone,
          company_name: formData.companyName,
          company_website: formData.companyWebsite,
        },
      ]);

      if (error) throw error;

      setIsSubmitted(true);
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        companyName: '',
        companyWebsite: '',
      });
    } catch (error) {
      console.error('Erreur lors de la soumission:', error);
      alert('Une erreur est survenue. Veuillez réessayer.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  if (isSubmitted) {
    return (
      <div className="relative bg-gradient-to-br from-blue-50 via-cyan-50 to-blue-100 rounded-3xl p-12 text-center border-2 border-blue-200 shadow-2xl overflow-hidden">
        <div className="absolute top-0 right-0 w-48 h-48 bg-blue-400/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-cyan-400/20 rounded-full blur-3xl"></div>

        <div className="relative flex justify-center mb-6">
          <div className="h-24 w-24 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center shadow-xl shadow-blue-500/40 animate-pulse">
            <CheckCircle2 className="h-14 w-14 text-white" />
          </div>
        </div>
        <h3 className="text-4xl font-extrabold bg-gradient-to-r from-blue-600 to-cyan-600 text-transparent bg-clip-text mb-4">
          Merci !
        </h3>
        <p className="text-xl text-gray-700 mb-8 max-w-lg mx-auto">
          Nous avons bien reçu votre demande. Nous vous recontacterons sous 24H.
        </p>
        <button
          onClick={() => setIsSubmitted(false)}
          className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-10 py-4 rounded-xl hover:from-blue-700 hover:to-cyan-700 transition-all font-bold shadow-lg hover:shadow-xl transform hover:scale-105 hover:-translate-y-1 duration-300"
        >
          Soumettre une nouvelle demande
        </button>
      </div>
    );
  }

  return (
    <div className="relative bg-gradient-to-br from-blue-50 via-white to-cyan-50 rounded-3xl shadow-2xl p-8 md:p-12 border-2 border-blue-100 overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-blue-400/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-cyan-400/10 rounded-full blur-3xl"></div>

      <div className="relative mb-10 text-center">
        <div className="inline-block bg-gradient-to-r from-blue-600 to-cyan-600 text-transparent bg-clip-text mb-4">
          <h3 className="text-3xl md:text-4xl font-extrabold">Demander une démonstration</h3>
        </div>
        <p className="text-lg text-gray-700 leading-relaxed max-w-2xl mx-auto">
          Laissez-nous vos informations et nous vous recontacterons dans les prochaines 24 heures
          pour organiser votre démonstration personnalisée.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="relative space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="firstName" className="block text-sm font-bold text-blue-900 mb-2">
              Prénom *
            </label>
            <div className="relative group">
              <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-blue-400 group-hover:text-blue-600 transition-colors" />
              <input
                type="text"
                id="firstName"
                value={formData.firstName}
                onChange={(e) => handleChange('firstName', e.target.value)}
                className={`w-full pl-10 pr-4 py-3.5 border-2 ${
                  errors.firstName ? 'border-red-500 bg-red-50' : 'border-blue-200 bg-white'
                } rounded-xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 hover:border-blue-300 transition-all shadow-sm hover:shadow-md`}
                placeholder="Jean"
              />
            </div>
            {errors.firstName && (
              <p className="mt-1 text-sm text-red-600">{errors.firstName}</p>
            )}
          </div>

          <div>
            <label htmlFor="lastName" className="block text-sm font-bold text-blue-900 mb-2">
              Nom *
            </label>
            <div className="relative group">
              <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-blue-400 group-hover:text-blue-600 transition-colors" />
              <input
                type="text"
                id="lastName"
                value={formData.lastName}
                onChange={(e) => handleChange('lastName', e.target.value)}
                className={`w-full pl-10 pr-4 py-3.5 border-2 ${
                  errors.lastName ? 'border-red-500 bg-red-50' : 'border-blue-200 bg-white'
                } rounded-xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 hover:border-blue-300 transition-all shadow-sm hover:shadow-md`}
                placeholder="Dupont"
              />
            </div>
            {errors.lastName && (
              <p className="mt-1 text-sm text-red-600">{errors.lastName}</p>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-bold text-blue-900 mb-2">
            Adresse email *
          </label>
          <div className="relative group">
            <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-blue-400 group-hover:text-blue-600 transition-colors" />
            <input
              type="email"
              id="email"
              value={formData.email}
              onChange={(e) => handleChange('email', e.target.value)}
              className={`w-full pl-10 pr-4 py-3.5 border-2 ${
                errors.email ? 'border-red-500 bg-red-50' : 'border-blue-200 bg-white'
              } rounded-xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 hover:border-blue-300 transition-all shadow-sm hover:shadow-md`}
              placeholder="jean.dupont@entreprise.fr"
            />
          </div>
          {errors.email && (
            <p className="mt-1 text-sm text-red-600">{errors.email}</p>
          )}
        </div>

        <div>
          <label htmlFor="phone" className="block text-sm font-bold text-blue-900 mb-2">
            Numéro de téléphone *
          </label>
          <div className="relative group">
            <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-blue-400 group-hover:text-blue-600 transition-colors" />
            <input
              type="tel"
              id="phone"
              value={formData.phone}
              onChange={(e) => handleChange('phone', e.target.value)}
              className={`w-full pl-10 pr-4 py-3.5 border-2 ${
                errors.phone ? 'border-red-500 bg-red-50' : 'border-blue-200 bg-white'
              } rounded-xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 hover:border-blue-300 transition-all shadow-sm hover:shadow-md`}
              placeholder="06 12 34 56 78"
            />
          </div>
          {errors.phone && (
            <p className="mt-1 text-sm text-red-600">{errors.phone}</p>
          )}
        </div>

        <div>
          <label htmlFor="companyName" className="block text-sm font-bold text-blue-900 mb-2">
            Nom de l'entreprise *
          </label>
          <div className="relative group">
            <Building2 className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-blue-400 group-hover:text-blue-600 transition-colors" />
            <input
              type="text"
              id="companyName"
              value={formData.companyName}
              onChange={(e) => handleChange('companyName', e.target.value)}
              className={`w-full pl-10 pr-4 py-3.5 border-2 ${
                errors.companyName ? 'border-red-500 bg-red-50' : 'border-blue-200 bg-white'
              } rounded-xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 hover:border-blue-300 transition-all shadow-sm hover:shadow-md`}
              placeholder="Mon Entreprise SAS"
            />
          </div>
          {errors.companyName && (
            <p className="mt-1 text-sm text-red-600">{errors.companyName}</p>
          )}
        </div>

        <div>
          <label htmlFor="companyWebsite" className="block text-sm font-bold text-blue-900 mb-2">
            Site internet de l'entreprise
          </label>
          <div className="relative group">
            <Globe className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-blue-400 group-hover:text-blue-600 transition-colors" />
            <input
              type="url"
              id="companyWebsite"
              value={formData.companyWebsite}
              onChange={(e) => handleChange('companyWebsite', e.target.value)}
              className={`w-full pl-10 pr-4 py-3.5 border-2 ${
                errors.companyWebsite ? 'border-red-500 bg-red-50' : 'border-blue-200 bg-white'
              } rounded-xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 hover:border-blue-300 transition-all shadow-sm hover:shadow-md`}
              placeholder="https://www.mon-entreprise.fr"
            />
          </div>
          {errors.companyWebsite && (
            <p className="mt-1 text-sm text-red-600">{errors.companyWebsite}</p>
          )}
        </div>

        <div className="pt-4">
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-gradient-to-r from-blue-600 via-blue-700 to-cyan-600 text-white py-5 rounded-2xl hover:from-blue-700 hover:via-blue-800 hover:to-cyan-700 transition-all duration-300 font-bold text-lg shadow-xl shadow-blue-500/30 hover:shadow-2xl hover:shadow-blue-600/40 transform hover:scale-[1.02] hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-lg active:scale-[0.98] relative overflow-hidden group"
          >
            <span className="relative z-10 flex items-center justify-center gap-2">
              {isSubmitting ? 'Envoi en cours...' : 'Envoyer ma demande'}
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-500 opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
          </button>
        </div>
      </form>
    </div>
  );
}
