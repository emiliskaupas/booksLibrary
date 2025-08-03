// src/config/config.ts
interface AppConfig {
  apiBaseUrl: string;
  serverUrl: string;
  openLibraryCoversUrl: string;
}

const getConfig = (): AppConfig => {
  // Validate required environment variables
  const apiBaseUrl = process.env.REACT_APP_API_BASE_URL;
  const serverUrl = process.env.REACT_APP_SERVER_URL;
  const openLibraryCoversUrl = process.env.REACT_APP_OPENLIBRARY_COVERS_URL;

  if (!apiBaseUrl) {
    throw new Error('REACT_APP_API_BASE_URL environment variable is required');
  }

  if (!serverUrl) {
    throw new Error('REACT_APP_SERVER_URL environment variable is required');
  }

  if (!openLibraryCoversUrl) {
    throw new Error('REACT_APP_OPENLIBRARY_COVERS_URL environment variable is required');
  }

  return {
    apiBaseUrl,
    serverUrl,
    openLibraryCoversUrl,
  };
};

export const config = getConfig();

// Export individual values for convenience
export const API_BASE_URL = config.apiBaseUrl;
export const SERVER_URL = config.serverUrl;
export const OPENLIBRARY_COVERS_URL = config.openLibraryCoversUrl;

// Development mode check
export const isDevelopment = process.env.NODE_ENV === 'development';
export const isProduction = process.env.NODE_ENV === 'production';
