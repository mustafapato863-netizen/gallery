# Deployment and Maintenance

## Recommended deployment

For the recommended Next.js implementation, deploy to a platform that supports the chosen framework cleanly, such as Vercel. A static React implementation can use the same class of static hosting provider.

The first deployment should be a preview environment. Review the real rendered URL before promoting it to the primary deployment.

## Environment policy

V1 should require no secrets or environment variables if all project content is static.

If environment variables are introduced later:

- Keep public values explicitly prefixed according to the framework's rules.
- Never put secrets in client-exposed variables.
- Document required variables in an `.env.example` file.
- Keep production and preview values separate.

## Deployment checklist

- Confirm the final project list.
- Remove placeholder URLs and content.
- Classify work/private links.
- Run type check, lint, tests, and production build.
- Review both themes in a preview deployment.
- Test mobile navigation and external actions.
- Confirm no secrets or sensitive client information are included.
- Confirm the site title, description, social preview, and favicon are intentional.
- Record the deployment URL and date.

## Privacy model

The default public deployment assumption is that every included project and URL is safe to share. If that assumption is false, do not rely on hiding cards in CSS or client-side filters. Separate public content at build time or introduce authentication before including private data.

## Content maintenance workflow

1. Add or update one project entry in the typed content module.
2. Check required fields, URL, status, visibility, and description length.
3. Run the documented checks.
4. Review the changed card in both themes.
5. Deploy a preview.
6. Promote after reviewing the preview.

## Future operational triggers

Reconsider the static-first architecture if any of these become true:

- Projects change frequently enough that deployments are a burden.
- Multiple people need to edit or curate the collection.
- Private projects must be available behind login.
- The hub needs audit history, permissions, or per-user collections.
- Project metadata should sync automatically from external services.

## Maintenance checklist

Monthly or before a significant release:

- Check external project URLs.
- Remove stale or misleading status labels.
- Review dependency updates through the chosen package manager.
- Recheck both themes after design-token changes.
- Recheck keyboard navigation after layout changes.
- Review whether any work project has become private or internal.

