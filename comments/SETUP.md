# Turn on comments

GitHub Pages cannot store comments, so they live in a free Cloudflare account.
This takes about 10 minutes, once. The comment box stays hidden until step 6.
Cloudflare sometimes renames its buttons, so a label may differ slightly.

1. **Account.** Sign up at https://dash.cloudflare.com and stay on the Free plan.
2. **Worker.** Go to **Workers & Pages > Create application > Start with Hello World! > Get started**.
   Name it `blog-comments` and choose **Deploy**.
3. **Database.** Go to **D1 SQL database > Create Database**. Name it `blog-comments` and choose **Create**.
   You do not need to add tables.
4. **Connect them.** Open the `blog-comments` Worker, then **Bindings > Add binding > D1 database**.
   Set **Variable name** to `DB`, pick the `blog-comments` database and add it.
   Then open **Settings > Variables and Secrets > Add**. Choose type **Secret**, name it `OWNER_KEY`,
   and enter a long password that you use nowhere else. Choose **Deploy**.
5. **Code.** On the Worker, choose **Edit code** (`</>`). Delete what is there, paste all of `comments/worker.js`,
   and save. If there is no Deploy button, go to **Deployments > Version History > Deploy version > Deploy**.
6. **Switch it on.** Copy the Worker address. It looks like `https://blog-comments.YOURNAME.workers.dev`.
   In `hugo.toml` on GitHub, paste it between the quotes after `commentsAPI =` and commit.

Check: open a post, leave a comment, reload, and see that it is still there.

## Reply as the author, or delete a comment

Open a post with `#owner` added to its address, such as `.../blog/hola/#owner`.
Enter your owner key at the bottom of the page. Your comments then carry an "Author" label,
and every comment gets a Delete button. Do this only on your own devices.
Never put the owner key in GitHub.

## Rules built in

- A name or nickname is required. No email or account.
- One vote per browser on each comment. Clicking again removes the vote.
- Up to 5 comments per 10 minutes from one network. The author has no limit.
- Names containing "Mofi" are kept for the author.
- Comments appear at once, without approval.
- The database stores a scrambled form of each visitor's network address, only to enforce these limits.
