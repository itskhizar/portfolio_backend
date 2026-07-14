export enum UserRole {
  ADMIN = 'admin',
  CLIENT = 'client',
}

export enum AvailabilityStatus {
  AVAILABLE = 'available',
  BUSY = 'busy',
  UNAVAILABLE = 'unavailable',
}

export enum ProjectStatus {
  PENDING = 'pending',
  UNDER_REVIEW = 'under_review',
  ACCEPTED = 'accepted',
  INVOICED = 'invoiced',
  IN_PROGRESS = 'in_progress',
  TESTING = 'testing',
  DELIVERY = 'delivery',
  COMPLETED = 'completed',
  REJECTED = 'rejected',
  ON_HOLD = 'on_hold',
}

export enum InvoiceStatus {
  DRAFT = 'draft',
  SENT = 'sent',
  VIEWED = 'viewed',
  PAID = 'paid',
  OVERDUE = 'overdue',
  CANCELLED = 'cancelled',
}

export enum ReviewStatus {
  PENDING = 'pending',
  APPROVED = 'approved',
  REJECTED = 'rejected',
}

export enum MessageSource {
  CONTACT = 'contact',
  REVIEW_QUERY = 'review_query',
  GENERAL = 'general',
}

export enum NotificationType {
  NEW_REQUEST = 'new_request',
  STATE_CHANGE = 'state_change',
  NEW_MESSAGE = 'new_message',
  INVOICE_VIEWED = 'invoice_viewed',
  MILESTONE_DUE = 'milestone_due',
  REVIEW_SUBMITTED = 'review_submitted',
  NEW_CONTACT = 'new_contact',
}

export enum NotificationTarget {
  ADMIN = 'admin',
  CLIENT = 'client',
}

export enum AnalyticsEventType {
  PAGE_VIEW = 'page_view',
  PROJECT_LIKE = 'project_like',
  PROJECT_VIEW = 'project_view',
  BLOG_VIEW = 'blog_view',
  REQUEST_SUBMITTED = 'request_submitted',
  RESUME_DOWNLOAD = 'resume_download',
  CONTACT_SENT = 'contact_sent',
  REVIEW_SUBMITTED = 'review_submitted',
  INVOICE_VIEWED = 'invoice_viewed',
}

export enum TemplateKey {
  WELCOME = 'welcome',
  INVOICE = 'invoice',
  CREDENTIALS = 'credentials',
  PROGRESS_UPDATE = 'progress_update',
  ON_HOLD = 'on_hold',
  COMPLETION = 'completion',
  REJECTION = 'rejection',
  REVIEW_REQUEST = 'review_request',
}

export enum SkillCategory {
  FRONTEND = 'Frontend',
  BACKEND = 'Backend',
  DATABASE = 'Database',
  DEVOPS = 'DevOps',
  TOOLS = 'Tools',
  DESIGN = 'Design',
  MOBILE = 'Mobile',
  OTHER = 'Other',
}

export enum ProjectCategory {
  WEB_APP = 'Web App',
  MOBILE_APP = 'Mobile App',
  SAAS = 'SaaS',
  API = 'API',
  E_COMMERCE = 'E-Commerce',
  WORDPRESS = 'WordPress',
  SHOPIFY = 'Shopify',
  UI_UX_DESIGN = 'UI/UX Design',
  OTHER = 'Other',
}
