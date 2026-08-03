<script> 
import Header from '../../components/Header.vue'

export default {
  components: {
    Header
  },

  data() {
    return {
      paslon: [],
      suara: {
        1: 666,
        2: 480,
        3: 350,
        4: 249
      }
    }
  },

  mounted() {
    fetch('/data/paslon.json')
      .then(res => res.json())
      .then(data => {
        this.paslon = data
      })
      .catch(err => {
        console.error('Gagal memuat data paslon:', err)
      })
  }
}
</script> 

<template> 
    <div class="main"> 

        <div class="header"> 
            <Header />
        </div>
        
        <div class="body"> 

            <div class="cards"> 

                <div v-for="item in paslon" :key="item.id" class="card_01"> 
                    <div class="title"> 
                        <h1>{{ item.nomor }}</h1>
                        <p>{{ item.nama }}</p>
                    </div>

                    <div class="paslon-photo">
                        <img :src="item.foto">
                    </div>

                    <div class="stats"> 
                        <div class="vote-desc"> 
                            <h1>{{ suara[item.id] }}</h1>
                            <p>Total Banyak Suara</p> 
                        </div>

                        <div class="icon"> 
                            <img src="../../assets/icons/vote.png"> 
                        </div> 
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
        
        transition: transform 0.15s ease, box-shadow 0.15s ease;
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
            color: #008CFF;
        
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

            padding: 20px   0;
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
            color: #26FF00;
        
        }

        .vote-desc p {
            margin: 0;
            font-size: clamp(11px, 3.5vw, 18px);
            font-weight: 500;
            text-align: center;
            color: #9D9B9B;
            word-break: break-word;
            line-height: 1.4;
        }

        .icon { 
            padding: 0 30px 0 0;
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
