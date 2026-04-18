/**
 * [AX] AssociateAvatar — Figma node 17898:206736
 *
 * Production import:
 *   import { AssociateAvatar } from '@walmart/ax-components';
 *
 * Roles: associate, lead, area-manager, store-manager, human-resources, market-manager, placeholder
 * Sizes: Large (64px), Small (40px)
 * States: Photo, Initials (no-photo), Placeholder (user icon)
 * Clock status: 12px outer ring (2px bg padding) + 8px dot, positioned top-right
 */

import React from 'react';
import { View, Text, Image } from 'react-native';

// Placeholder user icon SVGs (LD 3.5 User)
const PLACEHOLDER_SMALL = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 11 13" fill="none"><path d="M5.5 7.5C6.959 7.5 8.357 8.08 9.389 9.111C10.42 10.143 11 11.541 11 13H10C10 11.807 9.526 10.662 8.682 9.818C7.838 8.975 6.693 8.5 5.5 8.5C4.307 8.5 3.162 8.975 2.318 9.818C1.475 10.662 1 11.807 1 13H0C0 11.541 .58 10.143 1.611 9.111C2.643 8.08 4.041 7.5 5.5 7.5ZM5.5 0C6.428 0 7.318.369 7.975 1.025C8.631 1.682 9 2.572 9 3.5C9 4.192 8.795 4.869 8.41 5.444C8.026 6.02 7.479 6.468 6.84 6.733C6.2 6.998 5.496 7.068 4.817 6.933C4.139 6.798 3.515 6.465 3.025 5.976C2.536 5.486 2.202 4.862 2.067 4.183C1.932 3.504 2.002 2.8 2.267 2.161C2.532 1.522 2.98.974 3.556.59C4.131.205 4.808 0 5.5 0ZM5.987 1.048C5.503.952 5 1.001 4.543 1.19C4.086 1.38 3.696 1.7 3.421 2.111C3.146 2.522 3 3.006 3 3.5C3 4.163 3.264 4.799 3.732 5.268C4.201 5.736 4.837 6 5.5 6C5.994 6 6.478 5.854 6.889 5.579C7.3 5.304 7.62 4.914 7.81 4.457C7.999 4 8.049 3.498 7.952 3.013C7.856 2.528 7.617 2.082 7.268 1.732C6.918 1.383 6.472 1.144 5.987 1.048Z" fill="%232E2F32"/></svg>`;
const PLACEHOLDER_LARGE = `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 22 26" fill="none"><path d="M11 15C13.917 15 16.715 16.16 18.778 18.223C20.841 20.286 22 23.084 22 26H20C20 23.614 19.052 21.325 17.364 19.637C15.676 17.949 13.387 17 11 17C8.613 17 6.324 17.949 4.636 19.637C2.948 21.325 2 23.614 2 26H0C0 23.084 1.159 20.286 3.222 18.223C5.285 16.16 8.083 15 11 15ZM11 0C12.857 0 14.637.738 15.95 2.051C17.263 3.364 18 5.145 18 7.001C18 8.385 17.589 9.739 16.82 10.89C16.051 12.041 14.958 12.938 13.679 13.468C12.4 13.998 10.993 14.136 9.635 13.866C8.277 13.596 7.029 12.929 6.05 11.95C5.071 10.971 4.405 9.724 4.135 8.366C3.865 7.008 4.003 5.6 4.533 4.321C5.063 3.042 5.96 1.95 7.111 1.181C8.262.411 9.616 0 11 0ZM11.976 2.097C11.006 1.904 10 2.003 9.087 2.381C8.173 2.759 7.392 3.4 6.843 4.223C6.293 5.045 6 6.012 6 7.001C6 8.327 6.527 9.599 7.465 10.536C8.403 11.474 9.674 12.001 11 12.001C11.989 12.001 12.956 11.708 13.778 11.158C14.6 10.609 15.241 9.828 15.619 8.914C15.998 8.001 16.097 6.995 15.904 6.025C15.711 5.055 15.234 4.164 14.535 3.465C13.836 2.766 12.945 2.29 11.976 2.097Z" fill="%232E2F32"/></svg>`;
const placeholderSmUri = `data:image/svg+xml,${PLACEHOLDER_SMALL}`;
const placeholderLgUri = `data:image/svg+xml,${PLACEHOLDER_LARGE}`;

export type AvatarRole = 'associate' | 'lead' | 'area-manager' | 'store-manager' | 'human-resources' | 'market-manager' | 'placeholder';

export interface AssociateAvatarProps {
  associateName: string;
  isClockedIn: boolean;
  size?: 'small' | 'large';
  imageUrl?: string;
  role?: AvatarRole;
}

export const AssociateAvatar: React.FC<AssociateAvatarProps> = ({
  associateName, isClockedIn, size = 'large', imageUrl, role = 'associate',
}) => {
  const dim = size === 'small' ? 40 : 64;
  const isPlaceholder = role === 'placeholder' || !associateName;
  const initials = associateName
    ? associateName.toUpperCase().split(/\s/).slice(0, 3).map(w => w[0]).join('')
    : '';
  const iconDim = size === 'small' ? 16 : 32;

  return (
    <View style={{ width: dim, height: dim }}>
      <View style={{
        width: dim, height: dim, borderRadius: dim / 2, overflow: 'hidden',
        alignItems: 'center', justifyContent: 'center',
        backgroundColor: isPlaceholder ? '#f1f1f2' : '#e9f1fe',
      }}>
        {imageUrl ? (
          <Image source={{ uri: imageUrl }} style={{ width: dim, height: dim, borderRadius: dim / 2 }} />
        ) : isPlaceholder ? (
          <Image
            source={{ uri: size === 'small' ? placeholderSmUri : placeholderLgUri }}
            style={{ width: iconDim, height: iconDim }}
          />
        ) : (
          <Text style={{
            color: '#114ab6',
            fontWeight: '400',
            fontSize: size === 'small' ? 16 : 24,
            lineHeight: size === 'small' ? 24 : 32,
          }}>{initials}</Text>
        )}
      </View>
      {!isPlaceholder && (
        <View style={{
          position: 'absolute',
          right: size === 'small' ? 0 : 2,
          top: size === 'small' ? 0 : 2,
          width: 12, height: 12, borderRadius: 6,
          backgroundColor: '#f8f8f8',
          padding: 2,
        }}>
          <View style={{
            width: 8, height: 8, borderRadius: 4, borderWidth: 1,
            ...(isClockedIn
              ? { backgroundColor: '#6DD400', borderColor: '#1D5F02' }
              : { backgroundColor: 'transparent', borderColor: '#46474a' }),
          }} />
        </View>
      )}
    </View>
  );
};
