'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';
import { ArrowRight, CheckCircle, Mail, User, MessageSquare } from 'lucide-react';

interface HeroConfig {
  title: string;
  subtitle: string;
  description: string;
  ctaText: string;
  ctaHref: string;
  imageUrl: string;
  imageAlt: string;
  formTitle: string;
  nameLabel: string;
  emailLabel: string;
  messageLabel: string;
  submitText: string;
}

const defaultConfig: HeroConfig = {
  title: 'Build Something Amazing',
  subtitle: 'Transform Your Ideas Into Reality',
  description:
    "We create cutting-edge digital solutions that help businesses thrive in the modern world. From concept to deployment, we're your trusted technology partner.",
  ctaText: 'Get Started',
  ctaHref: '#contact',
  imageUrl:
    'https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
  imageAlt: 'Modern office workspace with laptops and technology',
  formTitle: 'Get In Touch',
  nameLabel: 'Full Name',
  emailLabel: 'Email Address',
  messageLabel: 'Message',
  submitText: 'Send Message',
};

export default function Hero() {
  const navigate = useSmartNavigation();
  const [config] = useState<HeroConfig>(defaultConfig);
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleInputChange = (field: keyof typeof formData, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setIsSubmitted(true);

    // Reset form after success message
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', message: '' });
    }, 3000);
  };

  const isFormValid = formData.name.trim() && formData.email.trim() && formData.message.trim();

  return (
    <section className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 lg:py-16">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center min-h-[calc(100vh-8rem)]">
          {/* Left Content */}
          <div
            className={`space-y-8 transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
            }`}
          >
            <div className="space-y-6">
              <div className="space-y-4">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                  <span data-editable="title">{config.title}</span>
                </h1>
                <h2 className="text-xl md:text-2xl text-primary font-medium">
                  <span data-editable="subtitle">{config.subtitle}</span>
                </h2>
              </div>

              <p className="text-lg text-muted-foreground leading-relaxed max-w-xl">
                <span data-editable="description">{config.description}</span>
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  size="lg"
                  className="bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 group"
                  onClick={() => navigate(config.ctaHref)}
                  data-editable-href="ctaHref"
                  data-href={config.ctaHref}
                >
                  <span data-editable="ctaText">{config.ctaText}</span>
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Button>
              </div>
            </div>

            {/* Contact Form */}
            <Card
              className={`bg-card border-border transition-all duration-1000 delay-300 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              id="contact"
            >
              <CardContent className="p-6">
                <div className="space-y-6">
                  <h3 className="text-2xl font-semibold text-foreground">
                    <span data-editable="formTitle">{config.formTitle}</span>
                  </h3>

                  {isSubmitted ? (
                    <div className="text-center py-8 space-y-4">
                      <CheckCircle className="h-16 w-16 text-primary mx-auto" />
                      <h4 className="text-xl font-medium text-foreground">Message Sent!</h4>
                      <p className="text-muted-foreground">
                        Thank you for reaching out. We'll get back to you soon.
                      </p>
                    </div>
                  ) : (
                    <form
                      onSubmit={handleSubmit}
                      className="space-y-4"
                      data-form-id="691e30cb8445fb84f9e3554e"
                    >
                      <div className="space-y-2">
                        <Label htmlFor="name" className="text-foreground flex items-center gap-2">
                          <User className="h-4 w-4" />
                          <span data-editable="nameLabel">{config.nameLabel}</span>
                        </Label>
                        <Input
                          id="name"
                          type="text"
                          value={formData.name}
                          onChange={e => handleInputChange('name', e.target.value)}
                          className="bg-background border-input focus:ring-ring"
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="email" className="text-foreground flex items-center gap-2">
                          <Mail className="h-4 w-4" />
                          <span data-editable="emailLabel">{config.emailLabel}</span>
                        </Label>
                        <Input
                          id="email"
                          type="email"
                          value={formData.email}
                          onChange={e => handleInputChange('email', e.target.value)}
                          className="bg-background border-input focus:ring-ring"
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label
                          htmlFor="message"
                          className="text-foreground flex items-center gap-2"
                        >
                          <MessageSquare className="h-4 w-4" />
                          <span data-editable="messageLabel">{config.messageLabel}</span>
                        </Label>
                        <textarea
                          id="message"
                          value={formData.message}
                          onChange={e => handleInputChange('message', e.target.value)}
                          className="w-full min-h-[120px] px-3 py-2 bg-background border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-ring text-foreground resize-vertical"
                          required
                        />
                      </div>

                      <Button
                        type="submit"
                        className="w-full bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
                        disabled={!isFormValid || isSubmitting}
                      >
                        {isSubmitting ? (
                          <div className="flex items-center gap-2">
                            <div className="h-4 w-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                            Sending...
                          </div>
                        ) : (
                          <span data-editable="submitText">{config.submitText}</span>
                        )}
                      </Button>
                    </form>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Image */}
          <div
            className={`relative transition-all duration-1000 delay-200 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
            }`}
          >
            <div className="relative aspect-[4/5] lg:aspect-[3/4] rounded-2xl overflow-hidden bg-muted">
              <img
                src={config.imageUrl}
                alt={config.imageAlt}
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent" />
            </div>

            {/* Decorative Elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary/10 rounded-full blur-xl" />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-accent/10 rounded-full blur-xl" />
          </div>
        </div>
      </div>
    </section>
  );
}
