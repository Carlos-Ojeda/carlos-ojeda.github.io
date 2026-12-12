import React, { useState } from 'react';
import { Card, Image, Typography, Tag, Modal, Button, Space } from 'antd';
import { RiExternalLinkLine, RiGithubFill } from 'react-icons/ri';
import { useTranslations } from '../../../hooks/useTranslations';

const { Title, Text, Paragraph } = Typography;

const ProjectCard = React.memo(({ 
    title, 
    description, 
    detailedDescription, 
    image1, 
    image1Fallback, 
    alt1, 
    image2, 
    image2Fallback, 
    alt2, 
    image3, 
    image3Fallback, 
    alt3, 
    tags, 
    category,
    coverIcon,
    links = []
}) => {
    const { t } = useTranslations();
    const [modalVisible, setModalVisible] = useState(false);

    const showModal = () => {
        setModalVisible(true);
    };

    const handleCancel = () => {
        setModalVisible(false);
    };

    // Extraer las primeras 4 skills de los tags para mostrar en la tarjeta
    const extractSkillsFromTags = (tagsElement) => {
        if (!tagsElement || !tagsElement.props || !tagsElement.props.children) {
            return [];
        }
        
        const children = Array.isArray(tagsElement.props.children) 
            ? tagsElement.props.children 
            : [tagsElement.props.children];
        
        return children
            .filter(child => child && child.type === Tag)
            .slice(0, 4)
            .map((tag, index) => React.cloneElement(tag, { 
                key: index,
                style: { 
                    fontSize: '10px', 
                    padding: '2px 6px', 
                    margin: '0 4px 4px 0',
                    cursor: 'pointer'
                }
            }));
    };

    const previewSkills = extractSkillsFromTags(tags);
    const images = [
        { src: image1, alt: alt1 || t('projects.imageAlt', { title, index: 1 }) },
        { src: image2, alt: alt2 || t('projects.imageAlt', { title, index: 2 }) },
        { src: image3, alt: alt3 || t('projects.imageAlt', { title, index: 3 }) },
    ].filter((img) => img.src);

    return (
        <>
            <Card
                hoverable
                className="project-card unified-card"
                style={{
                    overflow: 'hidden',
                    cursor: 'pointer'
                }}
                onClick={showModal}
                cover={
                    <div className="project-cover">
                        <div className="image-preview-container">
                            {images.length > 0 ? (
                                <img
                                    className="project-main-image"
                                    alt={images[0].alt}
                                    src={images[0].src}
                                    loading="lazy"
                                    decoding="async"
                                />
                            ) : (
                                <div className="project-placeholder" aria-hidden="true">
                                    {coverIcon}
                                </div>
                            )}
                        </div>
                        
                        <div className="project-category">
                            <Tag color="blue" style={{ margin: 0, borderRadius: '4px' }}>
                                {category}
                            </Tag>
                        </div>
                    </div>
                }
            >
                <div className="project-content">
                    <Title level={4} className="card-title left-align">
                        {title}
                    </Title>
                    <Paragraph className="project-description">
                        {description}
                    </Paragraph>
                    <div className="project-skills-preview">
                        {previewSkills}
                        {previewSkills.length > 0 && React.Children.count(tags.props.children) - previewSkills.length > 0 && (
                            <Text className="skills-hint" style={{ 
                                fontSize: '10px', 
                                color: 'var(--text-muted)', 
                                fontStyle: 'italic',
                                marginLeft: '4px'
                            }}>
                                {t('projects.moreSkills', { count: React.Children.count(tags.props.children) - previewSkills.length })}
                            </Text>
                        )}
                    </div>
                </div>
            </Card>

            <Modal
                title={title}
                open={modalVisible}
                onCancel={handleCancel}
                footer={null}
                width={800}
                className="project-modal"
            >
                <div className="modal-content">
                    {images.length > 0 && (
                        <div className="modal-images">
                            <Image.PreviewGroup>
                                {images.map((img, index) => (
                                    <Image
                                        key={img.src}
                                        className={index === 0 ? 'modal-main-image' : 'modal-hidden-image'}
                                        alt={img.alt}
                                        src={img.src}
                                        preview={index === 0 ? {
                                            mask: <div className="image-preview-mask">
                                                <Text className="preview-text">{t('projects.modal.viewMoreImages')}</Text>
                                            </div>
                                        } : undefined}
                                    />
                                ))}
                            </Image.PreviewGroup>
                        </div>
                    )}
                    
                    <div className="modal-description">
                        <Title level={4}>{t('projects.modal.projectDescription')}</Title>
                        <Paragraph className="modal-description-text">
                            {detailedDescription || description}
                        </Paragraph>
                    </div>
                    
                    <div className="modal-technologies">
                        <Title level={4}>{t('projects.modal.technologiesUsed')}</Title>
                        <div className="modal-tags">
                            {tags}
                        </div>
                    </div>

                    {links.length > 0 && (
                        <div className="modal-links">
                            <Space wrap>
                                {links.map((link) => (
                                    <Button
                                        key={link.url}
                                        href={link.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        icon={link.type === 'github' ? <RiGithubFill /> : <RiExternalLinkLine />}
                                    >
                                        {link.label}
                                    </Button>
                                ))}
                            </Space>
                        </div>
                    )}
                </div>
            </Modal>
        </>
    );
});

ProjectCard.displayName = 'ProjectCard';

export default ProjectCard;
