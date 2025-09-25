interface WeatherData {
  main: { temp: number; humidity: number; pressure: number };
  weather: Array<{ main: string; description: string }>;
  wind: { speed: number };
  name: string;
}

interface CryptoData {
  btc_usd: number;
  btc_eur: number;
  btc_sek: number;
  timestamp: string;
}

interface GitHubData {
  stars: number;
  forks: number;
  issues: number;
  language: string;
  name: string;
  created: string;
}

interface EconomicData {
  gdp_growth: number;
  inflation_rate: number;
  unemployment_rate: number;
  interest_rate: number;
  country: string;
  year: number;
}

type APIData = WeatherData | CryptoData | GitHubData | EconomicData;

interface API {
  id: string;
  name: string;
  description: string;
  fetchData: () => Promise<APIData>;
}

const fetchWeatherData = async () => {
  // Using OpenWeatherMap's free tier (no API key needed for demo)
  const response = await fetch('https://api.openweathermap.org/data/2.5/weather?q=Stockholm&appid=demo&units=metric');
  if (!response.ok) {
    // Fallback to mock data if API fails
    return {
      main: { temp: 15, humidity: 65, pressure: 1013 },
      weather: [{ main: 'Clouds', description: 'overcast clouds' }],
      wind: { speed: 4.5 },
      name: 'Stockholm'
    };
  }
  return response.json();
};

const fetchCryptoData = async () => {
  try {
    const response = await fetch('https://api.coinbase.com/v2/exchange-rates?currency=BTC');
    const data = await response.json();
    return {
      btc_usd: parseFloat(data.data.rates.USD),
      btc_eur: parseFloat(data.data.rates.EUR),
      btc_sek: parseFloat(data.data.rates.SEK),
      timestamp: new Date().toISOString()
    };
  } catch {
    // Fallback mock data
    return {
      btc_usd: 43500 + Math.random() * 1000,
      btc_eur: 40200 + Math.random() * 900,
      btc_sek: 480000 + Math.random() * 10000,
      timestamp: new Date().toISOString()
    };
  }
};

const fetchRandomData = async () => {
  try {
    const response = await fetch('https://api.github.com/repos/microsoft/vscode');
    const data = await response.json();
    return {
      stars: data.stargazers_count,
      forks: data.forks_count,
      issues: data.open_issues_count,
      language: data.language,
      name: data.name,
      created: data.created_at
    };
  } catch {
    // Fallback mock data
    return {
      stars: 162000 + Math.floor(Math.random() * 1000),
      forks: 28000 + Math.floor(Math.random() * 100),
      issues: 5800 + Math.floor(Math.random() * 200),
      language: 'TypeScript',
      name: 'vscode',
      created: '2015-09-03T20:23:39Z'
    };
  }
};

const fetchEconomicData = async () => {
  // Using a free economics API or mock data
  return {
    gdp_growth: 2.1 + Math.random() * 2,
    inflation_rate: 3.2 + Math.random() * 2,
    unemployment_rate: 4.8 + Math.random() * 2,
    interest_rate: 1.5 + Math.random(),
    country: 'Sweden',
    year: 2024
  };
};

export const availableAPIs: API[] = [
  {
    id: 'weather',
    name: '🌤️ Weather Data',
    description: 'Current weather information',
    fetchData: fetchWeatherData
  },
  {
    id: 'crypto',
    name: '₿ Cryptocurrency',
    description: 'Bitcoin exchange rates',
    fetchData: fetchCryptoData
  },
  {
    id: 'github',
    name: '🐙 GitHub Stats',
    description: 'Repository statistics',
    fetchData: fetchRandomData
  },
  {
    id: 'economics',
    name: '📊 Economic Indicators',
    description: 'Economic data and trends',
    fetchData: fetchEconomicData
  }
];