from core.execution.agent_client import AgentClient
from core.validation.assertion_engine import AssertionEngine
from core.scoring.rule_based_scorer import RuleBasedScorer


class TestOrchestrator:

    def __init__(self):
        self.client = AgentClient()
        self.validator = AssertionEngine()
        self.scorer = RuleBasedScorer()

    def run_intent(self, intent):
        # Extract route from steps
        route = None

        for step in intent.steps:
            if step.get("action") == "navigate":
                route = step.get("value")

        if not route:
            raise ValueError("No navigation step found in intent")

        # 🔥 REAL EXECUTION (TS Agent)
        execution_result = self.client.execute_ui(route, intent.steps)

        # Validation + scoring
        validation = self.validator.validate(execution_result)
        scoring = self.scorer.score(execution_result)

        return {
            "intent": intent.name,
            "execution": execution_result,
            "validation": validation,
            "scoring": scoring
        }