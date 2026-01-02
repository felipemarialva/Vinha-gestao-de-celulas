
import React, { useState } from 'react';
import { Save, CheckCircle, Users, UserPlus, Heart, Wallet, MessageSquare } from 'lucide-react';

const Reports: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    attendees: 0,
    visitors: 0,
    decisions: 0,
    offerings: '',
    prayerRequests: '',
    observations: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="space-y-6">
      <header>
        <h2 className="text-2xl font-bold text-indigo-900">Relatório de Célula</h2>
        <p className="text-gray-500">Registre o mover de Deus no último encontro.</p>
      </header>

      {submitted ? (
        <div className="bg-emerald-50 border border-emerald-200 p-8 rounded-3xl flex flex-col items-center text-center space-y-4 animate-in zoom-in">
          <div className="w-16 h-16 bg-emerald-500 text-white rounded-full flex items-center justify-center shadow-lg">
            <CheckCircle size={32} />
          </div>
          <h3 className="text-xl font-bold text-emerald-900">Relatório Enviado!</h3>
          <p className="text-emerald-700 text-sm">Os dados foram enviados para seu supervisor e pastor.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 uppercase flex items-center gap-1">
                  <Users size={12} /> Presentes
                </label>
                <input 
                  type="number" 
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  value={formData.attendees}
                  onChange={(e) => setFormData({...formData, attendees: Number(e.target.value)})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 uppercase flex items-center gap-1">
                  <UserPlus size={12} /> Visitantes
                </label>
                <input 
                  type="number" 
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  value={formData.visitors}
                  onChange={(e) => setFormData({...formData, visitors: Number(e.target.value)})}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 uppercase flex items-center gap-1">
                  <Heart size={12} /> Decisões
                </label>
                <input 
                  type="number" 
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  value={formData.decisions}
                  onChange={(e) => setFormData({...formData, decisions: Number(e.target.value)})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 uppercase flex items-center gap-1">
                  <Wallet size={12} /> Oferta (R$)
                </label>
                <input 
                  type="text" 
                  placeholder="0,00"
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  value={formData.offerings}
                  onChange={(e) => setFormData({...formData, offerings: e.target.value})}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-500 uppercase flex items-center gap-1">
                <MessageSquare size={12} /> Pedidos de Oração
              </label>
              <textarea 
                rows={3}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="Nomes e motivos..."
                value={formData.prayerRequests}
                onChange={(e) => setFormData({...formData, prayerRequests: e.target.value})}
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-500 uppercase">Observações Gerais</label>
              <textarea 
                rows={2}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="Algum destaque do encontro?"
                value={formData.observations}
                onChange={(e) => setFormData({...formData, observations: e.target.value})}
              />
            </div>
          </div>

          <button 
            type="submit"
            className="w-full py-4 bg-indigo-700 text-white font-bold rounded-2xl flex items-center justify-center gap-2 shadow-lg active:scale-95 transition-transform"
          >
            <Save size={20} /> ENVIAR RELATÓRIO
          </button>
        </form>
      )}

      <div className="pt-4">
        <h3 className="text-lg font-bold text-gray-800 mb-4">Relatórios Anteriores</h3>
        <div className="space-y-3">
          {[1, 2].map((i) => (
            <div key={i} className="bg-white p-4 rounded-2xl border border-gray-100 flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-indigo-600 block">SEM. {i + 10}</span>
                <span className="text-sm font-medium text-gray-800">Célula Boas Novas</span>
              </div>
              <div className="text-right">
                <span className="text-xs text-gray-500 block">15/05/2024</span>
                <span className="text-xs font-bold text-emerald-600">ENVIADO</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Reports;
