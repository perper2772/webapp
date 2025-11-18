<template>
    <div class="skywalking-ui">
        <div class="skywalking-ui-iframe">
            <iframe src="http://192.168.110.243:8080/General-Service/Services" frameborder="0" width="100%" height="100%"></iframe>
        </div>
    </div>
</template>

<script setup></script>

<style lang="scss" scoped>
.skywalking-ui {
    height: 100%;
    position: relative;
    .skywalking-ui-iframe {
        position: absolute;
        top: -42px;
        left: -66px;
        right: 0;
        bottom: 0;
    }
}
</style>