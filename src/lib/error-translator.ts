interface ErrorPattern {
  pattern: RegExp;
  translation: string;
  suggestedFix: string;
  severity: 'critical' | 'warning' | 'info';
}

const ERROR_PATTERNS: ErrorPattern[] = [
  {
    pattern: /429|rate limit|too many requests/i,
    translation: 'Rate limit hit - too many requests in short time',
    suggestedFix: 'Wait 60 seconds and retry, or upgrade API plan',
    severity: 'warning'
  },
  {
    pattern: /401|unauthorized|invalid token|expired/i,
    translation: 'Authentication failed - API token expired or invalid',
    suggestedFix: 'Refresh API token in settings and retry',
    severity: 'critical'
  },
  {
    pattern: /timeout|ETIMEDOUT|connection timed out/i,
    translation: 'Connection timeout - service not responding',
    suggestedFix: 'Check service status, retry with longer timeout, or break into smaller tasks',
    severity: 'warning'
  },
  {
    pattern: /subagent.*timeout|spawn.*timeout/i,
    translation: 'Subagent exceeded time limit (120s)',
    suggestedFix: 'Break task into smaller pieces or increase timeout',
    severity: 'warning'
  },
  {
    pattern: /no tool call found|invalid tool/i,
    translation: 'Agent session crashed or tool call failed',
    suggestedFix: 'Restart session and retry the last action',
    severity: 'critical'
  },
  {
    pattern: /quota|limit exceeded|out of credits/i,
    translation: 'API quota exhausted',
    suggestedFix: 'Switch to alternative provider or wait for quota reset',
    severity: 'critical'
  },
  {
    pattern: /500|502|503|504|internal server error/i,
    translation: 'External service error',
    suggestedFix: 'Service temporarily down, retry in a few minutes',
    severity: 'warning'
  }
];

export function translateError(rawError: string): {
  translation: string;
  suggestedFix: string;
  severity: 'critical' | 'warning' | 'info';
} {
  for (const pattern of ERROR_PATTERNS) {
    if (pattern.pattern.test(rawError)) {
      return {
        translation: pattern.translation,
        suggestedFix: pattern.suggestedFix,
        severity: pattern.severity
      };
    }
  }

  return {
    translation: 'Unknown error - check logs for details',
    suggestedFix: 'Review full error logs, check service status',
    severity: 'info'
  };
}
