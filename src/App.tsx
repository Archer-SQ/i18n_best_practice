/**
 * @file App 组件
 * @description 展示多语言切换的示例页面
 */

import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import Home from './page/home'

import './App.css'

export default function App() {
  // useTranslation Hook 提供 t() 翻译函数 和 i18n 实例
  const { t, i18n } = useTranslation()

  // 是否启用 RTL
  const [isRtl, setIsRtl] = useState(i18n.dir() === 'rtl')

  /**
   * 切换 RTL
   * @description 切换文本排版方向（仅影响当前页面容器，不改变 i18n 语言方向）
   */
  const toggleRtl = () => setIsRtl(!isRtl)

  /**
   * 切换语言
   * @param lng 语言标识（如 'en'、'zh-CN'、'ar'）
   * @description 切换语言后，根据语言的方向自动同步 RTL 状态
   */
  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng)
    setIsRtl(i18n.dir(lng) === 'rtl')
    document.documentElement.lang = lng
  }

  return (
    <div style={{ padding: 24 }} dir={isRtl ? 'rtl' : 'ltr'}>
      <Home />
      <h1>{t('welcome')}</h1>
      <p>{t('intro')}</p>
      <h2>{t('title')}</h2>
      {/* 语言切换按钮 */}
      <div style={{ marginTop: 20 }}>
        <button onClick={() => changeLanguage('en')}>English</button>
        <button onClick={() => changeLanguage('zh-CN')}>中文</button>
        <button onClick={() => changeLanguage('ar')}>العربية</button>
        <button onClick={toggleRtl}>{t('toggle_rtl')}</button>
        <div className="demo-box">测试 RTL 布局</div>
      </div>
    </div>
  )
}
