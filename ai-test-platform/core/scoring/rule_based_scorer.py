class RuleBasedScorer:

    def score(self, execution_result):
        score = 1.0

        if execution_result.get("status") != "success":
            score = 0.0

        return {
            "score": score,
            "confidence": "high" if score > 0.8 else "low"
        }