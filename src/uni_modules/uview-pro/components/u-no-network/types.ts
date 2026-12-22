import type { ExtractPropTypes, PropType } from 'vue';
import zIndex from '../../libs/config/zIndex';

/**
 * u-no-network 组件 props 类型定义
 * @description 无网络提示，支持自定义图片、提示语、z-index
 */
export const NoNetworkProps = {
    /** 页面文字提示 */
    tips: {
        type: String,
        default: ''
    },
    /** 一个z-index值，用于设置没有网络这个组件的层次 */
    zIndex: {
        type: [Number, String] as PropType<number | string>,
        default: zIndex.noNetwork
    },
    /** 没有网络的图片提示 */
    image: {
        type: String,
        default: ''
    },
    /** 强制显示无网络提示，无需真实断网，适用于演示或已知断网场景 */
    forceShow: {
        type: Boolean,
        default: false
    }
};

/**
 * u-no-network 组件 props 类型
 */
export type NoNetworkProps = ExtractPropTypes<typeof NoNetworkProps>;
