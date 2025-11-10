/**
 * @file i18n 动态加载配置
 * @description 使用 i18next-http-backend 实现按需加载语言包
 */

import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import LanguageDetector from 'i18next-browser-languagedetector'
import HttpBackend from 'i18next-http-backend'

// 导入语言文件（目前使用本地 import 模式）
import en from './locales/en/common.json'
import zh from './locales/zh-CN/common.json'
import ar from './locales/ar/common.json'

// 初始化配置
i18n
  .use(HttpBackend) // 动态请求语言包（通过 HTTP 加载）
  .use(LanguageDetector) // 自动检测浏览器语言或 localStorage 记录
  .use(initReactI18next) // 让 React 组件能使用 useTranslation()
  .init({
    // 默认语言（当检测不到语言时使用）
    fallbackLng: 'zh-CN',

    // 开发调试可设为 true
    debug: false,

    // backend 资源加载失败后，本地 fallback 资源
    resources: {
      en: { translation: en },
      'zh-CN': { translation: zh },
      ar: { translation: ar },
    },

    // i18next-http-backend 配置
    backend: {
      // 语言文件路径模板
      // {{lng}} → 语言代码；{{ns}} → 命名空间（默认是 translation）
      loadPath: '/locales/{{lng}}/{{ns}}.json', // 告诉 i18next 去哪里通过 HTTP 请求对应语言
    },

    // 默认命名空间（可以拆分为多个模块，如 common, home, login）
    ns: ['common', 'home'],
    defaultNS: 'common',

    // 插值配置（关闭 XSS 转义）
    interpolation: {
      escapeValue: false,
    },

    // 语言检测配置（检测顺序 + 缓存方式）
    detection: {
      order: ['localStorage', 'navigator', 'htmlTag'],
      caches: ['localStorage'],
    },
  })

export default i18n
