import { describe, it, expect } from 'vitest';
import { redactPII, createRedactedEventHandler } from '../pii-redaction.js';

describe('PII Redaction', () => {
  describe('redactPII', () => {
    it('should redact default fields', () => {
      const payload = {
        instanceId: 'test-123',
        timestamp: 1234567890,
        userId: 'user-123',
        sessionId: 'session-456',
        size: 120,
      };

      const redacted = redactPII(payload);

      expect(redacted.instanceId).toBe('test-123');
      expect(redacted.timestamp).toBe(1234567890);
      expect(redacted.size).toBe(120);
      expect(redacted.userId).toBeUndefined();
      expect(redacted.sessionId).toBeUndefined();
    });

    it('should hash instanceId when requested', () => {
      const payload = {
        instanceId: 'test-123',
        timestamp: 1234567890,
      };

      const redacted = redactPII(payload, { hashInstanceId: true });

      expect(redacted.instanceId).not.toBe('test-123');
      expect(typeof redacted.instanceId).toBe('string');
      expect(redacted.instanceId.length).toBeGreaterThan(0);
    });

    it('should replace redacted fields with [REDACTED] when removeRedacted is false', () => {
      const payload = {
        userId: 'user-123',
        sessionId: 'session-456',
        size: 120,
      };

      const redacted = redactPII(payload, { removeRedacted: false });

      expect(redacted.userId).toBe('[REDACTED]');
      expect(redacted.sessionId).toBe('[REDACTED]');
      expect(redacted.size).toBe(120);
    });

    it('should redact custom fields', () => {
      const payload = {
        instanceId: 'test-123',
        customField: 'sensitive-data',
        size: 120,
      };

      const redacted = redactPII(payload, { fieldsToRedact: ['customField'] });

      expect(redacted.instanceId).toBe('test-123');
      expect(redacted.customField).toBeUndefined();
      expect(redacted.size).toBe(120);
    });

    it('should handle nested objects', () => {
      const payload = {
        instanceId: 'test-123',
        error: {
          userId: 'user-123',
          message: 'Error message',
        },
        size: 120,
      };

      const redacted = redactPII(payload);

      expect(redacted.instanceId).toBe('test-123');
      expect(redacted.error.userId).toBeUndefined();
      expect(redacted.error.message).toBe('Error message');
      expect(redacted.size).toBe(120);
    });

    it('should apply custom redactor function', () => {
      const payload = {
        instanceId: 'test-123',
        userId: 'user-123',
        size: 120,
      };

      const customRedactor = (p) => {
        const redacted = { ...p };
        redacted.customField = 'custom-value';
        return redacted;
      };

      const redacted = redactPII(payload, { customRedactor });

      expect(redacted.customField).toBe('custom-value');
      expect(redacted.userId).toBeUndefined(); // Still redacts default fields
    });

    it('should handle null and undefined payloads', () => {
      expect(redactPII(null)).toBeNull();
      expect(redactPII(undefined)).toBeUndefined();
      expect(redactPII({})).toEqual({});
    });

    it('should handle non-object payloads', () => {
      expect(redactPII('string')).toBe('string');
      expect(redactPII(123)).toBe(123);
      expect(redactPII([])).toEqual([]);
    });
  });

  describe('createRedactedEventHandler', () => {
    it('should create a function that redacts PII', () => {
      const handler = createRedactedEventHandler({ hashInstanceId: true });
      const result = handler('cat-loader-start', {
        instanceId: 'test-123',
        userId: 'user-123',
        timestamp: 1234567890,
      });

      expect(result.eventName).toBe('cat-loader-start');
      expect(result.payload.instanceId).not.toBe('test-123');
      expect(result.payload.userId).toBeUndefined();
      expect(result.payload.timestamp).toBe(1234567890);
    });

    it('should work with custom options', () => {
      const handler = createRedactedEventHandler({
        fieldsToRedact: ['customField'],
        removeRedacted: false,
      });
      const result = handler('cat-loader-start', {
        instanceId: 'test-123',
        customField: 'sensitive',
        size: 120,
      });

      expect(result.payload.customField).toBe('[REDACTED]');
      expect(result.payload.size).toBe(120);
    });
  });
});
