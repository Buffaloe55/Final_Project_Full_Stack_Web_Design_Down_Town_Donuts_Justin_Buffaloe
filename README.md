# CS208 Full Stack Final Project - Donut Shop Application

Author: Justin Buffaloe

GitHub: https://github.com/Buffaloe55

Term: Fall 2026

# Project Description
I built a mobile-friendly website for Downtown Donuts, a family-owned donut and coffee shop, as my CS208 full-stack final project. Visitors can browse the menu by category, find the shop’s hours, learn its story, and follow links to online ordering services. They can also post comments and read what other customers have shared. I used Node.js and Express to handle requests, Pug and hand-written CSS to build the pages, and MariaDB to store comments and their timestamps.

## Setup Instructions

Choose one setup option. I tested Option A in a fresh GitHub Codespace.

### Option A — GitHub Codespaces

Downtown Donuts uses Node.js, Express, and MariaDB. Follow these steps from the repository’s main folder in a GitHub Codespace.

#### 1. Open the project in Codespaces

Open this repository on GitHub, select **Code → Codespaces**, and create a Codespace on the `master` branch. Use the terminal at the bottom of the editor and continue with steps 2-4 once complete.

#### 2. Install and start MariaDB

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

#### 3. Create the database tables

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

#### 4. Install dependencies and run the website

Run these commands one at a time:

```bash
npm install
npm start
```

When the terminal says `Listening on port 3000`, click **Open in Browser**. You can also open the **Ports** tab in Codespaces and click the globe icon beside port `3000`. Leave the terminal running while you use the website.

To check that the site and database work together, open **Customer Comments**, enter a name and a short comment, and click **Post comment**. Refresh the page. Your comment should still appear under **Recent comments** with its timestamp.

#### Returning to an existing Codespace

After reopening your Codespace, start MariaDB and launch the app:

```bash
sudo service mariadb start
npm start
```

If you see `ECONNREFUSED` on port `3306`, check that MariaDB is running. If the web app was already running when you started MariaDB, type `rs` in the terminal running `npm start` and press **Enter** to reconnect.

### Option B — Local Ubuntu setup

This option runs the website on your own Ubuntu computer. You’ll need Git, Bash, Node.js, npm, and sudo access. The database steps assume a fresh MariaDB installation for this course project.

#### 1. Clone the repository

Open the **Terminal** app on your computer. Run these commands one at a time. The first downloads the project, and the second moves you into its folder.

```bash
git clone https://github.com/Buffaloe55/Final_Project_Full_Stack_Web_Design_Down_Town_Donuts_Justin_Buffaloe.git
cd Final_Project_Full_Stack_Web_Design_Down_Town_Donuts_Justin_Buffaloe
```

Run the remaining commands in that same terminal.

#### 2. Install and start MariaDB

Run the database installer:

```bash
bash ./setup_scripts/install_db.sh
```

If `sudo` asks for your password, enter your Ubuntu account password. When the MariaDB installer asks for the current database root password on a fresh installation, press **Enter**. Use the following answers for the course database:

| Installer prompt | Answer |
| --- | --- |
| Switch to unix_socket authentication? | `n` |
| Change the root password? | `Y` |
| New password and confirmation | Enter `12345` both times |
| Remove anonymous users? | `Y` |
| Disallow root login remotely? | `Y` |
| Remove test database and access to it? | `Y` |
| Reload privilege tables now? | `Y` |

Check that MariaDB is running:

```bash
sudo service mariadb status
```

#### 3. Create the database tables

Run each command separately. At the MariaDB `Enter password:` prompt, enter `12345`.

```bash
sudo mysql -u root -p < ./setup_scripts/create_demo_table.sql
sudo mysql -u root -p < ./setup_scripts/create_comments_table.sql
```

Verify that the comments table exists:

```bash
sudo mysql -u root -p cs208demo -e "DESCRIBE comments;"
```

You should see `id`, `name`, `comment_text`, and `created_at`.

#### 4. Start the website and test it

```bash
npm install
npm start
```

When the terminal shows `Listening on port 3000`, open [http://localhost:3000](http://localhost:3000) in your browser. Leave the terminal running while you use the site.

Open **Customer Comments**, enter a name and a short comment, and click **Post comment**. Refresh the page to confirm that your comment still appears with its timestamp.

## Design Decisions

### 1. Menu categories. 
The original menu for computer and phone/tablet users difficult to see all the options on the menu as it took a lot of time scrolling if you wanted something at the bottom. I split the menu options into Donuts, Drinks, and Breakfast so someone looking for a latte can go straight to Drinks. Ordering and catering are available at the bottom of every category.

### 2. Menu dividers. 
When I first looked at the donut list, the items blended together and seemed hard to read on the screen. I used the shop’s saffron color under section headings and thinner green lines between individual donuts. This keeps each donut’s name, price, and description together and makes the next item easier to spot for ease of reading to the user.

### 3. Ordering links. 
The client wanted customers to be able to find the menu and order online. I put “View our menu” near the top of the homepage and placed the Uber Eats, DoorDash, and Grubhub links on the menu page so visitors can see the options before choosing an ordering service. There are also additional links on the About Us page to the comment and menu sections as well. That way it was easy to navigate between sections on the website in multiple ways. It also gives a clear path for the user to follow to complete tasks.

### 4. Character counters. 
I placed a counter below each comment field so visitors can see how much room they have left. I checked that the counters updated when I pasted text and when I pressed Backspace.
I checked the layout at 375 × 824 and 768 × 824 and used Tab and Enter to navigate the site. The active page keeps its saffron underline while the focus outline follows the keyboard. This makes it easier for the user to see the focus on the site as well as know how much room they have left on the name and comments text field. 

## Edge Cases

### - Lost connection
 I switched Chrome to Offline with the comments page already open and tried posting a comment. The page kept my name and comment, showed a connection message, and enabled the button again. After I restored the connection, I could submit the same draft. This makes it so the customer once will know if they lost connection while still on the sites comment page and keep and remember what they wrote so once they regain connection they will be able to resubmit those comments. 

### - Whitespace-only input
 I tested both fields with spaces. The browser showed a popup beside the field that needed a correction one at a time. Express also trims both values and rejects the submission if either one is empty solving the white space problem and having empty fields.

### - Long input
The form limits names to 60 characters and comments to 500. When I pasted text one character over each limit, the field stopped at the limit and didn't allow any more characters. The counter also showed how many characters it accepted and that it was at the limit. Express also checks the lengths before inserting into MariaDB in case you try to do it from the terminal. So a 10,000-character comment sent directly to the server gets rejected.

### - Rapid double-click
I encoded a visual for the user that once a valid comment submission was entered, it would grey out the submission button and have the button display Posting. Once the submission goes through it would allow the user to enter another valid comment and submit again if desired. This makes it so a user can't hit the submission button twice on accident.

## Challenges & Learnings 

### Posting and pagination broke after a route change
When I added a second page for older comments, the link didn’t show up. I checked MariaDB and found 12 comments, so I knew I had enough for two pages. Then I found that I had two routes for displaying comments and had accidentally removed the route for saving them. I fixed it by keeping the GET route that shows ten comments at a time and restoring the POST route that saves a new comment. That helped me understand how opening the page and submitting the form use the same URL for two different jobs.

After I fixed the routes, page 1 showed the ten newest comments and an Older comments link. Clicking it took me to page 2, where I could see the remaining two comments and use Newer comments to go back.

### One extra space broke the shared header
After I added the logo on layout.pug, none of the pages would load. Refreshing the browser gave me the same error. The terminal showed that Express was listening and MariaDB was connected, but Pug flagged block content in views/layout.pug. The extra space was actually on the earlier header.header-bar line. I lined up those two lines under body, saved the file, and the pages loaded again. I learned to check the surrounding indentation as well as the line named in the error. I made this mistake a few more times throughout the project so I was glad I figured it out so soon so I could easily identify it and fix it later on. 

## Note on Git History
My Codespace recorded commit times in UTC, seven hours ahead of Boise in December. When I checked my Git history in Boise time, I found that 11 commits listed under December 2 in UTC were made on the evening of December 1. So if you run the checks you should see commits were made over the coures of three days December 1 - December 3 if viwed in MST instead of UTC.

## Citations
- I built the site from the [CS208 full-stack starter project](https://github.com/shanep/CS208-full-stack).
- I used the [Downtown Donuts menu PDF](https://drive.google.com/file/d/1jTjCmbYnXWsNfXMyQvC0fCWL-aP7iol0/view?usp=sharing) for menu items, prices, descriptions, and shop hours.
- I used the client brief in the [project specification](https://docs.google.com/document/d/1Kz6n5QtJB0qXauQiIrzcNN4mHteI3HoXD95cjYDJjgo/edit?usp=sharing) for the shop’s history and online ordering requirements.
- I used the [Downtown Donuts Brand Guidelines](https://drive.google.com/file/d/1Cw8CrTLj48oNBUr8jkXxvUJjCJ-sXiSZ/view?usp=sharing) for the logo, color palette, and typography.
- I used Google Fonts for the shop name and the main site text. Italianno https://fonts.google.com/specimen/Italianno and Montserrat https://fonts.google.com/specimen/Montserrat
- I used ChatGPT for help building the Express routes and Pug templates, troubleshooting errors, and testing the comments form. https://chatgpt.com/
