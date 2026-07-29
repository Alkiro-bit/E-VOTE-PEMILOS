<script>
import Header from '../../components/Header.vue'

export default {
    name: 'VotePage',
    components: {
        Header
    }
}
</script>

<template>

    <div class="main"> 
        <div class="header">
            <Header />
        </div>

        <div class="body"> 
        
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
</style>
