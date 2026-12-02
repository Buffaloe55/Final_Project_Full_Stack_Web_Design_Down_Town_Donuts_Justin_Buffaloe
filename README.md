# CS208 Full Stack Final Project

## Documentation

- Running the example project is documented [here](docs/example_project.md)
- An example README is provided [here](docs/README_example.md)

Students must **replace** this README with a README that is specific to your
project. **IMPORTANT**: If you do not complete the README, your project will not
be graded, and you will receive a zero. The TA will not guess how to set up,
configure, and run your project.


I tested a lost connection by switching Chrome to Offline before submitting a comment. The page kept my name and comment, showed a connection message, and enabled the Post comment button again. After I restored the connection, I could submit the same draft successfully.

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