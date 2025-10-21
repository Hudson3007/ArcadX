import React from 'react';

type IconProps = { className?: string };

export const GameConsoleIcon: React.FC<IconProps> = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
    <path d="M21.58 16.09l-1.09-7.66C20.21 6.46 18.52 5 16.53 5H7.47C5.48 5 3.79 6.46 3.51 8.43l-1.09 7.66C2.2 17.63 3.39 19 4.94 19h14.12c1.55 0 2.74-1.37 2.52-2.91zM11 11H9v2H7v-2H5v-2h2V7h2v2h2v2zm4-1c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm2 3c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm0-4c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm2 3c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1z"/>
  </svg>
);

export const SettingsIcon: React.FC<IconProps> = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
    <path d="M19.43 12.98c.04-.32.07-.64.07-.98s-.03-.66-.07-.98l2.11-1.65c.19-.15.24-.42.12-.64l-2-3.46c-.12-.22-.39-.3-.61-.22l-2.49 1c-.52-.4-1.08-.73-1.69-.98l-.38-2.65C14.46 2.18 14.25 2 14 2h-4c-.25 0-.46.18-.49.42l-.38 2.65c-.61.25-1.17.59-1.69.98l-2.49-1c-.23-.09-.49 0-.61.22l-2 3.46c-.13.22-.07.49.12.64l2.11 1.65c-.04.32-.07.65-.07.98s.03.66.07.98l-2.11 1.65c-.19.15-.24.42-.12.64l2 3.46c.12.22.39.3.61.22l2.49-1c.52.4 1.08.73 1.69.98l.38 2.65c.03.24.24.42.49.42h4c.25 0 .46-.18.49.42l.38-2.65c.61-.25 1.17-.59 1.69-.98l2.49 1c.23.09.49 0 .61.22l2-3.46c.12-.22.07-.49-.12-.64l-2.11-1.65zM12 15.5c-1.93 0-3.5-1.57-3.5-3.5s1.57-3.5 3.5-3.5s3.5 1.57 3.5 3.5s-1.57 3.5-3.5 3.5z" />
  </svg>
);

export const TrophyIcon: React.FC<IconProps> = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.5 10H19V8.5c0-.83-.67-1.5-1.5-1.5H6.5c-.83 0-1.5.67-1.5 1.5V10H3.5c-.28 0-.5.22-.5.5v2c0 .28.22.5.5.5H5v1.5c0 .83.67 1.5 1.5 1.5h11c.83 0 1.5-.67 1.5-1.5V13h1.5c.28 0 .5-.22.5-.5v-2c0-.28-.22-.5-.5-.5zM12 4c1.66 0 3 1.34 3 3h-6c0-1.66 1.34-3 3-3zM7 14.5c0-.28.22-.5.5-.5h9c.28 0 .5.22.5.5V16H7v-1.5z"/>
  </svg>
);

export const AboutIcon: React.FC<IconProps> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/>
    </svg>
);

export const UserIcon: React.FC<IconProps> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
    </svg>
);

export const QuestionMarkCircleIcon: React.FC<IconProps> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
        <path fillRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm-1.125 5.63a.963.963 0 011.096-.118c.343.21.529.59.529.988v.25c0 .4-.186.778-.529.988a.963.963 0 01-1.096-.118c-.894-.555-1.625.32-1.625 1.375v.25c0 .621.504 1.125 1.125 1.125h.75a.625.625 0 010 1.25h-.75a1.125 1.125 0 01-1.125-1.125v-1.125c0-1.875 1.34-3.412 3.125-3.412h.125c1.104 0 2 .896 2 2v.25c0 1.104-.896 2-2 2h-.125c-.414 0-.75.336-.75.75v.5c0 .414.336.75.75.75h.375a.625.625 0 010 1.25h-.375c-1.38 0-2.5-1.12-2.5-2.5v-.5c0-.622.504-1.125 1.125-1.125zm2 7.87a1.125 1.125 0 10-2.25 0 1.125 1.125 0 002.25 0z" clipRule="evenodd" />
    </svg>
);

export const BackIcon: React.FC<IconProps> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
        <path fillRule="evenodd" d="M12.707 18.293a1 1 0 01-1.414 0l-7-7a1 1 0 010-1.414l7-7a1 1 0 011.414 1.414L7.414 11H19a1 1 0 110 2H7.414l5.293 5.293a1 1 0 010 1.414z" clipRule="evenodd" />
    </svg>
);

export const LogoutIcon: React.FC<IconProps> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
        <path fillRule="evenodd" d="M7.5 3.75A1.5 1.5 0 006 5.25v13.5a1.5 1.5 0 001.5 1.5h6a1.5 1.5 0 001.5-1.5V15a.75.75 0 011.5 0v3.75a3 3 0 01-3 3h-6a3 3 0 01-3-3V5.25a3 3 0 013-3h6a3 3 0 013 3V9A.75.75 0 0115 9V5.25a1.5 1.5 0 00-1.5-1.5h-6zm10.72 4.72a.75.75 0 011.06 0l3 3a.75.75 0 010 1.06l-3 3a.75.75 0 11-1.06-1.06l1.72-1.72H9a.75.75 0 010-1.5h10.94l-1.72-1.72a.75.75 0 010-1.06z" clipRule="evenodd" />
    </svg>
);

export const CheckCircleIcon: React.FC<IconProps> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
        <path fillRule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12zm13.36-1.814a.75.75 0 10-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 00-1.06 1.06l2.25 2.25a.75.75 0 001.14-.094l3.75-5.25z" clipRule="evenodd" />
    </svg>
);

export const ExclamationCircleIcon: React.FC<IconProps> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
        <path fillRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zM12 8.25a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0112 8.25zm0 8.25a.75.75 0 100-1.5.75.75 0 000 1.5z" clipRule="evenodd" />
    </svg>
);

export const GoogleIcon: React.FC<IconProps> = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48">
    <path fill="#FFC107" d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8c-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039L38.485 11.49C34.643 7.966 29.643 6 24 6C12.955 6 4 14.955 4 26s8.955 20 20 20s20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z" />
    <path fill="#FF3D00" d="M6.306 14.691c-1.229 2.536-1.956 5.399-1.956 8.309c0 2.91.727 5.774 1.956 8.309L11.7 35.961C9.696 32.833 8.271 29.1 8.271 25c0-4.099 1.425-7.832 3.43-10.961L6.306 14.691z" />
    <path fill="#4CAF50" d="M24 46c5.643 0 10.643-1.966 14.485-5.52L33.961 35.961C31.166 38.002 27.834 39 24 39c-5.914 0-10.954-3.581-12.83-8.545l-5.389 4.162C8.691 40.528 15.799 46 24 46z" />
    <path fill="#1976D2" d="M43.611 20.083L43.595 20L24 20v8h11.303c-0.792 2.237-2.096 4.16-3.833 5.632l5.485 4.23c3.226-2.977 5.419-7.399 5.419-12.862c0-1.341-0.138-2.65-0.389-3.917z" />
  </svg>
);

export const AppleIcon: React.FC<IconProps> = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
    <path d="M15.596 0.237a6.22 6.22 0 0 0-3.41 1.225a6.079 6.079 0 0 0-2.81 5.253c0 2.316 1.44 3.963 1.44 3.963s-1.853 1.343-1.853 3.633c0 2.768 2.458 4.312 2.458 4.312s-0.12 3.12 1.636 3.12c1.755 0 2.01-2.112 3.655-2.112s1.864 2.112 3.618 2.112c1.756 0 1.636-2.852 1.636-2.852s2.68-1.522 2.68-4.57c0-2.73-2.45-3.84-2.45-3.84s1.282-1.39 1.282-3.48c0-2.223-1.864-3.55-1.864-3.55s-1.12-1.636-3.13-1.636zM13.62 1.936a3.84 3.84 0 0 1 2.392-0.902a3.84 3.84 0 0 1 2.73 1.225a3.84 3.84 0 0 0-2.583 1.056a3.84 3.84 0 0 0-2.54 2.92a3.84 3.84 0 0 1-0.01-4.298z" />
  </svg>
);

export const SpinnerIcon: React.FC<IconProps> = ({ className }) => (
    <svg className={`animate-spin ${className}`} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
);

export const PlayIcon: React.FC<IconProps> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
        <path fillRule="evenodd" d="M4.5 5.653c0-1.426 1.529-2.33 2.779-1.643l11.54 6.647c1.295.748 1.295 2.538 0 3.286L7.279 20.99c-1.25.717-2.779-.217-2.779-1.643V5.653z" clipRule="evenodd" />
    </svg>
);

export const ArrowPathIcon: React.FC<IconProps> = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
    <path fillRule="evenodd" d="M12.516 2.17a.75.75 0 00-1.032 0L3.612 9.42a.75.75 0 00-.02 1.06l.02.02 5.688 6.046a.75.75 0 101.08-1.042L6.335 11.25H18a.75.75 0 000-1.5H6.335l4.18-4.44a.75.75 0 00.02-1.06l-.02-.02L12.516 2.17zM12 21.75A9.75 9.75 0 0021.75 12a.75.75 0 011.5 0A11.25 11.25 0 0112 23.25a.75.75 0 010-1.5z" clipRule="evenodd" />
  </svg>
);

export const HomeIcon: React.FC<IconProps> = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
    <path d="M11.47 3.84a.75.75 0 011.06 0l8.69 8.69a.75.75 0 101.06-1.06l-8.689-8.69a2.25 2.25 0 00-3.182 0l-8.69 8.69a.75.75 0 001.061 1.06l8.69-8.69z" />
    <path d="M12 5.432l8.159 8.159c.03.03.06.058.091.086v6.198c0 1.035-.84 1.875-1.875 1.875H15a.75.75 0 01-.75-.75v-4.5a.75.75 0 00-.75-.75h-3a.75.75 0 00-.75.75V21a.75.75 0 01-.75.75H5.625a1.875 1.875 0 01-1.875-1.875v-6.198a2.29 2.29 0 00.091-.086L12 5.43z" />
  </svg>
);