import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router';
import { ChevronLeft } from 'lucide-react';
import { useDonations } from '../context/DonationContext';
import { updateDonation as updateDonationFirestore } from "../firebase/donationService";
import { deleteDonation as deleteDonationFirestore } from "../firebase/donationService";
import doeImg from "../../imports/doe.png";

export default function EditDonationScreen() {
  const { profileId, donationId } = useParams();
  const navigate = useNavigate();
  const { getProfile, updateDonation, deleteDonation } = useDonations();

  const profile = getProfile(profileId || '');
  const donation = profile?.donations.find(d => d.id === donationId);

  const [product, setProduct] = useState('');
  const [quantity, setQuantity] = useState('');
  const [unit, setUnit] = useState('');
  const [points, setPoints] = useState('');
  const [date, setDate] = useState('');
  const [donor, setDonor] = useState('');
  const [isEditing, setIsEditing] = useState({
    product: false,
    quantity: false,
    points: false,
    date: false,
    donor: false,
  });

  useEffect(() => {
    if (donation) {
      setProduct(donation.product);
      setQuantity(donation.quantity.toString());
      setUnit(donation.unit);
      setPoints(donation.points.toString());
      setDate(donation.date);
      setDonor(donation.donor);
    }
  }, [donation]);

  const handleUpdate = async (field: keyof typeof isEditing) => {
    if (!donation) return;

    const updates: any = {};

    switch (field) {
      case 'product':
        updates.product = product;
        break;
      case 'quantity':
        updates.quantity = parseFloat(quantity);
        break;
      case 'points':
        updates.points = parseInt(points);
        break;
      case 'date':
        updates.date = date;
        break;
      case 'donor':
        updates.donor = donor;
        break;
    }

    updateDonation(profileId || '', donationId || '', updates);

    await updateDonationFirestore(
      donationId || '',
      updates
    );

    setIsEditing({ ...isEditing, [field]: false });
  };

  const handleDelete = async () => {
    if (window.confirm('Tem certeza que deseja excluir esta doação?')) {
      deleteDonation(profileId || '', donationId || '');

      await deleteDonationFirestore(
        donationId || ''
      );
      
      navigate(`/profile/${profileId}`);
    }
  };

  if (!donation) {
    return <div>Doação não encontrada</div>;
  }

  return (
    <div className="h-full flex flex-col bg-[#F5F1E8]">
      <div className="p-4 flex items-center gap-2">
        <button onClick={() => navigate(`/profile/${profileId}`)} className="text-[#D4A843]">
          <ChevronLeft size={32} />
        </button>
        <h1 className="text-2xl font-bold">Voltar</h1>
      </div>

      <div className="flex-1 p-6 space-y-6 overflow-auto">
        <div className="flex justify-center">
          <div className="bg-[#D4A843] rounded-full px-12 py-6 flex items-center justify-center">
            <img src={doeImg} alt="DOE" className="h-12 object-contain" />
          </div>
        </div>

        <div className="space-y-6">
          <div className="flex items-center justify-between">
            {isEditing.product ? (
              <input
                type="text"
                value={product}
                onChange={(e) => setProduct(e.target.value)}
                onBlur={() => handleUpdate('product')}
                autoFocus
                className="text-2xl font-bold border-2 border-black rounded-lg px-4 py-2 flex-1"
              />
            ) : (
              <div className="text-2xl font-bold">{product}</div>
            )}
            <button
              onClick={() => setIsEditing({ ...isEditing, product: !isEditing.product })}
              className="bg-[#D4A843] text-white px-6 py-2 rounded-full font-bold hover:bg-[#C49739] transition-colors"
            >
              Editar
            </button>
          </div>

          <div className="flex items-center justify-between">
            {isEditing.quantity ? (
              <div className="flex gap-2 flex-1">
                <input
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  onBlur={() => handleUpdate('quantity')}
                  autoFocus
                  step="0.1"
                  className="text-2xl font-bold border-2 border-black rounded-lg px-4 py-2 w-32"
                />
                <div className="text-2xl font-bold flex items-center">{unit}</div>
              </div>
            ) : (
              <div className="text-2xl font-bold">{quantity}{unit}</div>
            )}
            <button
              onClick={() => setIsEditing({ ...isEditing, quantity: !isEditing.quantity })}
              className="bg-[#D4A843] text-white px-6 py-2 rounded-full font-bold hover:bg-[#C49739] transition-colors"
            >
              Editar
            </button>
          </div>

          <div className="flex items-center justify-between">
            {isEditing.points ? (
              <input
                type="number"
                value={points}
                onChange={(e) => setPoints(e.target.value)}
                onBlur={() => handleUpdate('points')}
                autoFocus
                className={`text-2xl font-bold border-2 border-black rounded-lg px-4 py-2 flex-1 ${
                  donation.hasPenalty ? 'text-[#C8374D]' : ''
                }`}
              />
            ) : (
              <div className={`text-2xl font-bold ${donation.hasPenalty ? 'text-[#C8374D]' : ''}`}>
                {points} pontos
                {donation.hasPenalty && (
                  <span className="text-sm ml-2">(com penalidade)</span>
                )}
              </div>
            )}
            <button
              onClick={() => setIsEditing({ ...isEditing, points: !isEditing.points })}
              className="bg-[#D4A843] text-white px-6 py-2 rounded-full font-bold hover:bg-[#C49739] transition-colors"
            >
              Editar
            </button>
          </div>

          <div>
            <div className="text-2xl font-bold mb-2">Data da doação:</div>
            <div className="flex items-center justify-between">
              {isEditing.date ? (
                <input
                  type="text"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  onBlur={() => handleUpdate('date')}
                  autoFocus
                  placeholder="DD/MM"
                  className="text-2xl font-bold border-2 border-black rounded-lg px-4 py-2 flex-1"
                />
              ) : (
                <div className="text-2xl font-bold">{date}</div>
              )}
              <button
                onClick={() => setIsEditing({ ...isEditing, date: !isEditing.date })}
                className="bg-[#D4A843] text-white px-6 py-2 rounded-full font-bold hover:bg-[#C49739] transition-colors"
              >
                Editar
              </button>
            </div>
          </div>

          <div>
            <div className="text-2xl font-bold mb-2">Doador:</div>
            <div className="flex items-center justify-between">
              {isEditing.donor ? (
                <input
                  type="text"
                  value={donor}
                  onChange={(e) => setDonor(e.target.value)}
                  onBlur={() => handleUpdate('donor')}
                  autoFocus
                  className="text-2xl font-bold border-2 border-black rounded-lg px-4 py-2 flex-1"
                />
              ) : (
                <div className="text-2xl font-bold">{donor}</div>
              )}
              <button
                onClick={() => setIsEditing({ ...isEditing, donor: !isEditing.donor })}
                className="bg-[#D4A843] text-white px-6 py-2 rounded-full font-bold hover:bg-[#C49739] transition-colors"
              >
                Editar
              </button>
            </div>
          </div>
        </div>

        <button
          onClick={handleDelete}
          className="w-full bg-[#D4A843] text-white py-4 rounded-full text-xl font-bold hover:bg-[#C49739] transition-colors mt-12"
        >
          Excluir item
        </button>
      </div>
    </div>
  );
}
