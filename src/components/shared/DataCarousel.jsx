import React, { useEffect, useRef, useState } from 'react';
import { Carousel } from 'antd';
import { ANIMATION_CONFIG } from '../../config/constants';

// startDelay (ms): when set, the carousel stays still until it has been at
// least half visible on screen for that long, so visitors see the first
// slide before it starts rotating.
const DataCarousel = ({
    data,
    renderItem,
    className = 'data-carousel',
    autoplay = true,
    autoplaySpeed = ANIMATION_CONFIG.carouselSpeed,
    dotPosition = 'top',
    effect = 'fade',
    startDelay = 0
}) => {
    const wrapperRef = useRef(null);
    const [started, setStarted] = useState(!startDelay);

    useEffect(() => {
        if (started || !autoplay) return undefined;

        const element = wrapperRef.current;
        if (!element || typeof IntersectionObserver === 'undefined') {
            setStarted(true);
            return undefined;
        }

        let timer;
        const observer = new IntersectionObserver(([entry]) => {
            clearTimeout(timer);
            if (entry.isIntersecting) {
                timer = setTimeout(() => setStarted(true), startDelay);
            }
        }, { threshold: 0.5 });

        observer.observe(element);
        return () => {
            observer.disconnect();
            clearTimeout(timer);
        };
    }, [started, autoplay, startDelay]);

    return (
        <div className="carousel-wrapper" ref={wrapperRef}>
            <Carousel
                autoplay={autoplay && started}
                autoplaySpeed={autoplaySpeed}
                dotPosition={dotPosition}
                effect={effect}
                className={className}
            >
                {data.map((item, index) => (
                    <div key={index}>
                        {renderItem(item)}
                    </div>
                ))}
            </Carousel>
        </div>
    );
};

export default DataCarousel;
