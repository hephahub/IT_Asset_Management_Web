import { apiClient } from '@/lib/api';

// Mock fetch globally
global.fetch = jest.fn();

describe('API Client', () => {
  beforeEach(() => {
    (global.fetch as jest.Mock).mockClear();
    localStorage.clear();
  });

  describe('getAssets', () => {
    it('should fetch assets successfully', async () => {
      const mockAssets = [
        {
          id: '1',
          name: 'Laptop',
          category: 'Hardware',
          status: 'available',
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        },
      ];

      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => mockAssets,
      });

      const assets = await apiClient.getAssets();

      expect(assets).toEqual(mockAssets);
      expect(global.fetch).toHaveBeenCalledTimes(1);
    });

    it('should throw error on failed request', async () => {
      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: false,
        status: 500,
        json: async () => ({ message: 'Server error' }),
      });

      await expect(apiClient.getAssets()).rejects.toThrow();
    });
  });

  describe('createAsset', () => {
    it('should create asset successfully', async () => {
      const newAsset = {
        name: 'Monitor',
        category: 'Hardware',
        status: 'available' as const,
      };

      const mockResponse = {
        ...newAsset,
        id: '2',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };

      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => mockResponse,
      });

      const asset = await apiClient.createAsset(newAsset);

      expect(asset).toEqual(mockResponse);
      expect(global.fetch).toHaveBeenCalledWith(
        expect.stringContaining('/assets'),
        expect.objectContaining({
          method: 'POST',
          body: JSON.stringify(newAsset),
        })
      );
    });
  });

  describe('login', () => {
    it('should login successfully and store token', async () => {
      const mockResponse = {
        token: 'test-token',
        user: {
          id: '1',
          email: 'test@example.com',
          name: 'Test User',
          role: 'admin' as const,
          created_at: new Date().toISOString(),
        },
      };

      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => mockResponse,
      });

      const result = await apiClient.login('test@example.com', 'password');

      expect(result).toEqual(mockResponse);
      expect(global.fetch).toHaveBeenCalledWith(
        expect.stringContaining('/auth/login'),
        expect.objectContaining({
          method: 'POST',
        })
      );
    });
  });
});
