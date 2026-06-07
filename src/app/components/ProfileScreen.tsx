import { useParams, useNavigate } from 'react-router';
import { ChevronLeft, Plus } from 'lucide-react';
import { useDonations } from '../context/DonationContext';

export default function ProfileScreen() {
  const { profileId } = useParams();
  const navigate = useNavigate();
  const { getProfile, getTotalPoints } = useDonations();

  const profile = getProfile(profileId || '');
  const totalPoints = getTotalPoints(profileId || '');

  if (!profile) {
    return <div>Perfil não encontrado</div>;
  }

  return (
    <div className="h-full flex flex-col bg-[#F5F1E8]">
      <div className="p-4 flex items-center gap-2">
        <button onClick={() => navigate('/ranking')} className="text-[#C8374D]">
          <ChevronLeft size={32} />
        </button>
        <h1 className="text-2xl font-bold">Voltar</h1>
      </div>

      <div className="flex-1 p-6 space-y-6 overflow-auto pb-24">
        <div className="flex flex-col items-center gap-4">
          <div className="w-full max-w-sm border-4 border-black rounded-3xl p-8 bg-white flex items-center justify-center">
            <div className="text-9xl">{profile.emoji}</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold">{profile.name}</div>
            <div className="text-2xl text-gray-600">{totalPoints} pontos</div>
          </div>
        </div>

        <div className="flex gap-4 justify-center text-xl font-bold">
          <div className="text-black underline">Doação</div>
          <div className="text-gray-400">Qtnd</div>
          <div className="text-gray-400">Pontos</div>
        </div>

        <div className="space-y-3">
          {profile.donations.length === 0 ? (
            <div className="text-center text-gray-500 py-8">
              Nenhuma doação registrada ainda
            </div>
          ) : (
            profile.donations.map((donation) => (
              <div
                key={donation.id}
                className="flex items-center justify-between text-xl bg-white rounded-lg p-3 border-2 border-gray-200"
              >
                <div className="font-bold flex-1">{donation.product}</div>
                <div className="flex-1 text-center">
                  {donation.quantity}
                  {donation.unit}
                </div>
                <div
                  className={`flex-1 text-right font-bold ${
                    donation.hasPenalty ? 'text-[#C8374D]' : 'text-black'
                  }`}
                >
                  {donation.points}
                </div>
                <button
                  onClick={() => navigate(`/edit-donation/${profileId}/${donation.id}`)}
                  className="ml-4 bg-[#D4A843] text-white px-6 py-2 rounded-full font-bold hover:bg-[#C49739] transition-colors"
                >
                  Editar
                </button>
              </div>
            ))
          )}
        </div>
      </div>

      <button
        onClick={() => navigate(`/add-donation/${profileId}`)}
        className="fixed bottom-8 right-8 w-16 h-16 bg-[#C8374D] rounded-full flex items-center justify-center shadow-lg hover:bg-[#B82F42] transition-colors"
      >
        <Plus className="text-white" size={32} />
      </button>
    </div>
  );
}
