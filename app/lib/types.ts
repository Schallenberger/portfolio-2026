export interface SiteContent {
  headline: string;
  location: string;
  navHint: string;
  nav: {
    home: string;
    exp: string;
    pages: string;
    contact: string;
  };
  sections: {
    biography: {
      title: string;
      grid: readonly (readonly string[])[];
    };
    experience: {
      title: string;
      items: readonly {
        company: string;
        role: string;
        period: string;
        bullets: readonly string[];
      }[];
    };
    skills: {
      title: string;
      prefix: string;
      items: readonly { label: string; indent: number }[];
      techLine: string;
      practiceLine: string;
      aiLine: string;
    };
    education: {
      title: string;
      items: readonly { title: string; meta: string; detail: string }[];
    };
    contact: {
      title: string;
      items: readonly { label: string; href: string }[];
      copy: string;
    };
  };
}
