import axios from "axios";

export class APIAgent {
  async request(endpoint: string, payload: any): Promise<any> {
    const response = await axios.post(endpoint, payload);
    return {
      status: response.status,
      data: response.data,
    };
  }
}
