package streamsdk

// SSE event type constants — see spec/sse-events.md
const (
	EventSession         = "session"
	EventToken           = "token"
	EventAgentDone       = "agent_done"
	EventStage           = "stage"
	EventSelected        = "selected"
	EventSynthesisStart  = "synthesis_start"
	EventMetrics         = "metrics"
	EventDone            = "done"
	EventError           = "error"
)

type SessionData struct {
	SessionID string `json:"session_id"`
}

type TokenData struct {
	Agent string `json:"agent,omitempty"`
	Text  string `json:"text"`
}

type AgentDoneData struct {
	Agent string `json:"agent"`
	Text  string `json:"text,omitempty"`
}
