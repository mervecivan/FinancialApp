import React, { useState, useEffect } from 'react'
import { Moon, Sun } from 'lucide-react'

const ThemeToggle = () => {
    const [switchIcon, setSwitchIcon] = useState(true)

    useEffect(() => {
        const storedTheme = localStorage.getItem('theme')
        const isDark = storedTheme === 'dark'

        document.documentElement.classList.toggle('dark', isDark)
        setSwitchIcon(!isDark)
    }, [])

    const toggleTheme = () => {
        const html = document.documentElement
        const isDark = html.classList.contains('dark')
        const newTheme = !isDark

        html.classList.toggle('dark', newTheme)
        localStorage.setItem('theme', newTheme ? 'dark' : 'light')
        setSwitchIcon(isDark)
    }

    return (
        <button
      onClick={toggleTheme}
      className="top-4 roght-4 bg-none hover:bg-green-50 hover:dark:bg-gray-800 p-2 rounded-full cursor-pointer"
    >
      <Moon
        size={24}
        color="black"
        strokeWidth={2}
        className={`text-gray-700 ${switchIcon ? "block" : "hidden"} `}
      />
      <Sun
        size={24}
        strokeWidth={2}
        className={`text-amber-300 ${switchIcon ? "hidden" : "block"} `}
      />{" "}
    </button>
    )
}

export default ThemeToggle
