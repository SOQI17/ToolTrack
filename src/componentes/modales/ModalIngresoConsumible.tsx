import React from 'react';
import { PackagePlus } from 'lucide-react';
import type { ConsumableItem } from '../../tipos';

interface ModalIngresoConsumibleProps {
  setShowRestockModal: (show: boolean) => void;
  selectedConsumable: ConsumableItem;
  restockData: { quantity: number; note: string };
  setRestockData: React.Dispatch<React.SetStateAction<{ quantity: number; note: string }>>;
  handleRestockConsumable: () => void;
  appZoom: number;
}

export const ModalIngresoConsumible: React.FC<ModalIngresoConsumibleProps> = ({
  setShowRestockModal,
  selectedConsumable,
  restockData,
  setRestockData,
  handleRestockConsumable,
  appZoom
}) => {
  return (
    <div
      className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-in fade-in"
      style={{ zoom: 1 / appZoom } as React.CSSProperties}
      onClick={() => setShowRestockModal(false)}
    >
      <div
        className="bg-white p-8 rounded-3xl shadow-2xl w-full max-w-sm border border-slate-200"
        onClick={e => e.stopPropagation()}
      >
        <div className="text-center mb-6">
          <div className="w-16 h-16 bg-gradient-to-br from-emerald-50 to-emerald-100 border border-emerald-200 rounded-2xl flex items-center justify-center mx-auto mb-4 text-emerald-600 shadow-sm">
            <PackagePlus size={28}/>
          </div>
          <h3 className="font-black text-2xl text-slate-900 leading-tight tracking-tight">Ingreso de Insumo</h3>
          <p className="text-emerald-600 font-bold mt-1 text-sm">{selectedConsumable.name}</p>
          {selectedConsumable.partNumber && (
            <p className="text-slate-400 font-mono text-[10px] mt-0.5">P/N: {selectedConsumable.partNumber}</p>
          )}
        </div>

        <div className="bg-slate-50 rounded-xl p-5 border border-slate-200 mb-6 flex justify-between items-center shadow-inner">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Stock actual:</span>
          <span className="text-3xl font-black dm-text tracking-tight">
            {selectedConsumable.quantity} <span className="text-sm text-slate-500 font-semibold">{selectedConsumable.unit}</span>
          </span>
        </div>

        <div className="space-y-5">
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-1.5">
              Unidades a ingresar
            </label>
            <input
              type="number"
              min="1"
              className="w-full px-4 py-3 border border-slate-300 bg-white rounded-xl focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 outline-none font-mono font-black text-2xl text-center shadow-sm text-emerald-700"
              value={restockData.quantity}
              onChange={e => setRestockData({ ...restockData, quantity: parseInt(e.target.value) || 1 })}
            />
          </div>

          <div>
            <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-1.5">
              Referencia / Proveedor <span className="text-slate-300 normal-case tracking-normal font-normal">(opcional)</span>
            </label>
            <input
              type="text"
              placeholder="Ej. Orden de compra #123"
              className="w-full px-4 py-3 border border-slate-300 bg-white rounded-xl text-sm font-medium focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 outline-none shadow-sm"
              value={restockData.note}
              onChange={e => setRestockData({ ...restockData, note: e.target.value })}
            />
          </div>

          <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 flex justify-between items-center">
            <span className="text-xs font-bold text-emerald-700 uppercase tracking-widest">Nuevo stock</span>
            <span className="text-2xl font-black text-emerald-700">
              {selectedConsumable.quantity + (restockData.quantity || 0)} <span className="text-xs font-semibold">{selectedConsumable.unit}</span>
            </span>
          </div>
        </div>

        <div className="flex gap-3 mt-8">
          <button
            onClick={() => setShowRestockModal(false)}
            className="flex-1 py-3.5 bg-white border border-slate-300 text-slate-700 text-sm font-bold rounded-xl hover:bg-slate-100 shadow-sm transition-colors"
          >
            Cancelar
          </button>
          <button
            onClick={handleRestockConsumable}
            disabled={restockData.quantity <= 0}
            className="flex-1 py-3.5 bg-emerald-600 text-white text-sm font-black rounded-xl hover:bg-emerald-700 shadow-lg shadow-emerald-600/30 disabled:opacity-50 transition-all"
          >
            Confirmar Ingreso
          </button>
        </div>
      </div>
    </div>
  );
};
