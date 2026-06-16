/** Cofiswarm SSE event types — see spec/sse-events.md */
export type SseEventType =
  | 'session'
  | 'token'
  | 'agent_done'
  | 'stage'
  | 'selected'
  | 'synthesis_start'
  | 'metrics'
  | 'done'
  | 'error';

export interface SseEvent<T = unknown> {
  event: SseEventType;
  data: T;
}

export interface SessionEventData {
  session_id: string;
}

export interface TokenEventData {
  agent?: string;
  text: string;
}

export interface AgentDoneEventData {
  agent: string;
  text?: string;
}

export interface MetricsEventData {
  meta?: Record<string, unknown>;
}

export interface DoneEventData {
  mode: string;
  final?: string | null;
}
