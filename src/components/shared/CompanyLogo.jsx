import React, { useState } from 'react';

const getInitials = (name = '') =>
    name
        .split(/\s+/)
        .filter((word) => /^[A-Za-z0-9]/.test(word))
        .slice(0, 2)
        .map((word) => word[0].toUpperCase())
        .join('');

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
                background: '#f0f0f0',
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
                    referrerPolicy="no-referrer"
                    onError={() => setFailed(true)}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 8 }}
                />
            ) : (
                <span aria-label={name}>{getInitials(name)}</span>
            )}
        </div>
    );
};

export default CompanyLogo;
