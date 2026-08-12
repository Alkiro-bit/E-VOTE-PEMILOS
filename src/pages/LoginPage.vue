<script>
import axios from "axios";
import Voted from "../components/Voted.vue";
import LoginSuccess from "../components/LoginSuccess.vue";
import LoginFail from "../components/LoginFail.vue";
import LoginUndefined from "../components/LoginUndefined.vue";

export default {
  name: "LoginPage",

  components: {
    Voted,
    LoginSuccess,
    LoginFail,
    LoginUndefined,
  },

  data() {
    return {
      voterCode: "",
      loading: false,
      showVotedPopup: false,
      showLoginSuccess: false,
      showLoginFail: false,
      showLoginUndefined: false,
      userName: "",
      failMessage: "",
    };
  },

  methods: {
    async login() {
      const trimmedVoterCode = this.voterCode.trim();

      if (!trimmedVoterCode) {
        this.showLoginUndefined = true;
        return;
      }

      this.loading = true;

      try {
        const response = await axios.post("http://127.0.0.1:8000/api/login", {
          voter_code: trimmedVoterCode,
        });

        const user = response.data.user;

        if (user.has_voted) {
          this.showVotedPopup = true;
          return;
        }

        localStorage.setItem("currentUser", JSON.stringify(user));
        this.userName = user.name;
        this.showLoginSuccess = true;
      } catch (error) {
        console.error("Error login:", error);
        this.failMessage = error.response?.data?.message || "";
        this.showLoginFail = true;
      }
    },

    handleVotedClosed() {
      this.showVotedPopup = false;
      this.$router.push("/");
    },

    handleLoginSuccessClosed() {
      this.showLoginSuccess = false;

      const user = JSON.parse(localStorage.getItem("currentUser"));

      if (!user) {
        this.$router.push("/");
        return;
      }

      if (user.role === "admin") {
        this.$router.push("/admin");
      } else if (user.role === "student" || user.role === "teacher") {
        this.$router.push("/vote");
      }
    },

    handleLoginFailClosed() {
      this.showLoginFail = false;
    },

    handleLoginUndefinedClosed() {
      this.showLoginUndefined = false;
    },
  },
};
</script>

<template>
  <div class="app">
    <div class="card-wrap">
      <div class="login-card">
        <div class="content">
          <div class="logo">
            <img src="../assets/LOGO MPK.png" alt="MPK" />
            <img src="../assets/LOGO OSIS.png" alt="OSIS" />
          </div>

          <div class="title">
            <h1>PEMILIHAN KETUA OSIS 2026/2027</h1>
            <p>E-VOTE SYSTEM</p>
          </div>

          <div class="bar">
            <p>NIS / NIP</p>
            <input
              v-model="voterCode"
              type="text"
              placeholder="Masukkan NIS atau NIP"
              @keyup.enter="login"
            />
          </div>

          <div class="login-button">
            <input type="button" value="LOGIN" @click="login" />
          </div>
        </div>
      </div>
    </div>

    <div class="background-overlay"></div>

    <Voted v-if="showVotedPopup" @close="handleVotedClosed" />
    <LoginSuccess v-if="showLoginSuccess" :user-name="userName" @close="handleLoginSuccessClosed" />
    <LoginFail v-if="showLoginFail" :message="failMessage" @close="handleLoginFailClosed" />
    <LoginUndefined v-if="showLoginUndefined" @close="handleLoginUndefinedClosed" />
  </div>
</template>

<style>
#app {
  display: grid;
  place-items: center;
  background-color: black;

  background-image:
    linear-gradient(rgba(0, 0, 0, 0.7)), url("../assets/background.webp");
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  background-attachment: fixed;
  min-height: 100vh;

  font-family: Poppins, sans-serif;
}

body {
  margin: 0;
  background-color: black;
}

.card-wrap {
  display: grid;
  place-items: center;

  min-height: 100vh;
}

.login-card {
  position: relative;
  z-index: 1;
  display: flex;
  justify-content: center;
  align-items: center;

  background-color: white;

  width: 100%;
  max-width: 40vh;
  box-sizing: border-box;

  padding: 30px 20px;

  border-radius: 10px;
}

.logo {
  display: flex;
  align-items: center;

  justify-content: center;
  align-items: center;
}

.logo img {
  width: 10vh;
  height: auto;
}

.title {
  font-family: Poppins, sans-serif;
  font-size: 1vh;

  display: flex;
  padding: 0;
  flex-direction: column;

  justify-content: center;
  align-items: center;
}

.title h1 {
  margin: 0;

  font-weight: 600;
}
.title p {
  margin: 0;

  font-size: 1.4vh;
}

.bar {
  display: flex;
  flex-direction: column;

  gap: 0px;
}

.bar p {
  margin: 0;

  font-size: 2vh;
}

.bar input {
  height: 4.6vh;
  box-sizing: border-box;

  padding: 0 6px;
}

.login-button {
  display: flex;
  justify-content: center;
  align-items: center;

  outline: none;
  border: none;
  box-shadow: none;
  /* -webkit-appearance: none; */

  margin-top: 6px;
}

.login-button input:active {
  background-color: #008500;
}

.login-button input {
  font-family: Poppins, sans-serif;
  color: white;

  font-weight: 600;
  font-size: 18px;

  width: 100%;

  padding: 6px 0;
  border-radius: 6px;
  box-sizing: border-box;

  background-color: #00a100;
  transition: backgrond-color 0.3s ease-in-out;

  outline: none;
  border: none;
  box-shadow: none;
}
</style>
