import { CustomWorld } from "../Hooks/world";
import { Given, When, Then } from "@cucumber/cucumber";
import { expect } from '@playwright/test';

Given('User navigates to the application', async function (this: CustomWorld) {
   await this.page.goto("https://bookcart.azurewebsites.net/");
   });

Given('User clicks on the login link', async function (this: CustomWorld) {
  await this.page.locator("//span[normalize-space(text())='Login']").click();
});

Given('User enters the username as {string}', async function (this: CustomWorld, username) {
  await this.page.locator("//input[@formcontrolname='username']").fill(username);
});

Given('User enters the password as {string}', async function (this: CustomWorld, password) {
  await this.page.locator("//input[@formcontrolname='password']").fill(password);
});

When('User clicks on the login button', async function (this: CustomWorld) {
  await this.page.locator('//input[@formcontrolname="password"]//following::span[normalize-space(text())="Login"]').click();
});

Then('login should be success', async function (this: CustomWorld) {
  await expect(this.page.locator("//span[normalize-space(text())='reshma']")).toBeVisible();
});

Then('login should fail', async function (this: CustomWorld) {
  await expect(this.page.locator('//mat-error[@aria-live="polite"]')).toBeVisible();
});





// import { pageFixture } from './../../Hooks/pageFixtures';
// import { Given, When, Then } from "@cucumber/cucumber";
// import { expect } from '@playwright/test';

// Given('User navigates to the application', async function () {
//    await pageFixture.page.goto("https://bookcart.azurewebsites.net/");
//    });

// Given('User clicks on the login link', async function () {
//   await pageFixture.page.locator("//span[normalize-space(text())='Login']").click();
// });

// Given('User enters the username as {string}', async function (username) {
//   await pageFixture.page.locator("//input[@formcontrolname='username']").fill(username);
// });

// Given('User enters the password as {string}', async function (password) {
//   await pageFixture.page.locator("//input[@formcontrolname='password']").fill(password);
// });

// When('User clicks on the login button', async function () {
//   await pageFixture.page.locator('//input[@formcontrolname="password"]//following::span[normalize-space(text())="Login"]').click();
// });

// Then('login should be success', async function () {
//   await expect(pageFixture.page.locator("//span[normalize-space(text())='reshma']")).toBeVisible();
// });

// Then('login should fail', async function () {
//   await expect(pageFixture.page.locator('//mat-error[@aria-live="polite"]')).toBeVisible();
// });


// import { Given } from "@cucumber/cucumber";
// import { When } from "@cucumber/cucumber";
// import { Then } from "@cucumber/cucumber";
// import {Browser, Page, chromium, expect} from "@playwright/test";

// let browser : Browser;
// let page : Page;

// Given('User navigates to the application', async function () {
//    browser = await chromium.launch({headless:false});
//    page = await browser.newPage();
//    await page.goto("https://bookcart.azurewebsites.net/");
//    });

// Given('User clicks on the login link', async function () {
//   await page.locator("//span[normalize-space(text())='Login']").click();
// });

// Given('User enters the username as {string}', async function (username) {
//   await page.locator("//input[@formcontrolname='username']").fill(username);
// });

// Given('User enters the password as {string}', async function (password) {
//   await page.locator("//input[@formcontrolname='password']").fill(password);
// });

// When('User clicks on the login button', async function () {
//   await page.locator('//input[@formcontrolname="password"]//following::span[normalize-space(text())="Login"]').click();
// });

// Then('login should be success', async function () {
//   await expect(page.locator("//span[normalize-space(text())='reshma']")).toBeVisible();
// });

// Then('login should fail', async function () {
//   await expect(page.locator('//mat-error[@aria-live="polite"]')).toBeVisible();
// });