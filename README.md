# brilliant-numbers.github.io

GitHub builds this site by itself each time a file changes. Changes go live in a minute or two.
Every edit below can be done on github.com. Nothing needs installing.

## Add a blog post

1. Open `content/blog/sample-post.md` and copy its text.
2. Go to `content/blog`, choose **Add file > Create new file**, and name it like `my-post-title.md`.
3. Paste the text. Change the title, date, tags and body. Set `draft: false`.
4. Keep `<!--more-->` after your first paragraph. Everything above it is the preview.
5. Choose **Commit changes**.

Maths: `$x^2$` inline, `$$ ... $$` on its own lines. Write `\$` for a real dollar sign.

## Add a project

1. Open `content/projects/sample-project.md` and copy its text.
2. In `content/projects`, create a new file named like `my-project.md`.
3. Paste, change the title, date, summary and body. Set `draft: false`.
4. Commit.

## Add a video to a post

Upload an `.mp4` under 25 MB to `static/videos`. In the post's top section add `video: "videos/name.mp4"`.
See `content/blog/hola.md` for an example.

## Give a long post tabs

Add `tabs: true` to the top section of the post. Each `##` heading becomes a tab.
If the `###` headings in a tab are problem names such as A1 or B2, each problem gets its own button.

## Show or hide a page

Projects is hidden. To show it, change `draft: true` to `draft: false` in `content/projects/_index.md` and commit.
The page and its menu link appear together. The same line in `content/blog/_index.md` controls the blog.
Leave the two sample files on `draft: true`.

## Comments

Follow `comments/SETUP.md`. The comment box stays hidden until you finish it.

## Get found on Google

1. Open https://search.google.com/search-console and add a **URL prefix** property: `https://brilliant-numbers.github.io/`
2. Choose **HTML tag**. Copy only the code between the quotes after `content=`.
3. In `hugo.toml`, paste it between the quotes after `googleVerification =` and commit. Wait for the green tick in Actions.
4. Back in Search Console, choose **Verify**. Keep the code in the file afterwards.
5. Under **Sitemaps**, submit `sitemap.xml`.
6. In the search bar at the top, enter the site address and choose **Request indexing**.

The names Google is told about are in `hugo.toml`, under `alternateNames`.

## Change other things

- Page text: the `.md` files in `content`
- Resume: upload a new `Mofifoluwa_Akinola_Resume.pdf` to `static`
- Photos: `static/images`
- Name and tagline: `hugo.toml`

Theme: [Ezhil](https://github.com/vividvilla/ezhil) by Vivek R, MIT licence, in `themes/ezhil`.
