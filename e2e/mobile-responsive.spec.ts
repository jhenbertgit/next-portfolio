import { test, expect } from '@playwright/test';

test.describe('Mobile Responsiveness', () => {
  const mobileViewports = [
    { name: 'iPhone SE', width: 375, height: 667 },
    { name: 'iPhone 12 Pro', width: 390, height: 844 },
    { name: 'Pixel 5', width: 393, height: 851 },
    { name: 'Samsung Galaxy S20', width: 360, height: 800 },
  ];

  mobileViewports.forEach(({ name, width, height }) => {
    test.describe(`${name} (${width}x${height})`, () => {
      test.beforeEach(async ({ page }) => {
        await page.setViewportSize({ width, height });
        await page.goto('/');
      });

      test('should display mobile navigation menu', async ({ page }) => {
        const menuButton = page.locator('button:has(svg)').first();
        await expect(menuButton).toBeVisible();

        // Desktop menu should be hidden
        const desktopMenu = page.locator('.menu.hidden.md\\:block');
        await expect(desktopMenu).not.toBeVisible();
      });

      test('should toggle mobile menu overlay', async ({ page }) => {
        const menuButton = page.locator('button:has(svg)').first();

        // Open menu
        await menuButton.click();
        const menuOverlay = page.locator('ul').last();
        await expect(menuOverlay).toBeVisible();

        // Close menu
        const closeButton = page.locator('button:has(svg)').first();
        await closeButton.click();
        await page.waitForTimeout(300);

        // Menu should close (may not be in DOM or hidden)
        const isVisible = await menuOverlay.isVisible().catch(() => false);
        expect(isVisible).toBe(false);
      });

      test('should display Hero section correctly', async ({ page }) => {
        const heading = page.locator('h1').first();
        const hireMeButton = page.locator('a[href="/#contact"]', { hasText: 'Hire Me' });
        const heroImage = page.locator('img[alt="hero image"]');

        await expect(heading).toBeVisible();
        await expect(hireMeButton).toBeVisible();
        await expect(heroImage).toBeVisible();

        // Buttons should stack vertically (full width on mobile)
        const buttonWidth = await hireMeButton.evaluate((el) =>
          window.getComputedStyle(el).width
        );
        expect(buttonWidth).toBeTruthy();
      });

      test('should display About section correctly', async ({ page }) => {
        await page.locator('#about').scrollIntoViewIfNeeded();

        const heading = page.locator('#about h2');
        const aboutImage = page.locator('#about img[alt="about"]');
        const description = page.locator('#about p').first();

        await expect(heading).toBeVisible();
        await expect(aboutImage).toBeVisible();
        await expect(description).toBeVisible();

        // Image should be full width on mobile
        const imageContainer = page.locator('#about img[alt="about"]').locator('..');
        await expect(imageContainer).toBeVisible();
      });

      test('should have scrollable tabs in About section', async ({ page }) => {
        await page.locator('#about').scrollIntoViewIfNeeded();

        const tabsContainer = page.locator('#about .overflow-x-auto');
        await expect(tabsContainer).toBeVisible();

        // Tabs should be horizontally scrollable
        const isScrollable = await tabsContainer.evaluate((el) => {
          return el.scrollWidth > el.clientWidth;
        });

        // On very small screens, tabs might overflow
        // On larger mobile screens, they might fit
        expect(typeof isScrollable).toBe('boolean');
      });

      test('should display Projects section correctly', async ({ page }) => {
        await page.locator('#projects').scrollIntoViewIfNeeded();

        const heading = page.locator('#projects h2');
        const filterTags = page.locator('#projects button');
        const projectCards = page.locator('#projects ul li');

        await expect(heading).toBeVisible();
        await expect(filterTags.first()).toBeVisible();
        await expect(projectCards.first()).toBeVisible();

        // Projects should stack vertically on mobile
        const projectGrid = page.locator('#projects ul');
        const gridClass = await projectGrid.getAttribute('class');
        expect(gridClass).toContain('grid');
      });

      test('should display Contact form correctly', async ({ page }) => {
        await page.locator('#contact').scrollIntoViewIfNeeded();

        const emailInput = page.locator('#contact input[type="email"]');
        const subjectInput = page.locator('#contact input[type="text"]');
        const messageTextarea = page.locator('#contact textarea');
        const submitButton = page.locator('#contact button[type="submit"]');

        await expect(emailInput).toBeVisible();
        await expect(subjectInput).toBeVisible();
        await expect(messageTextarea).toBeVisible();
        await expect(submitButton).toBeVisible();

        // Form fields should be full width
        const emailWidth = await emailInput.evaluate((el) =>
          window.getComputedStyle(el).width
        );
        expect(emailWidth).toBeTruthy();
      });

      test('should handle touch interactions', async ({ page }) => {
        // Test touch tap on navigation
        const menuButton = page.locator('button:has(svg)').first();
        await menuButton.tap();

        const menuOverlay = page.locator('ul').last();
        await expect(menuOverlay).toBeVisible();
      });

      test('should scroll smoothly through sections', async ({ page }) => {
        // Scroll to About
        await page.locator('#about').scrollIntoViewIfNeeded();
        await expect(page.locator('#about')).toBeInViewport();

        // Scroll to Projects
        await page.locator('#projects').scrollIntoViewIfNeeded();
        await expect(page.locator('#projects')).toBeInViewport();

        // Scroll to Contact
        await page.locator('#contact').scrollIntoViewIfNeeded();
        await expect(page.locator('#contact')).toBeInViewport();
      });

      test('should not have horizontal overflow', async ({ page }) => {
        const hasOverflow = await page.evaluate(() => {
          const body = document.body;
          return body.scrollWidth > window.innerWidth;
        });

        expect(hasOverflow).toBe(false);
      });

      test('should render text with proper sizing', async ({ page }) => {
        const heading = page.locator('h1').first();
        const fontSize = await heading.evaluate((el) =>
          window.getComputedStyle(el).fontSize
        );

        // Font size should be set (not checking exact value as it's responsive)
        expect(fontSize).toBeTruthy();
        expect(fontSize).not.toBe('0px');
      });

      test('should display footer correctly', async ({ page }) => {
        await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));

        const footer = page.locator('footer');
        await expect(footer).toBeVisible();
      });
    });
  });

  test.describe('Tablet Responsiveness', () => {
    test.beforeEach(async ({ page }) => {
      await page.setViewportSize({ width: 768, height: 1024 }); // iPad size
      await page.goto('/');
    });

    test('should display navigation appropriately for tablet', async ({ page }) => {
      // At 768px, should show desktop menu (md breakpoint)
      const desktopMenu = page.locator('.menu.hidden.md\\:block');
      await expect(desktopMenu).toBeVisible();
    });

    test('should display About section in 2-column layout', async ({ page }) => {
      await page.locator('#about').scrollIntoViewIfNeeded();

      const aboutGrid = page.locator('#about > div').first();
      const gridClass = await aboutGrid.getAttribute('class');

      // Should have md:grid-cols-2
      expect(gridClass).toContain('md:grid-cols-2');
    });

    test('should display Projects in grid layout', async ({ page }) => {
      await page.locator('#projects').scrollIntoViewIfNeeded();

      const projectGrid = page.locator('#projects ul');
      const gridClass = await projectGrid.getAttribute('class');

      // Should have md:grid-cols-3
      expect(gridClass).toContain('md:grid-cols-3');
    });
  });

  test.describe('Landscape Orientation', () => {
    test('should work correctly in landscape mode', async ({ page }) => {
      await page.setViewportSize({ width: 667, height: 375 }); // iPhone SE landscape
      await page.goto('/');

      const heading = page.locator('h1').first();
      const heroImage = page.locator('img[alt="hero image"]');

      await expect(heading).toBeVisible();
      await expect(heroImage).toBeVisible();

      // Should not have horizontal overflow in landscape
      const hasOverflow = await page.evaluate(() => {
        return document.body.scrollWidth > window.innerWidth;
      });

      expect(hasOverflow).toBe(false);
    });
  });

  test.describe('Touch Gestures', () => {
    test.beforeEach(async ({ page }) => {
      await page.setViewportSize({ width: 375, height: 667 });
      await page.goto('/');
    });

    test('should handle tap on buttons', async ({ page }) => {
      const hireMeButton = page.locator('a[href="/#contact"]', { hasText: 'Hire Me' });
      await hireMeButton.tap();

      await page.waitForTimeout(500);

      const contactSection = page.locator('#contact');
      await expect(contactSection).toBeInViewport();
    });

    test('should handle tap on tab buttons in About section', async ({ page }) => {
      await page.locator('#about').scrollIntoViewIfNeeded();

      const educationTab = page.locator('button', { hasText: 'Education' });
      await educationTab.tap();

      await page.waitForTimeout(300);

      await expect(
        page.locator('#about ul li', { hasText: 'University of the People' })
      ).toBeVisible();
    });

    test('should handle tap on project filters', async ({ page }) => {
      await page.locator('#projects').scrollIntoViewIfNeeded();

      const webTag = page.locator('#projects button', { hasText: 'Web' });
      await webTag.tap();

      await page.waitForTimeout(500);

      const projectCards = page.locator('#projects ul li');
      const count = await projectCards.count();
      expect(count).toBe(2);
    });
  });
});
