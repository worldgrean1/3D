export interface NavItem {
  id: string;
  label: string;
  path: string;
  description: string;
  group: string;
  badge?: string;
}

export interface RouteHandle {
  crumb: string;
  module: string;
  subModule?: string;
}
