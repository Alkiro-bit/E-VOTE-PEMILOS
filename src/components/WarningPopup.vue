<script>
import greenWarning from '../assets/icons/green_warning.svg'

export default {
    name: 'WarningPopup',
    props: {
        paslon: {
            type: Object,
            default: null,
        },
        isLoading: {
            type: Boolean,
            default: false,
        }
    },
    emits: ['close', 'confirm'],
    data() {
        return {
            greenWarning,
        }
    },
    methods: {
        onClose() {
            this.$emit('close')
        },
        onConfirm() {
            this.$emit('confirm')
        },
    },
}
</script>

<template>
    <div class="popup-overlay" @click.self="onClose">
        <div class="popup-box">

            <!-- Tombol tutup (X) -->
            <button class="popup-close" @click="onClose">&#x2715;</button>

            <!-- Ikon warning -->
            <div class="popup-icon">
                <img :src="greenWarning" alt="Warning" />
            </div>

            <!-- Judul -->
            <h2 class="popup-title">Warning</h2>

            <!-- Pesan -->
            <p class="popup-message">
                Pastikan anda telah membaca visi, misi, dan program kerja pasangan calon.
                Pilihan yang telah dikirim tidak dapat diubah.
            </p>

            <!-- Tombol VOTE -->
            <button 
                class="popup-btn-vote" 
                :disabled="isLoading"
                :class="{ 'is-loading': isLoading }"
                @click="onConfirm"
            >
                {{ isLoading ? 'MEMPROSES...' : 'VOTE' }}
            </button>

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
        position: relative;
        box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
    }

    .popup-close {
        position: absolute;
        top: clamp(10px, 2vw, 16px);
        right: clamp(12px, 2.5vw, 18px);
        background: none;
        border: none;
        font-size: clamp(16px, 4vw, 20px);
        font-family: Poppins, sans-serif;
        color: #555;
        cursor: pointer;
        line-height: 1;
        padding: 4px;
    }

    .popup-close:hover {
        color: #111;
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

    .popup-btn-vote {
        width: 100%;
        padding: clamp(10px, 2.5vw, 14px);
        background-color: #28a745;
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

    .popup-btn-vote:hover:not(:disabled) {
        background-color: #218838;
    }

    .popup-btn-vote:disabled {
        background-color: #6c757d;
        cursor: not-allowed;
    }
    
    .is-loading {
        opacity: 0.8;
    }

    @media (max-width: 359px) {
        .popup-box {
            padding: 20px 14px;
            border-radius: 12px;
        }
    }

</style>
