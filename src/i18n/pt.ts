export const pt = {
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
  home_slide1_tag: 'DOSSIÊ / 01',
  home_slide1_title: 'A CIDADE\nNUNCA DORME.',
  home_slide1_subtitle: 'Novas rotas. Pesadelos familiares.',
  home_slide1_cta: 'Explorar catálogo',
  home_slide2_tag: 'OPERAÇÕES / 02',
  home_slide2_title: 'MONTA A TUA\nEQUIPA.',
  home_slide2_subtitle: 'Escolhe 6 Sinners e vê a Sin Resonance.',
  home_slide2_cta: 'Abrir Teambuilder',
  home_slide3_tag: 'DOSSIÊ / 03',
  home_slide3_title: 'ACOMPANHA A TUA\nCOLEÇÃO.',
  home_slide3_subtitle: 'Vê as tuas equipas guardadas e favoritos.',
  home_slide3_cta: 'Abrir perfil',
  home_preview_data: 'DADOS DE PRÉ-VISUALIZAÇÃO',
  home_section_telemetry: 'TELEMETRIA DA CIDADE',
  home_steam_players: 'JOGADORES STEAM',
  home_maintenance_in: 'MANUTENÇÃO EM',
  home_section_operations: 'OPERAÇÕES',
  home_section_dossier: 'RETOMAR DOSSIÊ',
  home_library_title: 'Da biblioteca',
  home_library_subtitle: 'Explora Identities e níveis de E.G.O.',

  // Settings
  settings_title: 'DEFINIÇÕES',
  settings_section_display: 'ECRÃ E IDIOMA',
  settings_language: 'Idioma',
  settings_language_note:
    'Descrições de skills e passivas mantêm-se em inglês (idioma oficial do jogo).',
  settings_dark_mode: 'Modo escuro',
  settings_font_size: 'Tamanho do texto',
  settings_font_small: 'Pequeno',
  settings_font_normal: 'Normal',
  settings_font_large: 'Grande',
  settings_section_notifications: 'NOTIFICAÇÕES',
  settings_notifications: 'Lembretes de manutenção',
  settings_section_account: 'CONTA',
  settings_go_login: 'Iniciar sessão / Criar conta',
  settings_section_accessibility: 'ACESSIBILIDADE',
  settings_sin_labels: 'Mostrar sempre nomes dos Sin',
  settings_logout: 'Terminar sessão',

  // Auth
  login_title: 'INICIAR SESSÃO',
  login_email: 'Email',
  login_password: 'Palavra-passe',
  login_submit: 'Entrar',
  login_create_account: 'Criar nova conta',
  login_google: 'Entrar com Google',
  login_forgot_password: 'Esqueceste a palavra-passe?',
  login_reset_sent:
    'Se existir uma conta com este email, foi enviado um link de recuperação.',
  login_reset_email_required:
    'Introduz primeiro o teu email para recuperar a palavra-passe.',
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

  // Erros Firebase Auth
  err_auth_unexpected: 'Ocorreu um erro inesperado.',
  err_auth_invalid_email: 'O email é inválido.',
  err_auth_invalid_credential: 'Email ou palavra-passe incorretos.',
  err_auth_email_in_use: 'Este email já está a ser utilizado.',
  err_auth_weak_password: 'A palavra-passe deve ter pelo menos 6 caracteres.',
  err_auth_missing_password: 'Introduz uma palavra-passe.',
  err_auth_network: 'Erro de rede. Verifica a tua ligação e tenta novamente.',

  // Filtros do jogo (Dano e Sins)
  damage_slash: 'Cortante',
  damage_pierce: 'Perfurante',
  damage_blunt: 'Contundente',
  sin_wrath: 'Ira',
  sin_lust: 'Luxúria',
  sin_sloth: 'Preguiça',
  sin_gluttony: 'Gula',
  sin_gloom: 'Melancolia',
  sin_pride: 'Orgulho',
  sin_envy: 'Inveja',
};

export type TranslationKey = keyof typeof pt;
