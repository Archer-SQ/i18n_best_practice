import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'

/**
 * Home 页面示例：演示变量插值与复数处理
 * - 命名空间：home
 * - 使用 t(key, { ...variables }) 插入变量
 * - 使用 t(key, { count }) 让 i18next 按语言规则选择复数形式
 */
const Home = () => {
  const { t, i18n } = useTranslation('home')

  // 示例变量（名称与日期）
  const name = '张三'
  const dateStr = useMemo(
    () => new Intl.DateTimeFormat(i18n.language).format(new Date()),
    [i18n.language]
  )

  // 示例计数（复数演示）
  const messageCount = 3

  return (
    <div style={{ padding: 24 }}>
      <h1>{t('title')}</h1>
      {/* 变量插值 */}
      <p>{t('greet', { name, date: dateStr })}</p>

      {/* 复数处理：不同语言会自动选择合适的后缀（_one/_other 等） */}
      <p>{t('messages', { count: messageCount })}</p>
    </div>
  )
}

export default Home
