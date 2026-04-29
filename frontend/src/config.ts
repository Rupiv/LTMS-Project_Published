// Environment Configuration
// This file manages all environment variables and API endpoints

export const CONFIG = {
  // API Configuration
  API: {
    BASE_URL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
    TIMEOUT: 30000,
  },

  // Application
  APP: {
    NAME: 'Learning & Training Management System (LTMS)',
    VERSION: '1.0.0',
    ENVIRONMENT: process.env.NODE_ENV || 'development',
  },

  // Feature Flags
  FEATURES: {
    ENABLE_MOCK_DATA: true, // Set to false when backend is ready
    ENABLE_ANALYTICS: true,
    ENABLE_NOTIFICATIONS: true,
  },

  // UI Configuration
  UI: {
    THEME: 'light',
    LAYOUT: 'sidebar',
    LOCALE: 'en-US',
  },

  // Pagination
  PAGINATION: {
    DEFAULT_PAGE_SIZE: 10,
    PAGE_SIZE_OPTIONS: [10, 20, 50, 100],
  },

  // Date Format
  DATE_FORMAT: 'YYYY-MM-DD',
  TIME_FORMAT: 'HH:mm:ss',
  DATETIME_FORMAT: 'YYYY-MM-DD HH:mm:ss',

  // External URLs
  EXTERNAL_URLS: {
    MAIN_WEBSITE: 'https://asapkerala.gov.in/',
    CAREER_PORTAL: 'https://careerlink.asapkerala.gov.in/',
    SKILL_PARKS: 'https://csp.asapkerala.gov.in/',
  },

  // Training Module Configuration (as per SRS)
  TRAINING: {
    MIN_ATTENDANCE_PERCENTAGE: 80,
    CERTIFICATE_VALIDITY_YEARS: 3,
    DEFAULT_BATCH_SIZE: 30,
    SESSION_REMINDER_HOURS: 24,
  },
};

export default CONFIG;
