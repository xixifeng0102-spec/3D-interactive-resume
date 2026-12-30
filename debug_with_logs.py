from playwright.sync_api import sync_playwright
import time

with sync_playwright() as p:
    browser = p.chromium.launch(headless=False)
    page = browser.new_page(viewport={'width': 1920, 'height': 1080})

    # Capture console
    page.on('console', lambda msg: print(f'[CONSOLE] {msg.text}'))

    page.goto('http://localhost:5174/', wait_until='networkidle')
    page.wait_for_timeout(3000)

    # Check if offset state is working
    offset_check = page.evaluate('''() => {
        // Try to find React state
        const container = document.querySelector('.fixed.inset-0.overflow-hidden');
        console.log('Container cursor:', window.getComputedStyle(container).cursor);
        return {
            hasContainer: !!container,
            cursor: window.getComputedStyle(container).cursor
        };
    }''')
    print(f"Initial state: {offset_check}")

    # Drag
    print("\nStarting drag...")
    page.mouse.move(960, 540)
    page.mouse.down()
    time.sleep(0.5)

    for i in range(5):
        page.mouse.move(960 + i*40, 540 + i*30)
        time.sleep(0.1)
        print(f"  Move {i+1}/5...")

    page.mouse.up()
    print("Drag completed")

    time.sleep(3)
    browser.close()
