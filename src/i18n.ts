import { createI18n } from 'vue-i18n';

const messages = {
    en: {
        login: 'Login',
        email: 'Email Address',
        password: 'Password.vue',
        submit: 'Submit',
        forgotPassword: 'Forgot Password.vue?',
        invalidEmail: 'Invalid email address',
        invalidPassword: 'Password.vue must contain at least 6 characters, including symbols.',
    },
    fr: {
        login: 'Connexion',
        email: 'Adresse Email',
        password: 'Mot de Passe',
        submit: 'Soumettre',
        forgotPassword: 'Mot de passe oublié ?',
        invalidEmail: 'Adresse email invalide',
        invalidPassword: 'Le mot de passe doit contenir au moins 6 caractères, y compris des symboles.',
    },
};

export const i18n = createI18n({
    locale: 'en',
    fallbackLocale: 'fr',
    messages,
});
