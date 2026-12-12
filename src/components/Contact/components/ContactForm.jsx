import React, { useState, useEffect, useRef } from 'react';
import { Form, Input, Button, Row, Col, message } from 'antd';
import { SendOutlined } from '@ant-design/icons';
import emailjs from '@emailjs/browser';
import { EMAILJS_CONFIG } from '../../../config/emailjs';
import { useTranslations } from '../../../hooks/useTranslations';
import { ContentCard } from '../../shared';

const { TextArea } = Input;

// Client-side abuse limits. EmailJS also enforces its own quota, and the
// allowed origin should be restricted in the EmailJS dashboard.
const LIMITS = { name: 100, email: 254, subject: 150, message: 5000 };
const COOLDOWN_MS = 60 * 1000;
const isConfigured = Boolean(
    EMAILJS_CONFIG.PUBLIC_KEY && EMAILJS_CONFIG.SERVICE_ID && EMAILJS_CONFIG.TEMPLATE_ID
);

const ContactForm = () => {
    const { t } = useTranslations();
    const [form] = Form.useForm();
    const [loading, setLoading] = useState(false);
    const lastSentAt = useRef(0);

    // EmailJS configuration
    useEffect(() => {
        if (isConfigured) {
            emailjs.init({
                publicKey: EMAILJS_CONFIG.PUBLIC_KEY,
                limitRate: { id: 'contact-form', throttle: COOLDOWN_MS },
            });
        }
    }, []);

    const onFinish = async (values) => {
        // Honeypot: real users never see or fill this field.
        if (values.website) {
            form.resetFields();
            return;
        }
        if (!isConfigured || Date.now() - lastSentAt.current < COOLDOWN_MS) {
            message.error(t('contact.form.error'));
            return;
        }
        setLoading(true);
        try {
            // EmailJS template parameters
            const templateParams = {
                from_name: values.name.trim().slice(0, LIMITS.name),
                from_email: values.email.trim().slice(0, LIMITS.email),
                subject: values.subject.trim().slice(0, LIMITS.subject),
                message: values.message.trim().slice(0, LIMITS.message),
                to_name: "Carlos Ojeda"
            };

            // Send email using EmailJS
            const result = await emailjs.send(
                EMAILJS_CONFIG.SERVICE_ID,
                EMAILJS_CONFIG.TEMPLATE_ID,
                templateParams
            );

            if (result.status === 200) {
                lastSentAt.current = Date.now();
                message.success(t('contact.form.success'));
                form.resetFields();
            } else {
                throw new Error('Error sending message');
            }
        } catch (error) {
            message.error(t('contact.form.error'));
        } finally {
            setLoading(false);
        }
    };

    return (
        <ContentCard
            title={t('contact.form.title')}
            subtitle={t('contact.form.description')}
            className="contact-form-card"
        >
            <Form
                form={form}
                layout="vertical"
                onFinish={onFinish}
                className="contact-form"
            >
                <Row gutter={16}>
                    <Col xs={24} sm={12}>
                        <Form.Item
                            name="name"
                            label={t('contact.form.name')}
                            rules={[{ required: true, whitespace: true, message: t('contact.form.validation.nameRequired') }]}
                        >
                            <Input
                                placeholder={t('contact.form.namePlaceholder')}
                                size="large"
                                maxLength={LIMITS.name}
                            />
                        </Form.Item>
                    </Col>
                    <Col xs={24} sm={12}>
                        <Form.Item
                            name="email"
                            label={t('contact.form.email')}
                            rules={[
                                { required: true, message: t('contact.form.validation.emailRequired') },
                                { type: 'email', message: t('contact.form.validation.emailInvalid') }
                            ]}
                        >
                            <Input
                                placeholder={t('contact.form.emailPlaceholder')}
                                size="large"
                                maxLength={LIMITS.email}
                            />
                        </Form.Item>
                    </Col>
                </Row>

                <Form.Item
                    name="subject"
                    label={t('contact.form.subject')}
                    rules={[{ required: true, whitespace: true, message: t('contact.form.validation.subjectRequired') }]}
                >
                    <Input
                        placeholder={t('contact.form.subjectPlaceholder')}
                        size="large"
                        maxLength={LIMITS.subject}
                    />
                </Form.Item>

                <Form.Item
                    name="message"
                    label={t('contact.form.message')}
                    rules={[{ required: true, whitespace: true, message: t('contact.form.validation.messageRequired') }]}
                >
                    <TextArea 
                        placeholder={t('contact.form.messagePlaceholder')}
                        rows={6}
                        size="large"
                        maxLength={LIMITS.message}
                        showCount
                    />
                </Form.Item>
                
                {/* Honeypot field, hidden from people and assistive tech */}
                <Form.Item name="website" hidden>
                    <Input tabIndex={-1} autoComplete="off" aria-hidden="true" />
                </Form.Item>

                <Form.Item>
                    <Button
                        disabled={!isConfigured}
                        type="primary" 
                        htmlType="submit" 
                        size="large"
                        loading={loading}
                        icon={<SendOutlined />}
                        className="contact-send-button"
                    >
                        {loading ? t('contact.form.sending') : t('contact.form.send')}
                    </Button>
                </Form.Item>
            </Form>
        </ContentCard>
    );
};

export default ContactForm;
