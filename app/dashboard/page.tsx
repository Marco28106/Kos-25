'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, 
  BedDouble, 
  UserCheck, 
  UserMinus, 
  LogOut, 
  Search,
  Bell,
  Edit,
  X,
  Calendar,
  DollarSign,
  Check
} from 'lucide-react';
import { useRouter } from 'next/navigation';

interface Room {
  id: number;
  number: string;
  status: 'Tersedia' | 'Terisi';
  type: 'Standard' | 'Deluxe' | 'Premium';
  tenant?: string;
  price: number;
  dueDate?: string;
  isPaid: boolean;
}

export default function AdminDashboard() {
  const router = useRouter();
  const [rooms, setRooms] = useState<Room[]>([]);
  const [editingRoom, setEditingRoom] = useState<Room | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const initialRooms: Room[] = Array.from({ length: 25 }, (_, i) => ({
      id: i + 1,
      number: `A${String(i + 1).padStart(2, '0')}`,
      status: i % 3 === 0 ? 'Tersedia' : 'Terisi',
      type: (i < 10 ? 'Standard' : i < 20 ? 'Deluxe' : 'Premium') as any,
      tenant: i % 3 !== 0 ? `Penghuni ${i + 1}` : undefined,
      price: i < 10 ? 1500000 : i < 20 ? 2500000 : 4000000,
      dueDate: i % 3 !== 0 ? '2025-05-10' : undefined,
      isPaid: i % 2 === 0
    }));
    setRooms(initialRooms);
  }, []);

  const toggleStatus = (id: number) => {
    setRooms(rooms.map(room => {
      if (room.id === id) {
        const nextStatus = room.status === 'Tersedia' ? 'Terisi' : 'Tersedia';
        
        let nextDueDate = room.dueDate;
        if (nextStatus === 'Terisi') {
          const d = new Date();
          d.setMonth(d.getMonth() + 1);
          nextDueDate = d.toISOString().split('T')[0];
        }

        return { 
          ...room, 
          status: nextStatus as any, 
          tenant: nextStatus === 'Terisi' ? 'Penghuni Baru' : undefined,
          dueDate: nextStatus === 'Terisi' ? nextDueDate : undefined,
          isPaid: nextStatus === 'Tersedia' ? true : false
        };
      }
      return room;
    }));
  };

  const handleUpdateRoom = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingRoom) {
      const originalRoom = rooms.find(r => r.id === editingRoom.id);
      let updatedRoom = { ...editingRoom };

      if (originalRoom && !originalRoom.isPaid && editingRoom.isPaid && editingRoom.dueDate) {
        const d = new Date(editingRoom.dueDate);
        d.setMonth(d.getMonth() + 1);
        updatedRoom.dueDate = d.toISOString().split('T')[0];
      }

      setRooms(rooms.map(r => r.id === editingRoom.id ? updatedRoom : r));
      setEditingRoom(null);
    }
  };

  const formatIDR = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const stats = {
    total: rooms.length,
    available: rooms.filter(r => r.status === 'Tersedia').length,
    occupied: rooms.filter(r => r.status === 'Terisi').length,
  };

  return (
    <div className="bg-slate-50 min-h-screen font-sans">
      <nav className="bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="bg-blue-600 p-2 rounded-lg">
                <LayoutDashboard className="text-white" size={20} />
              </div>
              <span className="font-bold text-slate-900 tracking-tight">KOS 25 ADMIN</span>
            </div>
            <div className="flex items-center gap-4">
              <button className="text-slate-400 hover:text-slate-600"><Bell size={20} /></button>
              <div className="h-8 w-px bg-slate-200 mx-2" />
              <button 
                onClick={() => router.push('/')}
                className="flex items-center gap-2 text-sm font-medium text-rose-600 hover:bg-rose-50 px-3 py-2 rounded-lg transition-colors"
              >
                <LogOut size={18} />
                Keluar
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <motion.div whileHover={{ y: -5 }} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
            <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">Total Kamar</p>
            <h3 className="text-3xl font-bold text-slate-900 mt-1">{stats.total}</h3>
          </motion.div>
          <motion.div whileHover={{ y: -5 }} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
            <p className="text-sm font-medium text-green-600 uppercase tracking-wider">Tersedia</p>
            <div className="flex items-center justify-between">
              <h3 className="text-3xl font-bold text-slate-900 mt-1">{stats.available}</h3>
              <BedDouble className="text-green-500" size={24} />
            </div>
          </motion.div>
          <motion.div whileHover={{ y: -5 }} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
            <p className="text-sm font-medium text-blue-600 uppercase tracking-wider">Terisi</p>
            <div className="flex items-center justify-between">
              <h3 className="text-3xl font-bold text-slate-900 mt-1">{stats.occupied}</h3>
              <UserCheck className="text-blue-500" size={24} />
            </div>
          </motion.div>
        </motion.div>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row justify-between gap-4">
            <h2 className="text-lg font-bold text-slate-900">Daftar Kamar (Manajemen)</h2>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input 
                type="text" 
                placeholder="Cari nomor kamar..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 w-full sm:w-64"
              />
            </div>
          </div>

          <motion.div 
            layout
            className="p-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4"
          >
            {rooms.filter(r => r.number.toLowerCase().includes(searchTerm.toLowerCase())).map((room) => (
              <motion.div 
                layout
                key={room.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className={`p-4 rounded-xl border transition-all duration-200 ${
                  room.status === 'Terisi' && !room.isPaid
                    ? 'bg-rose-50 border-rose-200 shadow-inner ring-1 ring-rose-200 animate-pulse-subtle'
                    : room.status === 'Tersedia' 
                    ? 'bg-white border-slate-200 hover:border-green-300 shadow-sm' 
                    : 'bg-white border-slate-200 opacity-90'
                }`}
              >
                <div className="flex justify-between items-center mb-2">
                  <span className="font-bold text-lg text-slate-900">{room.number}</span>
                  <button 
                    onClick={() => setEditingRoom(room)}
                    className="text-slate-400 hover:text-blue-600 p-1.5 hover:bg-blue-50 rounded-full transition-all"
                  >
                    <Edit size={14} />
                  </button>
                </div>
                
                <div className="space-y-1.5 mb-4">
                  <p className="text-[10px] text-slate-400 uppercase font-bold tracking-tight">{room.type}</p>
                  <p className="text-xs font-bold text-slate-700 truncate">
                    {room.tenant || <span className="text-slate-300 font-normal italic">—</span>}
                  </p>
                  {room.status === 'Terisi' && (
                    <>
                      <p className="text-[10px] text-slate-500 flex items-center gap-1 font-medium">
                        <Calendar size={10} /> {room.dueDate}
                      </p>
                      <p className={`text-[9px] font-black px-1.5 py-0.5 rounded w-fit ${room.isPaid ? 'bg-green-100 text-green-700' : 'bg-rose-100 text-rose-700'}`}>
                        {room.isPaid ? 'SUDAH BAYAR' : 'BELUM BAYAR'}
                      </p>
                    </>
                  )}
                </div>
                
                <button
                  onClick={() => toggleStatus(room.id)}
                  className={`w-full flex items-center justify-center gap-2 py-2 rounded-lg text-[10px] font-bold transition-all ${
                    room.status === 'Tersedia'
                      ? 'bg-slate-900 text-white hover:bg-blue-600'
                      : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {room.status === 'Tersedia' ? <UserCheck size={12} /> : <UserMinus size={12} />}
                  {room.status === 'Tersedia' ? 'CHECK IN' : 'KOSONGKAN'}
                </button>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </main>

      <AnimatePresence>
        {editingRoom && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-50 flex items-center justify-center p-4"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden border border-slate-200"
            >
              <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                <div>
                  <h3 className="font-bold text-slate-900 text-xl">Kamar {editingRoom.number}</h3>
                  <p className="text-xs text-slate-500 font-medium">Manajemen Pembayaran & Penghuni</p>
                </div>
                <button onClick={() => setEditingRoom(null)} className="text-slate-400 hover:text-rose-600 p-2 hover:bg-rose-50 rounded-full transition-all">
                  <X size={20} />
                </button>
              </div>
              <form onSubmit={handleUpdateRoom} className="p-6 space-y-5">
                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase mb-1.5 tracking-widest">Nama Penghuni</label>
                  <input 
                    type="text"
                    value={editingRoom.tenant || ''}
                    onChange={(e) => setEditingRoom({...editingRoom, tenant: e.target.value})}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-900 transition-all font-semibold"
                    placeholder="Nama Lengkap..."
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-black text-slate-400 uppercase mb-1.5 tracking-widest">Harga Sewa</label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs font-bold">Rp</span>
                      <input 
                        type="number"
                        value={editingRoom.price}
                        onChange={(e) => setEditingRoom({...editingRoom, price: parseInt(e.target.value) || 0})}
                        className="w-full pl-9 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-900 transition-all font-semibold"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] font-black text-slate-400 uppercase mb-1.5 tracking-widest">Jatuh Tempo</label>
                    <input 
                      type="date"
                      value={editingRoom.dueDate || ''}
                      onChange={(e) => setEditingRoom({...editingRoom, dueDate: e.target.value})}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-900 transition-all font-semibold"
                    />
                  </div>
                </div>
                <div className="flex items-center justify-between p-4 bg-blue-50/50 rounded-2xl border border-blue-100">
                  <div>
                    <span className="text-sm font-bold text-slate-700 block">Status Pembayaran</span>
                    <span className="text-[10px] text-blue-600 font-medium italic">Otomatis tambah 1 bln jika lunas</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setEditingRoom({...editingRoom, isPaid: !editingRoom.isPaid})}
                    className={`px-5 py-2 rounded-full text-[10px] font-black tracking-widest uppercase transition-all shadow-sm ${
                      editingRoom.isPaid ? 'bg-green-600 text-white shadow-green-200' : 'bg-rose-600 text-white shadow-rose-200'
                    }`}
                  >
                    {editingRoom.isPaid ? 'SUDAH BAYAR' : 'BELUM BAYAR'}
                  </button>
                </div>
                <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-2xl transition-all shadow-xl shadow-blue-200 flex items-center justify-center gap-2 group">
                  <Check size={18} className="group-hover:scale-125 transition-transform" />
                  Simpan Perubahan
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}