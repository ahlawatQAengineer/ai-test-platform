"""Execution engine for running intent steps."""


class ExecutionEngine:
    def execute_steps(self, steps: list) -> list:
        """Simulate step execution and return results."""
        results = []
        for step in steps:
            agent = step.get("agent")
            action = step.get("action")
            data = step.get("data")
            # TODO: wire actual agent call routing
            results.append({"agent": agent, "action": action, "data": data, "status": "skipped-mock"})
        return results
