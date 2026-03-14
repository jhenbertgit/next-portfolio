import { cn } from './utils';

describe('cn utility function', () => {
  it('should merge class names correctly', () => {
    const result = cn('text-white', 'bg-black');
    expect(result).toBe('text-white bg-black');
  });

  it('should handle conditional classes', () => {
    const isActive = true;
    const result = cn('base-class', isActive && 'active-class');
    expect(result).toBe('base-class active-class');
  });

  it('should remove falsy values', () => {
    const result = cn('text-white', false, null, undefined, 'bg-black');
    expect(result).toBe('text-white bg-black');
  });

  it('should merge tailwind classes with conflicts', () => {
    const result = cn('px-4 py-2', 'px-6');
    expect(result).toBe('py-2 px-6');
  });

  it('should handle array of classes', () => {
    const result = cn(['text-white', 'bg-black'], 'rounded');
    expect(result).toBe('text-white bg-black rounded');
  });

  it('should handle object notation', () => {
    const result = cn({
      'text-white': true,
      'bg-black': false,
      rounded: true,
    });
    expect(result).toBe('text-white rounded');
  });

  it('should return empty string for no arguments', () => {
    const result = cn();
    expect(result).toBe('');
  });
});
