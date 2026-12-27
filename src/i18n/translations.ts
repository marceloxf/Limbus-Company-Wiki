export type Language = 'pt' | 'en';
    
    const pt = {
      // Tabs
      tab_home: 'Início',
      tab_database: 'Catálogo',
      tab_builder: 'Equipa',
      tab_profile: 'Perfil',
      tab_settings: 'Definições',
    
      // Cabeçalho
      header_subtitle: 'GREAT LIMBUS LIBRARY',
      header_manager: 'GESTOR',
      header_coming_soon: 'Em desenvolvimento',
    
      // Home
      home_title: 'COMMAND DECK',
      home_welcome: 'Bem-vindo de volta, Gestor.',
      home_subtitle: 'Escolhe a próxima operação no menu abaixo.',
    
      // Settings
      settings_title: 'DEFINIÇÕES',
      settings_section_display: 'ECRÃ E IDIOMA',
      settings_language: 'Idioma',
      settings_dark_mode: 'Modo escuro',
      settings_font_size: 'Tamanho do texto',
      settings_font_small: 'Pequeno',
      settings_font_normal: 'Normal',
      settings_font_large: 'Grande',
      settings_section_notifications: 'NOTIFICAÇÕES',
      settings_notifications: 'Lembretes de manutenção',
      settings_section_account: 'CONTA',
      settings_go_login: 'Iniciar sessão / Criar conta',
    
      // Auth
      login_title: 'INICIAR SESSÃO',
      login_email: 'Email',
      login_password: 'Palavra-passe',
      login_submit: 'Entrar',
      login_create_account: 'Criar nova conta',
      login_google: 'Entrar com Google',
      login_forgot_password: 'Esqueceste a palavra-passe?',
      login_reset_sent: 'Se existir uma conta com este email, foi enviado um link de recuperação.',
      login_reset_email_required: 'Introduz primeiro o teu email para recuperar a palavra-passe.',
      login_email_placeholder: 'tu@exemplo.com',
      login_password_placeholder: 'A tua palavra-passe',
      register_title: 'CRIAR CONTA',
      register_name: 'Nome de Gestor',
      register_confirm_password: 'Confirmar palavra-passe',
      register_terms: 'Aceito os termos de utilização da app',
      register_submit: 'Registar conta',
      register_has_account: 'Já tens conta? Iniciar sessão',
    
      // Validação
      err_name_required: 'O nome é obrigatório',
      err_email_required: 'O email é obrigatório',
      err_email_invalid: 'Formato de email inválido',
      err_password_required: 'A palavra-passe é obrigatória',
      err_password_short: 'Mínimo de 6 caracteres',
      err_confirm_required: 'Confirma a palavra-passe',
      err_confirm_mismatch: 'As palavras-passe não coincidem',
      err_terms_required: 'Tens de aceitar os termos para continuar',
    };
    
    export type TranslationKey = keyof typeof pt;
    
    const en: Record<TranslationKey, string> = {
      // Tabs
      tab_home: 'Home',
      tab_database: 'Database',
      tab_builder: 'Builder',
      tab_profile: 'Profile',
      tab_settings: 'Settings',
    
      // Cabeçalho
      header_subtitle: 'GREAT LIMBUS LIBRARY',
      header_manager: 'MANAGER',
      header_coming_soon: 'Coming soon',
    
      // Home
      home_title: 'COMMAND DECK',
      home_welcome: 'Welcome back, Manager.',
      home_subtitle: 'Choose your next operation from the menu below.',
    
      // Settings
      settings_title: 'SETTINGS',
      settings_section_display: 'DISPLAY & LANGUAGE',
      settings_language: 'Language',
      settings_dark_mode: 'Dark mode',
      settings_font_size: 'Text size',
      settings_font_small: 'Small',
      settings_font_normal: 'Normal',
      settings_font_large: 'Large',
      settings_section_notifications: 'NOTIFICATIONS',
      settings_notifications: 'Maintenance reminders',
      settings_section_account: 'ACCOUNT',
      settings_go_login: 'Sign in / Create account',
    
      // Auth
      login_title: 'LOG IN',
      login_email: 'Email',
      login_password: 'Password',
      login_submit: 'Sign in',
      login_create_account: 'Create account',
      login_google: 'Sign in with Google',
      login_forgot_password: 'Forgot password?',
      login_reset_sent: 'If an account exists for this email, a password reset link has been sent.',
      login_reset_email_required: 'Enter your email first to reset your password.',
      login_email_placeholder: 'you@example.com',
      login_password_placeholder: 'Your password',
      register_title: 'REGISTER',
      register_name: 'Manager name',
      register_confirm_password: 'Confirm password',
      register_terms: 'I agree to the app terms of use',
      register_submit: 'Create account',
      register_has_account: 'Already have an account? Sign in',
    
      // Validação
      err_name_required: 'Name is required',
      err_email_required: 'Email is required',
      err_email_invalid: 'Email format is invalid',
      err_password_required: 'Password is required',
      err_password_short: 'At least 6 characters',
      err_confirm_required: 'Please confirm your password',
      err_confirm_mismatch: 'Passwords do not match',
      err_terms_required: 'You must accept the terms to continue',
    };
    
    export const translations: Record<Language, Record<TranslationKey, string>> = {
      pt,
      en,
    };
