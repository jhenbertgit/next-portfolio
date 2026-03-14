import { test, expect } from '@playwright/test';

test.describe('Contact Form', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    // Scroll to Contact section
    await page.locator('#contact').scrollIntoViewIfNeeded();
  });

  test('should display Contact section heading', async ({ page }) => {
    const heading = page.locator('#contact h5', { hasText: "Let's Connect" });
    await expect(heading).toBeVisible();
  });

  test('should display contact description text', async ({ page }) => {
    const description = page.locator('#contact p', {
      hasText: 'Open to new opportunities',
    });
    await expect(description).toBeVisible();
  });

  test('should display social media links', async ({ page }) => {
    const githubLink = page.locator('#contact a[href*="github.com"]');
    const linkedinLink = page.locator('#contact a[href*="linkedin.com"]');

    await expect(githubLink).toBeVisible();
    await expect(linkedinLink).toBeVisible();
  });

  test('should display social media icons', async ({ page }) => {
    const githubIcon = page.locator('#contact img[alt="Github Icon"]');
    const linkedinIcon = page.locator('#contact img[alt="Linkedin Icon"]');

    await expect(githubIcon).toBeVisible();
    await expect(linkedinIcon).toBeVisible();
  });

  test('should display contact form with all fields', async ({ page }) => {
    const emailInput = page.locator('#contact input[type="email"]');
    const subjectInput = page.locator('#contact input[type="text"]');
    const messageTextarea = page.locator('#contact textarea');
    const submitButton = page.locator('#contact button[type="submit"]');

    await expect(emailInput).toBeVisible();
    await expect(subjectInput).toBeVisible();
    await expect(messageTextarea).toBeVisible();
    await expect(submitButton).toBeVisible();
  });

  test('should have correct labels for form fields', async ({ page }) => {
    const emailLabel = page.locator('#contact label[for="email"]');
    const subjectLabel = page.locator('#contact label[for="subject"]');
    const messageLabel = page.locator('#contact label[for="message"]');

    await expect(emailLabel).toHaveText('Your email');
    await expect(subjectLabel).toHaveText('Subject');
    await expect(messageLabel).toHaveText('Message');
  });

  test('should have placeholder text in form fields', async ({ page }) => {
    const emailInput = page.locator('#contact input[type="email"]');
    const subjectInput = page.locator('#contact input[type="text"]');
    const messageTextarea = page.locator('#contact textarea');

    await expect(emailInput).toHaveAttribute('placeholder', 'juan@gmail.com');
    await expect(subjectInput).toHaveAttribute('placeholder', 'Just saying hi');
    await expect(messageTextarea).toHaveAttribute('placeholder', "Let's talk about...");
  });

  test('should require email and subject fields', async ({ page }) => {
    const emailInput = page.locator('#contact input[type="email"]');
    const subjectInput = page.locator('#contact input[type="text"]');

    await expect(emailInput).toHaveAttribute('required', '');
    await expect(subjectInput).toHaveAttribute('required', '');
  });

  test('should validate email format', async ({ page }) => {
    const emailInput = page.locator('#contact input[type="email"]');
    const subjectInput = page.locator('#contact input[type="text"]');
    const submitButton = page.locator('#contact button[type="submit"]');

    // Try to submit with invalid email
    await emailInput.fill('invalid-email');
    await subjectInput.fill('Test Subject');
    await submitButton.click();

    // Browser validation should prevent submission
    const validationMessage = await emailInput.evaluate(
      (el: HTMLInputElement) => el.validationMessage
    );
    expect(validationMessage).toBeTruthy();
  });

  test('should fill form fields correctly', async ({ page }) => {
    const emailInput = page.locator('#contact input[type="email"]');
    const subjectInput = page.locator('#contact input[type="text"]');
    const messageTextarea = page.locator('#contact textarea');

    await emailInput.fill('test@example.com');
    await subjectInput.fill('Test Subject');
    await messageTextarea.fill('This is a test message');

    await expect(emailInput).toHaveValue('test@example.com');
    await expect(subjectInput).toHaveValue('Test Subject');
    await expect(messageTextarea).toHaveValue('This is a test message');
  });

  test('should show loading state when submitting form', async ({ page }) => {
    // Mock the API endpoint to delay response
    await page.route('**/api/send', async (route) => {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      await route.fulfill({
        status: 200,
        body: JSON.stringify({ message: 'Message sent successfully!' }),
      });
    });

    const emailInput = page.locator('#contact input[type="email"]');
    const subjectInput = page.locator('#contact input[type="text"]');
    const messageTextarea = page.locator('#contact textarea');
    const submitButton = page.locator('#contact button[type="submit"]');

    await emailInput.fill('test@example.com');
    await subjectInput.fill('Test Subject');
    await messageTextarea.fill('Test message');

    await submitButton.click();

    // Check for loading state
    await expect(submitButton).toContainText('Sending...');

    // Wait for completion
    await page.waitForTimeout(1500);
  });

  test('should display success toast on successful submission', async ({ page }) => {
    // Mock successful API response
    await page.route('**/api/send', async (route) => {
      await route.fulfill({
        status: 200,
        body: JSON.stringify({ message: 'Message sent successfully!' }),
      });
    });

    const emailInput = page.locator('#contact input[type="email"]');
    const subjectInput = page.locator('#contact input[type="text"]');
    const messageTextarea = page.locator('#contact textarea');
    const submitButton = page.locator('#contact button[type="submit"]');

    await emailInput.fill('test@example.com');
    await subjectInput.fill('Test Subject');
    await messageTextarea.fill('Test message');

    await submitButton.click();

    // Wait for toast notification
    await page.waitForTimeout(1000);

    const toast = page.locator('[role="status"]', {
      hasText: 'Thank you for contacting me!',
    });
    await expect(toast).toBeVisible();
  });

  test('should display error toast on failed submission', async ({ page }) => {
    // Mock failed API response
    await page.route('**/api/send', async (route) => {
      await route.fulfill({
        status: 500,
        body: JSON.stringify({ error: 'Failed to send' }),
      });
    });

    const emailInput = page.locator('#contact input[type="email"]');
    const subjectInput = page.locator('#contact input[type="text"]');
    const submitButton = page.locator('#contact button[type="submit"]');

    await emailInput.fill('test@example.com');
    await subjectInput.fill('Test Subject');

    await submitButton.click();

    // Wait for error toast
    await page.waitForTimeout(1000);

    const errorToast = page.locator('[role="status"]', {
      hasText: 'Message failed to send',
    });
    await expect(errorToast).toBeVisible();
  });

  test('should clear form after successful submission', async ({ page }) => {
    // Mock successful API response
    await page.route('**/api/send', async (route) => {
      await route.fulfill({
        status: 200,
        body: JSON.stringify({ message: 'Message sent successfully!' }),
      });
    });

    const emailInput = page.locator('#contact input[type="email"]');
    const subjectInput = page.locator('#contact input[type="text"]');
    const messageTextarea = page.locator('#contact textarea');
    const submitButton = page.locator('#contact button[type="submit"]');

    await emailInput.fill('test@example.com');
    await subjectInput.fill('Test Subject');
    await messageTextarea.fill('Test message');

    await submitButton.click();

    // Wait for form to clear
    await page.waitForTimeout(1000);

    await expect(emailInput).toHaveValue('');
    await expect(subjectInput).toHaveValue('');
    await expect(messageTextarea).toHaveValue('');
  });

  test('should be responsive on mobile devices', async ({ page }) => {
    // Set mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });

    await page.locator('#contact').scrollIntoViewIfNeeded();

    const heading = page.locator('#contact h5');
    const emailInput = page.locator('#contact input[type="email"]');
    const submitButton = page.locator('#contact button[type="submit"]');

    await expect(heading).toBeVisible();
    await expect(emailInput).toBeVisible();
    await expect(submitButton).toBeVisible();

    // Test form submission on mobile
    await emailInput.fill('mobile@test.com');
    await page.locator('#contact input[type="text"]').fill('Mobile Test');
    await expect(emailInput).toHaveValue('mobile@test.com');
  });

  test('should have proper styling and gradients', async ({ page }) => {
    const gradientBg = page.locator('#contact .bg-\\[radial-gradient');
    await expect(gradientBg).toBeVisible();

    const submitButton = page.locator('#contact button[type="submit"]');
    const buttonClass = await submitButton.getAttribute('class');
    expect(buttonClass).toContain('bg-primary');
  });
});
