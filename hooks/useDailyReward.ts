
import { useState, useEffect, useCallback, useContext } from 'react';
import useLocalStorage from './useLocalStorage';
import { addBonusPoints } from '../services/storageService';
import { AppContext } from '../App';

const REWARD_DATA_KEY = 'arcadx_reward_data';
const REWARDS = [50, 75, 100, 125, 150, 175, 250]; // Points for each day of the streak

interface RewardData {
  lastClaimedTimestamp: number;
  streak: number;
}

const isSameDay = (ts1: number, ts2: number) => {
  const d1 = new Date(ts1);
  const d2 = new Date(ts2);
  return d1.getFullYear() === d2.getFullYear() &&
         d1.getMonth() === d2.getMonth() &&
         d1.getDate() === d2.getDate();
};

const useDailyReward = () => {
  const context = useContext(AppContext);
  const [rewardData, setRewardData] = useLocalStorage<RewardData>(REWARD_DATA_KEY, {
    lastClaimedTimestamp: 0,
    streak: 0,
  });
  const [isRewardAvailable, setIsRewardAvailable] = useState(false);

  useEffect(() => {
    const now = Date.now();
    // Reward is available if it has never been claimed, or if the last claim was not today.
    const available = rewardData.lastClaimedTimestamp === 0 || !isSameDay(now, rewardData.lastClaimedTimestamp);
    setIsRewardAvailable(available);
  }, [rewardData]);

  const claimReward = useCallback(() => {
    // FIX: addBonusPoints requires a username, which we can get from context.
    if (!isRewardAvailable || !context?.currentUser) return 0;

    const now = Date.now();
    const yesterday = now - 24 * 60 * 60 * 1000;
    
    let newStreak = 1;
    if (rewardData.streak > 0 && isSameDay(rewardData.lastClaimedTimestamp, yesterday)) {
      // It's a consecutive day
      newStreak = rewardData.streak + 1;
    }

    const rewardIndex = (newStreak - 1) % REWARDS.length;
    const pointsAwarded = REWARDS[rewardIndex];
    
    addBonusPoints(context.currentUser.username, pointsAwarded);

    setRewardData({
      lastClaimedTimestamp: now,
      streak: newStreak,
    });
    
    return pointsAwarded;

  }, [isRewardAvailable, rewardData, setRewardData, context?.currentUser]);

  return {
    isRewardAvailable,
    streak: rewardData.streak,
    lastClaimedTimestamp: rewardData.lastClaimedTimestamp,
    claimReward,
    rewards: REWARDS,
  };
};

export default useDailyReward;