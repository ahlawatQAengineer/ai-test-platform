import { chromium, Browser, Page } from "playwright";

export interface Step {
  action: string;
  selector?: string;
  value?: string;
}

export interface AgentResponse {
  status: string;
  logs: string[];
  error?: string;
}

export class PlaywrightAgent {
  async perform(route: string, steps: Step[]): Promise<AgentResponse> {
    let browser: Browser | null = null;
    const logs: string[] = [];

    try {
      browser = await chromium.launch({ headless: false });

      const context = await browser.newContext();
      const page = await context.newPage();

      logs.push(`Navigating to ${route}`);
      await page.goto(route);

      for (const step of steps) {
        await this.executeStep(page, step, logs);
      }

      return {
        status: "success",
        logs
      };

    } catch (error) {
      return {
        status: "failed",
        logs,
        error: String(error)
      };
    } finally {
      if (browser) await browser.close();
    }
  }

  private async executeStep(page: Page, step: Step, logs: string[]) {
    switch (step.action) {

      case "click":
        logs.push(`Clicking ${step.selector}`);
        await page.click(step.selector!);
        break;

      case "type":
        logs.push(`Typing into ${step.selector}`);
        await page.fill(step.selector!, step.value || "");
        break;

      case "wait":
        logs.push(`Waiting for ${step.selector}`);
        await page.waitForSelector(step.selector!);
        break;

      case "fill":
        logs.push(`Filling ${step.selector}`);
        await page.fill(step.selector!, step.value || "");
        break;

      case "press":
        logs.push(`Pressing ${step.value}`);
        await page.keyboard.press(step.value!);
        break;

      case "waitForNavigation":
        logs.push(`Waiting for navigation`);
        await page.waitForNavigation();
        break;

      case "sleep":
        logs.push(`Sleeping for ${step.value}ms`);
        await page.waitForTimeout(Number(step.value) || 0);
        break;

      case "script":
        logs.push(`Executing script`);
        await page.evaluate(step.value!);
        break;

      case "assertText":
        const text = await page.textContent(step.selector!);
        logs.push(`Asserting text on ${step.selector}`);

        if (!text?.includes(step.value || "")) {
          throw new Error(`Assertion failed: ${step.value} not found`);
        }
        break;
      
      case "navigate":
        logs.push(`Navigating to ${step.value}`);
        await page.goto(step.value!);
        break;

      default:
        throw new Error(`Unknown action: ${step.action}`);
    }
  }
}
