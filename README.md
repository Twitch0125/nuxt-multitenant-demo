# Nuxt Multitenant Data fetching demo

This was made to demo a solution *similar* to the approach using Next.js' middlware and routing shown here: https://youtu.be/vVYlCnNjEWA?si=0YeofubeYhynmGjU&t=160

## Deployment

I did a demo on Cloudflare. To quickly host on your own cloudflare account:

Build the project with:
```sh
npx nuxi build --preset=cloudflare_module
```
Then upload with wrangler
```sh
npx wrangler deploy .output/server/index.mjs --assets .output/public --name YOUR_APP_NAME_HERE
```
Be sure to update the `--name` param with your app's name.
