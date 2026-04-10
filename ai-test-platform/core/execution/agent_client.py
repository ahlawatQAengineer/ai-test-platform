import requests


class AgentClient:

    def execute_ui(self, route, steps):
        url = "http://localhost:3000/execute"

        payload = {
            "type": "ui",
            "route": route,
            "steps": steps
        }

        response = requests.post(url, json=payload)

        # 🔥 IMPORTANT: return FULL response
        return response.json()