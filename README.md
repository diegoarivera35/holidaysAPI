# Holiday & Wiki Explorer 🌍🎉

A Node.js web application that allows users to explore public holidays from different countries and get detailed information from Wikipedia about those holidays, plus weather information for cities worldwide.

## Features ✨

- **Holiday Search**: Get public holidays for any country and year (1900-2030)
- **Wikipedia Integration**: Fetch detailed information about holidays from Wikipedia
- **Weather Information**: Get current weather data for any city
- **Responsive Design**: Mobile-friendly interface with Bootstrap
- **Caching**: Improved performance with intelligent caching
- **Security**: Built-in security headers and rate limiting
- **Error Handling**: Comprehensive error handling and user feedback

## APIs Used 🔗

1. **Nager.Date API**: Public holidays data
2. **Wikipedia REST API**: Holiday information and descriptions
3. **OpenWeatherMap API**: Current weather data (requires API key)

## Prerequisites 📋

- Node.js (v14 or higher)
- npm or yarn package manager
- OpenWeatherMap API key (optional, for weather feature)

## Installation 🚀

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/holiday-wiki-explorer.git
   cd holiday-wiki-explorer
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Configuration**
   ```bash
   cp .env.example .env
   ```
   
   Edit the `.env` file and add your configuration:
   ```env
   PORT=8000
   NODE_ENV=development
   WEATHER_API_KEY=your_openweathermap_api_key_here
   RATE_LIMIT_MAX_REQUESTS=100
   ```

4. **Start the application**
   
   Development mode:
   ```bash
   npm run dev
   ```
   
   Production mode:
   ```bash
   npm start
   ```

5. **Access the application**
   
   Open your browser and navigate to `http://localhost:8000`

## Usage 🎯

### Holiday Search
1. Select a country from the dropdown
2. Enter a year (1900-2030)
3. Click "Get Holidays" to see all public holidays for that country and year
4. Click on any holiday to get detailed Wikipedia information

### Weather Information
1. Enter a city name
2. Click "Get Weather" to see current weather conditions

### API Endpoints
- `GET /` - Home page
- `GET /about` - About page
- `POST /holidays` - Get holidays for country and year
- `POST /wiki` - Get Wikipedia information for a holiday
- `POST /weather` - Get weather information for a city
- `GET /api/status` - API status and cache statistics
- `GET /health` - Health check endpoint

## Security Features 🔒

- **Helmet.js**: Security headers protection
- **Rate Limiting**: Prevents API abuse (100 requests per 15 minutes by default)
- **Input Validation**: Server-side validation using express-validator
- **XSS Protection**: Input sanitization and escaping
- **CORS**: Cross-origin resource sharing configuration
- **Error Handling**: No sensitive information leakage

## Performance Optimizations ⚡

- **Caching**: 5-minute cache for holidays and Wikipedia data, 2-minute cache for weather
- **Compression**: Gzip compression for responses
- **Request Timeouts**: 10-second timeout for external API calls
- **Connection Pooling**: Efficient HTTP client configuration

## Project Structure 📁

```
├── config/
│   └── index.js          # Application configuration
├── public/
│   ├── style.css         # Custom styles
│   └── *.jpg            # Static assets
├── views/
│   ├── layout.pug       # Base template
│   ├── index.pug        # Home page
│   ├── holidays.pug     # Holidays display
│   ├── wiki.pug         # Wikipedia information
│   ├── weather.pug      # Weather display
│   ├── about.pug        # About page
│   └── error.pug        # Error page
├── .env.example         # Environment variables template
├── index.js             # Main application file
├── package.json         # Dependencies and scripts
└── README.md           # This file
```

## Error Handling 🚨

The application includes comprehensive error handling:
- Network timeout errors
- API unavailability
- Invalid input validation
- 404 page not found
- 500 server errors
- Rate limiting exceeded

## Development 💻

### Scripts
```bash
npm run dev    # Start development server with nodemon
npm start      # Start production server
```

### Adding New Features
1. Fork the repository
2. Create a feature branch
3. Implement your changes
4. Add appropriate error handling and validation
5. Test thoroughly
6. Submit a pull request

## Contributing 🤝

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License 📝

This project is licensed under the ISC License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments 🙏

- [Nager.Date](https://date.nager.at/) for the public holidays API
- [Wikipedia](https://www.mediawiki.org/wiki/API:REST_API) for the REST API
- [OpenWeatherMap](https://openweathermap.org/api) for weather data
- [Bootstrap](https://getbootstrap.com/) for the responsive design
- [Font Awesome](https://fontawesome.com/) for icons

## Support 📧

If you have any questions or need help with setup, please open an issue on GitHub.

---

**Happy Holiday Exploring! 🎊**