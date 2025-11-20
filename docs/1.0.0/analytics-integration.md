# Analytics Integration Guide

This guide provides examples for integrating Cat Loader events with popular analytics platforms.

## Event System Overview

Cat Loader emits the following lifecycle events:

- `cat-loader-start` - Emitted when loader starts
- `cat-loader-stop` - Emitted when loader stops
- `cat-loader-theme-changed` - Emitted when theme changes
- `cat-loader-error` - Emitted on errors
- `cat-loader-timeout` - Emitted when timeout is reached (optional, requires `timeout` configuration)
- `cat-loader-performance-measure` - Emitted when performance measure is created (optional, requires `enablePerformanceObserver: true`)

### Event Payload Structure

All events include the following base structure:

```javascript
{
  instanceId: string,      // Unique instance identifier
  timestamp: number,       // Unix timestamp in milliseconds
  // ... event-specific fields
}
```

#### cat-loader-start

```javascript
{
  instanceId: "cat-loader-1234567890-abc123",
  timestamp: 1234567890123,
  size: 120,
  theme: "light" | "dark"
}
```

#### cat-loader-stop

```javascript
{
  instanceId: "cat-loader-1234567890-abc123",
  timestamp: 1234567890456,
  duration: 333  // Duration in milliseconds
}
```

#### cat-loader-theme-changed

```javascript
{
  instanceId: "cat-loader-1234567890-abc123",
  timestamp: 1234567890789,
  oldTheme: "light",
  newTheme: "dark"
}
```

#### cat-loader-error

```javascript
{
  instanceId: "cat-loader-1234567890-abc123",
  timestamp: 1234567890123,
  error: {
    type: "CatLoaderError",
    message: "Error message",
    // ... additional context
  }
}
```

#### cat-loader-timeout

```javascript
{
  instanceId: "cat-loader-1234567890-abc123",
  timestamp: 1234567890456,
  duration: 5000,  // Duration in milliseconds since start
  timeout: 5000     // Configured timeout value
}
```

#### cat-loader-performance-measure

```javascript
{
  instanceId: "cat-loader-1234567890-abc123",
  timestamp: 1234567890456,
  duration: 333,     // Duration in milliseconds
  startTime: 1234567890123  // Performance API start time
}
```

## Integration Methods

### Method 1: Using onEvent Callback

The simplest way to integrate analytics is using the `onEvent` configuration option:

```javascript
import { CatLoader } from '@cat-loader/core';

const loader = CatLoader('#container', {
  size: 120,
  theme: 'auto',
  onEvent: (eventName, payload) => {
    // Forward to your analytics platform
    console.log('Loader event:', eventName, payload);

    // Example: Google Analytics 4
    if (typeof gtag !== 'undefined') {
      gtag('event', 'cat_loader_' + eventName, {
        event_category: 'cat_loader',
        event_label: payload.instanceId,
        value: payload.duration || 0,
        // ... other custom parameters
      });
    }
  },
});

loader.start();
```

### Method 2: Using Event Listeners (on/off)

For more control, use the `on` method to subscribe to specific events:

```javascript
import { CatLoader } from '@cat-loader/core';

const loader = CatLoader('#container', {
  size: 120,
  theme: 'auto',
});

// Subscribe to start events
loader.on('cat-loader-start', (payload) => {
  console.log('Loader started:', payload);
  // Send to analytics
});

// Subscribe to stop events
loader.on('cat-loader-stop', (payload) => {
  console.log('Loader stopped:', payload);
  // Send to analytics
});

loader.start();
```

### Method 3: Using DOM Event Listeners

You can also listen to events on the container element:

```javascript
import { CatLoader } from '@cat-loader/core';

const container = document.querySelector('#container');

container.addEventListener('cat-loader-start', (event) => {
  const { detail } = event;
  console.log('Loader started:', detail);
  // Send to analytics
});

container.addEventListener('cat-loader-stop', (event) => {
  const { detail } = event;
  console.log('Loader stopped:', detail);
  // Send to analytics
});

const loader = CatLoader(container, {
  size: 120,
  theme: 'auto',
});

loader.start();
```

## Platform-Specific Examples

### Google Analytics 4 (GA4)

```javascript
import { CatLoader } from '@cat-loader/core';

function trackLoaderEvent(eventName, payload) {
  if (typeof gtag !== 'undefined') {
    gtag('event', `cat_loader_${eventName}`, {
      event_category: 'cat_loader',
      event_label: payload.instanceId,
      value: payload.duration || 0,
      size: payload.size,
      theme: payload.theme,
      // Custom dimensions
      custom_map: {
        dimension1: payload.instanceId,
        dimension2: payload.theme,
      },
    });
  }
}

const loader = CatLoader('#container', {
  size: 120,
  theme: 'auto',
  onEvent: trackLoaderEvent,
});

loader.start();
```

### Segment

```javascript
import { CatLoader } from '@cat-loader/core';
import { analytics } from '@segment/analytics-browser';

const loader = CatLoader('#container', {
  size: 120,
  theme: 'auto',
  onEvent: (eventName, payload) => {
    analytics.track(`Cat Loader ${eventName}`, {
      instanceId: payload.instanceId,
      duration: payload.duration,
      size: payload.size,
      theme: payload.theme,
      timestamp: payload.timestamp,
    });
  },
});

loader.start();
```

### Datadog RUM

```javascript
import { CatLoader } from '@cat-loader/core';

const loader = CatLoader('#container', {
  size: 120,
  theme: 'auto',
  onEvent: (eventName, payload) => {
    if (window.DD_RUM) {
      window.DD_RUM.addAction(`cat-loader-${eventName}`, {
        instanceId: payload.instanceId,
        duration: payload.duration,
        size: payload.size,
        theme: payload.theme,
      });
    }
  },
});

loader.start();
```

### Custom Analytics Service

```javascript
import { CatLoader } from '@cat-loader/core';

async function sendToAnalytics(eventName, payload) {
  try {
    await fetch('/api/analytics', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        event: `cat-loader-${eventName}`,
        data: payload,
        timestamp: Date.now(),
      }),
    });
  } catch (error) {
    console.error('Failed to send analytics:', error);
  }
}

const loader = CatLoader('#container', {
  size: 120,
  theme: 'auto',
  onEvent: sendToAnalytics,
});

loader.start();
```

## Performance Marks Integration

Cat Loader automatically creates performance marks for tracking dwell time. You can access these via the Performance API:

```javascript
import { CatLoader } from '@cat-loader/core';

const loader = CatLoader('#container', {
  size: 120,
  theme: 'auto',
});

loader.on('cat-loader-stop', (payload) => {
  // Get performance measure
  const measures = performance.getEntriesByName(`${loader.getState().instanceId}-dwell`, 'measure');

  if (measures.length > 0) {
    const measure = measures[0];
    console.log('Loader dwell time:', measure.duration, 'ms');

    // Send to analytics
    if (typeof gtag !== 'undefined') {
      gtag('event', 'cat_loader_dwell_time', {
        value: Math.round(measure.duration),
        metric_name: 'loader_dwell_time',
      });
    }
  }
});

loader.start();
```

## Performance Observer Integration

For automatic performance metrics collection, enable Performance Observer:

```javascript
import { CatLoader } from '@cat-loader/core';

const loader = CatLoader('#container', {
  size: 120,
  theme: 'auto',
  enablePerformanceObserver: true, // Enable automatic performance tracking
});

// Listen for performance measure events
loader.on('cat-loader-performance-measure', (payload) => {
  console.log('Performance measure:', payload.duration, 'ms');

  // Send to analytics
  if (typeof gtag !== 'undefined') {
    gtag('event', 'cat_loader_performance', {
      value: Math.round(payload.duration),
      metric_name: 'loader_dwell_time',
    });
  }
});

loader.start();
```

## Timeout Configuration

Configure timeout to detect when loader runs longer than expected:

```javascript
import { CatLoader } from '@cat-loader/core';

const loader = CatLoader('#container', {
  size: 120,
  theme: 'auto',
  timeout: 5000, // 5 seconds timeout
});

// Listen for timeout events
loader.on('cat-loader-timeout', (payload) => {
  console.warn('Loader timeout:', payload.duration, 'ms');

  // Send timeout event to analytics
  if (typeof gtag !== 'undefined') {
    gtag('event', 'cat_loader_timeout', {
      value: payload.duration,
      timeout: payload.timeout,
    });
  }
});

loader.start();
```

## PII Redaction

When sending events to analytics, you may want to redact sensitive information:

```javascript
import { CatLoader } from '@cat-loader/core';

function redactPII(payload) {
  const redacted = { ...payload };

  // Remove or hash sensitive fields
  if (redacted.instanceId) {
    // Hash instance ID for privacy
    redacted.instanceId = hashString(redacted.instanceId);
  }

  // Remove any user-specific data
  delete redacted.userId;
  delete redacted.sessionId;

  return redacted;
}

function hashString(str) {
  // Simple hash function (use crypto.subtle for production)
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash = hash & hash; // Convert to 32-bit integer
  }
  return Math.abs(hash).toString(36);
}

const loader = CatLoader('#container', {
  size: 120,
  theme: 'auto',
  onEvent: (eventName, payload) => {
    const redacted = redactPII(payload);
    // Send redacted payload to analytics
    console.log('Redacted event:', eventName, redacted);
  },
});

loader.start();
```

## Correlating with Backend Request IDs

To correlate loader events with backend requests:

```javascript
import { CatLoader } from '@cat-loader/core';

// Store request ID when making API call
let currentRequestId = null;

async function fetchData() {
  currentRequestId = generateRequestId();

  const loader = CatLoader('#container', {
    size: 120,
    theme: 'auto',
    onEvent: (eventName, payload) => {
      // Include request ID in analytics
      sendToAnalytics(eventName, {
        ...payload,
        requestId: currentRequestId,
      });
    },
  });

  loader.start();

  try {
    const response = await fetch('/api/data', {
      headers: {
        'X-Request-ID': currentRequestId,
      },
    });
    const data = await response.json();
    loader.stop();
    return data;
  } catch (error) {
    loader.stop();
    throw error;
  }
}

function generateRequestId() {
  return `req-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}
```

## Error Tracking

Track errors for monitoring and debugging:

```javascript
import { CatLoader } from '@cat-loader/core';

const loader = CatLoader('#container', {
  size: 120,
  theme: 'auto',
  silent: false, // Set to true to suppress console errors
  onEvent: (eventName, payload) => {
    if (eventName === 'cat-loader-error') {
      // Send error to error tracking service
      if (window.Sentry) {
        window.Sentry.captureException(new Error(payload.error.message), {
          tags: {
            loader_instance: payload.instanceId,
            error_type: payload.error.type,
          },
          extra: payload.error,
        });
      }

      // Also send to analytics
      if (typeof gtag !== 'undefined') {
        gtag('event', 'exception', {
          description: payload.error.message,
          fatal: false,
        });
      }
    }
  },
});

loader.start();
```

## Web Component Usage

For web components, you can listen to events on the element:

```html
<cat-loader id="my-loader" size="120" theme="auto"></cat-loader>

<script type="module">
  import { CatLoaderElement } from '@cat-loader/core';

  const loader = document.getElementById('my-loader');

  loader.addEventListener('cat-loader-start', (event) => {
    const { detail } = event;
    console.log('Loader started:', detail);
    // Send to analytics
  });

  loader.addEventListener('cat-loader-stop', (event) => {
    const { detail } = event;
    console.log('Loader stopped:', detail);
    // Send to analytics
  });

  // Or use the on method
  loader.on('cat-loader-start', (payload) => {
    console.log('Loader started:', payload);
  });
</script>
```

## Best Practices

1. **Batch Events**: For high-frequency events, consider batching before sending to analytics
2. **Sample Rate**: Use sampling for high-volume events to reduce costs
3. **Error Handling**: Always wrap analytics calls in try/catch to prevent breaking the loader
4. **Privacy**: Redact or hash sensitive information before sending
5. **Performance**: Use async/await or queue events to avoid blocking the UI
6. **Testing**: Test analytics integration in development before deploying

## Example: Complete Integration

```javascript
import { CatLoader } from '@cat-loader/core';

class LoaderAnalytics {
  constructor() {
    this.eventQueue = [];
    this.flushInterval = 5000; // Flush every 5 seconds
    this.startFlushInterval();
  }

  track(eventName, payload) {
    this.eventQueue.push({
      event: eventName,
      data: payload,
      timestamp: Date.now(),
    });
  }

  startFlushInterval() {
    setInterval(() => {
      this.flush();
    }, this.flushInterval);
  }

  async flush() {
    if (this.eventQueue.length === 0) return;

    const events = [...this.eventQueue];
    this.eventQueue = [];

    try {
      await fetch('/api/analytics/batch', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ events }),
      });
    } catch (error) {
      console.error('Failed to send analytics batch:', error);
      // Re-queue events on failure
      this.eventQueue.unshift(...events);
    }
  }
}

const analytics = new LoaderAnalytics();

const loader = CatLoader('#container', {
  size: 120,
  theme: 'auto',
  onEvent: (eventName, payload) => {
    analytics.track(eventName, payload);
  },
});

loader.start();
```
