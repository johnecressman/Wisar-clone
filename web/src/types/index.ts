export type RequestType = 'ADD' | 'MODIFY' | 'DELETE';
export type RequestStatus = 'DRAFT' | 'SUBMITTED' | 'APPROVED' | 'REJECTED' | 'COMPLETED';
export type AccessType = 'APPLICATION' | 'APPLICATION_CLASS' | 'DATA_SHARE' | 'PUBLIC_FOLDER' | 'MAIL_LIST';
export type AccessAction = 'ADD' | 'REMOVE';

export interface User {
  id: string;
  employeeId?: string;
  userId: string;
  firstName: string;
  lastName: string;
  middleInitial?: string;
  workPhone?: string;
  extension?: string;
  facilitator?: string;
  costCenter?: string;
  companyCode?: string;
  jobTitle?: string;
  userType: string;
  isEmployee: boolean;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Request {
  id: string;
  requestType: RequestType;
  status: RequestStatus;
  userId?: string;
  createdAt: string;
  updatedAt: string;
  submittedAt?: string;
  user?: User;
  demographics?: RequestDemographics;
  accessItems?: RequestAccessItem[];
  notifications?: RequestNotification[];
  auditLogs?: AuditLog[];
}

export interface RequestDemographics {
  id: string;
  requestId: string;
  firstName: string;
  lastName: string;
  middleInitial?: string;
  workPhone?: string;
  extension?: string;
  facilitator?: string;
  costCenter?: string;
  companyCode?: string;
  jobTitle?: string;
  userType: string;
  isEmployee: boolean;
  userId?: string;
  comments?: string;
}

export interface Application {
  id: string;
  name: string;
  code: string;
  description?: string;
  category?: string;
}

export interface ApplicationClass {
  id: string;
  name: string;
  code: string;
  description?: string;
}

export interface DataShare {
  id: string;
  name: string;
  path: string;
  description?: string;
}

export interface PublicFolder {
  id: string;
  name: string;
  path: string;
  description?: string;
}

export interface MailList {
  id: string;
  name: string;
  email: string;
  description?: string;
}

export interface RequestAccessItem {
  id: string;
  requestId: string;
  accessType: AccessType;
  action: AccessAction;
  applicationId?: string;
  appClassId?: string;
  dataShareId?: string;
  publicFolderId?: string;
  mailListId?: string;
  application?: Application;
  applicationClass?: ApplicationClass;
  dataShare?: DataShare;
  publicFolder?: PublicFolder;
  mailList?: MailList;
}

export interface RequestNotification {
  id: string;
  requestId: string;
  email: string;
  name?: string;
}

export interface AuditLog {
  id: string;
  requestId?: string;
  userId?: string;
  action: string;
  details?: any;
  createdAt: string;
  createdBy?: string;
}

export interface CatalogData {
  applications: Application[];
  applicationClasses: ApplicationClass[];
  dataShares: DataShare[];
  publicFolders: PublicFolder[];
  mailLists: MailList[];
  jobTitles: { id: string; code: string; label: string }[];
  userTypes: { id: string; code: string; label: string }[];
}

export interface PreviewDiff {
  requestId: string;
  requestType: RequestType;
  status: RequestStatus;
  demographicsDiff: DemographicsDiffField[] | null;
  accessDiff: Record<AccessType, { adds: AccessDiffItem[]; removes: AccessDiffItem[] }>;
  notifications: RequestNotification[];
  warnings: string[];
  canSubmit: boolean;
}

export interface DemographicsDiffField {
  field: string;
  current: any;
  requested: any;
  changed: boolean;
}

export interface AccessDiffItem {
  id: string;
  label: string;
  raw: RequestAccessItem;
}
