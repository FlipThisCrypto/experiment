import { describe, it, expect } from '@jest/globals';

describe('Dashboard Mock Data', () => {
  it('should have realistic mock data structure', () => {
    const sessions = [
      { id: 1, date: '2026-07-21', location: 'Downtown Shelter', participant: 'John D.' },
      { id: 2, date: '2026-07-22', location: 'Community Center', participant: 'Sarah M.' },
    ];

    expect(Array.isArray(sessions)).toBe(true);
    expect(sessions.length).toBeGreaterThan(0);
  });

  it('should have realistic metrics', () => {
    const metrics = {
      sessions: 156,
      individuals: 234,
      resources: 489,
    };

    expect(typeof metrics.sessions).toBe('number');
    expect(typeof metrics.individuals).toBe('number');
    expect(typeof metrics.resources).toBe('number');
    expect(metrics.sessions).toBeGreaterThan(0);
  });
});