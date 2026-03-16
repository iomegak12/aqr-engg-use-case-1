import { useTheme } from '../../context/ThemeContext'

export default function ThemeToggle() {
  const { theme, toggle } = useTheme()
  const isDark = theme === 'dark'

  return (
    <button
      className="btn btn-icon"
      style={{ color: 'rgba(255,255,255,0.85)', background: 'transparent', border: 'none' }}
      onClick={toggle}
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      <i
        className={`ti ${isDark ? 'ti-sun' : 'ti-moon'}`}
        style={{ fontSize: '1.1rem' }}
      />
    </button>
  )
}
