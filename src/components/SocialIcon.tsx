import React from 'react';
import { 
  FaInstagram, 
  FaFacebookF, 
  FaLinkedinIn, 
  FaYoutube, 
  FaPinterestP, 
  FaTwitter
} from 'react-icons/fa';
import { cn } from '@/lib/utils';

export type SocialPlatform = 'instagram' | 'facebook' | 'linkedin' | 'twitter' | 'youtube' | 'pinterest' | string;

interface SocialIconProps extends React.HTMLAttributes<HTMLDivElement> {
  platform: SocialPlatform;
  size?: 'sm' | 'md' | 'lg';
  colorful?: boolean;
}

const config = {
  instagram: {
    icon: FaInstagram,
    color: '#E1306C',
    gradient: 'bg-gradient-to-tr from-[#FD1D1D] via-[#E1306C] to-[#C13584]',
  },
  facebook: {
    icon: FaFacebookF,
    color: '#1877F2',
    bg: 'bg-[#1877F2]',
  },
  linkedin: {
    icon: FaLinkedinIn,
    color: '#0A66C2',
    bg: 'bg-[#0A66C2]',
  },
  twitter: {
    icon: FaTwitter, // or FaXTwitter if using newer, but keeping it twitter for now
    color: '#000000',
    bg: 'bg-black dark:bg-white',
    iconColor: 'text-white dark:text-black',
  },
  youtube: {
    icon: FaYoutube,
    color: '#FF0000',
    bg: 'bg-[#FF0000]',
  },
  pinterest: {
    icon: FaPinterestP,
    color: '#E60023',
    bg: 'bg-[#E60023]',
  },
};

export function SocialIcon({ platform, size = 'md', colorful = true, className, ...props }: SocialIconProps) {
  const p = platform?.toLowerCase() as keyof typeof config;
  const cfg = config[p] || config.twitter;
  const Icon = cfg.icon;

  const sizeClasses = {
    sm: 'w-6 h-6 text-xs',
    md: 'w-8 h-8 text-sm',
    lg: 'w-10 h-10 text-base',
  };

  if (!colorful) {
    return (
      <div className={cn('flex items-center justify-center rounded-full bg-muted text-muted-foreground', sizeClasses[size], className)} {...props}>
        <Icon />
      </div>
    );
  }

  const bgClass = 'gradient' in cfg ? cfg.gradient : cfg.bg;
  const iconColor = 'iconColor' in cfg ? cfg.iconColor : 'text-white';

  return (
    <div className={cn('flex items-center justify-center rounded-full', bgClass, iconColor, sizeClasses[size], className)} {...props}>
      <Icon />
    </div>
  );
}