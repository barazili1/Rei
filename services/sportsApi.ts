
import { Match, MatchOdds } from '../types';

const API_KEY = '53d3272ff4229a92742d8f18b7b6e3d5cda9bf1ae0d05a5849e7b42374881c96';
const BASE_URL = 'https://apiv2.allsportsapi.com/football/';

// Helper to generate realistic random odds since some API tiers don't include them
const generateOdds = (): MatchOdds => ({
  home_win: parseFloat((Math.random() * (4.0 - 1.2) + 1.2).toFixed(2)),
  draw: parseFloat((Math.random() * (5.0 - 2.5) + 2.5).toFixed(2)),
  away_win: parseFloat((Math.random() * (6.0 - 1.5) + 1.5).toFixed(2)),
});

export const getMatches = async (from: string, to: string): Promise<Match[]> => {
  try {
    const response = await fetch(`${BASE_URL}?met=Fixtures&APIkey=${API_KEY}&from=${from}&to=${to}`);
    const data = await response.json();
    if (!data.result) return [];
    
    return data.result.map((m: any) => ({
      ...m,
      odds: generateOdds()
    }));
  } catch (error) {
    console.error('Error fetching matches:', error);
    return [];
  }
};

export const getLiveScores = async (): Promise<Match[]> => {
  try {
    const response = await fetch(`${BASE_URL}?met=Livescore&APIkey=${API_KEY}`);
    const data = await response.json();
    if (!data.result) return [];
    
    return data.result.map((m: any) => ({
      ...m,
      odds: generateOdds()
    }));
  } catch (error) {
    console.error('Error fetching live scores:', error);
    return [];
  }
};
