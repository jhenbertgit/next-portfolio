# End-to-End (E2E) Testing Documentation

This directory contains comprehensive end-to-end tests for the Next.js portfolio website using Playwright.

## Test Suite Overview

### Test Files

1. **navigation.spec.ts** - Navigation and routing tests
   - Logo navigation
   - Desktop/mobile menu functionality
   - Section scrolling
   - Backdrop blur effects on scroll

2. **hero-section.spec.ts** - Hero section tests
   - Typing animation verification
   - CTA buttons (Hire Me, Download Resume)
   - Hero image display
   - Responsive behavior
   - Framer Motion animations

3. **about-section.spec.ts** - About section tests
   - Tab switching (Skills, Education, Certifications)
   - Content display per tab
   - Image with gradient border
   - Active tab highlighting
   - Mobile scrollable tabs

4. **projects-section.spec.ts** - Projects section tests
   - Project card display
   - Filter tags (All, Web, Desktop)
   - Project filtering functionality
   - GitHub and preview links
   - Grid layout
   - Animation on scroll

5. **contact-form.spec.ts** - Contact form tests
   - Form field validation
   - Email format validation
   - Form submission (success/error states)
   - Loading state during submission
   - Toast notifications
   - Form reset after successful submission
   - Social media links

6. **mobile-responsive.spec.ts** - Mobile responsiveness tests
   - Multiple mobile viewports (iPhone SE, iPhone 12 Pro, Pixel 5, Samsung Galaxy S20)
   - Tablet responsiveness (iPad)
   - Landscape orientation
   - Touch gestures
   - No horizontal overflow
   - Responsive layouts

7. **accessibility.spec.ts** - Accessibility tests
   - Semantic HTML structure
   - Heading hierarchy
   - Alt text for images
   - Form label associations
   - Keyboard navigation
   - Focus indicators
   - Color contrast
   - ARIA attributes
   - Screen reader support

## Running Tests

### Prerequisites

```bash
# Install dependencies
pnpm install

# Install Playwright browsers (first time only)
pnpm exec playwright install
```

### Test Commands

```bash
# Run all e2e tests (headless)
pnpm test:e2e

# Run tests with UI mode (recommended for development)
pnpm test:e2e:ui

# Run tests in headed mode (see browser)
pnpm test:e2e:headed

# Debug tests
pnpm test:e2e:debug

# View test report
pnpm test:e2e:report
```

### Running Specific Tests

```bash
# Run specific test file
pnpm test:e2e navigation.spec.ts

# Run tests matching a pattern
pnpm test:e2e --grep "mobile"

# Run tests in specific browser
pnpm test:e2e --project=chromium
pnpm test:e2e --project=firefox
pnpm test:e2e --project=webkit
```

## Test Configuration

The Playwright configuration is defined in `playwright.config.ts` at the root level:

- **Base URL**: http://localhost:3000
- **Browsers**: Chromium, Firefox, WebKit
- **Mobile Devices**: Pixel 5, iPhone 12
- **Retries**: 2 on CI, 0 locally
- **Reporters**: HTML report
- **Screenshots**: On failure only
- **Traces**: On first retry

## Project Structure

```
e2e/
├── README.md                    # This file
├── navigation.spec.ts           # Navigation tests
├── hero-section.spec.ts        # Hero section tests
├── about-section.spec.ts       # About section tests
├── projects-section.spec.ts    # Projects section tests
├── contact-form.spec.ts        # Contact form tests
├── mobile-responsive.spec.ts   # Mobile responsiveness tests
└── accessibility.spec.ts       # Accessibility tests
```

## Test Coverage

### User Flows Tested

1. **Landing & Navigation**
   - Initial page load
   - Navigation between sections
   - Mobile menu interaction
   - Logo click navigation

2. **Hero Section Interaction**
   - Viewing animated typing text
   - Clicking "Hire Me" button → navigates to Contact
   - Downloading resume

3. **About Section Exploration**
   - Viewing default Skills tab
   - Switching to Education tab
   - Switching to Certifications tab
   - Mobile tab scrolling

4. **Projects Browsing**
   - Viewing all projects
   - Filtering by Web projects
   - Filtering by Desktop projects
   - Clicking GitHub links
   - Clicking preview links

5. **Contact Form Submission**
   - Filling out form fields
   - Form validation (email format)
   - Successful submission with toast
   - Error handling with toast
   - Social media link clicks

6. **Mobile Experience**
   - Mobile menu toggle
   - Touch interactions
   - Responsive layouts
   - No horizontal overflow
   - Landscape orientation

7. **Accessibility**
   - Keyboard navigation
   - Screen reader support
   - Focus management
   - Semantic HTML

### Viewports Tested

- **Desktop**: 1280x720 (default Chromium)
- **Tablet**: 768x1024 (iPad)
- **Mobile**:
  - iPhone SE (375x667)
  - iPhone 12 Pro (390x844)
  - Pixel 5 (393x851)
  - Samsung Galaxy S20 (360x800)
- **Landscape**: 667x375

## Best Practices Followed

1. **Test Isolation**: Each test is independent and doesn't rely on other tests
2. **Page Object Pattern**: Could be added for larger test suites
3. **Wait Strategies**: Uses Playwright's auto-waiting, with explicit waits only when needed
4. **Selectors**: Uses semantic selectors (role, text, id) over CSS selectors
5. **Assertions**: Uses Playwright's built-in assertions with auto-retry
6. **Cleanup**: Tests clean up after themselves (form resets, API mocks)
7. **Mobile Testing**: Comprehensive mobile and touch gesture testing
8. **Accessibility**: WCAG 2.1 compliance testing

## Continuous Integration

Tests can be run in CI/CD pipelines. The configuration includes:

- Retry logic for flaky tests
- Screenshot and trace collection on failures
- HTML report generation
- Support for running in headless CI environments

### Example GitHub Actions

```yaml
name: E2E Tests
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: pnpm/action-setup@v2
      - uses: actions/setup-node@v3
      - run: pnpm install
      - run: pnpm exec playwright install --with-deps
      - run: pnpm test:e2e
      - uses: actions/upload-artifact@v3
        if: failure()
        with:
          name: playwright-report
          path: playwright-report/
```

## Debugging Tips

1. **UI Mode** (`pnpm test:e2e:ui`): Best for development and debugging
2. **Debug Mode** (`pnpm test:e2e:debug`): Step through tests with Playwright Inspector
3. **Headed Mode** (`pnpm test:e2e:headed`): Watch tests run in real browser
4. **Screenshots**: Check `test-results/` folder for failure screenshots
5. **Traces**: Use `pnpm test:e2e:report` to view detailed traces

## Adding New Tests

1. Create a new `.spec.ts` file in the `e2e/` directory
2. Follow the existing test structure:
   ```typescript
   import { test, expect } from '@playwright/test';

   test.describe('Feature Name', () => {
     test.beforeEach(async ({ page }) => {
       await page.goto('/');
     });

     test('should do something', async ({ page }) => {
       // Test implementation
     });
   });
   ```
3. Run the new test: `pnpm test:e2e your-test.spec.ts`

## Troubleshooting

### Common Issues

1. **Port already in use**: Make sure no other dev server is running on port 3000
2. **Browser not found**: Run `pnpm exec playwright install`
3. **Tests timing out**: Increase timeout in `playwright.config.ts`
4. **Flaky tests**: Add appropriate wait conditions or increase retry count

## Resources

- [Playwright Documentation](https://playwright.dev)
- [Playwright Best Practices](https://playwright.dev/docs/best-practices)
- [Playwright API Reference](https://playwright.dev/docs/api/class-playwright)
