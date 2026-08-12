<script>
import axios from 'axios';
import Header       from '../../components/Header.vue'
import WarningPopup from '../../components/WarningPopup.vue'
import SuccessPopup from '../../components/SuccessPopup.vue'

export default {
    name: 'VotePage',

    components: {
        Header,
        WarningPopup,
        SuccessPopup,
    },

    data() {
        return {
            // Data paslon — diisi oleh mounted() via fetch
            // Nanti tinggal ganti URL fetch ke endpoint API sesungguhnya
            paslonList: [],
            isLoading: true,

            // Index paslon yang sedang ditampilkan (0-based)
            currentIndex: 0,

            // State popup
            showWarningPopup: false,
            showSuccessPopup: false,
            isVoting: false,
        }
    },

    async mounted() {
    try {
        const response = await axios.get("http://127.0.0.1:8000/api/candidates");
        this.paslonList = response.data;
    } catch (error) {
        console.error(error);
        alert("Gagal mengambil data kandidat.");
    } finally {
        this.isLoading = false;
    }
},

    computed: {
        // Paslon yang sedang aktif ditampilkan
        // Guard null agar tidak crash saat fetch belum selesai
        activePaslon() {
            return this.paslonList[this.currentIndex] || {}
        },
    },

    methods: {
        // Navigasi pagination
        goToPage(index) {
            this.currentIndex = index
        },

        // User klik card → tampilkan Warning Popup
        openWarningPopup() {
            this.showWarningPopup = true
        },

        // User klik tutup (X) di Warning Popup
        closeWarningPopup() {
            this.showWarningPopup = false
        },

        // User klik VOTE di Warning Popup → tampilkan Success Popup
        async onVoteConfirmed() {
            if (this.isVoting) return;
            this.isVoting = true;

            try {
                const currentUser = JSON.parse(localStorage.getItem("currentUser"));

                await axios.post("http://127.0.0.1:8000/api/vote", {
                    voter_id: currentUser.id,
                    candidate_id: this.activePaslon.id
                });

                this.showWarningPopup = false;
                this.showSuccessPopup = true;

            } catch (error) {
                this.showWarningPopup = false;
                if (error.response) {
                    alert(error.response.data.message);
                } else {
                    alert("Server tidak dapat dihubungi.");
                }
            } finally {
                this.isVoting = false;
            }
        },

        // User klik TUTUP di Success Popup → logout & redirect ke login
        onSuccessClosed() {
            this.showSuccessPopup = false
            localStorage.removeItem('currentUser')
            this.$router.push('/')
        },
    },
}
</script>

<template>
  <div class="main">
    <div class="header">
      <Header />
    </div>

    <div class="body">
      <div v-if="isLoading" class="loading-state">
        <div class="modern-loader">
          <div class="dot"></div>
          <div class="dot"></div>
          <div class="dot"></div>
        </div>
        <p>Menyiapkan bilik suara...</p>
      </div>

      <template v-else>
        <!-- Pagination -->
        <div class="pagination">
        <button
          v-for="(paslon, index) in paslonList"
          :key="paslon.id"
          class="page-btn"
          :class="{ active: currentIndex === index }"
          @click.stop="goToPage(index)"
        >
          {{ index + 1 }}
        </button>
      </div>

      <!-- Card paslon (klik untuk vote) -->
      <div class="card">
        <div class="vote-title">
          <h1>{{ activePaslon.number }}</h1>
          <p>{{ activePaslon.name }}</p>
        </div>

        <div class="paslon-photo">
          <img
            :src="`http://127.0.0.1:8000/${activePaslon.photo}`"
            :alt="'Foto Paslon ' + activePaslon.number"
          />
        </div>
      </div>

        <div class="vote-button">
          <button class="vote-btn" @click="openWarningPopup">VOTE</button>
        </div>
      </template>
    </div>

    <!-- Warning Popup -->
    <WarningPopup
      v-if="showWarningPopup"
      :paslon="activePaslon"
      :is-loading="isVoting"
      @close="closeWarningPopup"
      @confirm="onVoteConfirmed"
    />

    <!-- Success Popup -->
    <SuccessPopup v-if="showSuccessPopup" @close="onSuccessClosed" />
  </div>
</template>

<style scoped>
* {
  box-sizing: border-box;
}

.main {
  width: 100%;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.header {
  width: 100%;
  flex-shrink: 0;
}

.body {
  flex: 1;
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: clamp(12px, 3vw, 32px);
  gap: clamp(10px, 2.7917vw, 20px);
}

.loading-state {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 200px;
  gap: 20px;
}

.modern-loader {
  display: flex;
  gap: 10px;
}

.modern-loader .dot {
  width: 18px;
  height: 18px;
  background-color: #ffffff;
  border-radius: 50%;
  animation: bounce 1.4s infinite ease-in-out both;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.4);
}

.modern-loader .dot:nth-child(1) {
  animation-delay: -0.32s;
}

.modern-loader .dot:nth-child(2) {
  animation-delay: -0.16s;
}

@keyframes bounce {
  0%, 80%, 100% {
    transform: scale(0);
  }
  40% {
    transform: scale(1);
  }
}

.loading-state p {
  font-size: clamp(16px, 4vw, 24px);
  font-weight: 600;
  color: #ffffff;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.8);
  margin: 0;
}

/* ── Card (tidak ada perubahan desain) ─────────────── */

.card {
  width: 100%;
  max-width: clamp(260px, 85vw, 480px);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: clamp(6px, 2vw, 12px);
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
  transition:
    transform 0.15s ease,
    box-shadow 0.15s ease;
}

.card:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 28px rgba(0, 0, 0, 0.22);
}

.card:active {
  transform: translateY(0px);
}

.vote-title {
  background-color: white;
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: clamp(8px, 2.5vw, 20px) clamp(12px, 4vw, 32px);
  gap: clamp(2px, 1vw, 6px);
}

.vote-title h1 {
  font-weight: 700;
  font-size: clamp(28px, 10vw, 56px);
  margin: 0;
  line-height: 1.1;
  color: #008cff;
}

.vote-title p {
  margin: 0;
  font-size: clamp(11px, 3.5vw, 18px);
  font-weight: 500;
  text-align: center;
  color: #333;
  word-break: break-word;
  line-height: 1.4;
}

.paslon-photo {
  background-color: white;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
}

.paslon-photo img {
  width: 100%;
  height: auto;
  display: block;
  object-fit: contain;
}

/* ── Pagination ─────────────────────────────────────── */

.pagination {
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  gap: clamp(6px, 2vw, 12px);
}

.page-btn {
  width: clamp(36px, 10vw, 50px);
  height: clamp(36px, 10vw, 50px);
  border-radius: 8px;
  border: 2px solid #cccccc;
  background-color: #ffffff;
  color: #333;
  font-size: clamp(13px, 3.5vw, 17px);
  font-weight: 600;
  font-family: Poppins, sans-serif;
  cursor: pointer;
  transition:
    background-color 0.2s ease,
    border-color 0.2s ease,
    color 0.2s ease;
}

.page-btn:hover {
  border-color: #2196f3;
  color: #2196f3;
}

.page-btn.active {
  background-color: #2196f3;
  border-color: #2196f3;
  color: #ffffff;
}

/* ────────────── VOTE BUTTON ──────────────────────*/

.vote-button {
  width: 100%;
  height: 50px;

  display: flex;
  justify-content: center;
  align-items: center;
}

/* Vote button styling */
.vote-btn {
  background-color: #28a745;
  color: #ffffff;
  font-family: "Poppins", sans-serif;
  font-weight: 600;
  font-size: clamp(14px, 3.5vw, 18px);
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition:
    background-color 0.2s ease,
    transform 0.15s ease;

  width: 100%;
  max-width: clamp(260px, 85vw, 480px);
  height: 50px;
}

.vote-btn:hover {
  background-color: #218838;
}

.vote-btn:active {
  transform: scale(0.98);
}

/* ── Breakpoints ─────────────────────────────────────── */

/* HP sangat kecil (< 360px) */
@media (max-width: 359px) {
  .body {
    padding: 10px 8px;
  }

  .card,
  .vote-btn {
    max-width: 100%;
    border-radius: 8px;
  }

  .vote-title h1 {
    font-size: 26px;
  }

  .vote-title p {
    font-size: 10px;
  }

  /* gambar mengikuti lebar card, tidak dipotong */
}

/* HP kecil – medium (360px – 480px) */
@media (min-width: 360px) and (max-width: 480px) {
  .card,
  .vote-btn {
    max-width: 92%;
  }

  .vote-title h1 {
    font-size: clamp(30px, 9vw, 40px);
  }

  .vote-title p {
    font-size: clamp(12px, 3.8vw, 15px);
  }

  /* gambar mengikuti lebar card, tidak dipotong */
}

/* HP besar / phablet (481px – 768px) */
@media (min-width: 481px) and (max-width: 768px) {
  .card,
  .vote-btn {
    max-width: 75%;
  }

  .vote-title h1 {
    font-size: clamp(38px, 8vw, 52px);
  }

  .vote-title p {
    font-size: clamp(14px, 3vw, 18px);
  }

  /* gambar mengikuti lebar card, tidak dipotong */
}

/* Tablet portrait (769px – 1024px) */
@media (min-width: 769px) and (max-width: 1024px) {
  .card,
  .vote-btn {
    max-width: 55%;
  }

  .vote-title h1 {
    font-size: 52px;
  }

  .vote-title p {
    font-size: 18px;
  }

  /* gambar mengikuti lebar card, tidak dipotong */
}

/* Desktop (> 1024px) */
@media (min-width: 1025px) {
  .card,
  .vote-btn {
    max-width: 420px;
  }

  .vote-title h1 {
    font-size: 56px;
  }

  .vote-title p {
    font-size: 18px;
  }

  /* gambar mengikuti lebar card, tidak dipotong */
}
</style>
