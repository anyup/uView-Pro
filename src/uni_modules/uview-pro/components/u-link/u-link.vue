<template>
    <text
        class="u-link"
        @tap.stop="openLink"
        :style="{
            color: color,
            fontSize: fontSize + 'rpx',
            borderBottom: underLine ? `1px solid ${lineColor ? lineColor : color}` : 'none',
            paddingBottom: underLine ? '0rpx' : '0'
        }"
    >
        <!-- #ifdef MP-TOUTIAO -->
        {{ text }}
        <!-- #endif -->
        <!-- #ifndef MP-TOUTIAO -->
        <slot>{{ text }}</slot>
        <!-- #endif -->
    </text>
</template>

<script lang="ts">
export default {
    name: 'u-link',
    options: {
        addGlobalClass: true,
        // #ifndef MP-TOUTIAO
        virtualHost: true,
        // #endif
        styleIsolation: 'shared'
    }
};
</script>

<script setup lang="ts">
import { $u, useLocale } from '../..';
import { LinkProps } from './types';
import { computed } from 'vue';

/**
 * link 超链接
 * @description 该组件为超链接组件，在不同平台有不同表现形式：在APP平台会通过plus环境打开内置浏览器，在小程序中把链接复制到粘贴板，同时提示信息，在H5中通过window.open打开链接。
 * @tutorial https://uviewpro.cn/zh/components/link.html
 * @property {String} color 文字颜色（默认var(--u-content-color)）
 * @property {String Number} font-size 字体大小，单位rpx（默认28）
 * @property {Boolean} under-line 是否显示下划线（默认false）
 * @property {String} href 跳转的链接，要带上http(s)
 * @property {String} line-color 下划线颜色，默认同color参数颜色
 * @property {String} mp-tips 各个小程序平台把链接复制到粘贴板后的提示语（默认“链接已复制，请在浏览器打开”）
 * @property {Boolean} default-click 是否有默认点击事件，不同平台有不同表现形式，如上介绍 @since 0.3.16
 * @event {String} click default-click为false时点击触发，回传href @since 0.3.16
 * @event {Object} copy-success 小程序平台链接复制成功（如用户关闭剪贴板权限则不会触发），回传setClipboardData的success结果 @since 0.6.23
 * @event {Object} copy-fail 小程序平台链接复制失败（如用户关闭剪贴板权限），回传setClipboardData的fail错误信息 @since 0.6.23
 * @example <u-link href="https://uviewpro.cn">蜀道难，难于上青天</u-link>
 */
const props = defineProps(LinkProps);
const emit = defineEmits<{
    (e: 'click', href: string): void;
    (e: 'copy-success', res: { errMsg?: string }): void;
    (e: 'copy-fail', err: { errMsg?: string }): void;
}>();

const { t } = useLocale();

// 国际化计算属性
const getMpTips = computed(() => props.mpTips || t('uLink.mpTips'));

/**
 * 打开链接方法
 * 不同平台有不同表现形式
 */
function openLink() {
    if (!props.defaultClick) {
        emit('click', props.href);
        return;
    }
    // #ifdef APP-PLUS
    if (typeof plus !== 'undefined' && plus.runtime) {
        plus.runtime.openURL(props.href);
    }
    // #endif
    // #ifdef H5
    if (typeof window !== 'undefined') {
        window.open(props.href);
    }
    // #endif
    // #ifdef MP
    if (typeof uni !== 'undefined' && uni.setClipboardData) {
        uni.setClipboardData({
            data: props.href,
            success: res => {
                uni.hideToast();
                if (typeof $u !== 'undefined' && $u.toast) {
                    $u.toast(getMpTips.value);
                }
                emit('copy-success', res);
            },
            fail: err => {
                // 复制失败（如微信小程序中用户关闭了剪贴板权限）时不再弹出“已复制”提示，交由外部处理
                emit('copy-fail', err);
            }
        });
    }
    // #endif
}
</script>

<style lang="scss" scoped>
@import '../../libs/css/style.components.scss';

.u-link {
    line-height: 1;
}
</style>
