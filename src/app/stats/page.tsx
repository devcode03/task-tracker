'use client'

import { useEffect } from 'react'

export default function StatsPage() {
    useEffect(() => {
        const script = document.createElement('script')
        script.src = `https://tenor.com/embed.js?cb=${Date.now()}`
        script.async = true
        script.type = 'text/javascript'
        document.body.appendChild(script)

        return () => {
            script.remove()
        }
    }, [])

    return (
        <div className="pb-20 p-6">
            <h1 className="text-(--tx) text-2xl mb-4">Stats</h1>
            <div
                className="tenor-gif-embed"
                data-postid="6335525240174127694"
                data-share-method="host"
                data-aspect-ratio="1.76596"
                data-width="100%"
            >
                <a href="https://tenor.com/view/i%27m-working-on-it-john-wick-ballerina-it%27s-in-progress-lionsgate-gif-6335525240174127694">
                    I&#39;M Working On It John Wick GIF
                </a>{' '}
                from{' '}
                <a href="https://tenor.com/search/i%27m+working+on+it-gifs">I&#39;M Working On It GIFs</a>
            </div>
        </div>
    )
}