import React, { useCallback } from 'react';
import { FaEnvelope, FaGithub, FaLinkedin } from 'react-icons/fa';
import { RiFileDownloadLine } from 'react-icons/ri';
import { contactConfig } from '../../../config/contact';
import { useTranslations } from '../../../hooks/useTranslations';

// Social media configuration
const SOCIAL_LINKS = [
    {
        icon: FaEnvelope,
        url: `mailto:${contactConfig.email}`,
        label: 'Email',
        className: 'email-button'
    },
    {
        icon: FaGithub,
        url: contactConfig.social.github.url,
        label: 'GitHub',
        className: 'github-button'
    },
    {
        icon: FaLinkedin,
        url: contactConfig.social.linkedin.url,
        label: 'LinkedIn',
        className: 'linkedin-button'
    }
];

const SocialButtons = () => {
    const { t } = useTranslations();
    const links = contactConfig.resumeUrl
        ? [...SOCIAL_LINKS, {
            icon: RiFileDownloadLine,
            url: contactConfig.resumeUrl,
            label: t('landing.resume'),
            className: 'resume-button'
        }]
        : SOCIAL_LINKS;

    const handleClick = useCallback((url) => {
        window.open(url, '_blank', 'noopener,noreferrer');
    }, []);

    return (
        <div className="social-buttons">
            {links.map((social) => {
                const IconComponent = social.icon;
                return (
                    <button
                        key={social.label}
                        className={`social-button ${social.className}`}
                        onClick={() => handleClick(social.url)}
                        aria-label={social.label}
                        title={social.label}
                    >
                        <IconComponent />
                    </button>
                );
            })}
        </div>
    );
};

export default SocialButtons;
