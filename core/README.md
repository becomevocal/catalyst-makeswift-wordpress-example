

## WordPress <> Makeswift integration example

This is a variant of Catalyst + Makeswift that includes Post List and Post Detail components that can be used to visually design the site with WordPress content.

### Environment variables

There are two new .env variables to set on top of the regular Catalyst setup:

** WordPress GraphQL API endpoint **
*Requires the WPGraphQL plugin*
WORDPRESS_API_URL=https://your-domain.com/graphql

** WordPress post to use when editing the template in Makeswift**
DEFAULT_POST_SLUG=slug-to-use

### Next.js Config

Since images in the posts will be coming from your WordPress domain, you need to tell Next.js to allow that domain as a remote source in `core/next.config.ts`.

To do this, update the `your-domain.com` placeholder value in the `remotePatterns` array.

### Routes & Components

There is a new route at `core/app/[locale]/(default)/visual-blog/[blogSlug]` that is mapped to a `visual-blog/__template__` page in Makeswift. You can visually edit the page layout with the following components:
- Post Title
- Post Author
- Post Featured Image
- Post Content
- Post Breadcrumbs
- Post Debug (for viewing api response)

There is also a Post Feed component that can be used on any page in Makeswift.

Outside the route, the components and API integration into WordPress are located at `core/integrations/_wordpress`.

![-----------------------------------------------------](https://storage.googleapis.com/bigcommerce-developers/images/catalyst_readme_hr.png)

<a href="https://catalyst.dev" target="_blank" rel="noopener norerrer">
  <img src="https://storage.googleapis.com/bigcommerce-developers/images/catalyst_readme_banner.png" alt="Catalyst for Composable Commerce Image Banner" title="Catalyst">
</a>

<br />

**Catalyst** is the composable, fully customizable headless ecommerce storefront framework for
[BigCommerce](https://www.bigcommerce.com/). Catalyst is built with [Next.js](https://nextjs.org/), uses
our [React](https://react.dev/) storefront components, and is backed by the
[GraphQL Storefront API](https://developer.bigcommerce.com/docs/storefront/graphql).

By choosing Catalyst, you'll have a fully-functional storefront within a few seconds, and spend zero time on wiring
up APIs or building SEO, Accessibility, and Performance-optimized ecommerce components you've probably written many
times before. You can instead go straight to work building your brand and making this your own.

<div align="center">

![-----------------------------------------------------](https://storage.googleapis.com/bigcommerce-developers/images/catalyst_readme_hr.png)

</div>

<p align="center">
 <a href="https://www.catalyst.dev">🚀 catalyst.dev</a> •
 <a href="https://developer.bigcommerce.com/community">🤗 BigCommerce Developer Community</a> •
 <a href="https://github.com/bigcommerce/catalyst/discussions">💬 GitHub Discussions</a>
</p>

<div align="center">

![-----------------------------------------------------](https://storage.googleapis.com/bigcommerce-developers/images/catalyst_readme_hr.png)

</div>

## Requirements

- Node.js 20+
- `npm` (or `pnpm`/`yarn`)

## Getting started

If this installation of Catalyst was created using the `catalyst` CLI, you should already be connected to a store and can get started immediately by running:

```shell
npm run dev
```

If you want to connect to another store or channel, you can run the setup process again by running:

```shell
npx @bigcommerce/create-catalyst@latest init
```

Learn more about Catalyst at [catalyst.dev](https://catalyst.dev).

## Resources

- [GraphQL Storefront API Playground](https://developer.bigcommerce.com/graphql-storefront/playground)
- [GraphQL Storefront API Explorer](https://developer.bigcommerce.com/graphql-storefront/explorer)
- [BigCommerce DevDocs](https://developer.bigcommerce.com/docs/build)
