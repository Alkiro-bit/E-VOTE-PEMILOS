<script>
import redWarning from '../assets/icons/red_warning.svg'

export default {
    name: 'LoginFail',
    props: {
        message: {
            type: String,
            default: '',
        },
    },
    emits: ['close'],
    data() {
        return {
            redWarning,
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
                <img :src="redWarning" alt="Peringatan" />
            </div>

            <!-- Judul -->
            <h2 class="popup-title">Warning</h2>

            <!-- Pesan -->
            <div class="popup-message">
                <p class="popup-message"> NIS / NIP tidak terdaftar. </p>
                <p class="popup-message"> Silahkan periksa kembali NIS / NIP yang anda gunakan atau hubungi panitia. </p>
            </div class="popup-message">  
            
            <!-- Tombol TUTUP -->
            <button class="popup-btn-tutup" @click="onClose">Kembali</button>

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
        font-family: Poppins, sans-serif;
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

    .popup-btn-tutup {
        width: 100%;
        padding: clamp(10px, 2.5vw, 14px);
        background-color: #FF0004;
        color: white;
        border: none;
        border-radius: 8px;
        font-size: clamp(13px, 3.5vw, 16px);
        font-weight: 600;
        font-family: Poppins, sans-serif;
        cursor: pointer;
        letter-spacing: 1px;
        transition: background-color 0.2s ease;
    }

    .popup-btn-tutup:hover {
        background-color: #C60003;
    }

    @media (max-width: 359px) {
        .popup-box {
            padding: 20px 14px;
            border-radius: 12px;
        }
    }

</style>