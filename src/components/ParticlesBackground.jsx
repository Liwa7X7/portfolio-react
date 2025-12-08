import React, { useCallback } from 'react'
import Particles from 'react-tsparticles'
import { loadFull } from 'tsparticles'

const ParticlesBackground = () => {
  const init = useCallback(async (engine) => {
    await loadFull(engine)
  }, [])

  return (
    <Particles
      id="tsparticles"
      init={init}
      options={{
        fullScreen: false,
        background: {
          color: 'transparent',
        },
        fpsLimit: 60,
        particles: {
          number: {
            value: 45,
            density: {
              enable: true,
              area: 800,
            },
          },
          color: {
            value: ['#3b82f6', '#22c55e', '#a855f7'],
          },
          links: {
            enable: true,
            distance: 130,
            opacity: 0.35,
            width: 1,
          },
          move: {
            enable: true,
            speed: 1.3,
            direction: 'none',
            outModes: {
              default: 'bounce',
            },
          },
          opacity: {
            value: 0.4,
          },
          size: {
            value: { min: 1, max: 3 },
          },
        },
        interactivity: {
          events: {
            onHover: {
              enable: true,
              mode: 'repulse',
            },
            resize: true,
          },
          modes: {
            repulse: {
              distance: 80,
              duration: 0.4,
            },
          },
        },
        detectRetina: true,
      }}
    />
  )
}

export default ParticlesBackground
