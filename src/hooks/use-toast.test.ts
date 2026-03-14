import { renderHook, act } from '@testing-library/react';
import { useToast, toast, reducer } from './use-toast';

describe('useToast Hook', () => {
  describe('reducer', () => {
    it('should handle ADD_TOAST action', () => {
      const state = { toasts: [] };
      const action = {
        type: 'ADD_TOAST' as const,
        toast: {
          id: '1',
          title: 'Test',
          open: true,
        },
      };

      const newState = reducer(state, action);

      expect(newState.toasts).toHaveLength(1);
      expect(newState.toasts[0].title).toBe('Test');
    });

    it('should handle UPDATE_TOAST action', () => {
      const state = {
        toasts: [
          {
            id: '1',
            title: 'Original',
            open: true,
          },
        ],
      };
      const action = {
        type: 'UPDATE_TOAST' as const,
        toast: {
          id: '1',
          title: 'Updated',
        },
      };

      const newState = reducer(state, action);

      expect(newState.toasts[0].title).toBe('Updated');
    });

    it('should handle DISMISS_TOAST action with id', () => {
      const state = {
        toasts: [
          {
            id: '1',
            title: 'Test',
            open: true,
          },
        ],
      };
      const action = {
        type: 'DISMISS_TOAST' as const,
        toastId: '1',
      };

      const newState = reducer(state, action);

      expect(newState.toasts[0].open).toBe(false);
    });

    it('should handle DISMISS_TOAST action without id (dismiss all)', () => {
      const state = {
        toasts: [
          { id: '1', title: 'Test 1', open: true },
          { id: '2', title: 'Test 2', open: true },
        ],
      };
      const action = {
        type: 'DISMISS_TOAST' as const,
      };

      const newState = reducer(state, action);

      expect(newState.toasts[0].open).toBe(false);
      expect(newState.toasts[1].open).toBe(false);
    });

    it('should handle REMOVE_TOAST action with id', () => {
      const state = {
        toasts: [
          { id: '1', title: 'Test 1', open: true },
          { id: '2', title: 'Test 2', open: true },
        ],
      };
      const action = {
        type: 'REMOVE_TOAST' as const,
        toastId: '1',
      };

      const newState = reducer(state, action);

      expect(newState.toasts).toHaveLength(1);
      expect(newState.toasts[0].id).toBe('2');
    });

    it('should handle REMOVE_TOAST action without id (remove all)', () => {
      const state = {
        toasts: [
          { id: '1', title: 'Test 1', open: true },
          { id: '2', title: 'Test 2', open: true },
        ],
      };
      const action = {
        type: 'REMOVE_TOAST' as const,
      };

      const newState = reducer(state, action);

      expect(newState.toasts).toHaveLength(0);
    });

    it('should not update toast with wrong id', () => {
      const state = {
        toasts: [
          {
            id: '1',
            title: 'Original',
            open: true,
          },
        ],
      };
      const action = {
        type: 'UPDATE_TOAST' as const,
        toast: {
          id: '2',
          title: 'Updated',
        },
      };

      const newState = reducer(state, action);

      expect(newState.toasts[0].title).toBe('Original');
    });

    it('should maintain toast limit when adding new toasts', () => {
      const state = {
        toasts: [{ id: '1', title: 'Test 1', open: true }],
      };
      const action = {
        type: 'ADD_TOAST' as const,
        toast: {
          id: '2',
          title: 'Test 2',
          open: true,
        },
      };

      const newState = reducer(state, action);

      expect(newState.toasts).toHaveLength(1);
      expect(newState.toasts[0].id).toBe('2');
    });
  });

  describe('useToast', () => {
    it('should initialize with empty toasts array', () => {
      const { result } = renderHook(() => useToast());
      expect(result.current.toasts).toBeDefined();
      expect(Array.isArray(result.current.toasts)).toBe(true);
    });

    it('should provide toast function', () => {
      const { result } = renderHook(() => useToast());
      expect(typeof result.current.toast).toBe('function');
    });

    it('should provide dismiss function', () => {
      const { result } = renderHook(() => useToast());
      expect(typeof result.current.dismiss).toBe('function');
    });

    it('should add toast when toast function is called', () => {
      const { result } = renderHook(() => useToast());

      act(() => {
        result.current.toast({
          title: 'Test Toast',
          description: 'Test Description',
        });
      });

      expect(result.current.toasts.length).toBeGreaterThan(0);
    });
  });

  describe('toast function', () => {
    it('should return toast methods', () => {
      const result = toast({ title: 'Test' });

      expect(result).toHaveProperty('id');
      expect(result).toHaveProperty('dismiss');
      expect(result).toHaveProperty('update');
      expect(typeof result.dismiss).toBe('function');
      expect(typeof result.update).toBe('function');
    });

    it('should create toast with title', () => {
      const result = toast({ title: 'Test Title' });
      expect(result.id).toBeDefined();
    });

    it('should create toast with description', () => {
      const result = toast({
        title: 'Test',
        description: 'Description',
      });
      expect(result.id).toBeDefined();
    });
  });
});
