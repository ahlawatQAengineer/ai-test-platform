"""Telemetry tracking for test execution."""


class TelemetryManager:
    def __init__(self):
        self.events = []

    def log_event(self, event_name: str, context: dict):
        record = {"event": event_name, "context": context}
        self.events.append(record)
        print(f"[Telemetry] {event_name}: {context}")

    def dump(self) -> list:
        return self.events
