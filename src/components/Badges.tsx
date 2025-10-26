import React from 'react';
import { Award } from 'lucide-react';

interface BadgeProps {
  badges: string[];
}

const badgeDetails = {
  'Newbie': { icon: <Award className="w-12 h-12 text-yellow-500" />, description: 'Earned 50 points' },
  'Apprentice': { icon: <Award className="w-12 h-12 text-orange-500" />, description: 'Earned 100 points' },
  'Journeyman': { icon: <Award className="w-12 h-12 text-red-500" />, description: 'Earned 250 points' },
  'Master': { icon: <Award className="w-12 h-12 text-purple-500" />, description: 'Earned 500 points' },
};

export const Badges: React.FC<BadgeProps> = ({ badges }) => {
  if (badges.length === 0) {
    return null;
  }

  return (
    <div className="mt-10 p-6 bg-gray-100 rounded-2xl">
      <h3 className="text-xl font-bold mb-4">Your Badges</h3>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {badges.map(badge => (
          <div key={badge} className="flex flex-col items-center text-center">
            {badgeDetails[badge]?.icon}
            <span className="font-bold mt-2">{badge}</span>
            <span className="text-sm text-gray-500">{badgeDetails[badge]?.description}</span>
          </div>
        ))}
      </div>
    </div>
  );
};