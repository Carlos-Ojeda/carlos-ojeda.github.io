import React, { useState } from 'react';

// Connector words that are skipped when building initials
// ("Massachusetts Institute of Technology" -> "MIT", "Tec de Monterrey" -> "TM").
const STOP_WORDS = new Set(['of', 'de', 'del', 'la', 'el', 'the', 'and', 'y', 'for', 'at']);

const getInitials = (name = '') => {
    const words = name
        .split(/\s+/)
        .filter((word) => /^[A-Za-z0-9]/.test(word) && !STOP_WORDS.has(word.toLowerCase()));

    // A single word that is already an acronym (IBM, LTM) is shown as is.
    if (words.length === 1 && /^[A-Z0-9.]{2,4}$/.test(words[0])) {
        return words[0].replace(/\./g, '');
    }

    return words
        .slice(0, 3)
        .map((word) => word[0].toUpperCase())
        .join('');
};

// Shows the organization logo and falls back to its initials when the image
// is missing or fails to load (external logo URLs tend to expire).
const CompanyLogo = ({ src, name, size = 56 }) => {
    const [failed, setFailed] = useState(false);
    const showImage = src && !failed;

    return (
        <div
            className="company-logo"
            style={{
                width: size,
                height: size,
                background: showImage ? '#ffffff' : '#f0f0f0',
                border: '1px solid #f0f0f0',
                overflow: 'hidden',
                borderRadius: 8,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 600,
                color: '#595959',
                flexShrink: 0,
            }}
        >
            {showImage ? (
                <img
                    src={src}
                    alt={name}
                    loading="lazy"
                    decoding="async"
                    onError={() => setFailed(true)}
                    style={{ width: '100%', height: '100%', objectFit: 'contain', padding: 4, boxSizing: 'border-box' }}
                />
            ) : (
                <span aria-label={name}>{getInitials(name)}</span>
            )}
        </div>
    );
};

export default CompanyLogo;
