import { expect, Locator } from "@playwright/test";

export async function click(locator: Locator): Promise<void> {
    await expect(locator).toBeVisible();
    await locator.click();
}

export async function fill(locator: Locator, value: string): Promise<void> {
    await expect(locator).toBeVisible();
    await locator.fill(value);
}