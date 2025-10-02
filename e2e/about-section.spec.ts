import { test, expect } from '@playwright/test';

test.describe('About Section', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    // Scroll to About section
    await page.locator('#about').scrollIntoViewIfNeeded();
  });

  test('should display About section heading', async ({ page }) => {
    const heading = page.locator('#about h2', { hasText: 'About Me' });
    await expect(heading).toBeVisible();
  });

  test('should display About section image', async ({ page }) => {
    const aboutImage = page.locator('#about img[alt="about"]');
    await expect(aboutImage).toBeVisible();
  });

  test('should display about description text', async ({ page }) => {
    const description = page.locator('#about p', {
      hasText: 'I architect performant web solutions',
    });
    await expect(description).toBeVisible();
  });

  test('should have gradient border on image', async ({ page }) => {
    const imageContainer = page.locator('#about img[alt="about"]').locator('..');
    await expect(imageContainer).toHaveClass(/bg-gradient-to-br/);
  });

  test('should display all three tab buttons', async ({ page }) => {
    const skillsTab = page.locator('button', { hasText: 'Skills' });
    const educationTab = page.locator('button', { hasText: 'Education' });
    const certificationsTab = page.locator('button', { hasText: 'Certifications' });

    await expect(skillsTab).toBeVisible();
    await expect(educationTab).toBeVisible();
    await expect(certificationsTab).toBeVisible();
  });

  test('should show Skills tab content by default', async ({ page }) => {
    // Skills should be active by default
    const skillsContent = page.locator('#about ul li', { hasText: 'TypeScript' });
    await expect(skillsContent).toBeVisible();

    // Verify all skills are listed
    await expect(page.locator('#about ul li', { hasText: 'Next.js' })).toBeVisible();
    await expect(page.locator('#about ul li', { hasText: 'Node.js' })).toBeVisible();
    await expect(page.locator('#about ul li', { hasText: 'Nest.js' })).toBeVisible();
    await expect(page.locator('#about ul li', { hasText: 'Prisma' })).toBeVisible();
    await expect(page.locator('#about ul li', { hasText: 'Redis' })).toBeVisible();
  });

  test('should switch to Education tab and display content', async ({ page }) => {
    const educationTab = page.locator('button', { hasText: 'Education' });
    await educationTab.click();

    // Wait for transition
    await page.waitForTimeout(300);

    // Verify Education content is displayed
    await expect(
      page.locator('#about ul li', { hasText: 'University of the People' })
    ).toBeVisible();
    await expect(
      page.locator('#about ul li', { hasText: 'University of Iloilo' })
    ).toBeVisible();
  });

  test('should switch to Certifications tab and display content', async ({ page }) => {
    const certificationsTab = page.locator('button', { hasText: 'Certifications' });
    await certificationsTab.click();

    // Wait for transition
    await page.waitForTimeout(300);

    // Verify some certifications are displayed
    await expect(
      page.locator('#about ul li', { hasText: 'JavaScript Essentials 1' })
    ).toBeVisible();
    await expect(
      page.locator('#about ul li', { hasText: 'Mckinsey.org Forward Program' })
    ).toBeVisible();
    await expect(
      page.locator('#about ul li', { hasText: 'Introduction to Generative AI' })
    ).toBeVisible();
  });

  test('should highlight active tab', async ({ page }) => {
    const skillsTab = page.locator('button', { hasText: 'Skills' });
    const educationTab = page.locator('button', { hasText: 'Education' });

    // Skills should be active initially
    const skillsClass = await skillsTab.getAttribute('class');
    expect(skillsClass).toContain('text-white');

    // Click Education tab
    await educationTab.click();
    await page.waitForTimeout(300);

    // Education should now be active
    const educationClass = await educationTab.getAttribute('class');
    expect(educationClass).toContain('text-white');
  });

  test('should switch between tabs multiple times', async ({ page }) => {
    const skillsTab = page.locator('button', { hasText: 'Skills' });
    const educationTab = page.locator('button', { hasText: 'Education' });
    const certificationsTab = page.locator('button', { hasText: 'Certifications' });

    // Go to Education
    await educationTab.click();
    await expect(
      page.locator('#about ul li', { hasText: 'University of the People' })
    ).toBeVisible();

    // Go to Certifications
    await certificationsTab.click();
    await expect(
      page.locator('#about ul li', { hasText: 'JavaScript Essentials 1' })
    ).toBeVisible();

    // Go back to Skills
    await skillsTab.click();
    await expect(page.locator('#about ul li', { hasText: 'TypeScript' })).toBeVisible();
  });

  test('should be responsive on mobile devices', async ({ page }) => {
    // Set mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });

    // Scroll to About section
    await page.locator('#about').scrollIntoViewIfNeeded();

    const heading = page.locator('#about h2');
    const aboutImage = page.locator('#about img[alt="about"]');
    const tabButtons = page.locator('#about button');

    await expect(heading).toBeVisible();
    await expect(aboutImage).toBeVisible();
    await expect(tabButtons.first()).toBeVisible();

    // Test tab switching on mobile
    const educationTab = page.locator('button', { hasText: 'Education' });
    await educationTab.click();
    await expect(
      page.locator('#about ul li', { hasText: 'University of the People' })
    ).toBeVisible();
  });

  test('should have scrollable tabs on small screens', async ({ page }) => {
    // Set very small mobile viewport
    await page.setViewportSize({ width: 320, height: 568 });

    await page.locator('#about').scrollIntoViewIfNeeded();

    // Tab container should be scrollable
    const tabContainer = page.locator('#about .overflow-x-auto');
    await expect(tabContainer).toBeVisible();
  });
});
