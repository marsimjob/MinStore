Problem breakdown:
What Problem:
Small online shops are hard to browse, customers cant find products within their budget so they leave or 'under-buy'.
Whose Problem:
The ADMIN and the GUEST. One has to manage the products and the other needs a smooth experience.
Problem Solution:
Simple and filterable font that uses a cart and checkout.

"Small online shops often struggle with poorly presented deals. This makes it hard for customers to navigate and find products or better deals withing their budget. MinStore solves this by providing a clean, filterable storefront with categories, price filtering, and a simple checkout flow."

Stakeholders:
Guest - Browse, Add To Cart
Customer- Browse, Filter, Add To Cart, Checkout
Admin - Add Products, Remove Products, Edit Products, View Orders

Requirements:
Functional:
1) Customers can filter products by price range
2) Customer can place an order from the cart
3) Customers should be able to add products that are in stock and remove them from their cart at will
4) Admin can view a list of orders with customer and product details
5) Admin can add, edit, and remove products
6) Filtering for prices and Sales

Non-Functional:
6) Pages should load under 1.5 seconds.
7) Should work on phones from at least 3 years back (375 pixels) and a standard PC monitor, full HD screen (1920 pixels)
8) Fields and Navigation Bar should be clearly labelled for accessibility

MuSCoW:
Must: 
1) Admin can add, edit, and remove products
2a) Customer can add and remove products from cart
2b) Customer can place an order (checkout)

Should:
3) Should work on phones from at least 3 years back
4) Pages should load under 1.5 seconds
5) Clearly labelled for accessibility
7) Admit should be able to view orders
8) Customer can filter products by price range

Could:
9) Sales/deal highlights on products

Won't:
10) Loyalty Points
11) Bundle deals


My Use Case:
UseCase: Placing an order
Actor: CUSTOMER
Description: Customer Wants to Buy an Item From Our E-Store.

Precondition:
Customer must have an item in the cart
Customer must navigate to the cart page

Main Flow:
1) Customer goes to the Cart Page
2) System display the contents of the cart
3) Customer confirms their private information like address and email
4) Customer presses "Continue to CheckOut"
5) Customer submit paying option
6) System Checks valid payment
7) The order is confirmed back to the Customer on the page
8) Cart is cleared and renewed

Bad Paths (alternative paths):
A1: Step 2: Customer cart is empty
 1) It will be prompted that there is no purchase to be made!
A2: Step 5: Bad Paying Option:
 1) Payment can't go through and the System informs the customer about the invalid option.

Post:
1) An order will be saved to the System
2) Cart is empty
3) Customer recieves infromation

Risks:
Localstorage is a problem for storing the cart, if the user clears it or uses a different browser, they will lose their cart.
No hardcoded products or customer data.
No authentication, so anyone can place an order.

Limitations:
You can only prototype the checkout, its very fixed.

Improvments:
Admin view.
Add a real backend to make the cart and orders more persistent.

Design Okadecisions:

Why Activity Diagram:
An Activity Diagram shows that branching clearly with its diamond nodes. A Sequence Diagram would be better if I had multiple systems talking to each other (like UI -> API -> Database), but since this is a prototype with no backend, the flow perspective made more sense.
Class Diagram:
The class diagram models the domain objects and their relationships clearly. It shows how the Product, Cart, Order, and User classes interact, which is essential for understanding the data structure of the application.
UI Structure:
I split the UI into three pages to match the Use Case main flow: index.html is where the customer browses and adds to cart (step 1), cart.html is where they review and pay (steps 2-6), and succeed.html is the confirmation (steps 7-8). This way you can click through the prototype and follow the exact same steps as the Use Case describes.
