# Cousin Confetti Chronicle

I have to wish birthday to my friend — she is female and also my cousin. I have to wish her in a respectful way and in the best way. The website must be charming and the best. I will provide you videos — use the videos where they fit perfectly. Don't make a complicated website; make it simple but special.

Attached: two zip files — one with 22 photos (WhatsApp images) and one with 5 videos (WhatsApp videos, mp4). Unzip them and use these photos and videos in the website. (Note: a few photos may be duplicates; use each unique photo once.)

Her name isn't given yet — make it easy to change later.

This project was built with [Lovable](https://lovable.dev).

## Personalize the birthday note

Edit [`src/lib/birthday-content.ts`](./src/lib/birthday-content.ts) to change the recipient name,
introduction, letter, wishes, surprise message, and closing. The name is currently set to
`"Cousin"` until you have the recipient's name.

The original photos and five videos are stored in [`public/birthday-media`](./public/birthday-media).
The site uses one portrait, 19 gallery photos, and all five videos. Byte-identical duplicate photos
were removed. Gallery images load as they approach the viewport, and videos wait for the visitor to
press play so the page does not download or start clips in the background.

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/814ad487-6c42-42d7-9a42-4795976fa3c0).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? Install [Bun](https://bun.sh/) and use the checked-in `bun.lock` file.

```sh
git clone https://github.com/samloop007/cousin-confetti-chronicle.git
cd cousin-confetti-chronicle
bun install --frozen-lockfile
bun run dev
```
