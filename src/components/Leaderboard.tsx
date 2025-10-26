import React from 'react';
import { leaderboardData } from '../dummy-data';
import { Trophy } from 'lucide-react';

export const Leaderboard: React.FC = () => {
  return (
    <div className="mt-10 p-6 bg-gray-100 rounded-2xl">
      <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
        <Trophy className="w-6 h-6 text-yellow-500" />
        Leaderboard
      </h3>
      <table className="w-full text-left">
        <thead>
          <tr className="border-b-2 border-gray-200">
            <th className="py-2">Rank</th>
            <th className="py-2">Username</th>
            <th className="py-2">Score</th>
          </tr>
        </thead>
        <tbody>
          {leaderboardData.map(user => (
            <tr key={user.rank} className="border-b border-gray-200">
              <td className="py-2 font-bold">{user.rank}</td>
              <td className="py-2">{user.username}</td>
              <td className="py-2 font-bold text-yellow-600">{user.score}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
