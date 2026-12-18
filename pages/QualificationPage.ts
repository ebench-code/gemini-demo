export interface PageLike {
  goto(url: string): Promise<void>;
  fill(selector: string, value: string): Promise<void>;
  click(selector: string): Promise<void>;
  textContent(selector: string): Promise<string | null>;
}

export class QualificationPage {
  constructor(private readonly page: PageLike) {}

  async lookupAddress(streetAddress: string): Promise<string> {
    await this.page.goto('/qualification');
    await this.page.fill('[data-testid="address-input"]', streetAddress);
    await this.page.click('[data-testid="check-availability-btn"]');
    return (await this.page.textContent('[data-testid="qualification-status"]')) ?? '';
  }

  async submitSecondaryUnit(unit: string): Promise<string> {
    await this.page.fill('[data-testid="secondary-unit-input"]', unit);
    await this.page.click('[data-testid="verify-unit-btn"]');
    return (await this.page.textContent('[data-testid="unit-result"]')) ?? '';
  }
}
