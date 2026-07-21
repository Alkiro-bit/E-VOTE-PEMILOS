<script>

</script> 

<template> 
    <div class="app"> 
        <div class="card-wrap">

            <div class="login-card">

                <div class="content"> 
                    <div class="logo"> 
                        <img src= "../assets/LOGO MPK.png" alt="MPK" />
                        <img src= "../assets/LOGO OSIS.png" alt="OSIS" />
                    </div>
                    
                    <div class="title"> 
                        <h1>PEMILIHAN KETUA OSIS 2026/2027</h1>
                        <p>E-VOTE SYSTEM</p>
                    </div>

                    <div class="bar"> 
                        <p>NIS</p>
                        <input type="text" placeholder="Silahkan isi NIS anda..." />
                    </div>

                    <div class="login-button"> 
                        <input type="button" value="LOGIN" />
                    </div>
                </div>
            </div>

        </div>

        <div class="background-overlay"></div>
        
    </div>
    
</template>

<style>

    #app {
        display: grid; 
        place-items: center;

        background-image: url('../assets/background.jpeg');
        background-size: cover;
        background-position: center;
        background-repeat: no-repeat;
        background-attachment: fixed;   
        min-height: 100vh;

        font-family: Poppins, sans-serif;
    }

    .app::before {
        content: "";
        position: absolute;
        inset: 0;
        background: rgba(0, 0, 0, 0.7);
        z-index: 0;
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
        max-width: 400px; 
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
        width: 100px; 
        height: auto;
    }

    .title { 
        font-family: Poppins, sans-serif;
        font-size: 10px;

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

        font-size: 14px;
    }


    .bar { 
        display: flex; 
        flex-direction: column;

        gap: 0px;
    }

    .bar p { 
        margin: 0;
    }

    .bar input { 
        height: 46px; 
        box-sizing: border-box;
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

        background-color: #00A100;
        transition: backgrond-color 0.3s ease-in-out;

        outline: none; 
        border: none;
        box-shadow: none;
    }

</style>
