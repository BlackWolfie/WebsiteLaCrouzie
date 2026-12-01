# La Crouzié

Site de La Crouzié sous Next.js et TinaCMS. Les contenus Markdown, MDX et JSON sont dans `content/`, et les médias dans `public/uploads/`.

## Démarrage local

Avec Node.js 22 ou 24 et Yarn 1.22.22 :

```bash
yarn install --frozen-lockfile
yarn dev
```

Le site est disponible sur <http://localhost:3000> et son éditeur local sur <http://localhost:3000/admin>. L’éditeur utilise les fichiers du dépôt en développement. Pour vérifier le build avec ces mêmes fichiers et sans accès à TinaCloud, exécuter `yarn build-local`.

## Déploiement Netlify et édition TinaCloud

La migration reprend les versions de [tina-nextjs-starter](https://github.com/tinacms/tina-nextjs-starter/tree/6a0e6d7) en conservant le routeur Pages de La Crouzié. TinaCMS gère directement la connexion WorkOS via TinaCloud.

1. Dans le projet La Crouzié sur [TinaCloud](https://app.tina.io), vérifier la connexion GitHub au dépôt et l’indexation de `main`. Vérifier que les éditeurs ont accès au projet.
2. Configurer Node.js 22 dans Netlify. Ajouter `NEXT_PUBLIC_TINA_CLIENT_ID` et le jeton de lecture `TINA_TOKEN` depuis le projet TinaCloud aux variables de build. `NEXT_PUBLIC_TINA_BRANCH` est facultative et permet de choisir explicitement la branche de contenu.
3. Déployer avec `yarn build`, puis tester la connexion sur <https://lacrouzie.fr/admin>. Pour une prévisualisation, vérifier que la branche de contenu choisie existe et qu’elle est indexée dans TinaCloud.

Pour reproduire le build de production en local, copier `.env.example` dans `.env`, renseigner les variables du projet, puis lancer `yarn build`.

## Getting Help

To get help with any TinaCMS challenges you may have:

- Visit the [documentation](https://tina.io/docs/) to learn about Tina.
- [Join our Discord](https://discord.gg/zumN63Ybpf) to share feedback.
- Visit the [community forum](https://community.tinacms.org/) to ask questions.
- Get support through the chat widget on the TinaCMS Dashboard
- [Email us](mailto:support@tina.io) to schedule a call with our team and share more about your context and what you're trying to achieve.
- [Search or open an issue](https://github.com/tinacms/tinacms/issues) if something is not working.
- Reach out on Twitter at [@tina_cms](https://twitter.com/tina_cms).

## Development tips

### Visual Studio Code GraphQL extension

[Install the GraphQL extension](https://marketplace.visualstudio.com/items?itemName=GraphQL.vscode-graphql) to benefit from type auto-completion.

### Typescript

A good way to ensure your components match the shape of your data is to leverage the auto-generated TypeScript types.
These are rebuilt when your `tina` config changes.

## LICENSE

Licensed under the [Apache 2.0 license](./LICENSE).
