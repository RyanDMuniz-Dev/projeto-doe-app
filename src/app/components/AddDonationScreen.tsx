import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router';
import { ChevronLeft } from 'lucide-react';
import { useDonations } from '../context/DonationContext';
import { saveDonation } from "../firebase/donationService";
import doeImg from "../../imports/logo_doe.jpeg";

type ProductCategory =
  | 'arroz' | 'feijao' | 'macarrao'
  | 'outro-alimento'
  | 'higiene'
  | 'absorvente'
  | 'roupa'
  | 'agasalho'
  | 'cobertor'
  | 'cesta-completa';

const productOptions = [
  { value: 'arroz', label: 'Arroz', points: 50, unit: 'kg' },
  { value: 'feijao', label: 'Feijão', points: 50, unit: 'kg' },
  { value: 'macarrao', label: 'Macarrão', points: 50, unit: 'kg' },
  { value: 'outro-alimento', label: 'Outro Alimento', points: 40, unit: 'un' },
  { value: 'higiene', label: 'Higiene Pessoal', points: 20, unit: 'un' },
  { value: 'absorvente', label: 'Absorvente', points: 30, unit: 'pct' },
  { value: 'roupa', label: 'Roupa', points: 30, unit: 'un' },
  { value: 'agasalho', label: 'Agasalho', points: 40, unit: 'un' },
  { value: 'cobertor', label: 'Cobertor', points: 80, unit: 'un' },
  { value: 'cesta-completa', label: 'Cesta Completa', points: 720, unit: 'un' },
];

const penaltyOptions = [
  { value: 'none', label: 'Nenhuma' },
  { value: 'damaged', label: 'Item Danificado/Rasgado' },
  { value: 'expiring', label: 'Próximo do Vencimento' },
  { value: 'package-damaged', label: 'Pacote Rasgado' },
];

export default function AddDonationScreen() {
  const { profileId } = useParams();
  const navigate = useNavigate();
  const { addDonation } = useDonations();

  const [product, setProduct] = useState<ProductCategory>('arroz');
  const [quantity, setQuantity] = useState('1');
  const [donor, setDonor] = useState('');
  const [penalty, setPenalty] = useState('none');
  const [calculatedPoints, setCalculatedPoints] = useState(0);
  const [hasPenalty, setHasPenalty] = useState(false);

  useEffect(() => {
    const productData = productOptions.find(p => p.value === product);
    if (!productData) return;

    const qty = parseFloat(quantity) || 0;
    let basePoints = productData.points * qty;

    if (penalty !== 'none') {
      const originalPoints = basePoints;
      basePoints = Math.floor(basePoints / 2) - 5;
      setHasPenalty(true);
      setCalculatedPoints(basePoints);
    } else {
      setHasPenalty(false);
      setCalculatedPoints(basePoints);
    }
  }, [product, quantity, penalty]);

  const handleSubmit = async () => {
    if (!donor.trim()) {
      alert('Por favor, insira o nome do doador');
      return;
    }

    const productData = productOptions.find(p => p.value === product);
    if (!productData) return;

    const today = new Date();
    const dateStr = `${String(today.getDate()).padStart(2, '0')}/${String(today.getMonth() + 1).padStart(2, '0')}`;

    await saveDonation({
      profileId,
      product: productData.label,
      quantity: parseFloat(quantity) || 0,
      unit: productData.unit,
      points: calculatedPoints,
      date: dateStr,
      donor,
      hasPenalty,
      originalPoints: hasPenalty
        ? productData.points * parseFloat(quantity)
        : null
    });

    addDonation(profileId || '', {
      product: productData.label,
      quantity: parseFloat(quantity) || 0,
      unit: productData.unit,
      points: calculatedPoints,
      date: dateStr,
      donor: donor,
      hasPenalty: hasPenalty,
      originalPoints: hasPenalty ? productData.points * parseFloat(quantity) : undefined,
    });

    navigate(`/profile/${profileId}`);
  };

  const productData = productOptions.find(p => p.value === product);

  return (
    <div className="h-full flex flex-col bg-[#F5F1E8]">
      <div className="p-4 flex items-center gap-2">
        <button onClick={() => navigate(`/profile/${profileId}`)} className="text-[#6B9B7C]">
          <ChevronLeft size={32} />
        </button>
        <h1 className="text-2xl font-bold">Voltar</h1>
      </div>

      <div className="flex-1 p-6 space-y-6 overflow-auto">
        <div className="flex justify-center">
          <div className="bg-[#6B9B7C] rounded-full px-12 py-6 flex items-center justify-center">
            <img src={doeImg} alt="DOE" className="h-12 object-contain" />
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <label className="text-xl font-bold block mb-2">Produto*:</label>
            <select
              value={product}
              onChange={(e) => setProduct(e.target.value as ProductCategory)}
              className="w-full px-6 py-3 rounded-full border-2 border-black bg-white text-lg outline-none"
            >
              {productOptions.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-xl font-bold block mb-2">Quantidade*:</label>
            <input
              type="number"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              min="1"
              step="0.1"
              className="w-full px-6 py-3 rounded-full border-2 border-black bg-white text-lg outline-none"
            />
            <div className="text-sm text-gray-600 mt-1 ml-4">
              Unidade: {productData?.unit}
            </div>
          </div>

          <div>
            <label className="text-xl font-bold block mb-2">Nome do doador*:</label>
            <input
              type="text"
              value={donor}
              onChange={(e) => setDonor(e.target.value)}
              placeholder="Digite o nome completo"
              className="w-full px-6 py-3 rounded-full border-2 border-black bg-white text-lg outline-none"
            />
          </div>

          <div>
            <label className="text-xl font-bold block mb-2">Penalidade:</label>
            <select
              value={penalty}
              onChange={(e) => setPenalty(e.target.value)}
              className="w-full px-6 py-3 rounded-full border-2 border-black bg-white text-lg outline-none"
            >
              {penaltyOptions.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            {penalty !== 'none' && (
              <div className="text-sm text-[#C8374D] mt-1 ml-4 font-bold">
                Penalidade aplicada: -50% - 5 pontos
              </div>
            )}
          </div>

          <div>
            <label className="text-xl font-bold block mb-2">Pontuação calculada:</label>
            <div
              className={`w-full px-6 py-3 rounded-full border-2 border-black bg-gray-100 text-lg font-bold text-center ${
                hasPenalty ? 'text-[#C8374D]' : 'text-black'
              }`}
            >
              {calculatedPoints} pontos
            </div>
          </div>
        </div>

        <button
          onClick={handleSubmit}
          className="w-full bg-[#6B9B7C] text-white py-4 rounded-full text-xl font-bold hover:bg-[#5A8A6B] transition-colors"
        >
          Adicionar
        </button>
      </div>
    </div>
  );
}
