<script setup>
import { RouterLink } from "vue-router";

function active() { }
</script>

<template>
    <div class="flex justify-center px-3 py-3 sticky top-0 z-10">
        <div class="link flex items-center bg-white/30 rounded-3xl backdrop-blur-lg xl:my-3 shadow-2xl">
            <img src="../assets/image/logo.png" alt="" class="h-20">
            <RouterLink active-class="active transition" to="/HomePage"
                class="m-3 font-light text-white text-[20px] font-sans">
                <p>Home</p>
            </RouterLink>
            <RouterLink active-class="active transition transition-duration-300" to="/About"
                class="m-3 font-light text-white text-[20px] font-sans">
                <p>About</p>
            </RouterLink>
            <RouterLink active-class="active transition transition-duration-300" to="/service"
                class="m-3 font-light text-white text-[20px] font-sans">
                <p>Service</p>
            </RouterLink>
            <RouterLink active-class="active transition transition-duration-300" to="/contact"
                class="m-3 font-light text-white text-[20px] font-sans">
                <p>Contact</p>
            </RouterLink>
        </div>
    </div>
</template>

<style scoped>
/* .link {
  background: linear-gradient(
    to right,
    rgb(0, 255, 242),
    rgb(29, 202, 233),
    rgb(57, 224, 216),
    rgb(126, 251, 255)
  );
} */
p {
    position: relative;
}

p:hover {
    color: #4319db;
}

p::after {
    content: "";
    background-color: #4319db;
    position: absolute;
    left: 0;
    bottom: 0;
    width: 0;
    height: 2px;
    transition: width 0.5s;
}

p:hover:after {
    width: 100%;
    background-color: #4319db;
}

.active {
    color: #4319db;
    font-weight: bold;
}
</style>
