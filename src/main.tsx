import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Theme } from '@radix-ui/themes';
import AnimatedCursor from 'react-animated-cursor';
import App from './App.tsx'

import '@radix-ui/themes/styles.css';
import './index.css'

const showCursor = window.matchMedia('(hover: hover) and (pointer: fine)').matches

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <Theme accentColor='violet'>
            <App />
            {showCursor && (
                <AnimatedCursor
                    innerSize={8}
                    outerSize={60}
                    innerScale={1}
                    outerScale={1.5}
                    outerAlpha={0}
                    innerStyle={{
                        backgroundColor: 'var(--accent-8)'
                    }}
                    outerStyle={{
                        backgroundColor: 'var(--gray-12)',
                        mixBlendMode: 'exclusion'
                    }}
                />
            )}
        </Theme>
    </StrictMode>
)
