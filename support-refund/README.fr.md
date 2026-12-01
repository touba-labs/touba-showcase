# Touba en deux minutes : service client et remboursements

[English](README.md) · [Voir la démo](https://youtu.be/lXGam3Ryes0)

Un agent de soutien consulte une commande fictive. Le remboursement d'une commande en retard de plus de sept jours exige l'approbation d'une responsable du service client. Touba applique cette règle et un budget de trois appels d'outils. Le handler de remboursement vérifie la commande et le montant avant d'écrire un reçu local.

La vidéo utilise de vrais modèles. Ce projet utilise des décisions scriptées pour que chacun puisse reproduire les mêmes résultats en local. La signataire est fictive et les reçus représentent des remboursements simulés.

## Essayer

Installez [Touba 1.5.0](https://toubalang.org/hub/telechargements/) et Node.js 24.22.3 ou plus récent dans la série 24. Depuis ce dossier :

```sh
npm run setup
node run.mjs request
node run.mjs approve
touba inspect .touba/trace.json
```

La première exécution de l'agent affiche `human_approval_pending`. L'approbation écrit un reçu dans `.touba/refunds/`. Essayez les autres résultats :

| Commandes | Résultat attendu |
| --- | --- |
| `node run.mjs request`, puis `node run.mjs reject` | L'exécution affiche `human_approval_rejected` et aucun nouveau reçu n'est écrit. |
| `node run.mjs request B-2001` | La commande n'est pas admissible. Aucune demande d'approbation ni reçu. |
| `node run.mjs budget` | La quatrième lecture est refusée avec `ToolCallBudgetExceeded`. |
| `node run.mjs boundary` | L'outil de démo non déclaré est refusé avec `AgentCapabilityNotAllowed`. |

Les deux dernières commandes se terminent avec le code 1. Inspectez la trace avant de relancer, car chaque exécution écrit au même emplacement. Lancez `npm test` pour rejouer le parcours dans un dossier temporaire isolé.

## Explorer le code

- [`src/shop/support.tb`](src/shop/support.tb) déclare l'agent, les outils, l'approbation et le budget.
- [`provider.mjs`](provider.mjs) fournit les décisions scriptées. [`approval-host.mjs`](approval-host.mjs) atteste le rôle de la signataire fictive.
- [`handlers/`](handlers/) contient les commandes fictives et les deux handlers. [`host-decisions.json`](host-decisions.json) indique à Touba comment traiter la lecture et l'écriture.

Le SDK vient de l'installation Touba. La démo se prépare sans compte de modèle et sans Docker.
