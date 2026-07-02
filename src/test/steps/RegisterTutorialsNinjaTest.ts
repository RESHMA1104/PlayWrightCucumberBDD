import { CustomWorld } from "../Hooks/world";
import { Given, When, Then } from "@cucumber/cucumber";
import { expect } from '@playwright/test';

Given('Users Navigates to Tutorials Ninja Website', async function (this: CustomWorld) {
  await this.page.goto("https://tutorialsninja.com/demo/");
});

Given('User clicks on the MyAccount link', async function (this: CustomWorld) {
 await this.page.locator("//a[@title='My Account']").click();
});

Given('User Clicks on the Register link', async function (this: CustomWorld) {
  await this.page.locator("//a[text()='Register']").click();
});

Given('User enters the FName as {string}', async function (this: CustomWorld, fname) {
  await this.page.locator("//input[@id='input-firstname']").fill(fname);
});

Given('User enters the LName as {string}', async function (this: CustomWorld, lname) {
  await this.page.locator("//input[@name='lastname']").fill(lname);
});

Given('User enters the emailid as {string}', async function (this: CustomWorld, email) {
  await this.page.locator("//input[@name='email']").fill(email);
});

Given('User enters the Telephone as {string}', async function (this: CustomWorld, telephone) {
  await this.page.locator("//input[@name='telephone']").fill(telephone);
});

Given('User enters the RegisterPass as {string}', async function (this: CustomWorld, password) {
  await this.page.locator("//input[@name='password']").fill(password);
});

Given('User enters the ConfirmPass as {string}', async function (this: CustomWorld, cpassword) {
  await this.page.locator("//input[@name='confirm']").fill(cpassword);
});

Given('User check the terms and condition', async function (this: CustomWorld) {
  await this.page.locator("//input[@type='checkbox']").click();
});

When('User clicks continue', async function (this: CustomWorld) {
  await this.page.locator("//input[@value='Continue']").click();
});

Then('Registeration success message is displayed', async function (this: CustomWorld) {
  await expect(this.page.locator("//h1[text() = 'Your Account Has Been Created!']")).toBeVisible();
});