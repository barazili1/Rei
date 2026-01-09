
export interface Match {
  event_key: number;
  event_date: string;
  event_time: string;
  event_home_team: string;
  event_away_team: string;
  home_team_key: number;
  away_team_key: number;
  league_name: string;
  league_key: number;
  event_status: string;
  event_final_result: string;
  home_team_logo?: string;
  away_team_logo?: string;
  odds?: MatchOdds;
}

export interface MatchOdds {
  home_win: number;
  draw: number;
  away_win: number;
}

export interface Bet {
  matchId: number;
  matchName: string;
  selection: 'home' | 'draw' | 'away';
  odds: number;
  stake: number;
}

export interface UserState {
  balance: number;
  activeBets: Bet[];
}

export interface PredictionResult {
  homeWinProb: number;
  drawProb: number;
  awayWinProb: number;
  analysis: string;
  confidence: number;
}
