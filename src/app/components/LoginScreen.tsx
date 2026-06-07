import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Eye, EyeOff } from 'lucide-react';
import { login } from "../firebase/adminService";
import gatoImg from '../../imports/gato_doe.jpeg';

export default function LoginScreen() {
  const [showPassword, setShowPassword] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {

      const success = await login(
        username,
        password
      );

      if (success) {

        localStorage.setItem(
          "logged",
          "true"
        );

        navigate("/ranking");

      } else {

        alert(
          "Usuário ou senha inválidos"
        );

      }

    } catch (error) {

      console.error(error);

      alert(
        "Erro ao realizar login"
      );

    }
  };

  return (
    <div className="h-full w-full bg-[#6B9B7C] flex items-center justify-center px-8">
      <div className="w-full max-w-md space-y-6">
        <div className="flex justify-center mb-12">
          <div className="w-32 h-32 rounded-full bg-white flex items-center justify-center shadow-lg overflow-hidden">
            <img src={gatoImg} alt="Gato" className="w-full h-full object-cover" />
          </div>
        </div>

        <input
          type="text"
          placeholder="Usuário"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-full px-6 py-4 rounded-full bg-white/90 text-[#6B9B7C] placeholder:text-[#6B9B7C]/60 outline-none shadow-md"
        />

        <div className="relative">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Senha"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
            className="w-full px-6 py-4 rounded-full bg-white/90 text-[#6B9B7C] placeholder:text-[#6B9B7C]/60 outline-none pr-14 shadow-md"
          />
          <button
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-600"
          >
            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        </div>

        <button
          onClick={handleLogin}
          className="w-full px-6 py-4 rounded-full bg-white/90 text-[#C8374D] font-bold text-lg hover:bg-white transition-colors shadow-md"
        >
          Entrar
        </button>
      </div>
    </div>
  );
}
