interface SelectedAPI {
  id: string;
  name: string;
  data?: unknown;
}

interface ChartDataset {
  label: string;
  data: number[];
  backgroundColor?: string | string[];
  borderColor?: string | string[];
  borderWidth?: number;
  fill?: boolean;
  tension?: number;
}

interface ChartData {
  labels: string[];
  datasets: ChartDataset[];
}

interface VisualizationTemplate {
  id: string;
  name: string;
  description: string;
  generateData: (apis: SelectedAPI[], apiData: {[key: string]: unknown}) => ChartData;
}

const generateColors = (count: number) => {
  const colors = ['#3B82F6', '#EF4444', '#10B981', '#F59E0B', '#8B5CF6', '#EC4899'];
  return colors.slice(0, count);
};

const extractNumericValue = (data: unknown, apiId: string): number => {
  if (apiId === 'weather' && typeof data === 'object' && data !== null) {
    const weatherData = data as { main?: { temp?: number; humidity?: number } };
    return weatherData.main?.temp || weatherData.main?.humidity || 15;
  } else if (apiId === 'crypto' && typeof data === 'object' && data !== null) {
    const cryptoData = data as { btc_usd?: number };
    return cryptoData.btc_usd || 43500;
  } else if (apiId === 'github' && typeof data === 'object' && data !== null) {
    const githubData = data as { stars?: number };
    return githubData.stars || 162000;
  } else if (apiId === 'economics' && typeof data === 'object' && data !== null) {
    const economicData = data as { gdp_growth?: number };
    return economicData.gdp_growth || 2.1;
  }
  return Math.random() * 100;
};

const getMetricName = (apiId: string): string => {
  if (apiId === 'weather') return 'Temperature (°C)';
  if (apiId === 'crypto') return 'BTC Price (USD)';
  if (apiId === 'github') return 'GitHub Stars';
  if (apiId === 'economics') return 'GDP Growth (%)';
  return 'Value';
};

export const visualizationTemplates: VisualizationTemplate[] = [
  {
    id: 'comparison',
    name: '📊 Side-by-Side Comparison',
    description: 'Compare values from different APIs as bars',
    generateData: (apis, apiData) => {
      const labels = apis.map(api => api.name);
      const values = apis.map(api => extractNumericValue(apiData[api.id], api.id));
      const colors = generateColors(apis.length);

      return {
        labels,
        datasets: [{
          label: 'Comparison',
          data: values,
          backgroundColor: colors,
          borderColor: colors,
          borderWidth: 1
        }]
      };
    }
  },
  {
    id: 'timeline',
    name: '📈 Timeline View',
    description: 'Show data points over time',
    generateData: (apis, apiData) => {
      const timePoints = ['1h ago', '30m ago', '15m ago', '5m ago', 'Now'];
      const colors = generateColors(apis.length);

      const datasets = apis.map((api, index) => {
        const baseValue = extractNumericValue(apiData[api.id], api.id);
        const timeData = timePoints.map(() => baseValue + (Math.random() - 0.5) * baseValue * 0.1);

        return {
          label: api.name,
          data: timeData,
          borderColor: colors[index],
          backgroundColor: colors[index] + '20',
          fill: false,
          tension: 0.4
        };
      });

      return {
        labels: timePoints,
        datasets
      };
    }
  },
  {
    id: 'correlation',
    name: '🔄 Data Relationship',
    description: 'Explore how different datasets relate to each other',
    generateData: (apis, apiData) => {
      const labels = apis.map(api => getMetricName(api.id));
      const values = apis.map(api => extractNumericValue(apiData[api.id], api.id));

      // Normalize values for better comparison
      const maxValue = Math.max(...values);
      const normalizedValues = values.map(v => (v / maxValue) * 100);

      const colors = generateColors(apis.length);

      return {
        labels,
        datasets: [{
          label: 'Normalized Values',
          data: normalizedValues,
          backgroundColor: colors,
          borderColor: colors,
          borderWidth: 2
        }]
      };
    }
  }
];