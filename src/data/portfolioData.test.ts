import { describe, expect, it } from 'vitest';
import { contactInfo } from './contact';
import { profile } from './profile';
import { PROJECT_CATEGORIES, projects } from './projects';
import { skillGroups } from './skills';

describe('Portfolio static data integrity', () => {
  it('contains owner profile and experience entries', () => {
    expect(profile.name).toBe('Muhammad Mariffatur Rizky');
    expect(profile.monogram).toBe('MMR');
    expect(profile.bio.length).toBeGreaterThanOrEqual(2);
    expect(profile.experience.length).toBe(3);
  });

  it('contains uniquely slugged projects matching declared categories', () => {
    expect(projects.length).toBe(4);
    const slugs = projects.map((project) => project.slug);
    expect(new Set(slugs).size).toBe(projects.length);

    for (const project of projects) {
      expect(PROJECT_CATEGORIES).toContain(project.category);
      expect(project.tags.length).toBeGreaterThan(0);
      expect(project.impact.length).toBeGreaterThan(0);
    }
  });

  it('contains grouped skills and valid https social links', () => {
    expect(skillGroups.length).toBe(4);
    expect(contactInfo.email).toContain('@');

    for (const social of contactInfo.socialLinks) {
      expect(social.url.startsWith('https://')).toBe(true);
    }
  });
});
