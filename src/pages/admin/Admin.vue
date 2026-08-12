<script>
import axios from "axios";
import Header from "../../components/Header.vue";

export default {
  components: {
    Header,
  },

  data() {
    return {
      paslon: [],
      pollingIntervalId: null,
      isFetchingDashboard: false,
    };
  },

  async mounted() {
    await this.fetchDashboard();
    this.startPolling();
  },

  beforeUnmount() {
    this.stopPolling();
  },

  methods: {
    async fetchDashboard() {
      if (this.isFetchingDashboard) {
        return;
      }

      this.isFetchingDashboard = true;

      try {
        const response = await axios.get(
          "http://127.0.0.1:8000/api/admin/dashboard",
        );

        this.paslon = response.data;
      } catch (error) {
        console.error("Gagal mengambil data dashboard:", error);
      } finally {
        this.isFetchingDashboard = false;
      }
    },

    startPolling() {
      this.stopPolling();

      this.pollingIntervalId = setInterval(() => {
        this.fetchDashboard();
      }, 3000);
    },

    stopPolling() {
      if (!this.pollingIntervalId) {
        return;
      }

      clearInterval(this.pollingIntervalId);
      this.pollingIntervalId = null;
    },

    // Export seluruh data voting ke Excel
    exportVotes() {
      window.location.href = "http://127.0.0.1:8000/api/admin/export-votes";
    },

    // Menentukan kandidat dengan suara tertinggi
    isHighestVote(totalVote) {
      if (!this.paslon.length) {
        return false;
      }

      const highest = Math.max(
        ...this.paslon.map((item) => Number(item.total_vote)),
      );

      return Number(totalVote) === highest;
    },
  },
};
</script>

<template>
  <div class="main">
    <!-- HEADER -->
    <div class="header">
      <Header />
    </div>

    <!-- BODY -->
    <div class="body">
      <div class="cards">
        <div v-for="item in paslon" :key="item.id" class="card_01">
          <!-- NAMA PASLON -->
          <div class="title">
            <h1>{{ item.number }}</h1>
            <p>{{ item.name }}</p>
          </div>

          <!-- FOTO PASLON -->
          <div class="paslon-photo">
            <img
              :src="`http://127.0.0.1:8000/${item.photo}`"
              :alt="item.name"
            />
          </div>

          <!-- STATISTIK -->
          <div class="stats">
            <div class="vote-desc">
              <h1
                :class="{
                  'is-highest': isHighestVote(item.total_vote),
                }"
              >
                {{ item.total_vote }}
              </h1>

              <p>Total Banyak Suara</p>
            </div>

            <!-- EXPORT EXCEL -->
            <button
              type="button"
              class="icon"
              @click.stop="exportVotes"
              title="Export data voting"
            >
              <img src="../../assets/icons/vote.svg" alt="Export Excel" />
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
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
  flex-direction: row;
  justify-content: center;
  align-items: center;

  padding: clamp(12px, 3vw, 32px);
  gap: clamp(14px, 3vw, 24px);

  box-sizing: border-box;
}

.card_01 {
  width: 100%;
  max-width: clamp(195px, 63.75vw, 360px);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 6px;
  border-top: 12px;
  overflow: hidden;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);

  transition:
    transform 0.15s ease,
    box-shadow 0.15s ease;
}
.title {
  background-color: white;
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;

  padding: 10px 0;

  border-radius: 20px 20px 0 0;
}

.title h1 {
  font-weight: 700;
  font-size: clamp(28px, 10vw, 56px);
  margin: 0;
  line-height: 1.1;
  color: #008cff;
}

.title p {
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

.stats {
  background-color: white;

  width: 100%;

  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: flex-start;

  padding: 20px 0;
  border-radius: 0 0 20px 20px;
}

.vote-desc {
  margin: 0;

  padding: 0 0 0 30px;

  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.vote-desc h1 {
  font-weight: 700;
  font-size: 48px;
  margin: 0;
  line-height: 1.1;
  color: #000000;
}

.vote-desc h1.is-highest {
  color: #22e000;
}

.vote-desc p {
  margin: 0;
  font-size: clamp(11px, 3.5vw, 18px);
  font-weight: 500;
  text-align: center;
  color: #9d9b9b;
  word-break: break-word;
  line-height: 1.4;
}

.icon {
  padding: 0 30px 0 0;

  display: flex;
  justify-content: center;
  align-items: center;

  border: none;
  background: transparent;

  cursor: pointer;
}

.icon img {
  width: 32px;
  height: 32px;
  display: block;

  transition: transform 0.2s ease;
}

.icon:hover img {
  transform: scale(1.1);
}

.icon:active img {
  transform: scale(0.95);
}

.cards {
  width: 100%;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: stretch;
  gap: clamp(14px, 3vw, 24px);
  box-sizing: border-box;
}

.card_01 {
  flex: 1 1 165px;
}

@media (max-width: 768px) {
  .card_01 {
    flex: 1 1 42%;
    min-width: 0;
  }
}

@media (max-width: 480px) {
  .card_01 {
    flex: 1 1 100%;
  }
}
</style>
