# Mini Mart POS System — Full Blueprint

_Exported from Prodweave • 13:27:43 18/12/2026_

> A comprehensive Point-of-Sale system for convenience stores with inventory, sales, loyalty programs, staff management and supplier integrations.

## Table of Contents
1. [Object-First Component Analysis](#object-first-component-analysis)
2. [Database Schema (ERD)](#database-schema-erd)
3. [User Flows](#user-flows)

## Object-First Component Analysis

A comprehensive Point-of-Sale system for convenience stores with inventory, sales, loyalty programs, staff management and supplier integrations.

### POS
Terminal `[core]`
_Primary sales interface for cashiers — scan, price and checkout_

- `[R]` Scan barcode / enter product code
- `[R]` View product name, price and stock
- `[C]` Add item to current transaction
- `[D]` Remove or void line item
- `[U]` Apply manual discount
- `[U]` Apply coupon or promo code
- `[C]` Process cash payment
- `[C]` Process card payment
- `[C]` Process QR / e-wallet payment
- `[C]` Print / email receipt
- `[C]` Open cash drawer
- `[C]` Register split payment
- `[U]` Suspend and resume transaction

### Product
Catalog `[core]`
_Master list of all products sold in the store_

- `[C]` Add new product with barcode
- `[U]` Update product info, price, and tax
- `[D]` Deactivate discontinued product
- `[R]` Search and filter product list
- `[C]` Organize products by category
- `[C]` Bulk import products from CSV/Excel
- `[R]` Export product list
- `[U]` Set minimum stock alert threshold

### Inventory
Management `[core]`
_Track stock levels, movements and reorder automation_

- `[R]` View current stock quantity per product
- `[U]` Adjust stock (damage write-off)
- `[C]` Record stock received from supplier
- `[U]` Conduct stock-take / physical count
- `[R]` View low-stock alerts
- `[C]` Auto-generate purchase order at reorder point
- `[R]` Track stock movement log
- `[R]` FIFO / FEFO expiry management

### Sales
Reporting `[analytics]`
_Daily, weekly and monthly revenue analytics_

- `[R]` View daily sales summary
- `[R]` View revenue by product category
- `[R]` Revenue comparison by period
- `[R]` View top-selling products
- `[R]` View slow-moving products
- `[R]` Gross profit / margin report per product
- `[R]` Hourly sales heatmap
- `[R]` Export reports to Excel/PDF

### Customer
Management `[customer]`
_Register and manage member customer profiles_

- `[C]` Register new customer (name, phone)
- `[R]` Look up customer by phone or card
- `[R]` View purchase history of customer
- `[U]` Update customer profile
- `[R]` View redemption history
- `[U]` Merge duplicate customer records
- `[R]` Export customer list

### Loyalty &
Rewards `[customer]`
_Points earn and redeem system for returning customers_

- `[C]` Auto-credit loyalty points on purchase
- `[U]` Redeem points for discount
- `[R]` View points balance on receipt
- `[U]` Configure point-earn rules
- `[U]` Points expiry management
- `[C]` Bonus points campaign setup
- `[C]` Tier upgrade notification (Silver/Gold)

### Promotions
& Discounts `[customer]`
_Create and manage promotional pricing rules and coupons_

- `[C]` Create buy-X-get-Y promotion
- `[C]` Create percentage discount rule
- `[C]` Create fixed-amount-off rule
- `[U]` Set promotion start/end dates
- `[U]` Apply promotion to product or category
- `[C]` Generate one-time coupon codes
- `[R]` View promotion redemption history
- `[C]` Flash sale auto-activation

### Purchase
Orders `[supply]`
_Create and track orders sent to suppliers_

- `[C]` Create new purchase order (PO)
- `[C]` Add line items with quantity and price
- `[C]` Send PO by email / WhatsApp
- `[U]` Mark PO as received (partial / full)
- `[R]` View PO history and status
- `[U]` Reconcile delivery with PO
- `[C]` Auto-generate PO from reorder alerts

### Supplier
Directory `[supply]`
_Database of suppliers with contacts and product links_

- `[C]` Add supplier with contact info
- `[U]` Link supplier to products they supply
- `[R]` View order history per supplier
- `[C]` Rate supplier delivery performance
- `[U]` Update supplier pricing agreements

### Cash
Register `[finance]`
_Cash drawer management and shift reconciliation_

- `[C]` Open shift with starting float
- `[C]` Record cash-in / cash-out transactions
- `[U]` Close shift and count drawer
- `[R]` View cash variance (expected vs actual)
- `[C]` Safe drop record
- `[R]` Print shift summary report

### Staff
Management `[admin]`
_Employee accounts, roles and shift assignment_

- `[C]` Create staff account with role
- `[U]` Assign role (cashier / supervisor / admin)
- `[U]` Reset staff PIN / password
- `[R]` View staff login/activity log
- `[U]` Deactivate departed employee
- `[R]` Performance report per cashier

### Shift
Scheduling `[admin]`
_Assign and track employee shifts_

- `[C]` Create shift schedule
- `[U]` Assign staff to shift
- `[U]` Request shift swap
- `[C]` Record attendance (clock-in/out)
- `[R]` View monthly attendance summary

### Tax &
Invoicing `[finance]`
_VAT settings, tax receipts and tax reporting_

- `[U]` Configure tax rates by product category
- `[C]` Print VAT receipt for businesses
- `[R]` Monthly VAT summary report
- `[C]` E-invoice generation

### Expiry
Tracking `[compliance]`
_Track perishable goods and prevent selling expired items_

- `[C]` Set expiry date when receiving stock
- `[R]` Alert on items expiring within 7 days
- `[U]` Mark expired items and write off stock
- `[R]` Expiry report for traceability

### Price
Management `[core]`
_Update prices, schedule price changes and manage shelf labels_

- `[U]` Bulk price change by category or supplier
- `[C]` Schedule price change for future date
- `[C]` Print updated shelf price labels
- `[R]` Price change audit trail
- `[R]` Competitor price comparison integration

### Returns &
Refunds `[core]`
_Handle customer returns, refunds and exchange transactions_

- `[C]` Initiate return by original receipt
- `[U]` Inspect and approve return
- `[C]` Issue cash or store-credit refund
- `[U]` Return item to stock or mark damaged
- `[R]` View returns summary report

### Barcode
Printing `[operations]`
_Generate and print product barcodes and price tags_

- `[C]` Generate barcode for new product
- `[C]` Print barcode label sheet
- `[C]` Batch print labels for received goods
- `[U]` Custom label layout configuration

### Multi-store
Sync `[enterprise]`
_Synchronize data across multiple branch locations_

- `[C]` Push product catalog to all branches
- `[R]` Consolidated multi-branch sales report
- `[C]` Inter-branch stock transfer
- `[U]` Centralized promotion management

### Dashboard
& KPIs `[analytics]`
_Real-time overview of store performance for managers_

- `[R]` View live sales counter for today
- `[R]` Gross profit gauge vs target
- `[R]` Low stock items count
- `[R]` Transactions per hour chart
- `[R]` Top 10 products by revenue today
- `[U]` Custom KPI goal configuration

### Notification
& Alerts `[system]`
_Push notifications and system alerts to staff devices_

- `[C]` Low-stock push notification to manager
- `[C]` Expiry alert (7 days)
- `[C]` Shift reminder notification
- `[C]` Daily sales report delivery by email

### Payment
Gateway `[finance]`
_Integration with payment processors (card, QR, e-wallet)_

- `[C]` Credit/debit card payment via TPE
- `[C]` QR code payment (VietQR, Momo, ZaloPay)
- `[R]` Payment settlement reconciliation
- `[U]` Payment failure retry flow

### Receipt
Customization `[operations]`
_Configure receipt layout, logo, and store details_

- `[U]` Upload store logo for receipt
- `[U]` Edit footer message (thank-you note)
- `[U]` Toggle line items: tax, discount, points
- `[U]` Enable/disable e-receipt by SMS/email

### Audit
Logs `[compliance]`
_Tamper-proof logs for all critical system actions_

- `[R]` Log every sale, void and refund
- `[R]` Log stock adjustments with reason
- `[R]` Log price changes with before/after
- `[R]` User session and login log
- `[R]` Export audit log for compliance

### Settings &
Configuration `[admin]`
_System-wide settings for the store_

- `[U]` Configure store name, address, tax ID
- `[U]` Set operating hours
- `[U]` Manage receipt printer settings
- `[U]` Set loyalty point conversion rate
- `[U]` Configure cash rounding rules
- `[C]` Backup and restore database

### E-commerce
Integration `[enterprise]`
_Sync with Shopee, Lazada and online ordering channels_

- `[C]` Sync product catalog to Shopee/Lazada
- `[C]` Pull online orders into POS queue
- `[U]` Unified inventory across online + offline
- `[R]` Sales comparison online vs in-store

### Component Relationships
- POS
Terminal → Product
Catalog: looks up
- POS
Terminal → Inventory
Management: decrements
- POS
Terminal → Customer
Management: identifies
- POS
Terminal → Loyalty &
Rewards: credits points
- POS
Terminal → Promotions
& Discounts: applies promo
- POS
Terminal → Payment
Gateway: processes payment
- POS
Terminal → Cash
Register: updates cash
- POS
Terminal → Tax &
Invoicing: calculates tax
- POS
Terminal → Returns &
Refunds: initiates return
- Product
Catalog → Inventory
Management: tracked in
- Product
Catalog → Price
Management: priced by
- Product
Catalog → Barcode
Printing: labeled by
- Inventory
Management → Purchase
Orders: triggers reorder
- Inventory
Management → Expiry
Tracking: tracks expiry
- Inventory
Management → Dashboard
& KPIs: feeds KPIs
- Sales
Reporting → Dashboard
& KPIs: populates
- Purchase
Orders → Supplier
Directory: placed with
- Staff
Management → Shift
Scheduling: scheduled via
- Staff
Management → Cash
Register: assigned to
- Multi-store
Sync → Sales
Reporting: consolidates
- E-commerce
Integration → Inventory
Management: unifies stock

---

## Database Schema (ERD)

### `users`
_System accounts for all staff who can log in_

| Field | Type | Constraints | Description |
|---|---|---|---|
| `id` | UUID | PK |  |
| `email` | VARCHAR | — |  |
| `password_hash` | TEXT | — |  |
| `full_name` | VARCHAR | — |  |
| `role_id` | UUID | FK→roles |  |
| `status` | VARCHAR | — |  |
| `created_at` | TIMESTAMP | — |  |

### `roles`
_Permission groups: Admin, Manager, Cashier etc._

| Field | Type | Constraints | Description |
|---|---|---|---|
| `id` | UUID | PK |  |
| `name` | VARCHAR | — |  |
| `description` | TEXT | — |  |
| `created_at` | TIMESTAMP | — |  |

### `permissions`
_Granular feature-level access rights_

| Field | Type | Constraints | Description |
|---|---|---|---|
| `id` | UUID | PK |  |
| `name` | VARCHAR | — |  |
| `description` | TEXT | — |  |

### `role_permissions`
_Junction: which permissions each role has_

| Field | Type | Constraints | Description |
|---|---|---|---|
| `id` | UUID | PK |  |
| `role_id` | UUID | FK→roles |  |
| `permission_id` | UUID | FK→permissions |  |

### `employees`
_Store staff profiles linked to user accounts_

| Field | Type | Constraints | Description |
|---|---|---|---|
| `id` | UUID | PK |  |
| `user_id` | UUID | FK→users |  |
| `employee_id_number` | VARCHAR | — |  |
| `first_name` | VARCHAR | — |  |
| `last_name` | VARCHAR | — |  |
| `job_title` | VARCHAR | — |  |
| `status` | VARCHAR | — |  |

### `customers`
_Loyalty program members_

| Field | Type | Constraints | Description |
|---|---|---|---|
| `id` | UUID | PK |  |
| `first_name` | VARCHAR | — |  |
| `last_name` | VARCHAR | — |  |
| `email` | VARCHAR | — |  |
| `phone_number` | VARCHAR | — |  |
| `address` | TEXT | — |  |

### `suppliers`
_Vendors who supply inventory_

| Field | Type | Constraints | Description |
|---|---|---|---|
| `id` | UUID | PK |  |
| `name` | VARCHAR | — |  |
| `contact_person` | VARCHAR | — |  |
| `phone_number` | VARCHAR | — |  |
| `email` | VARCHAR | — |  |
| `status` | VARCHAR | — |  |

### `categories`
_Product classification groups_

| Field | Type | Constraints | Description |
|---|---|---|---|
| `id` | UUID | PK |  |
| `name` | VARCHAR | — |  |
| `description` | TEXT | — |  |
| `is_deleted` | BOOLEAN | — |  |

### `products`
_SKUs available for sale_

| Field | Type | Constraints | Description |
|---|---|---|---|
| `id` | UUID | PK |  |
| `name` | VARCHAR | — |  |
| `sku` | VARCHAR | — |  |
| `price` | DECIMAL | — |  |
| `category_id` | UUID | FK→categories |  |
| `supplier_id` | UUID | FK→suppliers |  |
| `status` | VARCHAR | — |  |

### `inventory_items`
_Stock quantity and reorder tracking per product_

| Field | Type | Constraints | Description |
|---|---|---|---|
| `id` | UUID | PK |  |
| `product_id` | UUID | FK→products |  |
| `quantity` | INT | — |  |
| `reorder_level` | INT | — |  |
| `last_restock_date` | TIMESTAMP | — |  |

### `tax_rates`
_VAT and tax percentage definitions_

| Field | Type | Constraints | Description |
|---|---|---|---|
| `id` | UUID | PK |  |
| `name` | VARCHAR | — |  |
| `percentage` | DECIMAL | — |  |
| `is_active` | BOOLEAN | — |  |

### `product_tax_rates`
_Junction: tax rates applied to each product_

| Field | Type | Constraints | Description |
|---|---|---|---|
| `id` | UUID | PK |  |
| `product_id` | UUID | FK→products |  |
| `tax_rate_id` | UUID | FK→tax_rates |  |

### `discounts`
_Promotional discount rules and campaigns_

| Field | Type | Constraints | Description |
|---|---|---|---|
| `id` | UUID | PK |  |
| `name` | VARCHAR | — |  |
| `type` | VARCHAR | — |  |
| `value` | DECIMAL | — |  |
| `start_date` | TIMESTAMP | — |  |
| `end_date` | TIMESTAMP | — |  |
| `is_active` | BOOLEAN | — |  |

### `product_discounts`
_Junction: discounts linked to specific products_

| Field | Type | Constraints | Description |
|---|---|---|---|
| `id` | UUID | PK |  |
| `product_id` | UUID | FK→products |  |
| `discount_id` | UUID | FK→discounts |  |

### `registers`
_Physical POS terminals in the store_

| Field | Type | Constraints | Description |
|---|---|---|---|
| `id` | UUID | PK |  |
| `name` | VARCHAR | — |  |
| `location` | VARCHAR | — |  |
| `serial_number` | VARCHAR | — |  |
| `status` | VARCHAR | — |  |

### `shifts`
_Employee work sessions at a register_

| Field | Type | Constraints | Description |
|---|---|---|---|
| `id` | UUID | PK |  |
| `employee_id` | UUID | FK→employees |  |
| `register_id` | UUID | FK→registers |  |
| `start_time` | TIMESTAMP | — |  |
| `end_time` | TIMESTAMP | — |  |
| `cash_drawer_start` | DECIMAL | — |  |
| `cash_drawer_end` | DECIMAL | — |  |
| `status` | VARCHAR | — |  |

### `sales`
_Completed checkout transactions_

| Field | Type | Constraints | Description |
|---|---|---|---|
| `id` | UUID | PK |  |
| `customer_id` | UUID | FK→customers |  |
| `employee_id` | UUID | FK→employees |  |
| `register_id` | UUID | FK→registers |  |
| `total_amount` | DECIMAL | — |  |
| `discount_amount` | DECIMAL | — |  |
| `tax_amount` | DECIMAL | — |  |
| `final_amount` | DECIMAL | — |  |
| `status` | VARCHAR | — |  |

### `sale_items`
_Individual product lines within a sale_

| Field | Type | Constraints | Description |
|---|---|---|---|
| `id` | UUID | PK |  |
| `sale_id` | UUID | FK→sales |  |
| `product_id` | UUID | FK→products |  |
| `quantity` | INT | — |  |
| `unit_price` | DECIMAL | — |  |
| `discount_applied` | DECIMAL | — |  |
| `tax_applied` | DECIMAL | — |  |
| `line_total` | DECIMAL | — |  |

### `payment_methods`
_Accepted payment types: cash, card, QR_

| Field | Type | Constraints | Description |
|---|---|---|---|
| `id` | UUID | PK |  |
| `name` | VARCHAR | — |  |
| `type` | VARCHAR | — |  |
| `is_active` | BOOLEAN | — |  |

### `payments`
_Payment records for each sale_

| Field | Type | Constraints | Description |
|---|---|---|---|
| `id` | UUID | PK |  |
| `sale_id` | UUID | FK→sales |  |
| `payment_method_id` | UUID | FK→payment_methods |  |
| `amount` | DECIMAL | — |  |
| `payment_date` | TIMESTAMP | — |  |
| `transaction_id` | VARCHAR | — |  |
| `status` | VARCHAR | — |  |

### `receipts`
_Digital/printed receipt records per sale_

| Field | Type | Constraints | Description |
|---|---|---|---|
| `id` | UUID | PK |  |
| `sale_id` | UUID | FK→sales |  |
| `receipt_number` | VARCHAR | — |  |
| `receipt_data` | JSONB | — |  |
| `print_count` | INT | — |  |
| `email_sent` | BOOLEAN | — |  |

### `refunds`
_Customer return and refund records_

| Field | Type | Constraints | Description |
|---|---|---|---|
| `id` | UUID | PK |  |
| `sale_id` | UUID | FK→sales |  |
| `payment_id` | UUID | FK→payments |  |
| `refund_amount` | DECIMAL | — |  |
| `refund_date` | TIMESTAMP | — |  |
| `reason` | TEXT | — |  |
| `status` | VARCHAR | — |  |

### `purchase_orders`
_Stock replenishment orders sent to suppliers_

| Field | Type | Constraints | Description |
|---|---|---|---|
| `id` | UUID | PK |  |
| `supplier_id` | UUID | FK→suppliers |  |
| `order_date` | TIMESTAMP | — |  |
| `expected_delivery_date` | TIMESTAMP | — |  |
| `total_amount` | DECIMAL | — |  |
| `status` | VARCHAR | — |  |

### `purchase_order_items`
_Line items in each purchase order_

| Field | Type | Constraints | Description |
|---|---|---|---|
| `id` | UUID | PK |  |
| `purchase_order_id` | UUID | FK→purchase_orders |  |
| `product_id` | UUID | FK→products |  |
| `quantity_ordered` | INT | — |  |
| `quantity_received` | INT | — |  |
| `unit_cost` | DECIMAL | — |  |

### `system_settings`
_Key-value store for all store configuration_

| Field | Type | Constraints | Description |
|---|---|---|---|
| `id` | UUID | PK |  |
| `setting_key` | VARCHAR | — |  |
| `setting_value` | JSONB | — |  |
| `description` | TEXT | — |  |

### `audit_logs`
_Tamper-proof log of all data changes_

| Field | Type | Constraints | Description |
|---|---|---|---|
| `id` | UUID | PK |  |
| `user_id` | UUID | FK→users |  |
| `action` | VARCHAR | — |  |
| `table_name` | VARCHAR | — |  |
| `record_id` | UUID | — |  |
| `old_value` | JSONB | — |  |
| `new_value` | JSONB | — |  |

### `notifications`
_System alerts delivered to staff_

| Field | Type | Constraints | Description |
|---|---|---|---|
| `id` | UUID | PK |  |
| `user_id` | UUID | FK→users |  |
| `type` | VARCHAR | — |  |
| `message` | TEXT | — |  |
| `is_read` | BOOLEAN | — |  |
| `related_entity_type` | VARCHAR | — |  |

### `reports`
_Generated business intelligence reports_

| Field | Type | Constraints | Description |
|---|---|---|---|
| `id` | UUID | PK |  |
| `name` | VARCHAR | — |  |
| `type` | VARCHAR | — |  |
| `generated_by_user_id` | UUID | FK→users |  |
| `generation_date` | TIMESTAMP | — |  |
| `status` | VARCHAR | — |  |

### `report_sales`
_Junction: sales included in each report_

| Field | Type | Constraints | Description |
|---|---|---|---|
| `id` | UUID | PK |  |
| `report_id` | UUID | FK→reports |  |
| `sale_id` | UUID | FK→sales |  |

### Table Relationships
| From | To | Type |
|---|---|---|
| `users` | `roles` | 1:N |
| `employees` | `users` | 1:N |
| `role_permissions` | `roles` | 1:N |
| `role_permissions` | `permissions` | 1:N |
| `products` | `suppliers` | 1:N |
| `products` | `categories` | 1:N |
| `inventory_items` | `products` | 1:N |
| `product_tax_rates` | `products` | 1:N |
| `product_tax_rates` | `tax_rates` | 1:N |
| `product_discounts` | `products` | 1:N |
| `product_discounts` | `discounts` | 1:N |
| `shifts` | `employees` | 1:N |
| `shifts` | `registers` | 1:N |
| `sales` | `customers` | 1:N |
| `sales` | `employees` | 1:N |
| `sales` | `registers` | 1:N |
| `sales` | `shifts` | 1:N |
| `sale_items` | `sales` | 1:N |
| `sale_items` | `products` | 1:N |
| `payments` | `sales` | 1:N |
| `payments` | `payment_methods` | 1:N |
| `receipts` | `sales` | 1:N |
| `refunds` | `sales` | 1:N |
| `refunds` | `payments` | 1:N |
| `purchase_orders` | `suppliers` | 1:N |
| `purchase_order_items` | `purchase_orders` | 1:N |
| `purchase_order_items` | `products` | 1:N |
| `notifications` | `inventory_items` | 1:N |
| `audit_logs` | `users` | 1:N |
| `reports` | `users` | 1:N |
| `report_sales` | `reports` | 1:N |
| `report_sales` | `sales` | 1:N |

---

## User Flows

### Personas
- **Maria — The Owner** :  — _Pain Point:_ Struggled with manual inventory counts, unclear sales data, and time-consuming employee management, leading to wasted time and missed opportunities
- **David — The Cashier** :  — _Pain Point:_ David's register was slow, clunky old systems that caused long lines and frustrated customers, making his job more stressful
- **Sarah — New Employee** :  — _Pain Point:_ Sarah feared complex, confusing systems that would make her look incompetent or slow down the checkout line, causing stress for both her and the customers

### David's Speedy Checkout
- **Persona:** David — The Cashier
- **Goals:** Process customer transactions quickly and accurately, ensuring a smooth checkout experience for everyone

1. **David** — Logs into the POS system: David arrives for his shift, clocks in, and logs into the main POS terminal, ready for the day's sales → _The system recognizes him and opens the sales interface_
2. **David** — Scans customer's items: A customer brings a basket of groceries. David quickly scans each item's barcode → _Products appear on the screen with their prices and quantities_
3. **David** — Applies a discount: The customer mentions a special coupon for chips. David quickly finds and applies it to the relevant item → _Discount applied, total updated instantly_
4. **David** — Processes payment: Customer taps their card on the payment terminal → _Payment confirmed, receipt printed automatically_
5. **David** — Credits loyalty points: Customer is a loyalty member — system auto-credits points for the purchase → _Points added, new balance shown on receipt_

**Outcome:** Checkout completed in 45 seconds — customer leaves happy and David serves the next person immediately
**Insight:** Fast barcode scan + auto discount application eliminates bottlenecks at the register

### Maria's Business Insights
- **Persona:** Maria — The Owner
- **Goals:** Monitor inventory levels, reorder popular products, and understand overall business performance to make smart decisions

1. **Maria** — Checks the main dashboard: Maria starts her day by logging into the back-office system to get a quick overview of yesterday's sales and current stock → _She sees key metrics like total sales, top-selling products, and any urgent alerts_
2. **Maria** — Sends low stock notification: The system proactively alerts Maria that her best-selling soda is running low, based on predefined thresholds → _Maria knows exactly which product needs attention_
3. **Maria** — Reviews product sales history: To decide how much to reorder, Maria checks the sales history for the soda over the past month → _She sees a clear trend of increasing demand on weekends_
4. **Maria** — Creates a purchase order: Maria creates a new purchase order for 50 cases of soda from her supplier → _PO sent to supplier automatically via email_
5. **Maria** — Monitors daily close: At end of day Maria reviews cash reconciliation and sales summary → _Revenue confirmed, no discrepancies found_

**Outcome:** Maria restocks before running out — no lost sales. Business insights help plan next week's promotions.
**Insight:** Automated low-stock alerts save owners from the reactive scramble of manual inventory counting

### Sarah's First Sale
- **Persona:** Sarah — New Employee
- **Goals:** Complete her first few sales transactions and feel confident using the POS system

1. **Maria** — Creates an employee account for Sarah: Before Sarah's first day, Maria sets up a new employee profile and a user account for her, assigning her the 'Cashier' role with basic permissions → _Sarah has login credentials and appropriate permissions for her role_
2. **Sarah** — Logs in and starts her shift: On her first day, Sarah nervously enters her new login details into the POS terminal → _The system greets her and she officially starts her shift on the assigned register_
3. **Sarah** — Scans a product for her first customer: A customer approaches. Sarah carefully scans the barcode of a bottle of juice → _The product name, price, and tax appear instantly — no confusion_
4. **Sarah** — Handles the payment: The customer pays with cash. Sarah enters the amount and the system calculates change automatically → _Change displayed clearly — Sarah gives back correct amount confidently_
5. **Sarah** — Prints receipt and thanks customer: Receipt prints automatically and Sarah hands it over with a smile → _First transaction complete — Sarah feels capable and confident_

**Outcome:** Sarah completes her first shift with zero errors — the intuitive system boosted her confidence on day one
**Insight:** A well-designed POS with role-based access and clear UI reduces onboarding time from days to hours
