# CS208 Full Stack Final Project - Donut Shop Application

Author: Justin Buffaloe
GitHub: https://github.com/Buffaloe55
Term: Spring 2026

# Project Description
I built a mobile-friendly website for Downtown Donuts, a family-owned donut and coffee shop, as my CS208 full-stack final project. Visitors can browse the menu by category, find the shop’s hours, learn its story, and follow links to online ordering services. They can also post comments and read what other customers have shared. I used Node.js and Express to handle requests, Pug and hand-written CSS to build the pages, and MariaDB to store comments and their timestamps.

## Setup Instructions

Downtown Donuts uses Node.js, Express, and MariaDB. Follow these steps from the repository’s main folder in a GitHub Codespace.

### 1. Open the project in Codespaces

Open this repository on GitHub, select **Code → Codespaces**, and create a Codespace on the `master` branch. Once it opens, use the terminal at the bottom of the editor.

### 2. Install and start MariaDB

Run the database installer once per new Codespace:

```bash
bash ./setup_scripts/install_db.sh
```

When the installer asks for the current root password on a fresh installation, press **Enter**. Then use the following answers for the course setup:

| Installer prompt | Answer |
| --- | --- |
| Switch to unix_socket authentication? | `n` |
| Change the root password? | `Y` |
| New password | `12345` |
| Re-enter new password | `12345` |
| Remove anonymous users? | `Y` |
| Disallow root login remotely? | `Y` |
| Remove test database and access to it? | `Y` |
| Reload privilege tables now? | `Y` |

Check that MariaDB is running:

```bash
sudo service mariadb status
```

The output should include the server version and uptime.

### 3. Create the database tables

Run these commands one at a time. Enter the course database password, `12345`, when prompted.

```bash
sudo mysql -u root -p < ./setup_scripts/create_demo_table.sql
sudo mysql -u root -p < ./setup_scripts/create_comments_table.sql
```

The first script sets up the starter project’s demo table. The second creates the `comments` table used by Downtown Donuts. To verify the comments table, run:

```bash
sudo mysql -u root -p cs208demo -e "DESCRIBE comments;"
```

You should see four fields: `id`, `name`, `comment_text`, and `created_at`.

### 4. Install dependencies and run the website

Run these commands one at a time:

```bash
npm install
npm start
```

When the terminal says `Listening on port 3000`, click **Open in Browser**. You can also open the **Ports** tab in Codespaces and click the globe icon beside port `3000`. Leave the terminal running while you use the website.

To check that the site and database work together, open **Customer Comments**, enter a name and a short comment, and click **Post comment**. Refresh the page. Your comment should still appear under **Recent comments** with its timestamp.

### Returning to an existing Codespace

After reopening your Codespace, start MariaDB and launch the app:

```bash
sudo service mariadb start
npm start
```

If you see `ECONNREFUSED` on port `3306`, check that MariaDB is running. If the web app was already running when you started MariaDB, type `rs` in the terminal running `npm start` and press **Enter** to reconnect.


I tested a lost connection by switching Chrome to Offline before submitting a comment. The page kept my name and comment, showed a connection message, and enabled the Post comment button again. After I restored the connection, I could submit the same draft successfully.

# Design Decisions

## 1.Menu categories. 
The original menu took too much scrolling on a phone. I split it into Donuts, Drinks, and Breakfast so someone looking for a latte can go straight to Drinks. Ordering and catering are available at the bottom of every category.
## 2. Menu dividers. 
When I first looked at the donut list, the items blended together. I used the shop’s saffron color under section headings and thinner green lines between individual donuts. This keeps each donut’s name, price, and description together and makes the next item easier to spot.
## 3. Ordering links. 
The client wanted customers to be able to find the menu and order online. I put “View our menu” near the top of the homepage and placed the Uber Eats, DoorDash, and Grubhub links on the menu page so visitors can see the options before choosing an ordering service.
## 4. Character counters. 
I placed a counter below each comment field so visitors can see how much room they have left. I checked that the counters updated when I pasted text and when I pressed Backspace.
I checked the layout at 375 × 824 and 768 × 824 and used Tab and Enter to navigate the site. The active page keeps its saffron underline while the focus outline follows the keyboard.

# Edge Cases

## - Lost connection
 I switched Chrome to Offline with the comments page already open and tried posting a comment. The page kept my name and comment, showed a connection message, and enabled the button again. After I restored the connection, I could submit the same draft.

## - Whitespace-only input
 I tested both fields with spaces. The browser showed a popup beside the field that needed a correction. Express also trims both values and rejects the submission if either one is empty.

## - Long input
The form limits names to 60 characters and comments to 500. When I pasted text one character over each limit, the field stopped at the limit and the counter showed how many characters it accepted. Express also checks the lengths before inserting into MariaDB, so a 10,000-character comment sent directly to the server gets rejected.

## - Rapid double-click
 As soon as I submitted a valid comment, the button grayed out and displayed “Posting…”. This prevented a second click while the request was in progress.
 
## Citations

- I built the site from the [CS208 full-stack starter project](https://github.com/shanep/CS208-full-stack).
- I used the [Downtown Donuts menu PDF](https://drive.google.com/file/d/1jTjCmbYnXWsNfXMyQvC0fCWL-aP7iol0/view?usp=sharing) for menu items, prices, descriptions, and shop hours.
- I used the client brief in the [project specification](https://docs.google.com/document/d/1Kz6n5QtJB0qXauQiIrzcNN4mHteI3HoXD95cjYDJjgo/edit?usp=sharing) for the shop’s history and online ordering requirements.
- I used ChatGPT for help building the Express routes and Pug templates, troubleshooting errors, and testing the comments form.

## Edge Cases

- **Lost connection:** I switched Chrome to Offline before posting a comment. The page showed a connection message, kept my name and comment in the form, and enabled the Post comment button again. After switching back online, I could submit the same draft.
- **Whitespace-only input:** I tested both fields with spaces. The form showed a popup beside the field that needed a correction. The server also trims both values and rejects the submission if either one is empty.
- **Long input:** The form limits names to 60 characters and comments to 500. When I pasted text one character over each limit, the field stopped at the limit and the counter showed how many characters it accepted. The server also checks both lengths before saving.
- **Rapid double-click:** When I clicked Post comment, the button immediately grayed out and displayed “Posting…”. That prevented a second click while the first submission was in progress.

the pagination bug as an example. You had 12 comments in MariaDB, but Older comments was missing because Express reached the first GET /comments handler before the pagination handler.

README design decisions: the subtle green lines separate individual donuts, while the saffron lines mark a new menu category.

## Design Decisions

1. I used saffron lines under the menu categories and thinner green lines between individual donuts. When I first looked at the menu, the items blended together making it hard to read. The dividers made it easier to scan while keeping each donut’s name, price, and description together.

2. I added a “View our menu” link near the top of the homepage and put the ordering links on the menu page. This gives customers a path from browsing the shop to choosing an item and placing an order.

3. I placed a live character counter below each comment field. Visitors can see how much room they have left before they submit. I tested this by pasting text over the limit and checking that the counter updated when I pressed Backspace.

 I split the menu into three categories because the original page took too much scrolling. Customers can jump straight to drinks or breakfast and still reach ordering and catering from any category.

 ## Git History

I started this project on December 1, 2026, and continued working on it on December 2 (Boise time). My Codespace recorded commit timestamps in UTC, seven hours ahead of Boise in December. That’s why some of my December 1 evening commits appear under December 2 when viewed in UTC.