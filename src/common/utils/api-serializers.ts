import { toDisplayStatus } from './status.util';

export function serializeUser(user: any) {
  if (!user) return null;
  return {
    ...user,
    full_name: user.name,
  };
}

export function serializeProjectRequest(request: any, category?: any) {
  if (!request) return null;
  const cat = category || request.service_category || request.category;
  const custom = request.custom_field_data || {};
  return {
    ...request,
    status: toDisplayStatus(request.status),
    full_name: request.client_name,
    email: request.client_email,
    phone: request.client_phone,
    company_name: request.client_company,
    description: request.project_description,
    timeline: request.timeline_expectation,
    target_audience: custom.target_audience || custom.audience || null,
    service_category: cat
      ? { id: cat.id, name: cat.name, slug: cat.slug }
      : request.category_id
        ? { id: request.category_id, name: null, slug: null }
        : null,
  };
}

export function serializeClientProject(project: any, client?: any, request?: any) {
  if (!project) return null;
  const clientUser = client || project.client;
  const req = request || project.request;
  const category = req?.service_category || req?.category;
  return {
    ...project,
    project_title: project.title,
    end_date: project.estimated_end_date || project.actual_end_date || null,
    agreed_amount: project.total_amount ?? null,
    status: toDisplayStatus(project.status),
    client: clientUser
      ? {
          id: clientUser.id,
          full_name: clientUser.name,
          email: clientUser.email,
          name: clientUser.name,
        }
      : project.client_id
        ? { id: project.client_id, full_name: null, email: null }
        : null,
    service_category: category
      ? { id: category.id, name: category.name, slug: category.slug }
      : null,
  };
}

export function serializeProjectMilestone(milestone: any) {
  if (!milestone) return null;
  return {
    ...milestone,
    completion_date: milestone.completed_date || null,
  };
}

export function serializeStatusUpdate(update: any) {
  if (!update) return null;
  return {
    ...update,
    message: update.details ?? update.message,
    progress_at_time: update.status_at_time
      ? toDisplayStatus(update.status_at_time)
      : update.progress_at_time ?? null,
    status_at_time: update.status_at_time
      ? toDisplayStatus(update.status_at_time)
      : null,
  };
}

export function serializeInvoice(invoice: any, project?: any, client?: any) {
  if (!invoice) return null;
  const proj = project || invoice.project;
  const clientUser = client || invoice.client;
  return {
    ...invoice,
    status: toDisplayStatus(invoice.status),
    client_project_id: invoice.project_id,
    share_token: invoice.shareable_link_token,
    line_items: (invoice.items || []).map((item: any) => ({
      ...item,
      unit_price: Number(item.unit_price),
      total_price: Number(item.total_price),
    })),
    client_project: proj
      ? {
          id: proj.id,
          project_title: proj.title,
          client: clientUser
            ? { full_name: clientUser.name, email: clientUser.email }
            : null,
        }
      : null,
  };
}

export function serializePortalMessage(message: any, sender?: any) {
  if (!message) return null;
  const senderUser = sender || message.sender;
  return {
    ...message,
    content: message.message,
    sender: senderUser
      ? {
          ...senderUser,
          full_name: senderUser.name,
          role: senderUser.role,
        }
      : message.sender_id
        ? { id: message.sender_id, role: null, full_name: null }
        : null,
  };
}
