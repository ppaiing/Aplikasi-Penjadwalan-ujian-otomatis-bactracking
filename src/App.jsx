import { useState } from 'react';
import { Calendar, Clock, Users, Play, Trash2, Plus, CheckCircle, AlertCircle, User, BookOpen, Search, X } from 'lucide-react';
import { initialStudents, initialCourses, initialRooms, initialTimeSlots } from './data/mockData';

export default function ExamScheduler() {
  const [students] = useState(initialStudents);
  const [courses] = useState(initialCourses);
  const [rooms, setRooms] = useState(initialRooms);
  const [timeSlots] = useState(initialTimeSlots);
  
  const [schedule, setSchedule] = useState([]);
  const [isScheduling, setIsScheduling] = useState(false);
  
  // State untuk Pencarian & Seleksi Mahasiswa
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [searchTerm, setSearchTerm] = useState(""); 
  const [newRoom, setNewRoom] = useState({ name: '', capacity: 0 });

  // --- LOGIKA FILTER PENCARIAN ---
  const filteredStudents = students.filter(student => 
    student.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    student.nim.includes(searchTerm)
  );

  // --- LOGIKA UTAMA (TIDAK BERUBAH) ---

  // 1. Identifikasi setiap "Kelas Ujian" (Gabungan Kode MK + Nama Kelas)
  const getExamClasses = () => {
    const examMap = {};

    students.forEach(student => {
      student.courses.forEach(c => {
        // KUNCI UTAMA: Gabungan Kode + Kelas (Contoh: BW6042503-7B)
        const uniqueKey = `${c.code}-${c.className}`;
        
        if (!examMap[uniqueKey]) {
          examMap[uniqueKey] = {
            uniqueId: uniqueKey,
            code: c.code,
            className: c.className,
            name: courses.find(course => course.code === c.code)?.name || c.code,
            students: []
          };
        }
        // Masukkan mahasiswa ke kelas ujian ini
        examMap[uniqueKey].students.push(student);
      });
    });

    // Ubah object ke array agar bisa diloop
    return Object.values(examMap);
  };

  const scheduleExams = () => {
    setIsScheduling(true);
    
    setTimeout(() => {
      const examList = getExamClasses(); // Kita pakai daftar yang sudah dipisah per kelas
      const assignments = new Array(examList.length).fill(null);
      
      // Cek konflik: Apakah mahasiswa yang sama ujian di jam yang sama?
      const hasStudentConflict = (examIdx1, examIdx2) => {
        const students1 = examList[examIdx1].students.map(s => s.id);
        const students2 = examList[examIdx2].students.map(s => s.id);
        
        // Jika ada satu saja mahasiswa yang ada di kedua ujian ini, maka bentrok
        return students1.some(id => students2.includes(id));
      };

      const isValid = (examIdx, slot, roomIds) => {
        const exam = examList[examIdx];
        
        // 1. Cek Kapasitas
        const totalCapacity = roomIds.reduce((sum, rid) => {
          const room = rooms.find(r => r.id === rid);
          return sum + (room ? room.capacity : 0);
        }, 0);
        if (totalCapacity < exam.students.length) return false;
        
        // 2. Cek Konflik dengan ujian yang sudah dijadwalkan
        for (let i = 0; i < examIdx; i++) {
          if (assignments[i] && assignments[i].slot === slot) {
            const usedRooms = assignments[i].rooms;
            
            // Konflik Ruangan
            if (roomIds.some(rid => usedRooms.includes(rid))) return false;
            
            // Konflik Mahasiswa (Mahasiswa tidak bisa di 2 tempat sekaligus)
            if (hasStudentConflict(i, examIdx)) return false;
          }
        }
        return true;
      };
      
      const findRoomCombination = (exam, slot) => {
        const sortedRooms = [...rooms].sort((a, b) => b.capacity - a.capacity);
        
        const findCombination = (idx, current, remaining) => {
          if (remaining <= 0) return current;
          if (idx >= sortedRooms.length) return null;
          
          const room = sortedRooms[idx];
          const examIdx = examList.findIndex(e => e.uniqueId === exam.uniqueId);
          
          if (isValid(examIdx, slot, [...current, room.id])) {
            const withRoom = findCombination(idx + 1, [...current, room.id], remaining - room.capacity);
            if (withRoom) return withRoom;
          }
          return findCombination(idx + 1, current, remaining);
        };
        
        return findCombination(0, [], exam.students.length);
      };
      
      const backtrack = (examIdx) => {
        if (examIdx === examList.length) return true;
        
        const exam = examList[examIdx];
        
        for (let slotIdx = 0; slotIdx < timeSlots.length; slotIdx++) {
          const slot = timeSlots[slotIdx];
          const roomCombination = findRoomCombination(exam, slot);
          
          if (roomCombination) {
            assignments[examIdx] = { slot, rooms: roomCombination };
            if (backtrack(examIdx + 1)) return true;
            assignments[examIdx] = null;
          }
        }
        return false;
      };
      
      const success = backtrack(0);
      
      if (success) {
        const scheduleData = assignments.map((assignment, idx) => ({
          examInfo: examList[idx], // Berisi info Course + Class + List Mahasiswa
          timeSlot: assignment.slot,
          rooms: assignment.rooms.map(rid => rooms.find(r => r.id === rid))
        }));
        setSchedule(scheduleData);
      } else {
        setSchedule([]);
        alert("Gagal! Coba tambah slot waktu atau ruangan.");
      }
      
      setIsScheduling(false);
    }, 800);
  };

  const addRoom = () => {
    if (newRoom.name && newRoom.capacity > 0) {
      setRooms([...rooms, { ...newRoom, id: Date.now() }]);
      setNewRoom({ name: '', capacity: 0 });
    }
  };

  const removeRoom = (id) => {
    setRooms(rooms.filter(r => r.id !== id));
    setSchedule([]);
  };

  // Helper untuk mendapatkan jadwal spesifik mahasiswa
  const getStudentSchedule = (studentId) => {
    if (!studentId || schedule.length === 0) return [];
    return schedule.filter(item => 
      item.examInfo.students.some(s => s.id === studentId)
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6 font-sans">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 mb-6">
          <div className="flex items-center gap-3 mb-2">
            <Calendar className="w-8 h-8 text-blue-600" />
            <h1 className="text-3xl font-bold text-gray-800">Sistem Penjadwalan Ujian</h1>
          </div>
          <p className="text-gray-500 ml-11">Algoritma otomatis berbasis Kelas & Mata Kuliah</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          
          {/* --- PANEL KIRI: DAFTAR MAHASISWA (DENGAN SEARCH) --- */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 flex flex-col h-[600px]"> 
            
            {/* Header Pencarian (Fixed di atas box) */}
            <div className="p-6 border-b border-gray-100 bg-white rounded-t-xl sticky top-0 z-10">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <User className="w-5 h-5 text-blue-600" />
                  <h2 className="text-xl font-semibold text-gray-800">Daftar Mahasiswa</h2>
                </div>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-bold">
                  {students.length} Total
                </span>
              </div>

              {/* Input Pencarian */}
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="h-4 w-4 text-gray-400" />
                </div>
                <input
                  type="text"
                  placeholder="Cari NIM atau Nama..."
                  className="block w-full pl-10 pr-10 py-2 border border-gray-300 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all text-sm"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                {searchTerm && (
                  <button 
                    onClick={() => setSearchTerm('')}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
              
              {/* Info Hasil Pencarian */}
              {searchTerm && (
                <div className="text-xs text-gray-500 mt-2">
                  Ditemukan: {filteredStudents.length} mahasiswa
                </div>
              )}
            </div>
            
            {/* List Mahasiswa (Scrollable) */}
            <div className="flex-1 overflow-y-auto p-4 custom-scrollbar bg-gray-50/50">
              {filteredStudents.length > 0 ? (
                <div className="space-y-2">
                  {filteredStudents.map(student => (
                    <div 
                      key={student.id} 
                      onClick={() => setSelectedStudent(selectedStudent?.id === student.id ? null : student)}
                      className={`p-3 rounded-lg cursor-pointer transition-all border ${
                        selectedStudent?.id === student.id 
                          ? 'bg-blue-50 border-blue-500 ring-1 ring-blue-500 shadow-sm' 
                          : 'bg-white border-gray-200 hover:border-blue-300 hover:shadow-sm'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                         {/* Avatar Inisial */}
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 ${
                          selectedStudent?.id === student.id ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-600'
                        }`}>
                          {student.name.charAt(0)}
                        </div>
                        
                        <div className="flex-1 min-w-0">
                          <p className={`font-bold truncate ${selectedStudent?.id === student.id ? 'text-blue-800' : 'text-gray-800'}`}>
                            {student.name}
                          </p>
                          <p className="text-xs text-gray-500 font-mono">{student.nim}</p>
                        </div>
                      </div>

                      {/* Detail MK Mahasiswa (Expanded) */}
                      {selectedStudent?.id === student.id && (
                        <div className="mt-3 pt-3 border-t border-blue-200/50">
                          <p className="text-[10px] font-bold text-gray-400 mb-2 uppercase tracking-wide">Mata Kuliah Diambil:</p>
                          <div className="space-y-1">
                            {student.courses.map((c, idx) => (
                              <div key={idx} className="text-xs flex justify-between bg-white/50 p-2 rounded border border-blue-100">
                                 <span className="text-gray-700 font-medium truncate pr-2">
                                   {courses.find(course => course.code === c.code)?.name}
                                 </span>
                                 <span className="bg-blue-100 text-blue-700 px-1.5 py-0.5 rounded text-[10px] font-bold whitespace-nowrap">
                                   {c.className}
                                 </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-gray-400 text-center">
                  <User className="w-12 h-12 mb-2 opacity-20" />
                  <p className="text-sm">Mahasiswa tidak ditemukan.</p>
                </div>
              )}
            </div>
          </div>

          {/* Panel Kanan: Daftar Ruangan */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 flex flex-col h-[600px]">
            <div className="flex items-center gap-2 mb-4 flex-shrink-0">
              <Users className="w-5 h-5 text-green-600" />
              <h2 className="text-xl font-semibold text-gray-800">Ruangan Ujian</h2>
            </div>
            
            <div className="space-y-3 mb-4 flex-1 overflow-y-auto pr-2 custom-scrollbar">
              {rooms.map(room => (
                <div key={room.id} className="flex items-center justify-between bg-gray-50 p-3 rounded-lg border border-gray-200">
                  <div>
                    <p className="font-bold text-gray-700">{room.name}</p>
                    <p className="text-xs text-gray-500">Kapasitas: {room.capacity}</p>
                  </div>
                  <button onClick={() => removeRoom(room.id)} className="text-red-400 hover:text-red-600 p-1">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>

            <div className="border-t pt-4 flex-shrink-0">
              <div className="grid grid-cols-2 gap-2 mb-2">
                <input
                  type="text"
                  placeholder="Nama Ruang"
                  value={newRoom.name}
                  onChange={(e) => setNewRoom({...newRoom, name: e.target.value})}
                  className="px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-green-500 outline-none"
                />
                <input
                  type="number"
                  placeholder="Kapasitas"
                  value={newRoom.capacity || ''}
                  onChange={(e) => setNewRoom({...newRoom, capacity: parseInt(e.target.value) || 0})}
                  className="px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-green-500 outline-none"
                />
              </div>
              <button onClick={addRoom} className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 flex items-center justify-center gap-2 text-sm font-bold">
                <Plus className="w-4 h-4" /> Tambah Ruangan
              </button>
            </div>
          </div>
        </div>

         {/* Info Statistik Dashboard */}
           <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl shadow-lg p-6 mb-6 text-white">
           <div className="grid grid-cols-3 gap-4 text-center">
             <div>
               <p className="text-3xl font-bold">{students.length}</p>
               <p className="text-sm opacity-90">Total Mahasiswa</p>
             </div>
             <div>
               <p className="text-3xl font-bold">{[...new Set(students.flatMap(s => s.courses))].length}</p>
               <p className="text-sm opacity-90">Mata Kuliah Unik</p>
             </div>
             <div>
               <p className="text-3xl font-bold">{rooms.reduce((sum, r) => sum + r.capacity, 0)}</p>
               <p className="text-sm opacity-90">Total Kapasitas</p>
             </div>
           </div>
         </div>

        {/* Generate Button */}
        <button
          onClick={scheduleExams}
          disabled={isScheduling || students.length === 0}
          className="w-full mb-8 bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-4 rounded-xl shadow-lg hover:shadow-xl hover:scale-[1.01] transition-all disabled:opacity-50 disabled:scale-100 flex items-center justify-center gap-3 text-lg font-bold"
        >
          {isScheduling ? (
            <span className="animate-pulse">Sedang Menyusun Jadwal...</span>
          ) : (
            <>
              <Play className="w-6 h-6" /> Generate Jadwal Otomatis
            </>
          )}
        </button>

        {/* HASIL JADWAL */}
        {schedule.length > 0 && (
          <div className="grid lg:grid-cols-3 gap-6">
            
            {/* 1. Jadwal Personal (Jika Mahasiswa Dipilih) */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 sticky top-6">
                {/* HEADER (TETAP DIAM) */}
                <div className="flex items-center gap-2 mb-4 border-b pb-4">
                  <User className="w-5 h-5 text-purple-600" />
                  <h3 className="font-bold text-gray-800">
                    {selectedStudent ? `Jadwal: ${selectedStudent.name}` : "Pilih Mahasiswa"}
                  </h3>
                </div>

                {selectedStudent ? (
                  /* CONTAINER SCROLLABLE JADWAL */
                  <div className="space-y-3 max-h-[70vh] overflow-y-auto pr-2 custom-scrollbar">
                    {getStudentSchedule(selectedStudent.id).map((item, idx) => (
                      <div key={idx} className="bg-purple-50 p-3 rounded-lg border border-purple-100">
                        <div className="flex justify-between items-start mb-1">
                          <h4 className="font-bold text-gray-800 text-sm">{item.examInfo.name}</h4>
                          <span className="bg-purple-200 text-purple-800 text-[10px] px-2 py-0.5 rounded-full font-bold">
                            Kelas {item.examInfo.className}
                          </span>
                        </div>
                        <div className="text-xs text-gray-600 flex items-center gap-1 mt-2">
                          <Clock className="w-3 h-3" /> {item.timeSlot}
                        </div>
                        <div className="text-xs text-gray-600 flex items-center gap-1 mt-1">
                          <BookOpen className="w-3 h-3" /> Ruang: {item.rooms.map(r => r.name).join(', ')}
                        </div>
                      </div>
                    ))}
                    {getStudentSchedule(selectedStudent.id).length === 0 && (
                      <p className="text-gray-400 text-sm text-center py-4">Belum ada jadwal untuk mahasiswa ini.</p>
                    )}
                  </div>
                ) : (
                  <p className="text-gray-400 text-sm italic text-center py-8">
                    Cari dan pilih nama mahasiswa di daftar kiri untuk melihat jadwal personalnya.
                  </p>
                )}
              </div>
            </div>

            {/* 2. Jadwal Lengkap */}
            <div className="lg:col-span-2 space-y-4">
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <h2 className="text-xl font-bold text-gray-800">Jadwal Lengkap Semua Kelas</h2>
              </div>

              {schedule.map((item, idx) => (
                <div key={idx} className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 hover:border-blue-300 transition-colors">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-lg font-bold text-gray-800">{item.examInfo.name}</h3>
                        <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs font-bold border border-blue-200">
                          KELAS {item.examInfo.className}
                        </span>
                      </div>
                      <p className="text-sm text-gray-500 font-mono">{item.examInfo.code}</p>
                    </div>
                    
                    <div className="flex flex-col items-end gap-1">
                      <div className="flex items-center gap-2 bg-gray-100 px-3 py-1 rounded-lg">
                        <Clock className="w-4 h-4 text-gray-600" />
                        <span className="font-semibold text-gray-700 text-sm">{item.timeSlot}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t pt-3">
                    <div className="flex gap-2">
                      {item.rooms.map(room => (
                        <span key={room.id} className="text-xs font-medium bg-green-50 text-green-700 px-2 py-1 rounded border border-green-100">
                          {room.name}
                        </span>
                      ))}
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-gray-600 font-medium">
                        {item.examInfo.students.length} Peserta
                      </span>
                    </div>
                  </div>
                  
                  {/* Expandable Student List */}
                  <details className="mt-3 group">
                    <summary className="text-xs text-blue-600 cursor-pointer font-medium hover:text-blue-800 select-none flex items-center gap-1">
                      Lihat Daftar Peserta
                    </summary>
                    <div className="mt-2 pl-3 border-l-2 border-gray-100 grid grid-cols-2 gap-1">
                      {item.examInfo.students.map(s => (
                        <div key={s.id} className="text-xs text-gray-500">
                          {s.name} <span className="text-gray-300">|</span> {s.nim}
                        </div>
                      ))}
                    </div>
                  </details>
                </div>
              ))}
            </div>

          </div>
        )}
      </div>
    </div>
  );
}