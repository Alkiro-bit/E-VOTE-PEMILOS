<script> 
export default {
  name: 'Header',
  methods: {
    logout() {
      // Hapus data login dari localStorage
      localStorage.removeItem('currentUser');
      
      // Redirect ke login page
      this.$router.push('/');
    }
  }
}
</script>

<template> 

  <div class="header-content">

    <div class="logo-header"> 
      <img src="../assets/LOGO MPK.PNG">
      <img src="../assets/LOGO OSIS.PNG">
    </div>

    <div class="title-header">
      <h1>PEMLIHAN KETUA OSIS 2026/2027</h1>
      <p>E-VOTE SYSTEM</p>
    </div>

    <div class="logout-btn">
      <button @click="logout">LOGOUT</button>
    </div>
    
  </div>

</template>

<style> 

  .header-content { 
    background-color: white;
        
    width: auto;
    height: 40px;

    display: flex;
    justify-content: space-between;
    align-items: center; 

    padding: 0px 10px; 
  }

  .logo-header { 
    display: flex;
    align-items: center;
  }

  .logo-header img { 
    height: 30px;
    width: auto;
  }

  .title-header { 
    gap: 0px;

    display: flex;
    flex-direction: column;

    justify-content: center;
    align-items: center;
  }
  .title-header h1 { 
    font-size: 12px;
    font-weight: 600;

    line-height: 1.1;
    margin: 0; 
  }

  .title-header p { 
    font-size: 8px;

    margin: 0;
  }

  .logout-btn button {
    background-color: #ff3b30;
    color: white;
    border: none;
    padding: 6px 12px;
    border-radius: 4px;
    font-size: 11px;
    font-weight: 600;
    font-family: Poppins, sans-serif;
    cursor: pointer;
    transition: background-color 0.2s ease-in-out;
  }

  .logout-btn button:hover {
    background-color: #d62f25;
  }
</style>