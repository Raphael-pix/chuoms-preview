export interface User {
  id: string;
  phoneNumber: string;
  email?: string;
  username: string;
  avatarUrl?: string;
  verificationLevel: VerificationLevel;
  accountStatus: AccountStatus;
  isSuspended: boolean;
  suspensionReason?: string;
  deactivatedAt?: Date;
  deletionScheduledFor?: Date;
  phoneVerifiedAt?: Date;
  identityVerifiedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export enum VerificationLevel {
  UNVERIFIED = "UNVERIFIED",
  PHONE_VERIFIED = "PHONE_VERIFIED",
  IDENTITY_VERIFIED = "IDENTITY_VERIFIED",
}

export enum AccountStatus {
  ACTIVE = "ACTIVE",
  DEACTIVATED = "DEACTIVATED",
  PENDING_DELETION = "PENDING_DELETION",
  DELETED = "DELETED",
}

export interface ApiError {
  statusCode: number;
  message: string;
  error?: string;
}
