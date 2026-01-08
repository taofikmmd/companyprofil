<script setup>
import { RouterLink } from "vue-router";

</script>
<template>
    <RouterLink>
        <!-- Card -->
        <section class="flex justify-center  pt-20 h-screen">
            <div class="container w-full flex flex-col items-center text-center md:px-5 px-2">
                <div class="content-card grid grid-cols-1 md:grid-cols-3 items-stretch gap-4 px-2 ">
                    <!-- Card 1 -->
                    <div class="card flex flex-col items-center bg-white/10 backdrop-blur rounded-xl w-max-content px-2 py-2"
                        data-aos="flip-left" data-aos-delay="500" data-aos-duration="500">
                        <div class="card-body flex flex-col items-center text-center">
                            <img src="../assets/image/webdev.png" class="h-25 " alt="">
                            <div class="title">
                                <h1 class="text-2xl font-bold text-white">Custom Web Development</h1>
                                <h2 class="text-white text-lg">Website Modern, Cepat, dan SEO-Friendly.</h2>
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
                                        <svg class="w-5 h-5 text-green-500 mr-3 " fill="none" stroke="currentColor"
                                            viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                                d="M5 13l4 4L19 7"></path>
                                        </svg>
                                        <p>Performa dan Teknologi Modern</p>
                                    </li>
                                    <li class="flex items-start">
                                        <svg class="w-5 h-5 text-green-500 mr-3 " fill="none" stroke="currentColor"
                                            viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                                d="M5 13l4 4L19 7"></path>
                                        </svg>
                                        <p>Optimasi dan Keamanan</p>
                                    </li>
                                    <li class="flex items-start">
                                        <svg class="w-5 h-5 text-green-500 mr-3 " fill="none" stroke="currentColor"
                                            viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                                d="M5 13l4 4L19 7"></path>
                                        </svg>
                                        <p>Kemudahan Pengelolaan (CMS)</p>
                                    </li>
                                    <li class="flex items-start">
                                        <svg class="w-5 h-5 text-green-500 mr-3 " fill="none" stroke="currentColor"
                                            viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                                d="M5 13l4 4L19 7"></path>
                                        </svg>
                                        <p>Integrasi dan Layanan Tambahan</p>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                    <!-- End card 1 -->
                    <!-- Card 2 -->
                    <div class="card flex flex-col   items-center bg-white/10 backdrop-blur rounded-md w-max-content px-2 py-2"
                        data-aos="flip-left" data-aos-delay="600" data-aos-duration="1000">
                        <div class="card-body flex flex-col items-center text-center">
                            <img src="../assets/image/laptop.png" class="h-25 " alt="">
                            <div class="title">
                                <h1 class="text-2xl font-bold text-white">Sistem Informasi Akademik</h1>
                                <h2 class="text-white text-lg">Digitalisasi Institusi Pendidikan yang Terintegrasi.</h2>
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
                                        <svg class="w-5 h-5 text-green-500 mr-3 " fill="none" stroke="currentColor"
                                            viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                                d="M5 13l4 4L19 7"></path>
                                        </svg>
                                        <p>Performa dan Teknologi Modern</p>
                                    </li>
                                    <li class="flex items-start">
                                        <svg class="w-5 h-5 text-green-500 mr-3 " fill="none" stroke="currentColor"
                                            viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                                d="M5 13l4 4L19 7"></path>
                                        </svg>
                                        <p>Optimasi dan Keamanan</p>
                                    </li>
                                    <li class="flex items-start">
                                        <svg class="w-5 h-5 text-green-500 mr-3 " fill="none" stroke="currentColor"
                                            viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                                d="M5 13l4 4L19 7"></path>
                                        </svg>
                                        <p>Kemudahan Pengelolaan (CMS)</p>
                                    </li>
                                    <li class="flex items-start">
                                        <svg class="w-5 h-5 text-green-500 mr-3 " fill="none" stroke="currentColor"
                                            viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                                d="M5 13l4 4L19 7"></path>
                                        </svg>
                                        <p>Integrasi dan Layanan Tambahan</p>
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
                            <img src="../assets/image/mobile.png" class="h-25 " alt="">
                            <div class="title">
                                <h1 class="text-2xl font-bold text-white">Mobile App Development</h1>
                                <h2 class="text-white text-lg">Aplikasi Mobile Android & iOS yang Intuitif.</h2>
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
                                        <svg class="w-5 h-5 text-green-500 mr-3 " fill="none" stroke="currentColor"
                                            viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                                d="M5 13l4 4L19 7"></path>
                                        </svg>
                                        <p>Performa dan Teknologi Modern</p>
                                    </li>
                                    <li class="flex items-start">
                                        <svg class="w-5 h-5 text-green-500 mr-3 " fill="none" stroke="currentColor"
                                            viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                                d="M5 13l4 4L19 7"></path>
                                        </svg>
                                        <p>Optimasi dan Keamanan</p>
                                    </li>
                                    <li class="flex items-start">
                                        <svg class="w-5 h-5 text-green-500 mr-3 " fill="none" stroke="currentColor"
                                            viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                                d="M5 13l4 4L19 7"></path>
                                        </svg>
                                        <p>Kemudahan Pengelolaan (CMS)</p>
                                    </li>
                                    <li class="flex items-start">
                                        <svg class="w-5 h-5 text-green-500 mr-3 " fill="none" stroke="currentColor"
                                            viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                                d="M5 13l4 4L19 7"></path>
                                        </svg>
                                        <p>Integrasi dan Layanan Tambahan</p>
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