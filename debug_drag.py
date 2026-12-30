from playwright.sync_api import sync_playwright

with sync_playwright() as p:
    browser = p.chromium.launch(headless=False)
    page = browser.new_page(viewport={'width': 1920, 'height': 1080})

    # Add console logging
    page.on('console', lambda msg: print(f'Console: {msg.text}'))

    page.goto('http://localhost:5174/', wait_until='networkidle')
    page.wait_for_timeout(2000)

    # Inject debug logging into the page
    page.evaluate('''() => {
        const container = document.querySelector('.fixed.inset-0.overflow-hidden');
        console.log('Container found:', !!container);

        container.addEventListener('mousedown', (e) => {
            console.log('MouseDown event fired', e.target.className);
        }, true);

        container.addEventListener('mousemove', (e) => {
            console.log('MouseMove event fired');
        }, true);
    }''')

    # Try to drag
    print("Attempting drag...")
    page.mouse.move(960, 540)
    page.mouse.down()
    page.mouse.move(1100, 650, steps=10)
    page.mouse.up()

    page.wait_for_timeout(3000)
    browser.close()
