from playwright.sync_api import sync_playwright
import time

with sync_playwright() as p:
    browser = p.chromium.launch(headless=False)  # Show browser to see the drag
    page = browser.new_page(viewport={'width': 1920, 'height': 1080})

    page.goto('http://localhost:5174/', wait_until='networkidle')
    page.wait_for_timeout(2000)

    print("Taking initial screenshot...")
    page.screenshot(path='/tmp/before_drag.png')

    # Get initial position of first card
    initial_pos = page.evaluate('''() => {
        const grid = document.querySelector('.absolute.inset-0.z-20');
        if (!grid || !grid.children[0]) return null;
        const firstCard = grid.children[0];
        const rect = firstCard.getBoundingClientRect();
        return { x: rect.x, y: rect.y };
    }''')
    print(f"Initial card position: {initial_pos}")

    # Check cursor style
    cursor = page.evaluate('''() => {
        const container = document.querySelector('.fixed.inset-0.overflow-hidden');
        return window.getComputedStyle(container).cursor;
    }''')
    print(f"Cursor style: {cursor}")

    # Simulate drag from center to bottom-right (diagonal 360-degree movement)
    print("\nSimulating diagonal drag (360-degree movement)...")
    page.mouse.move(960, 540)  # Center of screen
    page.mouse.down()

    # Smooth diagonal drag
    for i in range(10):
        x = 960 + (i * 20)  # Move right
        y = 540 + (i * 15)  # Move down
        page.mouse.move(x, y)
        time.sleep(0.05)

    page.mouse.up()
    page.wait_for_timeout(500)

    # Get new position
    new_pos = page.evaluate('''() => {
        const grid = document.querySelector('.absolute.inset-0.z-20');
        if (!grid || !grid.children[0]) return null;
        const firstCard = grid.children[0];
        const rect = firstCard.getBoundingClientRect();
        return { x: rect.x, y: rect.y };
    }''')
    print(f"New card position after drag: {new_pos}")

    if initial_pos and new_pos:
        dx = new_pos['x'] - initial_pos['x']
        dy = new_pos['y'] - initial_pos['y']
        print(f"Delta: dx={dx:.1f}px, dy={dy:.1f}px")

        if dx > 150 and dy > 100:
            print("✅ Smooth 360-degree diagonal pan working!")
        else:
            print("❌ Pan may not be working correctly")

    print("\nTaking final screenshot...")
    page.screenshot(path='/tmp/after_drag.png')

    time.sleep(2)  # Keep browser open to see result
    browser.close()

    print("\nScreenshots saved:")
    print("  - /tmp/before_drag.png")
    print("  - /tmp/after_drag.png")
