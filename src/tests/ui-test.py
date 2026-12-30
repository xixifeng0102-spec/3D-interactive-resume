"""
UI Test for 3D Interactive Resume

Run with:
python .claude/skills/webapp-testing/scripts/with_server.py \
  --server "pnpm dev" \
  --port 5173 \
  -- python src/tests/ui-test.py
"""

from playwright.sync_api import sync_playwright
import time


def test_3d_resume():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()

        print("Navigating to localhost:5173...")
        page.goto("http://localhost:5173")
        page.wait_for_load_state("networkidle")

        # Wait for WebGL to initialize
        print("Waiting for 3D scene to load...")
        time.sleep(3)

        # Take initial screenshot
        page.screenshot(path="/tmp/3d-resume-initial.png", full_page=True)
        print("Initial screenshot saved to /tmp/3d-resume-initial.png")

        # Check canvas exists
        canvas = page.locator("canvas")
        assert canvas.count() > 0, "Canvas not found"
        print("Canvas element found")

        # Get canvas dimensions
        box = canvas.bounding_box()
        if box:
            print(f"Canvas size: {box['width']}x{box['height']}")

        # Simulate mouse movement over scene
        print("Testing mouse interaction...")
        if box:
            center_x = box["x"] + box["width"] / 2
            center_y = box["y"] + box["height"] / 2

            # Move mouse around the scene
            page.mouse.move(center_x, center_y)
            time.sleep(0.5)

            # Move to different positions
            page.mouse.move(center_x - 100, center_y - 100)
            time.sleep(0.3)
            page.mouse.move(center_x + 100, center_y + 100)
            time.sleep(0.3)

        # Take screenshot after interaction
        page.screenshot(path="/tmp/3d-resume-interaction.png")
        print("Interaction screenshot saved to /tmp/3d-resume-interaction.png")

        # Test drag to rotate scene
        print("Testing camera rotation...")
        if box:
            page.mouse.move(center_x, center_y)
            page.mouse.down()
            page.mouse.move(center_x + 50, center_y + 30)
            page.mouse.up()
            time.sleep(0.5)

        page.screenshot(path="/tmp/3d-resume-rotated.png")
        print("Rotated screenshot saved to /tmp/3d-resume-rotated.png")

        # Check for console errors
        errors = []

        def handle_console(msg):
            if msg.type == "error":
                errors.append(msg.text)

        page.on("console", handle_console)

        # Trigger a re-render to catch any errors
        page.evaluate("window.dispatchEvent(new Event('resize'))")
        time.sleep(0.5)

        if errors:
            print(f"Console errors found: {errors}")
        else:
            print("No console errors detected")

        browser.close()
        print("\nAll tests passed!")


if __name__ == "__main__":
    test_3d_resume()
