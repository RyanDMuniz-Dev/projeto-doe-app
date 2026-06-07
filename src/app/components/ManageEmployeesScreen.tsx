import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ChevronLeft, Plus, Trash2 } from 'lucide-react';
import { useDonations } from '../context/DonationContext';

export default function ManageEmployeesScreen() {
  const navigate = useNavigate();
  const { profiles, addEmployee, deleteEmployee } = useDonations();
  const [newEmployeeName, setNewEmployeeName] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);

  const employees = profiles.filter(p => p.isEmployee);

  const handleAddEmployee = async () => {
    if (!newEmployeeName.trim()) {
      alert('Por favor, insira o nome do funcionário');
      return;
    }
    await addEmployee(newEmployeeName.trim());
    setNewEmployeeName('');
    setShowAddForm(false);
  };

  const handleDeleteEmployee = async (profileId: string, name: string) => {
    if (window.confirm(`Tem certeza que deseja excluir o funcionário ${name}?`)) {
      await deleteEmployee(profileId);
    }
  };

  return (
    <div className="h-full flex flex-col bg-[#F5F1E8]">
      <div className="p-4 flex items-center gap-2">
        <button onClick={() => navigate('/ranking')} className="text-[#6B9B7C]">
          <ChevronLeft size={32} />
        </button>
        <h1 className="text-2xl font-bold">Gerenciar Funcionários</h1>
      </div>

      <div className="flex-1 p-6 space-y-4 overflow-auto pb-24">
        <div className="bg-white rounded-3xl p-6 border-2 border-black">
          <h2 className="text-xl font-bold mb-4">Funcionários Cadastrados</h2>

          {employees.length === 0 ? (
            <div className="text-center text-gray-500 py-8">
              Nenhum funcionário cadastrado
            </div>
          ) : (
            <div className="space-y-3">
              {employees.map((employee) => (
                <div
                  key={employee.id}
                  className="flex items-center justify-between p-4 bg-[#F5F1E8] rounded-xl"
                >
                  <div className="flex items-center gap-3">
                    <div className="text-3xl">{employee.emoji}</div>
                    <div className="font-bold text-lg">{employee.name}</div>
                  </div>
                  <button
                    onClick={() => handleDeleteEmployee(employee.id, employee.name)}
                    className="bg-[#C8374D] text-white p-2 rounded-full hover:bg-[#B82F42] transition-colors"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {showAddForm && (
          <div className="bg-white rounded-3xl p-6 border-2 border-black space-y-4">
            <h2 className="text-xl font-bold">Adicionar Novo Funcionário</h2>
            <input
              type="text"
              value={newEmployeeName}
              onChange={(e) => setNewEmployeeName(e.target.value)}
              placeholder="Nome completo do funcionário"
              className="w-full px-6 py-3 rounded-full border-2 border-black bg-white text-lg outline-none"
              autoFocus
            />
            <div className="flex gap-3">
              <button
                onClick={handleAddEmployee}
                className="flex-1 bg-[#6B9B7C] text-white py-3 rounded-full font-bold hover:bg-[#5A8A6B] transition-colors"
              >
                Adicionar
              </button>
              <button
                onClick={() => {
                  setShowAddForm(false);
                  setNewEmployeeName('');
                }}
                className="flex-1 bg-gray-400 text-white py-3 rounded-full font-bold hover:bg-gray-500 transition-colors"
              >
                Cancelar
              </button>
            </div>
          </div>
        )}
      </div>

      <button
        onClick={() => setShowAddForm(true)}
        className="fixed bottom-8 right-8 w-16 h-16 bg-[#6B9B7C] rounded-full flex items-center justify-center shadow-lg hover:bg-[#5A8A6B] transition-colors"
      >
        <Plus className="text-white" size={32} />
      </button>
    </div>
  );
}
