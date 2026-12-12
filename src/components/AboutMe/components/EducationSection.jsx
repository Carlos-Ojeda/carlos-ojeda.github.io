import React, { useMemo, useCallback, useState } from 'react';
import ChatBubble from './ChatBubble';
import { DataCarousel, CompanyLogo } from '../../shared';
import { useTranslations } from '../../../hooks/useTranslations';
import { getEducationData, getCertificationsData } from '../../../data/employmentData';
import { DESIGN_SYSTEM } from '../../../config/designSystem';

// Time the education carousels stay still once they are on screen.
const EDUCATION_CAROUSEL_DELAY = 3000;

const EducationSection = () => {
    const { t } = useTranslations();
    const [isCollapsed, setIsCollapsed] = useState(false);
    
    const educationData = useMemo(() => getEducationData(t), [t]);
    const certificationsData = useMemo(() => getCertificationsData(t), [t]);

    const handleTitleClick = useCallback(() => {
        setIsCollapsed(prev => !prev);
    }, []);

    const renderEducationSlide = (edu) => (
        <div className="employment-slide">
            <div className="employment-card">
                <div className="employment-header-row">
                    <div className="company-header-mobile">
                        <CompanyLogo src={edu.logo} name={edu.company} />
                        <div className="company-info">
                            <div className="program-info">
                                <h3 className="program-title">{edu.positions[0].title}</h3>
                                <span className="institution-text">{edu.company}</span>
                            </div>
                            <span className="date-text">{edu.date}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );

    return (
        <ChatBubble 
            showAvatar={false}
            className={`right-card ${isCollapsed ? 'collapsed' : ''}`}
            isCollapsed={isCollapsed}
        >
            <div 
                className={`chat-title left-align clickable-title ${isCollapsed ? 'collapsed' : ''}`}
                onClick={handleTitleClick}
                style={{ 
                    cursor: 'pointer',
                    transition: DESIGN_SYSTEM.transitions.normal,
                }}
            >
                {t('aboutMe.education.title')}
            </div>
            <div className="chat-text">
                {t('aboutMe.education.description')}
            </div>
            <div className="chat-gallery">
                {/* First Education Carousel */}
                <DataCarousel 
                    data={educationData}
                    renderItem={renderEducationSlide}
                    className="employment-carousel"
                    startDelay={EDUCATION_CAROUSEL_DELAY}
                />
                
                {/* Second Certifications Carousel */}
                <DataCarousel 
                    data={certificationsData}
                    renderItem={renderEducationSlide}
                    className="employment-carousel"
                    startDelay={EDUCATION_CAROUSEL_DELAY}
                />
            </div>
            <div className="chat-meta">
                Carlos Ojeda
            </div>
        </ChatBubble>
    );
};

export default EducationSection;
