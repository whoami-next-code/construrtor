import type React from "react";

// Button Types
export type ButtonVariant = "primary" | "secondary" | "icon" | "with-icon";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  asChild?: boolean;
}

// Card Types
export type CardVariant = "elevated" | "interactive" | "action";

export interface CardProps
  extends React.HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
  hover?: boolean;
}

// Input Types
export type InputVariant = "text" | "icon";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  variant?: InputVariant;
  label?: string;
  error?: string;
  hint?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

// Navigation Types
export interface NavItem {
  href: string;
  label: string;
  id?: string;
}

// Service Types
export interface Service {
  id: string;
  number: string;
  icon: string;
  title: string;
  description: string;
}

// Project Types
export interface Project {
  id: string;
  category: string;
  title: string;
  location: string;
  image: string;
  imageAlt: string;
  aspectRatio: string;
  gridCol: {
    md: string;
    lg: string;
  };
  offset?: {
    md?: string;
    lg?: string;
  };
}

// Featured Project Types
export interface FeaturedProjectSpec {
  label: string;
  value: string;
}

export interface FeaturedProject {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  specs: FeaturedProjectSpec[];
  description: string;
}

// Process Step Types
export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

// Testimonial Types
export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  location: string;
  avatar: string;
  avatarAlt: string;
  rating: number;
}

// Contact Types
export interface ContactFormData {
  name: string;
  email: string;
  projectType: string;
  message: string;
}

export interface ContactInfo {
  label: string;
  value: string;
  href: string;
  icon: string;
}

// Footer Types
export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterSection {
  title: string;
  links: FooterLink[];
}

export interface SocialLink {
  label: string;
  href: string;
  icon: string;
}

// Animation Types
export interface ScrollRevealProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  once?: boolean;
  threshold?: number;
  rootMargin?: string;
  className?: string;
}

export interface TextRevealProps {
  children: React.ReactNode;
  splitBy?: "lines" | "words" | "chars";
  delay?: number;
  duration?: number;
  stagger?: number;
  className?: string;
  as?: React.ElementType;
}

export interface ParallaxProps {
  children: React.ReactNode;
  speed?: number;
  className?: string;
}