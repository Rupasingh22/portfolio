import React from 'react';
import {
  Facebook,
  Github,
  Instagram,
  Linkedin,
  Mail,
} from 'lucide-react';
import { SocialLink } from '../types/portfolio';

interface SocialIconProps {
  id: SocialLink['id'];
  className?: string;
}

export const SocialIcon: React.FC<SocialIconProps> = ({ id, className = 'h-4 w-4' }) => {
  switch (id) {
    case 'linkedin':
      return <Linkedin className={className} />;
    case 'github':
      return <Github className={className} />;
    case 'email':
      return <Mail className={className} />;
    case 'instagram':
      return <Instagram className={className} />;
    case 'facebook':
      return <Facebook className={className} />;
  }
};
