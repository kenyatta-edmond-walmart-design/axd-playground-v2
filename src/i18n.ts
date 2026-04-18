/**
 * i18n.ts — MyWalmart Design Studio Translations
 *
 * Source: en_US-es_MX-MiniApp-translation-examples.csv
 *         en_US-fr_CA-MiniApp-translation-examples.csv
 *
 * Locale codes: 'en' | 'es' | 'fr'
 */

export type Locale = 'en' | 'es' | 'fr';

export interface Strings {
  // Header
  screenTitle: string;
  // Clocking widget
  clockedIn: string;
  startMeal: string;
  clockOut: string;
  // Section headings
  yourActions: string;
  viewAll: string;
  actionsSubtitle: string;
  actionsIntelligence: string;
  thingsToKnow: string;
  // CTAs
  getStarted: string;
  saveForLater: string;
  back: string;
  // Badge labels
  activeAlarm: string;
  overdue: string;
  dueToday: string;
  // Bottom nav tabs
  tabForYou: string;
  tabTodaysPlan: string;
  tabYourTeam: string;
  // Detail screen
  details: string;
  taskDetails: string;
  instructions: string;
  completeTask: string;
  sidekickSuggestion: string;
}

export const i18n: Record<Locale, Strings> = {
  // ─── English ────────────────────────────────────────────────────────────────
  en: {
    screenTitle:          'For You',
    clockedIn:            'Clocked in',
    startMeal:            'Start meal',
    clockOut:             'Clock out',
    yourActions:          'Your actions',
    viewAll:              'View all',
    actionsSubtitle:      'Your personalized actions, ordered by impact.',
    actionsIntelligence:  'Actions assigned for maximum customer value.',
    thingsToKnow:         'Things to know',
    getStarted:           'Get started',
    saveForLater:         'Save for later',
    back:                 'Back',
    activeAlarm:          'Active alarm',
    overdue:              'Overdue',
    dueToday:             'Due today',
    tabForYou:            'For you',
    tabTodaysPlan:        "Today's plan",
    tabYourTeam:          'Your team',
    details:              'Details',
    taskDetails:          'Task details',
    instructions:         'Instructions',
    completeTask:         'Complete task',
    sidekickSuggestion:   'Sidekick suggestion',
  },

  // ─── Spanish (es_MX) ─────────────────────────────────────────────────────
  // Sources: CSV rows — Start meal→Iniciar comida, Clock out→Fin del turno,
  //          Back→Regresar, Overdue→Pendientes (all verified from CSV)
  es: {
    screenTitle:          'Para ti',
    clockedIn:            'Turno activo',
    startMeal:            'Iniciar comida',       // CSV: Start meal → Iniciar comida
    clockOut:             'Fin del turno',         // CSV: Clock out → Fin del turno
    yourActions:          'Tus acciones',
    viewAll:              'Ver todo',
    actionsSubtitle:      'Tus acciones personalizadas, ordenadas por impacto.',
    actionsIntelligence:  'Acciones asignadas para el máximo valor al cliente.',
    thingsToKnow:         'Cosas que saber',
    getStarted:           'Comenzar',
    saveForLater:         'Guardar para después',
    back:                 'Regresar',              // CSV: Back → Regresar
    activeAlarm:          'Alarma activa',
    overdue:              'Pendientes',            // CSV: Overdue → Pendientes
    dueToday:             'Vence hoy',
    tabForYou:            'Para ti',
    tabTodaysPlan:        'Plan de hoy',
    tabYourTeam:          'Tu equipo',
    details:              'Detalles',
    taskDetails:          'Detalles de la tarea',
    instructions:         'Instrucciones',
    completeTask:         'Completar tarea',
    sidekickSuggestion:   'Sugerencia de Sidekick',
  },

  // ─── French (fr_CA) ──────────────────────────────────────────────────────
  // Sources: CSV rows — Clocked in→Arrivée pointée, Meal start→Début du repas,
  //          Clock out→Pointer la fin du quart (shortened), Back→Retour (verified)
  fr: {
    screenTitle:          'Pour vous',
    clockedIn:            'Arrivée pointée',       // CSV: Clocked in → Arrivée pointée
    startMeal:            'Début du repas',         // CSV: Meal start → Début du repas
    clockOut:             'Fin du quart',           // CSV: Clock Out → (shortened)
    yourActions:          'Vos actions',
    viewAll:              'Voir tout',
    actionsSubtitle:      'Vos actions personnalisées, classées par impact.',
    actionsIntelligence:  'Actions assignées pour une valeur maximale au client.',
    thingsToKnow:         'À savoir',
    getStarted:           'Commencer',
    saveForLater:         'Enregistrer pour plus tard',
    back:                 'Retour',                 // CSV: Back → Retour
    activeAlarm:          'Alarme active',
    overdue:              'En retard',
    dueToday:             "À rendre aujourd'hui",   // CSV: Due today → À rendre aujourd'hui
    tabForYou:            'Pour vous',
    tabTodaysPlan:        "Plan du jour",
    tabYourTeam:          'Votre équipe',
    details:              'Détails',
    taskDetails:          'Détails de la tâche',
    instructions:         'Instructions',
    completeTask:         'Terminer la tâche',
    sidekickSuggestion:   'Suggestion Sidekick',
  },
};
