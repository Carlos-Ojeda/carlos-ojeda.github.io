import React, { useEffect, useMemo, useState } from 'react';
import Particles, { initParticlesEngine } from '@tsparticles/react';
import { loadSlim } from '@tsparticles/slim';
import { PARTICLES_CONFIG } from '../../../config/constants';

const ParticlesBackground = () => {
    const [ready, setReady] = useState(false);
    const prefersReducedMotion = useMemo(
        () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
        []
    );

    useEffect(() => {
        if (prefersReducedMotion) return;
        initParticlesEngine(async (engine) => {
            await loadSlim(engine);
        }).then(() => setReady(true));
    }, [prefersReducedMotion]);

    if (prefersReducedMotion || !ready) {
        return null;
    }

    return (
        <Particles
            id="tsparticles"
            className="particles"
            options={PARTICLES_CONFIG}
        />
    );
};

export default ParticlesBackground;
