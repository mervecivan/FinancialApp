import React, {useEffect} from 'react'

export default function useTheme () {
    useEffect(()=>{
        const storedTheme= localStorage.getItem('theme')
        const preferDark = window.matchMedia('(prefers-color-scheme: dark)').matches

        const theme = storedTheme || (preferDark ? 'dark' : 'light')
    }, [])
}

