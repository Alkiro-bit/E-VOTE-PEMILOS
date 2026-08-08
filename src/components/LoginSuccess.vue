<script> 
import welcome from '../assets/icons/welcome.svg'

export default {
    name: 'LoginSuccess',
    props: {
        userName: {
            type: String,
            default: '',
        },
    },
    emits: ['close'],
    data() {
        return {
            welcome,
        }
    },
    methods: {
        onClose() {
            this.$emit('close')
        },
    },
}
</script>

<template>
    <div class="popup-overlay">
        <div class="popup-box">

            <!-- Ikon centang -->
            <div class="popup-icon">
                <img :src="welcome" alt="Peringatan" />
            </div>

            <div class="content">
                <!-- Judul -->
                <h2 class="popup-title">Welcome</h2>

                <!-- Pesan -->
                <p class="popup-message">
                Login berhasil, selamat memilih! 
                </p>
            </div>

            <div class="login-name" v-if="userName"> 
                <p>{{ userName }}</p>
            </div>



            <!-- Tombol TUTUP -->
            <button class="popup-btn-tutup" @click="onClose">Lanjutkan</button>

        </div>
    </div>
</template>

<style scoped>

    .popup-overlay {
        position: fixed;
        inset: 0;
        background-color: rgba(0, 0, 0, 0.55);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 999;
        padding: 16px;
    }

    .popup-box {
        background-color: #ffffff;
        border-radius: 16px;
        padding: clamp(24px, 6vw, 40px) clamp(20px, 5vw, 36px);
        width: 100%;
        max-width: clamp(280px, 88vw, 420px);
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: clamp(10px, 2.5vw, 16px);
        box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
    }

    .popup-icon {
        width: clamp(48px, 14vw, 72px);
        height: clamp(48px, 14vw, 72px);
    }

    .popup-icon img {
        width: 100%;
        height: 100%;
        object-fit: contain;
    }

    .popup-title {
        margin: 0;
        font-size: clamp(18px, 5vw, 24px);
        font-weight: 600;
        font-family: Poppins;
        color: #111;
        text-align: center;
    }

    .popup-message {
        margin: 0;
        font-size: clamp(11px, 3.2vw, 14px);
        font-family: Poppins, sans-serif;
        color: #444;
        text-align: center;
        line-height: 1.1;
    }

    .login-name p { 
        font-family: Poppins;
        font-weight: 600;

        font-size: 20px;

        margin: 4px;
    }

    .popup-btn-tutup {
        width: 100%;
        padding: clamp(10px, 2.5vw, 14px);
        background-color: #2196F3;
        color: white;
        border: none;
        border-radius: 8px;
        font-size: clamp(13px, 3.5vw, 16px);
        font-weight: 600;
        font-family: Poppins, sans-serif;
        cursor: pointer;
        letter-spacing: 0.5px;
        transition: background-color 0.2s ease;
    }

    .popup-btn-tutup:hover {
        background-color: #1976D2;
    }

    @media (max-width: 359px) {
        .popup-box {
            padding: 20px 14px;
            border-radius: 12px;
        }
    }

</style>