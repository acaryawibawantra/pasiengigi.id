'use client';

import { useState } from 'react';
import { Heart, ArrowLeft, Calendar, MapPin, Eye, Edit, Trash2, AlertCircle, CheckCircle, Image as ImageIcon, Users } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function DetailComplaintPage({ params }) {
  const router = useRouter();
  
  // Dummy data (nanti dari backend berdasarkan params.id)
  const complaint = {
    id: params.id || 1,
    complaint: 'Gigi Berlubang (Karies)',
    urgency: 'high', // high, normal, low
    description: 'Nyeri pada gigi geraham kanan saat mengunyah. Sensitif terhadap dingin. Sudah berlangsung sekitar 2 minggu. Lubangnya terlihat berwarna hitam dan cukup dalam.',
    hasPhoto: true,
    photoUrl: 'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=400',
    status: 'active', // active, matched, completed
    postedDate: '2024-01-18',
    viewCount: 15,
    interestedMahasiswa: 3,
    matchedWith: null, // Will have data if status is 'matched'
    completedDate: null
  };

  const getStatusBadge = (status) => {
    switch(status) {
      case 'active':
        return (
          <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-green-100 text-green-700 border border-green-200">
            <CheckCircle className="w-4 h-4 mr-2" />
            Mencari Mahasiswa
          </span>
        );
      case 'matched':
        return (
          <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-blue-100 text-blue-700 border border-blue-200">
            <CheckCircle className="w-4 h-4 mr-2" />
            Sudah Match
          </span>
        );
      case 'completed':
        return (
          <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-purple-100 text-purple-700 border border-purple-200">
            <CheckCircle className="w-4 h-4 mr-2" />
            Selesai
          </span>
        );
      default:
        return null;
    }
  };

  const getUrgencyBadge = (urgency) => {
    switch(urgency) {
      case 'high':
        return (
          <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-red-100 text-red-700 border border-red-200">
            <AlertCircle className="w-4 h-4 mr-2" />
            Urgent - Sangat Sakit
          </span>
        );
      case 'normal':
        return (
          <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-yellow-100 text-yellow-700 border border-yellow-200">
            <AlertCircle className="w-4 h-4 mr-2" />
            Sedang - Cukup Mengganggu
          </span>
        );
      case 'low':
        return (
          <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-green-100 text-green-700 border border-green-200">
            <CheckCircle className="w-4 h-4 mr-2" />
            Ringan - Tidak Mendesak
          </span>
        );
      default:
        return null;
    }
  };

  const handleDelete = () => {
    if (confirm('Apakah Anda yakin ingin menghapus keluhan ini? Tindakan ini tidak dapat dibatalkan.')) {
      alert('Keluhan berhasil dihapus! (Akan terhubung dengan backend)');
      router.push('/dashboard/pasien/my-complaints');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-5">
      {/* Back Button */}
      <div className="max-w-5xl mx-auto mb-6">
        <Link 
          href="/dashboard/pasien/my-complaints"
          className="inline-flex items-center space-x-2 text-gray-600 hover:text-teal-600 transition"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="font-medium">Kembali ke Keluhan Saya</span>
        </Link>
      </div>

      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex items-center space-x-2 mb-6">
          <Heart className="w-8 h-8 text-teal-500" />
          <span className="text-2xl font-bold text-teal-600">PasienGigi.id</span>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left Column - Info */}
          <div className="space-y-6">
            {/* Status Card */}
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <h3 className="font-bold text-gray-900 mb-4">Status Keluhan</h3>
              <div className="space-y-3">
                {getStatusBadge(complaint.status)}
                {getUrgencyBadge(complaint.urgency)}
              </div>
            </div>

            {/* Stats */}
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <h3 className="font-bold text-gray-900 mb-4">Statistik</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600 flex items-center">
                    <Calendar className="w-4 h-4 mr-2" />
                    Diposting
                  </span>
                  <span className="text-sm font-medium text-gray-900">
                    {new Date(complaint.postedDate).toLocaleDateString('id-ID', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric'
                    })}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600 flex items-center">
                    <Eye className="w-4 h-4 mr-2" />
                    Dilihat
                  </span>
                  <span className="text-sm font-medium text-gray-900">{complaint.viewCount}x</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600 flex items-center">
                    <Users className="w-4 h-4 mr-2" />
                    Mahasiswa Tertarik
                  </span>
                  <span className="text-sm font-medium text-teal-600">{complaint.interestedMahasiswa} orang</span>
                </div>
              </div>
            </div>

            {/* Matched Info */}
            {complaint.status === 'matched' && complaint.matchedWith && (
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
                <h3 className="font-bold text-blue-900 mb-3">Sudah Match!</h3>
                <p className="text-sm text-blue-700">
                  <strong>Mahasiswa:</strong> {complaint.matchedWith}
                </p>
                <p className="text-xs text-blue-600 mt-2">
                  Silakan hubungi mahasiswa untuk mengatur jadwal perawatan
                </p>
              </div>
            )}

            {/* Action Buttons */}
            {complaint.status === 'active' && (
              <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                <h3 className="font-bold text-gray-900 mb-4">Aksi</h3>
                <div className="space-y-3">
                  <Link href={`/dashboard/pasien/complaints/${complaint.id}/edit`} className="block">
                    <button className="w-full px-4 py-3 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition font-medium flex items-center justify-center space-x-2">
                      <Edit className="w-4 h-4" />
                      <span>Edit Keluhan</span>
                    </button>
                  </Link>
                  <button 
                    onClick={handleDelete}
                    className="w-full px-4 py-3 border-2 border-red-300 text-red-600 rounded-lg hover:bg-red-50 transition font-medium flex items-center justify-center space-x-2"
                  >
                    <Trash2 className="w-4 h-4" />
                    <span>Hapus Keluhan</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right Column - Detail */}
          <div className="lg:col-span-2 space-y-6">
            {/* Main Card */}
            <div className="bg-white rounded-xl shadow-sm p-6 sm:p-8 border border-gray-100">
              <div className="mb-6">
                <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">Detail Keluhan</h1>
                <span className="inline-block px-4 py-2 bg-teal-50 text-teal-700 text-sm font-medium rounded-lg border border-teal-200">
                  {complaint.complaint}
                </span>
              </div>

              {/* Description */}
              <div className="mb-6">
                <h3 className="text-lg font-bold text-gray-900 mb-3">Deskripsi Keluhan</h3>
                <p className="text-gray-700 leading-relaxed whitespace-pre-line">{complaint.description}</p>
              </div>

              {/* Photo */}
              {complaint.hasPhoto && (
                <div className="mb-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-center">
                    <ImageIcon className="w-5 h-5 mr-2 text-teal-600" />
                    Foto Kondisi Gigi
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <img 
                      src={complaint.photoUrl} 
                      alt="Kondisi Gigi" 
                      className="w-full h-64 object-cover rounded-lg border-2 border-gray-200 cursor-pointer hover:border-teal-500 transition"
                      onClick={() => window.open(complaint.photoUrl, '_blank')}
                    />
                    <div className="bg-teal-50 border-2 border-dashed border-teal-200 rounded-lg p-6 flex flex-col items-center justify-center text-center">
                      <ImageIcon className="w-12 h-12 text-teal-400 mb-3" />
                      <p className="text-sm text-teal-700 font-medium">Klik foto untuk memperbesar</p>
                      <p className="text-xs text-teal-600 mt-1">Foto membantu mahasiswa menilai kasus Anda</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Info Box */}
              <div className="bg-teal-50 border border-teal-200 rounded-lg p-4">
                <div className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-teal-600 mt-0.5 flex-shrink-0" />
                  <div className="ml-3">
                    <h4 className="text-sm font-bold text-teal-900 mb-1">Apa Selanjutnya?</h4>
                    <ul className="text-sm text-teal-800 space-y-1">
                      <li>• Keluhan Anda terlihat oleh mahasiswa FKG terverifikasi</li>
                      <li>• Mahasiswa yang tertarik akan menghubungi Anda via WhatsApp</li>
                      <li>• Anda bisa memilih mahasiswa yang ingin merawat Anda</li>
                      <li>• Perawatan dilakukan GRATIS di klinik kampus</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            {complaint.status === 'active' && (
              <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Tidak Ada Yang Menghubungi?</h3>
                <p className="text-gray-600 mb-4 text-sm">
                  Jika belum ada mahasiswa yang tertarik, Anda bisa:
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Link href={`/dashboard/pasien/complaints/${complaint.id}/edit`} className="flex-1">
                    <button className="w-full px-4 py-3 border-2 border-teal-300 text-teal-700 rounded-lg hover:bg-teal-50 transition font-medium">
                      Perbarui Deskripsi
                    </button>
                  </Link>
                  <Link href="/dashboard/pasien" className="flex-1">
                    <button className="w-full px-4 py-3 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition font-medium">
                      Cari Mahasiswa Aktif
                    </button>
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}