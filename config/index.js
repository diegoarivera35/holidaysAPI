/**
 * Configuration file for the Holiday & Wiki Explorer application
 */

module.exports = {
  // Server configuration
  server: {
    port: process.env.PORT || 8000,
    nodeEnv: process.env.NODE_ENV || 'development'
  },

  // Cache configuration
  cache: {
    stdTTL: 300, // 5 minutes default
    weatherTTL: 120, // 2 minutes for weather data
    checkperiod: 600 // 10 minutes cleanup period
  },

  // Rate limiting configuration
  rateLimit: {
    windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS) || 15 * 60 * 1000, // 15 minutes
    max: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS) || 100, // 100 requests per window
    message: "Too many requests from this IP, please try again later.",
    standardHeaders: true,
    legacyHeaders: false
  },

  // API endpoints configuration
  apis: {
    holidays: {
      baseURL: process.env.HOLIDAYS_API_BASE_URL || "https://date.nager.at/Api/v3",
      timeout: 10000
    },
    wikipedia: {
      baseURL: process.env.WIKIPEDIA_API_BASE_URL || "https://en.wikipedia.org/w/rest.php/v1",
      timeout: 10000
    },
    weather: {
      baseURL: process.env.WEATHER_API_BASE_URL || "https://api.openweathermap.org/data/2.5",
      apiKey: process.env.WEATHER_API_KEY,
      timeout: 10000
    }
  },

  // Validation rules
  validation: {
    year: {
      min: 1900,
      max: 2030
    },
    country: {
      length: 2
    },
    city: {
      maxLength: 50
    },
    holiday: {
      maxLength: 100
    }
  },

  // Security configuration
  security: {
    helmet: {
      contentSecurityPolicy: {
        directives: {
          defaultSrc: ["'self'"],
          styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com", "https://cdn.jsdelivr.net", "https://cdnjs.cloudflare.com"],
          fontSrc: ["'self'", "https://fonts.gstatic.com", "https://cdnjs.cloudflare.com"],
          imgSrc: ["'self'", "https:", "data:"],
          scriptSrc: ["'self'", "'unsafe-inline'", "https://cdn.jsdelivr.net", "https://cdnjs.cloudflare.com"],
        },
      },
    }
  }
};