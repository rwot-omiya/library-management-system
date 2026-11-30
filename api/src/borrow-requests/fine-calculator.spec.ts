import { calculateFine } from './fine-calculator';

describe('calculateFine', () => {
  const dueDate = new Date('2026-01-10T10:00:00.000Z');

  it('returns zero for an on-time return', () => {
    expect(calculateFine(dueDate, new Date('2026-01-10T18:00:00.000Z'), 2.5)).toBe(0);
  });

  it('charges one daily rate for a late return', () => {
    expect(calculateFine(dueDate, new Date('2026-01-11T10:01:00.000Z'), 2.5)).toBe(2.5);
  });
});
