import React, { useState } from 'react';
import { CheckCircleIcon } from './Icons';
import Button from './Button';

interface DailyRewardModalProps {
  isOpen: boolean;
  onClose: () => void;
  streak: number;
  isRewardAvailable: boolean;
  rewards: number[];
  onClaim: () => number;
}

const DailyRewardModal: React.FC<DailyRewardModalProps> = ({ isOpen, onClose, streak, isRewardAvailable, rewards, onClaim }) => {
  const [claimedPoints, setClaimedPoints] = useState<number | null>(null);

  if (!isOpen) return null;

  const handleClaim = () => {
    const points = onClaim();
    setClaimedPoints(points);
  };
  
  const handleClose = () => {
    setClaimedPoints(null);
    onClose();
  };

  const currentDayIndex = isRewardAvailable ? (streak % rewards.length) : ((streak - 1) % rewards.length);

  return (
    <div className="fixed inset-0 bg-black/70 flex justify-center items-center z-50 p-4" onClick={handleClose}>
      <div
        className="bg-dark-card p-6 rounded-2xl shadow-lg w-full max-w-sm text-center font-orbitron animate-slide-in"
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className="text-2xl font-bold mb-2 text-primary">Daily Reward</h3>
        <p className="text-gray-400 mb-6">Come back every day for more points!</p>
        
        {claimedPoints === null ? (
          <>
            <div className="grid grid-cols-4 gap-3 mb-6">
              {rewards.map((reward, index) => {
                const day = index + 1;
                const isClaimed = !isRewardAvailable && index < currentDayIndex + 1;
                const isClaimable = isRewardAvailable && index === currentDayIndex;
                
                let stateClasses = 'bg-dark-bg/50 border-gray-600';
                if (isClaimed) stateClasses = 'bg-green-800/50 border-green-500';
                if (isClaimable) stateClasses = 'bg-primary/30 border-primary animate-pulse';

                return (
                  <div key={day} className={`p-3 rounded-lg border-2 ${stateClasses} flex flex-col items-center justify-center relative`}>
                    <span className="text-xs text-gray-400">Day {day}</span>
                    <span className="font-bold text-lg text-white">{reward}</span>
                    {isClaimed && <CheckCircleIcon className="w-5 h-5 text-green-400 absolute" />}
                  </div>
                );
              })}
              <div className="p-3 rounded-lg border-2 bg-dark-bg/50 border-gray-600 flex flex-col items-center justify-center text-center">
                 <span className="text-xs text-gray-400">Day 8+</span>
                 <span className="font-bold text-lg text-white">...</span>
              </div>
            </div>
            
            <p className="mb-4 text-secondary">Your current streak: {streak} day{streak !== 1 && 's'}</p>

            <Button onClick={handleClaim} disabled={!isRewardAvailable} size="lg" className="w-full disabled:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed">
              {isRewardAvailable ? `Claim ${rewards[currentDayIndex]} Points!` : 'Claimed Today!'}
            </Button>
          </>
        ) : (
          <div className="flex flex-col items-center justify-center p-8">
            <h4 className="text-xl text-secondary">You claimed</h4>
            <p className="text-6xl font-black text-white my-4">{claimedPoints}</p>
            <p className="text-xl text-secondary">Bonus Points!</p>
            <Button onClick={handleClose} size="lg" className="w-full mt-8">
              Awesome!
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default DailyRewardModal;
