export const getEmploymentData = (t) => [
    {
        company: "LTM",
        logo: null,
        date: "Mar 2026 – Present",
        location: t('aboutMe.employment.positions.ltm.location'),
        type: t('aboutMe.employment.positions.ltm.type'),
        positions: [
            {
                title: t('aboutMe.employment.positions.ltm.positions.0.title'),
                description: t('aboutMe.employment.positions.ltm.positions.0.description', { returnObjects: true })
            }
        ]
    },
    {
        company: "Freelance",
        logo: null,
        date: "Jun 2025 – Mar 2026",
        location: t('aboutMe.employment.positions.freelance.location'),
        type: t('aboutMe.employment.positions.freelance.type'),
        positions: [
            {
                title: t('aboutMe.employment.positions.freelance.positions.0.title'),
                description: t('aboutMe.employment.positions.freelance.positions.0.description', { returnObjects: true })
            }
        ]
    },
    {
        company: "C3.ai",
        logo: "/assets/logos/c3ai.png",
        date: "Nov 2024 – May 2025",
        type: t('aboutMe.employment.positions.c3ai.type'),
        positions: [
            {
                title: t('aboutMe.employment.positions.c3ai.positions.0.title'),
                description: t('aboutMe.employment.positions.c3ai.positions.0.description', { returnObjects: true })
            }
        ]
    },
    {
        company: "Tata Consultancy Services",
        logo: "/assets/logos/tcs.jpg",
        date: "Jan 2023 – Nov 2024",
        location: t('aboutMe.employment.positions.tcs.location'),
        type: t('aboutMe.employment.positions.tcs.type'),
        positions: [
            {
                title: t('aboutMe.employment.positions.tcs.positions.0.title'),
                date: "Nov 2023 – Nov 2024",
                description: t('aboutMe.employment.positions.tcs.positions.0.description', { returnObjects: true })
            },
            {
                title: t('aboutMe.employment.positions.tcs.positions.1.title'),
                date: "Jan 2023 – Nov 2023",
                description: t('aboutMe.employment.positions.tcs.positions.1.description', { returnObjects: true })
            }
        ]
    },
    {
        company: "NextLine",
        logo: null,
        date: "Oct 2022 – Dec 2022",
        location: t('aboutMe.employment.positions.nextline.location'),
        type: t('aboutMe.employment.positions.nextline.type'),
        positions: [
            {
                title: t('aboutMe.employment.positions.nextline.positions.0.title'),
                description: t('aboutMe.employment.positions.nextline.positions.0.description', { returnObjects: true })
            }
        ]
    }
];

export const getEducationData = (t) => {
    const educationData = [
        {
            company: "Tec de Monterrey",
            logo: "/assets/logos/tec-de-monterrey.jpg",
            date: "Jan 2024 - Present",
            location: t('aboutMe.education.institutions.tec.location'),
            type: t('aboutMe.education.institutions.tec.type'),
            positions: [
                {
                    title: "Master in Applied Artificial Intelligence",
                    description: []
                }
            ]
        },
        {
            company: "LearnQuest",
            logo: "/assets/logos/learnquest.jpg",
            date: "Mar 2025 - Apr 2025",
            location: t('aboutMe.certifications.institutions.learnquest.location'),
            type: t('aboutMe.certifications.institutions.learnquest.type'),
            positions: [
                {
                    title: "Specialization in Machine Learning for Supply Chains",
                    description: []
                }
            ]
        },
        {
            company: "Tec de Monterrey",
            logo: "/assets/logos/tec-de-monterrey.jpg",
            date: "Aug 2019 - Jun 2023",
            location: t('aboutMe.education.institutions.tec.location'),
            type: t('aboutMe.education.institutions.tec.type'),
            positions: [
                {
                    title: "B.S. in Computer Science and Technology",
                    description: []
                }
            ]
        },
        {
            company: "Tec de Monterrey",
            logo: "/assets/logos/tec-de-monterrey.jpg",
            date: "Aug 2022 - Dec 2022",
            location: t('aboutMe.education.institutions.tec.location'),
            type: t('aboutMe.education.institutions.tec.type'),
            positions: [
                {
                    title: "Minor in Advanced Artificial Intelligence for Data Science",
                    description: []
                }
            ]
        }
    ];

    // Sort by date (newest first)
    return educationData.sort((a, b) => {
        const getStartDate = (dateStr) => {
            if (dateStr.includes('Present')) return new Date('2099-12-31'); // Present dates go first
            
            // Handle different date formats
            if (dateStr.includes(' – ')) {
                // Range format like "May 5 – 9, 2025"
                const startDate = dateStr.split(' – ')[0];
                const [month, day, year] = startDate.split(' ');
                return new Date(`${year}-${getMonthNumber(month)}-${day.padStart(2, '0')}`);
            } else {
                // Single date format like "Apr 2025" or "May 18, 2022"
                const parts = dateStr.split(' ');
                if (parts.length === 2) {
                    // Format: "Apr 2025"
                    const [month, year] = parts;
                    return new Date(`${year}-${getMonthNumber(month)}-01`);
                } else if (parts.length === 3) {
                    // Format: "May 18, 2022"
                    const [month, day, year] = parts;
                    return new Date(`${year}-${getMonthNumber(month)}-${day.replace(',', '').padStart(2, '0')}`);
                }
            }
            return new Date('1900-01-01'); // Fallback
        };
        
        return getStartDate(b.date) - getStartDate(a.date);
    });
};

export const getCertificationsData = (t) => {
    const certificationsData = [
        {
            company: "Massachusetts Institute of Technology",
            logo: "/assets/logos/mit.png",
            date: "May 2025",
            location: t('aboutMe.certifications.institutions.mit.location'),
            type: t('aboutMe.certifications.institutions.mit.type'),
            positions: [
                {
                    title: "2025 NanoLab (Online Portion)",
                    description: []
                }
            ]
        },
        {
            company: "Duke University",
            logo: null,
            date: "Apr 2025",
            location: t('aboutMe.certifications.institutions.duke.location'),
            type: t('aboutMe.certifications.institutions.duke.type'),
            positions: [
                {
                    title: "Programming Foundations with JavaScript, HTML and CSS",
                    description: []
                }
            ]
        },
        {
            company: "IBM",
            logo: "/assets/logos/ibm.png",
            date: "Mar 2024",
            location: t('aboutMe.certifications.institutions.ibm.location'),
            type: t('aboutMe.certifications.institutions.ibm.type'),
            positions: [
                {
                    title: "Data Analysis Using Python",
                    description: []
                }
            ]
        },
        {
            company: "IBM",
            logo: "/assets/logos/ibm.png",
            date: "Mar 2024",
            location: t('aboutMe.certifications.institutions.ibm.location'),
            type: t('aboutMe.certifications.institutions.ibm.type'),
            positions: [
                {
                    title: "Getting Started with Enterprise Data Science",
                    description: []
                }
            ]
        },
        {
            company: "CT University AWS Academy",
            logo: null,
            date: "Apr 2023",
            location: t('aboutMe.certifications.institutions.aws.location'),
            type: t('aboutMe.certifications.institutions.aws.type'),
            positions: [
                {
                    title: "AWS Academy Graduate - AWS Academy Cloud Foundations",
                    description: []
                }
            ]
        },
        {
            company: "SCRUMstudy",
            logo: "/assets/logos/scrumstudy.png",
            date: "May 2022",
            location: t('aboutMe.certifications.institutions.scrumstudy.location'),
            type: t('aboutMe.certifications.institutions.scrumstudy.type'),
            positions: [
                {
                    title: "Scrum Fundamentals Certified",
                    description: []
                }
            ]
        }
    ];

    // Sort by date (newest first)
    return certificationsData.sort((a, b) => {
        const getStartDate = (dateStr) => {
            if (dateStr.includes('Present')) return new Date('2099-12-31'); // Present dates go first
            
            // Handle different date formats
            if (dateStr.includes(' – ')) {
                // Range format like "May 5 – 9, 2025"
                const startDate = dateStr.split(' – ')[0];
                const [month, day, year] = startDate.split(' ');
                return new Date(`${year}-${getMonthNumber(month)}-${day.padStart(2, '0')}`);
            } else {
                // Single date format like "Apr 2025" or "May 18, 2022"
                const parts = dateStr.split(' ');
                if (parts.length === 2) {
                    // Format: "Apr 2025" or "May, 2025"
                    const [month, year] = parts;
                    return new Date(`${year}-${getMonthNumber(month)}-01`);
                } else if (parts.length === 3) {
                    // Format: "May 18, 2022"
                    const [month, day, year] = parts;
                    return new Date(`${year}-${getMonthNumber(month)}-${day.replace(',', '').padStart(2, '0')}`);
                }
            }
            return new Date('1900-01-01'); // Fallback
        };
        
        return getStartDate(b.date) - getStartDate(a.date);
    });
};

// Helper function to convert month names to numbers
const getMonthNumber = (month) => {
    const months = {
        'Jan': '01', 'Feb': '02', 'Mar': '03', 'Apr': '04',
        'May': '05', 'Jun': '06', 'Jul': '07', 'Aug': '08',
        'Sep': '09', 'Oct': '10', 'Nov': '11', 'Dec': '12'
    };
    return months[month] || '01';
};
