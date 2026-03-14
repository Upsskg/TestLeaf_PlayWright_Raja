import { test, expect } from '@playwright/test';

test('Create a Lead in Leaftaps using CSS Selectors', async ({ page }) => {
    // 1. Navigate to the URL
    await page.goto('http://leaftaps.com/opentaps/control/main');

    // 2. Enter the username as 'Demosalesmanager' (Using CSS ID selector #)
    await page.locator('#username').fill('Demosalesmanager');

    // 3. Enter the password as 'crmsfa'
    await page.locator('#password').fill('crmsfa');

    // 4. Click the Login button (Using CSS class selector .)
    await page.locator('.decorativeSubmit').click();

    // 5. Click CRM/SFA link
    await page.locator('text=CRM/SFA').click();

    // 6. Click Leads tab
    await page.locator('a:has-text("Leads")').click();

    // 7. Click Create Lead
    await page.locator('a:has-text("Create Lead")').click();

    // 8-15. Fill the form details (Using ID-based CSS selectors)
    await page.locator('#createLeadForm_companyName').fill('TestLeaf');
    await page.locator('#createLeadForm_firstName').fill('Raja');
    await page.locator('#createLeadForm_lastName').fill('S');
    await page.locator('#createLeadForm_personalTitle').fill('Mr.');
    await page.locator('#createLeadForm_generalProfTitle').fill('Automation Engineer');
    await page.locator('#createLeadForm_annualRevenue').fill('500000');
    await page.locator('#createLeadForm_departmentName').fill('Testing');
    await page.locator('#createLeadForm_primaryPhoneNumber').fill('9876543210');

    // 16. Click Create Lead button
    await page.locator('input[name="submitButton"]').click();

    // 17. Get and verify the page title
    const title = await page.title();
    console.log('View Lead Page Title:', title);
    
    // Simple assertion to verify success
    await expect(page).toHaveTitle(/View Lead/);
});
