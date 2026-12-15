export interface SiteConfig {
  name: string;
  title: string;
  tagline: string;
  location: string;
  workRights: string;
  email: string;
  website: string;
  githubUrl: string;
  linkedinUrl: string;
  aboutParagraphs: string[];
}

export interface PublicRepo {
  name: string;
  url: string;
  description: string;
}
