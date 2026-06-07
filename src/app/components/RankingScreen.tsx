import { useNavigate } from 'react-router';
import { Crown, Settings } from 'lucide-react';
import { useDonations } from '../context/DonationContext';
import { useMemo } from 'react';

export default function RankingScreen() {
  const navigate = useNavigate();
  const { profiles, getTotalPoints } = useDonations();

  const rankedProfiles = useMemo(() => {
    const donors = profiles.filter(p => !p.isEmployee);
    return donors
      .map(p => ({ ...p, totalPoints: getTotalPoints(p.id) }))
      .sort((a, b) => b.totalPoints - a.totalPoints);
  }, [profiles, getTotalPoints]);

  const rankedEmployees = useMemo(() => {
    const employees = profiles.filter(p => p.isEmployee);
    return employees
      .map(p => ({ ...p, totalPoints: getTotalPoints(p.id) }))
      .sort((a, b) => b.totalPoints - a.totalPoints);
  }, [profiles, getTotalPoints]);

  const top3 = rankedProfiles.slice(0, 3);
  const restDonors = rankedProfiles.slice(3);
  const podiumOrder = [top3[1], top3[0], top3[2]];

  return (
    <div className="h-full flex flex-col bg-[#F5F1E8]">
      <div className="bg-[#6B9B7C] text-white py-6 px-6 flex items-center justify-between">
        <h1 className="text-3xl font-bold flex-1 text-center">Ranking</h1>
        <button
          onClick={() => navigate('/manage-employees')}
          className="bg-white/20 p-2 rounded-full hover:bg-white/30 transition-colors"
          title="Gerenciar Funcionários"
        >
          <Settings size={24} />
        </button>
      </div>

      <div className="p-6 pb-2">
        <div className="flex items-end justify-center gap-2">
          {podiumOrder.map((profile, index) => {
            if (!profile) return null;
            const actualPosition = index === 0 ? 2 : index === 1 ? 1 : 3;
            const heights = ['h-28', 'h-36', 'h-24'];
            const colors = ['#5C6B73', '#C8374D', '#D4A843'];

            return (
              <div key={profile.id} className="flex flex-col items-center gap-2">
                {actualPosition === 1 && (
                  <Crown className="text-yellow-500 fill-yellow-500" size={28} />
                )}
                <button
                  onClick={() => navigate(`/profile/${profile.id}`)}
                  className={`${heights[index]} w-24 rounded-t-lg flex items-center justify-center text-white font-bold text-xl flex-col gap-1`}
                  style={{ backgroundColor: colors[index] }}
                >
                  <div className="text-3xl">{profile.emoji}</div>
                  <div>{profile.name}</div>
                </button>
                <div className="text-black font-bold text-sm">{profile.totalPoints} pts</div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex-1 px-6 pb-6 overflow-hidden">
        <div className="bg-[#D4A843] rounded-3xl p-4 h-full overflow-auto space-y-3">
          <h2 className="text-xl font-bold text-black mb-2">Doadores</h2>
          {restDonors.map((profile) => (
            <div
              key={profile.id}
              className="bg-white rounded-2xl p-4 flex items-center justify-between border-2 border-black"
            >
              <div className="flex items-center gap-3">
                <div className="text-4xl">{
                 `${profile.emoji}`
                }</div>
                <div>
                  <div className="font-bold text-lg">{profile.name}</div>
                  <div className="text-gray-600">{profile.totalPoints} pontos</div>
                </div>
              </div>
              <button
                onClick={() => navigate(`/profile/${profile.id}`)}
                className="bg-[#D4A843] text-white px-6 py-2 rounded-full font-bold hover:bg-[#C49739] transition-colors"
              >
                Editar
              </button>
            </div>
          ))}

          {rankedEmployees.length > 0 && (
          <>
            <h2 className="text-xl font-bold text-black mt-6 mb-2 pt-4 border-t-2 border-black">Funcionários</h2>
            {rankedEmployees.map((profile) => (
              <div
                key={profile.id}
                className="bg-white rounded-2xl p-4 flex items-center justify-between border-2 border-black"
              >
                <div className="flex items-center gap-3">
                  <div className="text-4xl">{profile.emoji}</div>
                  <div>
                    <div className="font-bold text-lg">{profile.name}</div>
                    <div className="text-gray-600">{profile.totalPoints} pontos</div>
                  </div>
                </div>
                <button
                  onClick={() => navigate(`/profile/${profile.id}`)}
                  className="bg-[#D4A843] text-white px-6 py-2 rounded-full font-bold hover:bg-[#C49739] transition-colors"
                >
                  Editar
                </button>
              </div>
            ))}
          </>
          )}
        </div>
      </div>
    </div>
  );
}
