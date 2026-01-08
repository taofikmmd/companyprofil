<script setup>
import { RouterLink } from "vue-router";

</script>

<template>
    <RouterLink>
        <!-- Hero -->
        <section class="flex justify-center text-center pb-32 min-min-h-screen">
            <div class="container flex justify-between  gap-3 px-5 text-center md:pt-0 pt-20">
                <div class="headline">
                    <h1 class="text-5xl text-start font-bold text-white mt-30 " data-aos="fade-right"
                        data-aos-delay="500">
                        Hype Dev
                    </h1>
                    <h2 class="text-2xl text-start font-semibold text-white my-3" data-aos="fade-right"
                        data-aos-delay="600">Perusahaan Jasa Pembuatan Website Profesional</h2>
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
                <div class="image">
                    <img src="../assets/image/hero-image.png" style="width: 420px;" alt="" data-aos="zoom-in-up"
                        data-aos-delay="700">
                </div>
            </div>
        </section>
        <!-- End Hero -->
        <!-- Card -->
        <section class="flex justify-center  pt-20 pb-32 min-h-screen">
            <div class="container w-full flex flex-col items-center text-center md:px-5 px-2 pb-32">
                <h1 class=" text-white text-3xl font-bold py-5 pb-5 uppercase">Tim Profesional</h1>
                <div
                    class="content-card w-150 grid grid-cols-3 md:grid-cols-3 items-center justify-items-center gap-2 px-5  ">
                    <div class="card flex flex-col h-60  items-center bg-white/10 backdrop-blur rounded-md w-max-content px-2 py-2"
                        data-aos="flip-left" data-aos-delay="500">
                        <div class="card-body text-center">
                            <img src="https://i.pinimg.com/736x/be/08/14/be0814aceac7a4103c3c77ddebfdda28.jpg"
                                style="height: 150px;" alt="">
                            <div class="title">
                                <h2 class="text-xl font-bold text-white">Nama Developer</h2>
                            </div>
                            <div class="description">
                                <p class="text-white/60">Projek Manager</p>
                            </div>
                        </div>
                    </div>
                    <div class="card flex flex-col h-60 items-center bg-white/10 backdrop-blur rounded-md w-max-content px-2 py-2"
                        data-aos="flip-left" data-aos-delay="500">
                        <div class="card-body text-center">
                            <img src="https://i.pinimg.com/736x/be/08/14/be0814aceac7a4103c3c77ddebfdda28.jpg"
                                style="height: 150px;" alt="">
                            <div class="title">
                                <h2 class="text-xl font-bold text-white">Nama Developer</h2>
                            </div>
                            <div class="description">
                                <p class="text-white/60">Projek Manager</p>
                            </div>
                        </div>
                    </div>
                    <div class="card flex flex-col h-60 items-center bg-white/10 backdrop-blur rounded-md w-max-content px-2 py-2"
                        data-aos="flip-left" data-aos-delay="500">
                        <div class="card-body text-center">
                            <img src="https://i.pinimg.com/736x/be/08/14/be0814aceac7a4103c3c77ddebfdda28.jpg"
                                style="height: 150px;" alt="">
                            <div class="title">
                                <h2 class="text-xl font-bold text-white">Nama Developer</h2>
                            </div>
                            <div class="description">
                                <p class="text-white/60">Projek Manager</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        <!-- End Card -->
        <!-- Porfolio -->
        <section class="min-h-screen pt-32 pb-20">
            <h1 class="text-center font-bold text-white text-3xl pb-10">Porfolio</h1>
            <div class="relative container mx-auto px-6 flex flex-col space-y-12">
                <div class="absolute z-0 w-2 h-full bg-purple-500/20 shadow-md inset-0 left-10 md:mx-auto md:right-0">
                </div>
                <div class="relative ">
                    <div class="md:flex items-center justify-between">
                        <div class="bg-white/10 backdrop-blur-md p-6 rounded-xl shadow-lg border border-white/20 md:w-5/12 ml-12 md:ml-0"
                            data-aos="fade-right" data-aos-delay="500" data-aos-dura="500">
                            <h3 class="font-bold text-white text-xl">2024 - LMS Masoem University</h3>
                            <p class="text-gray-300 mt-2">Fokus pada solusi digital berbasis Vue.js dan Tailwind CSS.
                            </p>
                        </div>
                        <div class="absolute left-8 md:left-1/2 md:-translate-x-1/2 w-6 h-6 bg-white rounded-full  "
                            data-aos="fade-right" data-aos-delay="200" data-aos-dura="200">
                        </div>
                    </div>
                </div>

                <div class="relative ">
                    <div class="md:flex items-center flex-row-reverse justify-between">
                        <div class="bg-white/10 backdrop-blur-md p-6 rounded-xl shadow-lg border border-white/20 md:w-5/12 ml-12 md:ml-0"
                            data-aos="fade-left" data-aos-delay="700" data-aos-dura="700">
                            <h3 class="font-bold text-white text-xl">Website Fakultas Teknik</h3>
                            <p class="text-gray-300 mt-2">Implementasi sistem akademik di fakultas teknik.</p>
                        </div>
                        <div class="absolute left-8 md:left-1/2 md:-translate-x-1/2 w-6 h-6 bg-white rounded-full"
                            data-aos="fade-left" data-aos-delay="300" data-aos-dura="300">
                        </div>
                    </div>
                </div>

                <div class="relative ">
                    <div class="md:flex items-center justify-between">
                        <div class="bg-white/10 backdrop-blur-md p-6 rounded-xl shadow-lg border border-white/20 md:w-5/12 ml-12 md:ml-0"
                            data-aos="fade-right" data-aos-delay="800" data-aos-dura="800">
                            <h3 class="font-bold text-white text-xl">Website Fakultas Keguruan</h3>
                            <p class="text-gray-300 mt-2">Implementasi sistem akademik di fakultas keguruan.</p>
                        </div>
                        <div class="absolute left-8 md:left-1/2 md:-translate-x-1/2 w-6 h-6 bg-white rounded-full"
                            data-aos="fade-right" data-aos-delay="400" data-aos-dura="400">
                        </div>
                    </div>
                </div>

            </div>
        </section>
    </RouterLink>
</template>

<style scoped>
.read-the-docs {
    color: #888;
}
</style>
