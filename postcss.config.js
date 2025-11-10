import postcssRTLCSS from 'postcss-rtlcss'
import { Mode, Source } from 'postcss-rtlcss/options'

/**
 * PostCSS 配置
 * 使用 postcss-rtlcss 将物理属性（如 margin-left）自动生成对应的 LTR/RTL 规则
 * 生成的规则形如：[dir="ltr"] .selector 与 [dir="rtl"] .selector
 * 需要在容器或 html 上设置 dir="ltr"/"rtl" 才能生效
 */
export default {
  plugins: [
    postcssRTLCSS({
      mode: Mode.combined, // 推荐的组合模式：同时输出 LTR 与 RTL 前缀规则
      source: Source.ltr, // 源样式以 LTR 为准
    }),
  ],
}
