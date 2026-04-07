"""Runner for ai-test-platform."""
import json
import os
from core.models.intent import Intent
from core.orchestrator.test_orchestrator import TestOrchestrator


def load_intent(path: str) -> Intent:
    with open(path, "r", encoding="utf-8") as f:
        import yaml

        data = yaml.safe_load(f)

    return Intent.from_dict(data)


def main():
    intent_path = os.path.join(os.path.dirname(__file__), "..", "intents", "booking", "book_ticket.yaml")
    intent_path = os.path.abspath(intent_path)

    print(f"Loading intent from {intent_path}")
    intent = load_intent(intent_path)

    orchestrator = TestOrchestrator()
    result = orchestrator.run_intent(intent)

    print("Execution result:")
    print(json.dumps(result, indent=2))


if __name__ == "__main__":
    main()
