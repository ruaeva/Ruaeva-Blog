export interface AppConfig {
  head: {
    title: string;
    htmlAttrs: {
      lang: string;
    };
    link?: {
      rel: string;
      href: string;
      type?: string;
      sizes?: string;
    }[];
  };
  nav: NavConfig;
  leftSidebar?: LeftSidebarConfig;
  rightSidebar?: RightSidebarConfig;
}

export interface NavItem {
  title: string;
  path: string;
  icon?: string;
  social?: boolean;
  target?: string;
  subItems?: NavItem[];
}

export interface NavConfig {
  items: NavItem[];
  sticky: boolean;
  control: boolean;
}

export interface LeftSidebarConfig {
  enabled: boolean;
}

export interface RightSidebarConfig {
  enabled: boolean;
}

export interface FooterConfig {
  enabled: boolean;
  content: string;
}
