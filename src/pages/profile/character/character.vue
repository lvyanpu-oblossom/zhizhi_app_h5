<template>
    <div class="w-[100vw] h-[100vh]"
        :style="{ 'background-image': `url(${state.bgUrl})`, 'background-size': 'cover', 'background-position': 'center' }">
        <div
            class="w-[100vw] h-[100vh] flex flex-col justify-between pb-[134px] bg-gradient-to-b from-[rgba(0,0,0,0.5)] via-[rgba(0,0,0,0)] via-[rgba(0,0,0,0)] to-[#000000]">


            <div class="flex justify-start px-4 py-4 mb-2">
                <div class="flex justify-start items-center bg-black/20 backdrop-blur-[5px] rounded-full px-2.5 py-2">
                    <img class="" src="@/assets/icon/character.svg" alt="">
                    <div class="text-sm font-normal text-white leading-normal pl-1 pr-1.5">
                        {{ state.work.name }}
                    </div>
                    <img class="" src="@/assets/icon/arrow-r.svg" alt="">
                </div>
            </div>
            <div class="flex-1"></div>
            <div class="flex justify-start" v-if="state.work.description">
                <div class="bg-black/40 backdrop-blur-[5px] rounded-xl px-3.5 py-3 mx-4 mb-2.5">
                    <div class="text-sm text-[#D7D7D8] leading-normal"><span class="text-white">简介：</span> {{
                        state.work.description }}
                    </div>
                </div>
            </div>
            <div class="flex justify-start" v-if="state.greetingContent">
                <div class="bg-[#F4F4F49E]/[0.62] backdrop-blur-[5px] rounded-xl px-3.5 py-3 mx-4 mb-2.5">
                    <div class="text-sm text-[#181818]">{{ state.greetingContent }}</div>
                </div>
            </div>
            <!-- <div class="bg-black/40 backdrop-blur-[5px] rounded-xl px-3.5 pb-1 mx-4 mb-2.5">
                <div class="flex justify-start items-center py-3.5">
                    <img class="object-cover" src="@/assets/icon/idea.svg" alt="">
                    <div class="text-sm text-[#D7D7D8] pl-1.5">选择一句回复TA吧</div>
                </div>
                <div class="bg-[#F4F4F4]/[0.18] rounded-xl px-3.5 py-2.5 mb-2.5" v-for="item in [1, 2, 3]">
                    <div class="text-xs text-[#D7D7D8]">我不要奴不要妾，只要个洗脚丫头</div>
                </div>
            </div> -->
            <div class="flex justify-center mt-8">
                <button
                    class="text-sm font-medium text-white leading-normal px-12 py-3 bg-[#F4F4F466]/[0.40] backdrop-blur-[5px] rounded-full border-0.5 border-white">回复TA</button>
            </div>
        </div>
    </div>
    <div
        class="fixed bottom-[18px] left-[18px] right-[18px] px-3 py-1.5 rounded-xl bg-[rgba(122,122,122,0.22)] backdrop-blur-[5px] flex flex-row items-center justify-center">
        <img class="" src="@/assets/icon/logo.svg" alt="">
        <div class="flex-1 pl-3">
            <div class="text-xl font-semibold text-white leading-normal">
                织之
            </div>
            <div class="text-xs font-normal text-[#D7D7D8] leading-normal">
                在织之，开启不一样的TA
            </div>
        </div>
        <button
            class="py-1 px-5 rounded-xl text-xs text-white font-medium bg-gradient-to-b from-[#EED5E2] to-[#EBA1C6]">
            打开
        </button>
    </div>
</template>

<!-- <script setup lang="ts">
import { ref } from 'vue'
import bgImage from '@/assets/img/character.webp'

const bgUrl = ref('@/assets/img/character.webp')
</script> -->



<script lang="ts" setup>
import { useDefaultLogin, useGet } from '@/hooks/request';
import { onMounted, reactive } from 'vue';
import { useRoute } from 'vue-router';


const routes = useRoute()

const state = reactive({
    id: routes.params.id,
    bgUrl: '',
    work: <any>{},
    charcaterList: <any>[],
    greetingContent: ''
})


onMounted(async () => {
    await initCharcater();
})

const initCharcater = async () => {
    const resp = await useGet(`api/works/${state.id}`, { needFavorited: true, needAuthor: true, needExtra: true, needDetail2: true, needDetail3: true });
    if (resp.code == 200) {
        var respData = resp.data;
        state.work = respData.work;
        state.bgUrl = getImageUrl(respData.work.additional.background);
        state.greetingContent = respData.work.additional ? respData.work.additional.greeting_content : '';
    }
}

const getImageUrl = (url: any) => {
    return import.meta.env.VITE_BASE_RESOURCE_URL + url;
}

</script>