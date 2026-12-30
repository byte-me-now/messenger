export interface ProfileOverlayProps {
  open: boolean;
  onClose: () => void;
  srcAvatar: string;
}

export interface UpdateInfoFormProps {
  onClose: () => void;
}

export interface UploadAvatarProps {
  srcAvatar: string;
  revalidate: () => void;
}
