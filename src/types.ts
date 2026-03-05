export type Page = 
  | 'home' 
  | 'solutions' 
  | 'solution-detail' 
  | 'industries' 
  | 'industry-detail' 
  | 'case-studies' 
  | 'case-study-detail' 
  | 'methodology' 
  | 'trust' 
  | 'insights' 
  | 'article' 
  | 'audit' 
  | 'about' 
  | 'contact';

export interface NavItem {
  label: string;
  page: Page;
}
