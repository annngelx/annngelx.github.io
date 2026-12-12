"""Little pieces of the sky garden shared by the pages and favicon."""
CAT = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 54" fill="none" aria-hidden="true">
<path d="M10 29Q7 6 12 5q3-1 14 7 6-2 13-.5Q49 3 52 5q3 1 1 21C60 50 9 55 10 29Z" fill="#fff8e9" stroke="#162447" stroke-width="2"/>
<path d="M11 25Q10 7 13 6q2 0 12 7l7-.7Q28 22 22 25zm41-3q2-15-1-16l-12 7-5-.8q5 12 10 13Z" fill="#ffb46b"/>
<g fill="#162447"><ellipse cx="22" cy="27" rx="2.55" ry="3.3"/><ellipse cx="42" cy="27" rx="2.55" ry="3.3"/></g>
<path d="M28 31q2.1 3.4 4 0 2.1 3.4 4 0" stroke="#67383d" stroke-width="1.5" stroke-linecap="round"/>
<path d="M15 28C-19 46 31 48 58 23" stroke="#759aff" stroke-width="3.1" stroke-linecap="round"/>
<path d="M56 13q1 8 8 9-7 1-8 9-1-8-8-9 7-1 8-9" fill="#ffcb58"/></svg>"""
STARS = """<svg viewBox="0 0 60 64" class="stars" aria-hidden="true" fill="currentColor"><path d="M24 9C26 27 29 30 44 33 29 35 26 39 24 57 21 39 18 35 3 33 18 30 21 27 24 9Z"/><path d="M48 0Q49 11 58 12 49 13 48 24 47 13 38 12 47 11 48 0ZM44 45Q45 53 52 54 45 55 44 63 43 55 36 54 43 53 44 45Z"/></svg>"""

def icon(path, cls="icon"):
    return f'<svg class="{cls}" aria-hidden="true" viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor" stroke-width="1.65" fill="none">{path}</svg>'

RIGHT = icon('<path d="M3 12h17m-7-7 7 7-7 7"/>')
UP = icon('<path d="M12 21V3M5 10l7-7 7 7"/>')
DOWN = icon('<path d="M12 3v18M5 14l7 7 7-7"/>')
BACK = icon('<path d="M21 12H4m7-7-7 7 7 7"/>')
BOOK = icon('<path d="M12 6Q7 3 2 4.5v14Q7 17 12 20q5-3 10-1.5v-14Q17 3 12 6v14"/>')
PLANET = icon('<circle cx="12" cy="12" r="8"/><path d="M4 12C-2 17-1 21 13 14S23 4 19.5 6"/><path d="m20 1 .8 2.2L23 4l-2.2.8L20 7l-.8-2.2L17 4l2.2-.8Z" fill="currentColor" stroke="none"/>')
MOON = icon('<path d="M20.7 14.8a9 9 0 0 1-11.5-11.5A9 9 0 1 0 20.7 14.8Z"/><path d="M17.2 2.1c.4 3.6.8 4 4.2 4.4-3.4.5-3.8.9-4.2 4.4-.4-3.5-.8-3.9-4.2-4.4 3.4-.4 3.8-.8 4.2-4.4Z" fill="currentColor" stroke="none"/>','icon moon')
SUN = icon('<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>','icon sun')
MOOD = f'<button class="mood" type="button" hidden aria-label="Switch to night mode">{MOON}{SUN}</button>'
