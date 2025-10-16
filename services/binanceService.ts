
import type { FetchParams, KlineData } from '../types';

const API_ENDPOINT = 'https://data-api.binance.vision/api/v3/klines';
const API_LIMIT = 1000;

const KLINES_COLUMNS = [
  'Open_time',
  'Open',
  'High',
  'Low',
  'Close',
  'Volume',
  'Close_time',
  'Quote_asset_volume',
  'Number_of_trades',
  'Taker_buy_base_asset_volume',
  'Taker_buy_quote_asset_volume',
  'Ignore',
];

const convertToCSV = (data: KlineData[]): string => {
  const header = KLINES_COLUMNS.join(',');
  const rows = data.map(row => row.join(','));
  return [header, ...rows].join('\n');
};

export const fetchKlines = async (
  params: FetchParams,
  onProgress: (message: string) => void
): Promise<string | null> => {
  const { symbol, interval, startDate, endDate } = params;

  let allKlines: KlineData[] = [];
  let startTime = new Date(startDate).getTime();
  const endTime = new Date(endDate).getTime();
  let page = 1;

  while (startTime < endTime) {
    onProgress(`Fetching page ${page}... (from ${new Date(startTime).toISOString()})`);
    
    const url = new URL(API_ENDPOINT);
    url.searchParams.append('symbol', symbol.toUpperCase());
    url.searchParams.append('interval', interval);
    url.searchParams.append('startTime', String(startTime));
    url.searchParams.append('endTime', String(endTime));
    url.searchParams.append('limit', String(API_LIMIT));

    const response = await fetch(url.toString());

    if (!response.ok) {
        const errorData = await response.json().catch(() => ({ msg: 'Unknown API error' }));
        throw new Error(`API request failed with status ${response.status}: ${errorData.msg || 'No error message provided.'}`);
    }

    const data: KlineData[] = await response.json();

    if (data.length === 0) {
      break;
    }

    allKlines = allKlines.concat(data);
    const lastKline = data[data.length - 1];
    const lastTime = lastKline[0] as number;
    
    // Move to the next millisecond after the last fetched kline's open time
    startTime = lastTime + 1;
    page++;
  }

  if (allKlines.length === 0) {
    return null;
  }
  
  onProgress(`Fetched ${allKlines.length} records. Converting to CSV...`);
  return convertToCSV(allKlines);
};
