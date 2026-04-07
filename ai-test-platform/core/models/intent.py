"""Data models for intent definitions."""

from typing import List, Dict


class Intent:
    def __init__(self, name: str, steps: List[Dict], expected_outcomes: Dict):
        self.name = name
        self.steps = steps
        self.expected_outcomes = expected_outcomes

    @staticmethod
    def from_dict(data: dict) -> "Intent":
        return Intent(
            name=data.get("intent_name", "unnamed_intent"),
            steps=data.get("steps", []),
            expected_outcomes=data.get("expected_outcomes", {}),
        )
