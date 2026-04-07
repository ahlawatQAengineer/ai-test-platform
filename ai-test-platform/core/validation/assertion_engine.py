class AssertionEngine:

    def validate(self, execution_result):

        if not isinstance(execution_result, dict):
            return {
                "status": "fail",
                "reason": "Invalid execution result format"
            }

        if execution_result.get("status") != "success":
            return {
                "status": "fail",
                "reason": "Execution failed"
            }

        return {
            "status": "pass"
        }