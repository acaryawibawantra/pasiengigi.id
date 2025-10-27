'use client';

import { Heart, Home, Search, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function NotFound() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50 flex items-center justify-center px-5 py-12">
      <div className="max-w-2xl mx-auto text-center">
        {/* Logo */}
        <Link href="/" className="inline-flex items-center space-x-2 mb-8">
          <Heart className="w-12 h-12 text-blue-500" />
          <span className="text-3xl font-bold text-blue-600">PasienGigi.id</span>
        </Link>
        

        <img src="/img/not-found.png" alt="404 Not Found" className="w-48 h-48 mx-auto mb-8" />
        {/* 404 Illustration */}
        <div className="mb-8">
          <div className="relative inline-block">
            <div className="text-9xl font-bold text-gray-200 select-none">404</div>
            <div className="absolute inset-0 flex items-center justify-center">
              <Search className="w-24 h-24 text-gray-400 animate-pulse" />
            </div>
          </div>
        </div>
        {/*hapus*/}
        {/* Title & Description
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
          Halaman Tidak Ditemukan
        </h1>
        <p className="text-lg text-gray-600 mb-8 max-w-md mx-auto">
          Maaf, halaman yang Anda cari tidak ada atau telah dipindahkan. Pastikan URL yang Anda masukkan sudah benar.
        </p> */}

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <button
            onClick={() => router.back()}
            className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition font-medium flex items-center justify-center space-x-2"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Kembali</span>
          </button>
          <Link href="/">
            <button className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium flex items-center justify-center space-x-2">
              <Home className="w-5 h-5" />
              <span>Ke Halaman Utama</span>
            </button>
          </Link>
        </div>

        {/* Quick Links */}
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <h3 className="font-bold text-gray-900 mb-4">Halaman Populer:</h3>
          <div className="grid sm:grid-cols-2 gap-3">
            <Link href="/login" className="text-left px-4 py-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition">
              <div className="font-medium text-gray-900">Login</div>
              <div className="text-xs text-gray-600">Masuk ke akun Anda</div>
            </Link>
            <Link href="/register" className="text-left px-4 py-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition">
              <div className="font-medium text-gray-900">Daftar</div>
              <div className="text-xs text-gray-600">Buat akun baru</div>
            </Link>
            <Link href="/dashboard/mahasiswa" className="text-left px-4 py-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition">
              <div className="font-medium text-gray-900">Dashboard Mahasiswa</div>
              <div className="text-xs text-gray-600">Untuk mahasiswa FKG</div>
            </Link>
            <Link href="/dashboard/pasien" className="text-left px-4 py-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition">
              <div className="font-medium text-gray-900">Dashboard Pasien</div>
              <div className="text-xs text-gray-600">Untuk pasien</div>
            </Link>
          </div>
        </div>

        {/* Help Text */}
        <p className="mt-8 text-sm text-gray-500">
          Butuh bantuan?{' '}
          <a href="mailto:info@pasiengigi.id" className="text-blue-600 hover:underline">
            Hubungi kami
          </a>
        </p>
      </div>
    </div>
  );
}