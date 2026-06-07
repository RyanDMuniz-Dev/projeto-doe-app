import { useNavigate } from 'react-router';
import { ChevronRight } from 'lucide-react';
import { useEffect } from 'react';
import doeImg from "../../imports/logo_doe.jpeg";

export default function SplashScreen() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      const logged =
        localStorage.getItem("logged");

      if (logged === "true") {
        navigate("/ranking");
      } else {
        navigate("/login");
      }
    }, 1500);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="h-full w-full bg-[#C8374D] flex flex-col items-center justify-between py-12 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-64 h-64 bg-[#A82F40] rounded-full -translate-x-32 -translate-y-32"></div>

      <div className="flex-1 flex flex-col items-center justify-center z-10 px-8">
        <div className="text-center mb-8">
          <h1 className="text-white text-5xl font-bold tracking-widest mb-4">PROJETO</h1>
          <div className="flex items-center justify-center">
            <img src={doeImg} alt="DOE" className="h-24 object-contain" />
          </div>
        </div>
      </div>

      <div className="z-10 px-8 w-full">
        <h2 className="text-white text-3xl font-bold text-center mb-8">Boas vindas!</h2>
        <button
          onClick={() => navigate('/login')}
          className="w-full bg-white rounded-full py-4 flex items-center justify-center gap-2 hover:bg-gray-100 transition-colors shadow-lg"
        >
          <ChevronRight className="text-[#C8374D]" size={32} />
        </button>
      </div>
    </div>
  );
}
