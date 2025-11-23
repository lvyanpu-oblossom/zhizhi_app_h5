<template>
    <div class="flex justify-end px-4 py-4 mb-2">
        <img class="" src="@/assets/icon/favorite.svg" alt="">
    </div>
    <div class="flex flex-row items-center justify-center mb-4">
        <img v-if="state.story.avatar" class="rounded-[12px] w-[119px] h-[160px] object-cover"
            :src="getImageUrl(state.story.avatar)" alt="">
        <img v-else class="rounded-[12px] w-[119px] h-[160px] object-cover" src="@/assets/icon/story-placeholder.svg"
            alt="">
    </div>
    <div class="flex flex-row items-center justify-center mb-10">
        <h4 class="text-[14px] font-medium text-white leading-normal">{{ state.story.name }}</h4>
    </div>
    <div class="text-[14px] font-medium text-white px-4 mb-3">
        角色列表
    </div>
    <div class="pl-4 flex overflow-x-scroll scrollbar-none mb-10">
        <div class="w-[119px] mr-2" v-for="item in state.charcaterList" :key="item.id">
            <div class="relative mb-3 w-[119px]">
                <img class="rounded-[12px] w-[119px] h-[160px] object-cover" width="119" height="160"
                    :src="getImageUrl(item.avatar)" alt="">
                <div class="absolute left-1.5 bottom-1.5 flex justify-center items-center">
                    <img class="" src="@/assets/icon/agent.svg" alt="">
                    <div class="text-[10px] font-normal text-white leading-normal pl-1">
                        {{ item.name }}
                    </div>
                </div>
                <div class="absolute top-0 right-0 px-2 py-1 flex justify-center items-center rounded-full bg-black/40">
                    <img class="" src="@/assets/icon/link.svg" alt="">
                    <div class="text-[10px] font-normal text-white leading-normal pl-1">
                        {{ item.id }}
                    </div>
                </div>
            </div>
            <button class="py-1 px-5 bg-[#565656] rounded-[12px] text-[12px] text-[#ffffff] font-medium leading-normal">
                聊天
            </button>
        </div>
    </div>
    <div class="text-[14px] font-medium text-white px-4 mb-3">
        简介
    </div>
    <div class=" px-4 text-xs font-normal text-[#ACACAC] leading-normal pb-[100px]">
        {{ state.story.description }}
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

<script lang="ts" setup>
import { useDefaultLogin, useGet } from '@/hooks/request';
import { onMounted, reactive } from 'vue';
import { useRoute } from 'vue-router';


const routes = useRoute()

const state = reactive({
    id: routes.params.id,
    story: <any>{},
    charcaterList: <any>[]
})


onMounted(async () => {
    await initStory();
    await initCharcater();
})

const initStory = async () => {
    const resp = await useGet(`api/works/${state.id}`, { needFavorited: true, needAuthor: true });
    if (resp.code == 200) {
        var respData = resp.data;
        state.story = respData.work;
    }
}

const initCharcater = async () => {
    const resp = await useGet(`api/stories/${state.id}/characters`);
    if (resp.code == 200) {
        var respData = resp.data;
        state.charcaterList = respData.characters;
    }
}

const getImageUrl = (url: any) => {
    return import.meta.env.VITE_BASE_RESOURCE_URL + url;
}

</script>