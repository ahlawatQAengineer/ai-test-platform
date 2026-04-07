export class AgentClient {
  constructor(private baseUrl: string) {}

  async executeIntent(intent: any): Promise<any> {
    const response = await fetch(`${this.baseUrl}/execute`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(intent),
    });
    return response.json();
  }
}
