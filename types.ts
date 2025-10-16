
export type KlineData = (string | number)[];

export interface FetchParams {
  symbol: string;
  interval: string;
  startDate: string;
  endDate: string;
}
