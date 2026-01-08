<script setup>
import { RouterLink } from "vue-router";

</script>

<template>
  <RouterLink>
    <!-- Hero -->
    <section class="flex justify-center text-center  md:pb-32 h-screen">
      <div class="container flex justify-between items-center text-center md:px-5 md:pt-0 ">
        <div class="hero-text text-start">
          <h1 class="text-5xl font-bold text-white  mb-6" data-aos="fade-up" data-aos-delay="100">
            No Mid Websites, Just Pure Fire.
          </h1>
          <p class="text-lg max-w-prose text-white/40 " data-aos="fade-up" data-aos-delay="300">
            Kami nggak cuma bikin website. Kami bangun identitas digital yang bikin brand kamu kelihatan paling stand
            out di tengah keramaian.
          </p>
          <button class="button bg-purple-600  text-white px-6 py-2  mt-4 text-left" data-aos="fade-up"
            data-aos-delay="500">Let's Cook ➔</button>

        </div>
        <div class="hero-image">
          <img src="../assets/image/hero-image.png" style="width: 380px;" alt="" data-aos="zoom-in-up"
            data-aos-delay="600">
        </div>
      </div>
    </section>
    <!-- End Hero -->
    <!-- Porfolio -->
    <section class="flex justify-center text-center pb-32 h-screen">
      <div class="container flex justify-between  gap-3 px-5 text-center md:pt-0 pt-20">
        <div class="image">
          <img src="../assets/image/hero-image.png" style="width: 420px;" alt="" data-aos="zoom-in-up"
            data-aos-delay="700">
        </div>
        <div class="headline">
          <h1 class="text-sm text-start font-bold text-white mt-30 uppercase " data-aos="fade-right"
            data-aos-delay="500">
            Hype Dev
          </h1>
          <h2 class="text-4xl text-start font-semibold text-white my-3 " data-aos="fade-right" data-aos-delay="600">
            Perusahaan Jasa Pembuatan Website Profesional</h2>
          <p class="text-lg text-start text-white/60  max-w-prose font-sans" data-aos="fade-right"
            data-aos-delay="1000">
            Hype Dev adalah mitra pengembangan perangkat lunak yang berkomitmen untuk membantu bisnis
            bertransformasi di era digital. Dengan keahlian dalam pengembangan web modern menggunakan
            teknologi
            seperti Vue.js dan Tailwind CSS, kami menghadirkan platform digital yang cepat, responsif, dan
            aman.
            Misi kami sederhana: Menyediakan infrastruktur digital berkualitas tinggi yang membantu bisnis
            Anda
            tumbuh lebih cepat dan menjangkau audiens lebih luas
          </p>
        </div>

      </div>
    </section>
    <!-- Card -->
    <section class="flex justify-center  pt-20 h-screen">
      <div class="container w-full flex flex-col items-center text-center md:px-5 px-2">
        <div class="content-card grid grid-cols-1 md:grid-cols-3 items-stretch gap-4 px-2 ">
          <!-- Card 1 -->
          <div class="card flex flex-col items-center bg-white/10 backdrop-blur rounded-xl w-max-content px-2 py-2"
            data-aos="flip-left" data-aos-delay="500" data-aos-duration="500">
            <div class="card-body flex flex-col items-center text-center">
              <img src="../assets/image/2.png" class="h-25 " alt="">
              <div class="title">
                <h1 class="text-2xl font-bold text-white">Paket Silver</h1>
                <h2 class="text-white text-lg">Bangun Kehadiran Digital Anda.</h2>
              </div>
              <div class="btn px-2 py-3">
                <button class="bg-blue-700 p-3 text-white rounded-sm py-3 w-50 mt-3">Pilih
                  Paket</button>
              </div>
              <hr class="border-t border-gray-300 my-5 w-full">
              <div class="description text-start">
                <h1 class="text-white font-bold text-lg">Fitur Utama</h1>
                <ul class="space-y-3 text-white">
                  <li class="flex items-start">
                    <svg class="w-5 h-5 text-green-500 mr-3 " fill="none" stroke="currentColor" viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                    <p>Single Page Design (Landing Page)</p>
                  </li>
                  <li class="flex items-start">
                    <svg class="w-5 h-5 text-green-500 mr-3 " fill="none" stroke="currentColor" viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                    <p>Responsive Mobile Friendly</p>
                  </li>
                  <li class="flex items-start">
                    <svg class="w-5 h-5 text-green-500 mr-3 " fill="none" stroke="currentColor" viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                    <p>Integrasi WhatsApp Chat</p>
                  </li>
                  <li class="flex items-start">
                    <svg class="w-5 h-5 text-green-500 mr-3 " fill="none" stroke="currentColor" viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                    <p>Free Domain & Hosting (1 Tahun)</p>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <!-- End card 1 -->
          <!-- Card 2 -->
          <div class="card flex flex-col items-center bg-white/10 backdrop-blur rounded-xl w-max-content px-2 py-2"
            data-aos="flip-left" data-aos-delay="600" data-aos-duration="1000">
            <div class="card-body flex flex-col items-center text-center">
              <img src="../assets/image/4.png" class="h-25 my-2" alt="">
              <div class="title">
                <h1 class="text-2xl font-bold text-white">Paket Gold</h1>
                <h2 class="text-white text-lg">Solusi Profesional untuk Bisnis Anda</h2>
              </div>
              <div class="btn px-2 py-3">
                <button class="bg-blue-700 p-3 text-white rounded-sm py-3 w-50 mt-3">Pilih
                  Paket</button>
              </div>
              <hr class="border-t border-gray-300 my-5 w-full">
              <div class="description text-start">
                <h1 class="text-white font-bold text-lg">Fitur Utama</h1>
                <ul class="space-y-3 text-white">
                  <li class="flex items-start">
                    <svg class="w-5 h-5 text-green-500 mr-3 " fill="none" stroke="currentColor" viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                    <p>Up to 5 Pages </p>
                  </li>
                  <li class="flex items-start">
                    <svg class="w-5 h-5 text-green-500 mr-3 " fill="none" stroke="currentColor" viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                    <p>Custom UI/UX Design</p>
                  </li>
                  <li class="flex items-start">
                    <svg class="w-5 h-5 text-green-500 mr-3 " fill="none" stroke="currentColor" viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                    <p>Admin Dashboard</p>
                  </li>
                  <li class="flex items-start">
                    <svg class="w-5 h-5 text-green-500 mr-3 " fill="none" stroke="currentColor" viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                    <p>Maintenance 1 Bulan</p>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <!-- End card 2 -->
          <!-- Card 3 -->
          <div class="card flex flex-col   items-center bg-white/10 backdrop-blur rounded-md w-max-content px-2 py-2"
            data-aos="flip-left" data-aos-delay="700" data-aos-duration="1500">
            <div class="card-body flex flex-col items-center text-center">
              <img src="../assets/image/3.png" class="h-25 " alt="">
              <div class="title">
                <h1 class="text-2xl font-bold text-white">Paket Platinum</h1>
                <h2 class="text-white text-lg">Sistem Terintegrasi Tanpa Batas</h2>
              </div>
              <div class="btn px-2 py-3">
                <button class="bg-blue-700 p-3 text-white rounded-sm py-3 w-50 mt-3">Pilih
                  Paket</button>
              </div>
              <hr class="border-t border-gray-300 my-5 w-full">
              <div class="description text-start">
                <h1 class="text-white font-bold text-lg">Fitur Utama</h1>
                <ul class="space-y-3 text-white pb-10">
                  <li class="flex items-start">
                    <svg class="w-5 h-5 text-green-500 mr-3 " fill="none" stroke="currentColor" viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                    <p>Multi-platform</p>
                  </li>
                  <li class="flex items-start">
                    <svg class="w-5 h-5 text-green-500 mr-3 " fill="none" stroke="currentColor" viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                    <p>Sistem Custom Kompleks </p>
                  </li>
                  <li class="flex items-start">
                    <svg class="w-5 h-5 text-green-500 mr-3 " fill="none" stroke="currentColor" viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                    <p>Integrasi Payment Gateway & API</p>
                  </li>
                  <li class="flex items-start">
                    <svg class="w-5 h-5 text-green-500 mr-3 " fill="none" stroke="currentColor" viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                    <p>High Performance & Scalable</p>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <!-- End card 3 -->
        </div>
      </div>
    </section>
    <!-- end card -->
  </RouterLink>
</template>

<style scoped>
.read-the-docs {
  color: #888;
}
</style>
