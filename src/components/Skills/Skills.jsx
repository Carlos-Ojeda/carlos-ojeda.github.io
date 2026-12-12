import React, { useMemo } from 'react';
import { Col, Row } from 'antd';
import { useTranslations } from '../../hooks/useTranslations';
import { Section, ContentCard, TagList } from '../shared';
import { getSkillsData } from './data/skillsData';

const SKILL_GROUPS = [
    { key: 'languages', titleKey: 'skills.categories.programmingLanguages' },
    { key: 'aiData', titleKey: 'skills.categories.aiData' },
    { key: 'mlopsCloud', titleKey: 'skills.categories.mlopsCloud' },
    { key: 'webTesting', titleKey: 'skills.categories.webTesting' },
];

const Skills = () => {
    const { t } = useTranslations();
    
    const skillsData = useMemo(() => getSkillsData(), []);

    // Sort function for skills (confident first, then learning)
    const sortSkills = (a, b) => {
        if (a.confident && !b.confident) return -1;
        if (!a.confident && b.confident) return 1;
        return 0;
    };

    return (
        <Section 
            id="skills"
            titleKey="skills.title"
            subtitleKey="skills.subtitle"
            className="skills-section"
        >
            <Row gutter={[32, 32]} style={{ marginTop: '48px' }}>
                {SKILL_GROUPS.map(({ key, titleKey }) => (
                    <Col xs={24} lg={12} key={key}>
                        <ContentCard 
                            title={t(titleKey)}
                            className="skills-card"
                        >
                            <TagList 
                                items={skillsData[key]}
                                className="skills-tags"
                                sortBy={sortSkills}
                                showIcon={true}
                            />
                        </ContentCard>
                    </Col>
                ))}
            </Row>
        </Section>
    );
};

export default Skills;
  