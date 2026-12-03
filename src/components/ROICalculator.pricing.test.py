"""Focused rendered commercial-rule checks. Run with python3 on the preview."""
import re
import unittest
from playwright.sync_api import sync_playwright


class PricingRules(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.playwright = sync_playwright().start()
        cls.browser = cls.playwright.chromium.launch(headless=True)

    @classmethod
    def tearDownClass(cls):
        cls.browser.close()
        cls.playwright.stop()

    def setUp(self):
        self.context = self.browser.new_context(reduced_motion="reduce")
        self.context.route("**/*", lambda route: route.continue_()
                           if route.request.method == "GET" and route.request.url.startswith("http://localhost:8080/")
                           else route.abort())
        self.page = self.context.new_page()
        self.page.goto("http://localhost:8080/roi")
        self.page.locator("#roi-monthly-cost").wait_for()

    def tearDown(self):
        self.context.close()

    def calculate(self):
        self.page.get_by_role("button", name="Model This Scenario").click()
        section = self.page.get_by_role("heading", name="Your Modeled Scenario").locator("..")
        values = []
        for paragraph in section.locator("div > p").all():
            numeric = paragraph.inner_text().split(":", 1)[1]
            values.append(float(re.sub(r"[^0-9.\-]", "", numeric)))
        return values

    def test_implementation_default_is_2497(self):
        self.assertEqual(self.page.locator("#roi-onetime-cost").input_value(), "2497")

    def test_maintenance_defaults_to_zero(self):
        self.assertEqual(self.page.locator("#roi-monthly-cost").input_value(), "0")

    def test_business_assumptions_remain_blank(self):
        for field in ["current-revenue", "customers", "spend", "admin-hours", "missed-calls",
                      "recovered", "retention", "spend-increase", "time-savings"]:
            with self.subTest(field=field):
                self.assertEqual(self.page.locator(f"#roi-{field}").input_value(), "")

    def test_all_zero_cost_scenario_is_valid(self):
        self.page.locator("#roi-onetime-cost").fill("0")
        self.assertEqual(self.calculate(), [0, 0, 0, 0, 0, 0, 0])

    def test_optional_499_is_deducted_only_from_monthly_scenario(self):
        self.page.locator("#roi-customers").fill("10")
        self.page.locator("#roi-spend").fill("100")
        self.page.locator("#roi-missed-calls").fill("4")
        self.page.locator("#roi-recovered").fill("50")
        self.page.locator("#roi-monthly-cost").fill("499")
        self.assertEqual(self.calculate(), [1200, 200, 200, 0, 499, 2497, -299])

    def test_existing_scenario_formulas_and_baseline_override(self):
        for field, value in {"current-revenue": "2000", "customers": "10", "spend": "100",
                             "missed-calls": "4", "recovered": "50", "retention": "10",
                             "spend-increase": "5", "admin-hours": "20", "time-savings": "25"}.items():
            self.page.locator(f"#roi-{field}").fill(value)
        self.assertEqual(self.calculate(), [2500, 500, 200, 5, 0, 2497, 500])

    def test_public_standard_implementation_price_is_2497(self):
        self.page.goto("http://localhost:8080/leads")
        cards = self.page.get_by_role("heading", name="Initial System Implementation", exact=True).locator("..")
        self.assertEqual(re.findall(r"\$([\d,]+)", cards.inner_text()), ["2,497"])

    def test_public_optional_maintenance_price_is_499(self):
        self.page.goto("http://localhost:8080/leads")
        cards = self.page.get_by_role("heading", name="Optional System Maintenance", exact=True).locator("..")
        self.assertEqual(re.findall(r"\$([\d,]+)", cards.inner_text()), ["499"])


if __name__ == "__main__":
    unittest.main(verbosity=2)