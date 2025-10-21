import { HighScore, User } from '../types';

// This service now manages data for specific users.

const getHighScoresKey = (username: string) => `arcadx_high_scores_${username}`;
const getProfileNameKey = (username: string) => `arcadx_profilename_${username}`;
const getProfileAvatarKey = (username: string) => `arcadx_profileavatar_${username}`;

export const getHighScores = (username: string): HighScore[] => {
  try {
    const scoresJSON = localStorage.getItem(getHighScoresKey(username));
    return scoresJSON ? JSON.parse(scoresJSON) : [];
  } catch (error) {
    console.error('Error getting high scores:', error);
    return [];
  }
};

export const getHighScore = (username: string, gameId: string): number => {
    const scores = getHighScores(username);
    const gameScore = scores.find(s => s.gameId === gameId);
    return gameScore ? gameScore.score : 0;
};

export const saveHighScore = (username: string, gameId: string, score: number): void => {
  if (gameId === 'glow_tac_toe') return; 
  try {
    const scores = getHighScores(username);
    const gameScoreIndex = scores.findIndex(s => s.gameId === gameId);
    
    if (gameScoreIndex > -1) {
      if (score > scores[gameScoreIndex].score) {
        scores[gameScoreIndex].score = score;
      }
    } else {
      scores.push({ gameId, score });
    }

    localStorage.setItem(getHighScoresKey(username), JSON.stringify(scores));
  } catch (error)
 {
    console.error('Error saving high score:', error);
  }
};

// --- Profile Data ---

export const getPlayerName = (username: string): string => {
  return localStorage.getItem(getProfileNameKey(username)) || username;
};

export const savePlayerName = (username: string, newName: string): void => {
  localStorage.setItem(getProfileNameKey(username), newName);
};

export const getPlayerAvatar = (username: string): string | null => {
  return localStorage.getItem(getProfileAvatarKey(username));
};

export const savePlayerAvatar = (username: string, avatarBase64: string): void => {
  localStorage.setItem(getProfileAvatarKey(username), avatarBase64);
};


export const resetAllUserData = (username: string): void => {
  localStorage.removeItem(getHighScoresKey(username));
  localStorage.removeItem(getProfileNameKey(username));
  localStorage.removeItem(getProfileAvatarKey(username));
};

// --- Bonus Points for Daily Rewards ---
// FIX: Implement addBonusPoints, which was missing, causing an error in useDailyReward.
const getBonusPointsKey = (username: string) => `arcadx_bonuspoints_${username}`;

const getBonusPoints = (username: string): number => {
    try {
        const pointsStr = localStorage.getItem(getBonusPointsKey(username));
        return pointsStr ? parseInt(pointsStr, 10) : 0;
    } catch (error) {
        console.error('Error getting bonus points:', error);
        return 0;
    }
};

export const addBonusPoints = (username: string, points: number): void => {
    try {
        const currentPoints = getBonusPoints(username);
        localStorage.setItem(getBonusPointsKey(username), (currentPoints + points).toString());
    } catch (error) {
        console.error('Error saving bonus points:', error);
    }
};