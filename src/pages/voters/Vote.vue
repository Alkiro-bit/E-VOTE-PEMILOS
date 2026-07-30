<script>
import Header from '../../components/Header.vue'

export default {
    name: 'VotePage',
    components: {
        Header,
    }
}
</script>

<template>

    <div class="main"> 

        <div class="header">
            <Header />
        </div>

        <div class="body"> 
            <div class="card"> 

                <div class="vote-title"> 
                    <h1>01</h1>
                    <p>M. Nazril Alfarizi & Meylani</p>
                </div>

                <div class="paslon-photo"> 
                    <img src="../../assets/fotopaslon.png"> 
                </div>

            </div> 
        </div>
    </div>

</template>

<style>

    .main { 
        width: 100%;
        height: 100%;
        flex-direction: row;
        
        justify-content: center;
        align-items: flex-start;
    }

    .header { 
        width: auto;
    }

    .body { 
        width: auto;
        min-height: calc(100vh - 40px);

        display: flex; 
        flex-direction: row;
        
        justify-content: center;
        align-items: center;
    }

    .card { 
        padding: 0 4vh;
        height: auto;

        display: flex;
        flex-direction: column;

        justify-content: center;
        align-items: center;

        gap: 10px;
    }

    .vote-title { 
        background-color: white;
        width: 100%;

        display: flex;
        flex-direction: column;

        justify-content: center;
        align-items: center;
    }

    .vote-title h1 { 
        font-weight: 600;

        margin: -4px;
    }

    .vote-title p { 
        margin: 0;
        
    }


    .paslon-photo { 
        background-color: white;

        width: 100%;

        display: flex;
        justify-content: center;
        align-items: center;

        border-bottom-left-radius: 10px;
        border-bottom-right-radius: 10px;
    }
    
    .paslon-photo img { 
        width: 100%;
        height: auto;
    }
</style>
