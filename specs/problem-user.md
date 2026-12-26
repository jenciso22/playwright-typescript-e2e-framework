# SauceDemo problem_user Test Plan

## Application Overview

`problem_user` (password `secret_sauce`) is a SauceDemo (https://www.saucedemo.com) account that is broken on purpose. Expected results describe how a working store behaves, using `standard_user` as the reference. Every "Observed with problem_user" note was verified in Chromium on 2026-12-26. **Scenarios marked with an observed bug are expected to fail against this account.** Scenarios without such a note passed.

Starting state for every scenario: a fresh browser context (empty cart), logged out on the login page (seed `tests/seed.spec.ts`). Scenarios are independent. Unless stated otherwise, step 1 is to log in as `problem_user`.

Product ids and data-test slugs: 4 = `sauce-labs-backpack` ($29.99), 0 = `sauce-labs-bike-light` ($9.99), 1 = `sauce-labs-bolt-t-shirt` ($15.99), 5 = `sauce-labs-fleece-jacket` ($49.99), 2 = `sauce-labs-onesie` ($7.99), 3 = `test.allthethings()-t-shirt-(red)` ($15.99).

Checkout note: `problem_user` cannot get past checkout step one through the UI, so the step two and finish scenarios open `/checkout-step-two.html` directly.

Behaviour also seen with `standard_user`, so not counted as `problem_user` bugs: checkout can be started with an empty cart; whitespace-only values pass step one validation; "Reset App State" clears the cart badge but leaves "Remove" button labels on the inventory page until it is reloaded.

## Test Scenarios

### 1. Login

**Seed:** `tests/seed.spec.ts`

#### 1.1. problem_user can log in with valid credentials

**File:** `tests/login.spec.ts`

**Steps:**
  1. Enter `problem_user` in [data-test="username"] and `secret_sauce` in [data-test="password"], then click [data-test="login-button"].
    - expect: URL is /inventory.html and six [data-test="inventory-item"] cards are listed.

#### 1.2. Logging in as problem_user with a wrong password shows an error

**File:** `tests/login.spec.ts`

**Steps:**
  1. Enter `problem_user` and the password `wrong`, then click [data-test="login-button"].
    - expect: The user stays on the login page.
    - expect: [data-test="error"] reads "Epic sadface: Username and password do not match any user in this service".

#### 1.3. Logging in as problem_user without a password shows an error

**File:** `tests/login.spec.ts`

**Steps:**
  1. Enter `problem_user`, leave the password empty and click [data-test="login-button"].
    - expect: [data-test="error"] reads "Epic sadface: Password is required".

#### 1.4. Logging out ends the session and protects the inventory page

**File:** `tests/login.spec.ts`

**Steps:**
  1. Log in, open the menu ("Open Menu" button) and click [data-test="logout-sidebar-link"].
    - expect: The login page is shown.
  2. Navigate directly to /inventory.html.
    - expect: The login page is shown with the error "Epic sadface: You can only access '/inventory.html' when you are logged in."

### 2. Inventory

**Seed:** `tests/seed.spec.ts`

#### 2.1. Each product shows its own image

**File:** `tests/inventory.spec.ts`

**Steps:**
  1. Log in and read the `src` of each product image ([data-test="inventory-item-<slug>-img"]).
    - expect: Six different image sources are shown, each matching its product (sauce-backpack, bike-light, bolt-shirt, sauce-pullover, red-onesie, red-tatt).
    - expect: Observed with problem_user (BUG): all six images use the same placeholder, /assets/sl-404-*.jpg. The alt texts are still the correct product names.

#### 2.2. Sorting by name Z to A reverses the product order

**File:** `tests/inventory.spec.ts`

**Steps:**
  1. Log in and select value `za` in [data-test="product-sort-container"].
    - expect: Order: Test.allTheThings() T-Shirt (Red), Onesie, Fleece Jacket, Bolt T-Shirt, Bike Light, Backpack.
    - expect: [data-test="active-option"] reads "Name (Z to A)".
    - expect: Observed with problem_user (BUG): the order does not change and the dropdown stays on "Name (A to Z)". No alert or visible error.

#### 2.3. Sorting by price low to high orders products by ascending price

**File:** `tests/inventory.spec.ts`

**Steps:**
  1. Log in and select value `lohi` in [data-test="product-sort-container"].
    - expect: [data-test="inventory-item-price"] values are $7.99, $9.99, $15.99, $15.99, $29.99, $49.99.
    - expect: [data-test="active-option"] reads "Price (low to high)".
    - expect: Observed with problem_user (BUG): the order stays A to Z ($29.99, $9.99, $15.99, $49.99, $7.99, $15.99) and the dropdown stays on "Name (A to Z)".

#### 2.4. Sorting by price high to low orders products by descending price

**File:** `tests/inventory.spec.ts`

**Steps:**
  1. Log in and select value `hilo` in [data-test="product-sort-container"].
    - expect: Prices are $49.99, $29.99, $15.99, $15.99, $9.99, $7.99.
    - expect: [data-test="active-option"] reads "Price (high to low)".
    - expect: Observed with problem_user (BUG): the order stays A to Z and the dropdown stays on "Name (A to Z)".

#### 2.5. Sorting by name A to Z restores alphabetical order

**File:** `tests/inventory.spec.ts`

**Steps:**
  1. Log in, select `za` in [data-test="product-sort-container"], then select `az`.
    - expect: Order: Backpack, Bike Light, Bolt T-Shirt, Fleece Jacket, Onesie, Test.allTheThings() T-Shirt (Red).
    - expect: Note: this end state passes for problem_user only because the list never leaves its default order. Assert the `za` order first if the test must prove that sorting works.

#### 2.6. The Backpack can be added to and removed from the cart on the inventory page

**File:** `tests/inventory.spec.ts`

**Steps:**
  1. Log in and click [data-test="add-to-cart-sauce-labs-backpack"].
    - expect: [data-test="shopping-cart-badge"] shows 1 and the button becomes [data-test="remove-sauce-labs-backpack"].
  2. Click [data-test="remove-sauce-labs-backpack"].
    - expect: The badge disappears and the button returns to "Add to cart".
    - expect: Observed with problem_user (BUG): Remove does nothing, also after a page reload. The badge stays and the button still reads "Remove".

#### 2.7. The Bike Light can be added to and removed from the cart on the inventory page

**File:** `tests/inventory.spec.ts`

**Steps:**
  1. Log in and click [data-test="add-to-cart-sauce-labs-bike-light"].
    - expect: The badge shows 1 and the button becomes [data-test="remove-sauce-labs-bike-light"].
  2. Click [data-test="remove-sauce-labs-bike-light"].
    - expect: The badge disappears and the button returns to "Add to cart".
    - expect: Observed with problem_user (BUG): Remove does nothing.

#### 2.8. The Bolt T-Shirt can be added to and removed from the cart on the inventory page

**File:** `tests/inventory.spec.ts`

**Steps:**
  1. Log in and click [data-test="add-to-cart-sauce-labs-bolt-t-shirt"].
    - expect: The badge shows 1 and the button becomes [data-test="remove-sauce-labs-bolt-t-shirt"].
    - expect: Observed with problem_user (BUG): nothing happens. No badge, and the button still reads "Add to cart".
  2. Click [data-test="remove-sauce-labs-bolt-t-shirt"].
    - expect: The badge disappears and the button returns to "Add to cart". With problem_user this step cannot be reached.

#### 2.9. The Fleece Jacket can be added to and removed from the cart on the inventory page

**File:** `tests/inventory.spec.ts`

**Steps:**
  1. Log in and click [data-test="add-to-cart-sauce-labs-fleece-jacket"].
    - expect: The badge shows 1 and the button becomes [data-test="remove-sauce-labs-fleece-jacket"].
    - expect: Observed with problem_user (BUG): nothing happens.
  2. Click [data-test="remove-sauce-labs-fleece-jacket"].
    - expect: The badge disappears and the button returns to "Add to cart". With problem_user this step cannot be reached.

#### 2.10. The Onesie can be added to and removed from the cart on the inventory page

**File:** `tests/inventory.spec.ts`

**Steps:**
  1. Log in and click [data-test="add-to-cart-sauce-labs-onesie"].
    - expect: The badge shows 1 and the button becomes [data-test="remove-sauce-labs-onesie"].
  2. Click [data-test="remove-sauce-labs-onesie"].
    - expect: The badge disappears and the button returns to "Add to cart".
    - expect: Observed with problem_user (BUG): Remove does nothing.

#### 2.11. The red T-Shirt can be added to and removed from the cart on the inventory page

**File:** `tests/inventory.spec.ts`

**Steps:**
  1. Log in and click [data-test="add-to-cart-test.allthethings()-t-shirt-(red)"].
    - expect: The badge shows 1 and the button becomes [data-test="remove-test.allthethings()-t-shirt-(red)"].
    - expect: Observed with problem_user (BUG): nothing happens.
  2. Click [data-test="remove-test.allthethings()-t-shirt-(red)"].
    - expect: The badge disappears and the button returns to "Add to cart". With problem_user this step cannot be reached.

#### 2.12. The About menu link opens the Sauce Labs website

**File:** `tests/inventory.spec.ts`

**Steps:**
  1. Log in, open the menu and click [data-test="about-sidebar-link"].
    - expect: https://saucelabs.com/ loads.
    - expect: Observed with problem_user (BUG): the link points to https://saucelabs.com/error/404 and shows "Page not found" (HTTP 404).

### 3. Product Details

**Seed:** `tests/seed.spec.ts`

#### 3.1. Opening the Backpack shows the Backpack and lets the user add and remove it

**File:** `tests/product-details.spec.ts`

**Steps:**
  1. Log in and click [data-test="item-4-title-link"]. Repeat from the inventory using [data-test="item-4-img-link"].
    - expect: URL is /inventory-item.html?id=4 and the name, description, $29.99 price and image are the Backpack's.
    - expect: Observed with problem_user (BUG): both links open id=5, the Fleece Jacket ($49.99).
  2. Click [data-test="add-to-cart"], then [data-test="remove"].
    - expect: The badge goes to 1 and then disappears.
    - expect: Observed with problem_user (BUG): "Add to cart" on the displayed Fleece Jacket page does nothing.
  3. Click [data-test="back-to-products"].
    - expect: The inventory page is shown.

#### 3.2. Opening the Bike Light shows the Bike Light and lets the user add and remove it

**File:** `tests/product-details.spec.ts`

**Steps:**
  1. Log in and click [data-test="item-0-title-link"]. Repeat from the inventory using [data-test="item-0-img-link"].
    - expect: URL is ?id=0 with the Bike Light details and $9.99.
    - expect: Observed with problem_user (BUG): both links open id=1, the Bolt T-Shirt ($15.99).
  2. Click [data-test="add-to-cart"], then [data-test="remove"].
    - expect: The badge goes to 1 and then disappears.
    - expect: Observed with problem_user (BUG): "Add to cart" on the displayed Bolt T-Shirt page does nothing.
  3. Click [data-test="back-to-products"].
    - expect: The inventory page is shown.

#### 3.3. Opening the Bolt T-Shirt shows the Bolt T-Shirt and lets the user add and remove it

**File:** `tests/product-details.spec.ts`

**Steps:**
  1. Log in and click [data-test="item-1-title-link"]. Repeat from the inventory using [data-test="item-1-img-link"].
    - expect: URL is ?id=1 with the Bolt T-Shirt details and $15.99.
    - expect: Observed with problem_user (BUG): both links open id=2, the Onesie ($7.99).
  2. Click [data-test="add-to-cart"], then [data-test="remove"].
    - expect: The badge goes to 1 and then disappears.
    - expect: Observed with problem_user (BUG): Add puts the Onesie in the cart, and Remove does nothing.
  3. Click [data-test="back-to-products"].
    - expect: The inventory page is shown.

#### 3.4. Opening the Fleece Jacket shows the Fleece Jacket and lets the user add and remove it

**File:** `tests/product-details.spec.ts`

**Steps:**
  1. Log in and click [data-test="item-5-title-link"]. Repeat from the inventory using [data-test="item-5-img-link"].
    - expect: URL is ?id=5 with the Fleece Jacket details and $49.99.
    - expect: Observed with problem_user (BUG): both links open id=6, an "ITEM NOT FOUND" page with price "$√-1" and a placeholder image.
  2. Click [data-test="add-to-cart"], then [data-test="remove"].
    - expect: The badge goes to 1 and then disappears.
    - expect: Observed with problem_user (BUG): Add stores the non-existent id 6 in the cart (badge shows 1), and Remove does nothing.
  3. Click [data-test="back-to-products"].
    - expect: The inventory page is shown.

#### 3.5. Opening the Onesie shows the Onesie and lets the user add and remove it

**File:** `tests/product-details.spec.ts`

**Steps:**
  1. Log in and click [data-test="item-2-title-link"]. Repeat from the inventory using [data-test="item-2-img-link"].
    - expect: URL is ?id=2 with the Onesie details and $7.99.
    - expect: Observed with problem_user (BUG): both links open id=3, the red T-Shirt ($15.99).
  2. Click [data-test="add-to-cart"], then [data-test="remove"].
    - expect: The badge goes to 1 and then disappears.
    - expect: Observed with problem_user (BUG): "Add to cart" on the displayed red T-Shirt page does nothing.
  3. Click [data-test="back-to-products"].
    - expect: The inventory page is shown.

#### 3.6. Opening the red T-Shirt shows the red T-Shirt and lets the user add and remove it

**File:** `tests/product-details.spec.ts`

**Steps:**
  1. Log in and click [data-test="item-3-title-link"]. Repeat from the inventory using [data-test="item-3-img-link"].
    - expect: URL is ?id=3 with the red T-Shirt details and $15.99.
    - expect: Observed with problem_user (BUG): both links open id=4, the Backpack ($29.99).
  2. Click [data-test="add-to-cart"], then [data-test="remove"].
    - expect: The badge goes to 1 and then disappears.
    - expect: Observed with problem_user (BUG): Add puts the Backpack in the cart, and Remove does nothing.
  3. Click [data-test="back-to-products"].
    - expect: The inventory page is shown.

### 4. Cart

**Seed:** `tests/seed.spec.ts`

#### 4.1. The cart lists the added products and keeps them after a reload

**File:** `tests/cart.spec.ts`

**Steps:**
  1. Log in, add Backpack, Bike Light and Onesie from the inventory, and click [data-test="shopping-cart-link"].
    - expect: Three rows are listed with [data-test="item-quantity"] 1, correct [data-test="inventory-item-name"] and [data-test="inventory-item-price"], and badge 3.
  2. Reload the page.
    - expect: The same three rows and badge 3 remain.

#### 4.2. A product can be removed from the cart page

**File:** `tests/cart.spec.ts`

**Steps:**
  1. Log in, add Backpack, Bike Light and Onesie, open the cart and click [data-test="remove-sauce-labs-backpack"].
    - expect: The Backpack row disappears, the other two remain and the badge shows 2. This works for problem_user, unlike Remove on the inventory page.

#### 4.3. Continue Shopping returns to the inventory with the cart intact

**File:** `tests/cart.spec.ts`

**Steps:**
  1. Log in, add the Bike Light and Onesie, open the cart and click [data-test="continue-shopping"].
    - expect: URL is /inventory.html, the badge shows 2, and both products show a "Remove" button.

#### 4.4. Clicking a product name in the cart opens that product

**File:** `tests/cart.spec.ts`

**Steps:**
  1. Log in, add the Backpack, open the cart and click [data-test="item-4-title-link"].
    - expect: The Backpack detail page opens (?id=4).
    - expect: Observed with problem_user (BUG): the Fleece Jacket page (?id=5) opens.

#### 4.5. Every item counted on the cart badge is listed in the cart

**File:** `tests/cart.spec.ts`

**Steps:**
  1. Log in, click [data-test="item-5-title-link"] (Fleece Jacket) and click [data-test="add-to-cart"].
    - expect: The Fleece Jacket page is shown and the badge shows 1.
  2. Click [data-test="shopping-cart-link"].
    - expect: One Fleece Jacket row is listed.
    - expect: Observed with problem_user (BUG): the badge shows 1 but the cart has no rows (phantom item id 6 added from the "ITEM NOT FOUND" page), so it cannot be removed from the cart page.

### 5. Checkout

**Seed:** `tests/seed.spec.ts`

#### 5.1. Step one keeps each value in its own field and continues to the overview

**File:** `tests/checkout.spec.ts`

**Steps:**
  1. Log in, add the Backpack, open the cart and click [data-test="checkout"].
    - expect: /checkout-step-one.html is shown.
  2. Fill [data-test="firstName"] with `John`, then [data-test="lastName"] with `Doe`, then [data-test="postalCode"] with `12345`.
    - expect: The fields hold John, Doe and 12345.
    - expect: Observed with problem_user (BUG): filling Last Name overwrites First Name. The fields hold "Doe", empty and "12345".
  3. Click [data-test="continue"].
    - expect: /checkout-step-two.html is shown.
    - expect: Observed with problem_user (BUG): the page stays on step one with "Error: Last Name is required".

#### 5.2. Typing a last name key by key does not change the first name

**File:** `tests/checkout.spec.ts`

**Steps:**
  1. Log in, add a product and go to checkout step one. Type `John` into [data-test="firstName"], then type `Doe` key by key into [data-test="lastName"].
    - expect: First Name is John and Last Name is Doe.
    - expect: Observed with problem_user (BUG): each keystroke replaces First Name, which ends as "e". Last Name stays empty. Entering Last Name before First Name does not help.

#### 5.3. Submitting step one with all fields empty asks for the first name

**File:** `tests/checkout.spec.ts`

**Steps:**
  1. Log in, add a product, go to checkout step one and click [data-test="continue"].
    - expect: [data-test="error"] reads "Error: First Name is required".
  2. Click the error close button [data-test="error-button"].
    - expect: The error message disappears.

#### 5.4. Submitting step one without a last name asks for the last name

**File:** `tests/checkout.spec.ts`

**Steps:**
  1. On checkout step one with a product in the cart, fill First Name and Postal Code only and click [data-test="continue"].
    - expect: [data-test="error"] reads "Error: Last Name is required".

#### 5.5. Submitting step one without a postal code asks for the postal code

**File:** `tests/checkout.spec.ts`

**Steps:**
  1. On checkout step one with a product in the cart, fill First Name `John` and Last Name `Doe` and click [data-test="continue"].
    - expect: [data-test="error"] reads "Error: Postal Code is required".
    - expect: Observed with problem_user (BUG): the error is "Error: Last Name is required" because Last Name stays empty.

#### 5.6. Cancel on step one returns to the cart

**File:** `tests/checkout.spec.ts`

**Steps:**
  1. On checkout step one with a product in the cart, click [data-test="cancel"].
    - expect: /cart.html is shown.

#### 5.7. The overview shows the correct items and totals

**File:** `tests/checkout.spec.ts`

**Steps:**
  1. Log in, add the Backpack and Bike Light, then navigate to /checkout-step-two.html.
    - expect: Both items are listed, [data-test="payment-info-value"] is "SauceCard #31337" and [data-test="shipping-info-value"] is "Free Pony Express Delivery!".
  2. Read [data-test="subtotal-label"], [data-test="tax-label"] and [data-test="total-label"].
    - expect: Item total: $39.98, Tax: $3.20, Total: $43.18.
    - expect: Observed with problem_user (BUG): totals are doubled: Item total $79.96, Tax $6.40, Total $86.36. Also doubled with one item ($59.98 for the $29.99 Backpack) and with three ("$95.93999999999998" for $47.97, unrounded).

#### 5.8. Cancel on the overview returns to the inventory

**File:** `tests/checkout.spec.ts`

**Steps:**
  1. Log in, add a product, navigate to /checkout-step-two.html and click [data-test="cancel"].
    - expect: /inventory.html is shown.

#### 5.9. Finishing an order confirms it and empties the cart

**File:** `tests/checkout.spec.ts`

**Steps:**
  1. Log in, add the Backpack and Bike Light, navigate to /checkout-step-two.html and click [data-test="finish"].
    - expect: /checkout-complete.html shows [data-test="complete-header"] "Thank you for your order!" and there is no cart badge.
    - expect: Observed with problem_user (BUG): the confirmation appears but the badge still shows 2.
  2. Click [data-test="back-to-products"].
    - expect: The inventory is shown with an empty cart and all buttons read "Add to cart".
    - expect: Observed with problem_user (BUG): both items are still in the cart, also after a reload.

#### 5.10. A customer can complete a purchase from inventory to confirmation

**File:** `tests/e2e.spec.ts`

**Steps:**
  1. Log in, add the Backpack, open the cart and click [data-test="checkout"].
    - expect: Checkout step one is shown.
  2. Fill John, Doe, 12345 and click [data-test="continue"].
    - expect: The overview shows the Backpack with Item total $29.99.
    - expect: Observed with problem_user (BUG): blocked on step one with "Error: Last Name is required". The purchase cannot be completed through the UI.
  3. Click [data-test="finish"].
    - expect: The order confirmation is shown and the cart is empty.
