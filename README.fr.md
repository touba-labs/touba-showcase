<div align="center">

<img src="assets/touba-logo.svg" alt="" width="76" height="76">

<h1>Vitrine Touba</h1>

<p><strong>Des cas d’usage réels d’agents IA gouvernés, écrits en Touba et exécutables sur votre machine.</strong></p>

[![Touba](https://img.shields.io/badge/Touba-1.5.0-2f63c6?style=flat-square&labelColor=1f2328)](https://toubalang.org/hub/telechargements/)
[![Licence](https://img.shields.io/badge/licence-Apache%202.0-2f63c6?style=flat-square&labelColor=1f2328)](LICENSE)
[![Cas d’usage bienvenus](https://img.shields.io/badge/cas%20d%E2%80%99usage-bienvenus-2f63c6?style=flat-square&labelColor=1f2328)](#partager-votre-cas-dusage)

<a href="README.md">English</a> &nbsp;·&nbsp;
<a href="https://toubalang.org/">Langage Touba</a> &nbsp;·&nbsp;
<a href="https://toubalang.org/docs/">Documentation</a> &nbsp;·&nbsp;
<a href="https://toubalang.org/hub/telechargements/">Téléchargements</a> &nbsp;·&nbsp;
<a href="https://github.com/touba-labs/touba">Code source</a> &nbsp;·&nbsp;
<a href="https://discord.gg/Td2eWZaS5Y">Discord</a>

</div>

<br>

Chaque projet de ce dépôt part d’une tâche concrète dans un domaine et montre
ce que l’agent **peut** faire, où une **personne** décide et ce que la **trace**
d’exécution conserve.

La collection grandit avec la communauté. Si Touba encadre un agent dans votre
domaine, [partagez votre cas d’usage](#partager-votre-cas-dusage).

## Cas d’usage

| Cas d’usage | Domaine | Ce que Touba fait respecter | Vidéo |
| --- | --- | --- | --- |
| [Support et remboursements](support-refund/README.fr.md) | Service client | Le remboursement d’une commande en retard de plus de sept jours exige l’approbation d’une responsable du service client. L’exécution autorise trois appels d’outils et refuse ceux qui sortent des capacités déclarées de l’agent. | [2 min](https://youtu.be/lXGam3Ryes0) |

> [!NOTE]
> D’autres cas d’usage sont en préparation. Le vôtre peut être le prochain.

## Démarrage rapide

Installez [Touba 1.5.0](https://toubalang.org/hub/telechargements/) et les
outils indiqués dans le README du cas d’usage. Pour Support et remboursements,
il s’agit de Node.js 24.22.3 ou d’une version 24.x plus récente. Puis, depuis le
dossier du cas d’usage :

```sh
cd support-refund
npm run setup   # prépare le projet local
npm test        # rejoue chaque résultat dans un dossier temporaire
```

Les projets s’exécutent localement avec des données fictives et des décisions
prédéfinies. Aucun compte de modèle, aucun paiement ni aucun service externe
n’est sollicité.

<details>
<summary><b>Parcourir chaque résultat de Support et remboursements</b></summary>
<br>

```sh
node run.mjs request             # attend l’approbation de la responsable
node run.mjs approve             # écrit un reçu de remboursement simulé
touba inspect .touba/trace.json  # lit la trace d’exécution
```

| Commandes | Résultat attendu |
| --- | --- |
| `node run.mjs request`, puis `node run.mjs approve` | L’exécution s’arrête sur `human_approval_pending`, puis écrit un reçu dans `.touba/refunds/`. |
| `node run.mjs request`, puis `node run.mjs reject` | L’exécution indique `human_approval_rejected` et n’écrit aucun reçu. |
| `node run.mjs request B-2001` | La commande n’est pas éligible : ni approbation, ni reçu. |
| `node run.mjs budget` | La quatrième lecture est refusée avec `ToolCallBudgetExceeded`. |
| `node run.mjs boundary` | L’outil non déclaré est refusé avec `AgentCapabilityNotAllowed`. |

Le [guide du projet](support-refund/README.fr.md) détaille chaque étape et le
code qui la produit.

</details>

## Contenu d’un cas d’usage

Chaque projet suit la même organisation : après en avoir lu un, vous vous
repérez dans le suivant.

```text
support-refund/
├── README.md               scénario, commandes et résultats attendus
├── touba.project.json      manifeste du projet Touba
├── src/shop/support.tb     agent, outils, approbation et limites d’exécution
├── handlers/               code hôte de chaque outil, avec des données fictives
├── provider.mjs            décisions de modèle prédéfinies
├── approval-host.mjs       identité et rôle simulés de l’approbatrice
├── host-decisions.json     traitement par Touba de chaque lecture et écriture
├── run.mjs                 une commande par résultat
├── setup.mjs               installation locale
└── demo.test.mjs           rejoue chaque résultat
```

Commencez par la source `.tb` : elle déclare ce que l’agent peut faire. Les
handlers montrent ce que fait l’application hôte une fois l’appel autorisé par
Touba.

## Partager votre cas d’usage

Un bon cas d’usage part d’une tâche réelle de votre domaine, comme le support,
la finance, la santé ou les opérations. Il comporte quelque chose qui doit
rester sous contrôle, comme une approbation humaine, un budget, un secret, une
mémoire ou un outil que l’agent ne doit pas utiliser. Il montre le chemin qui
aboutit et l’action que Touba arrête.

1. **Proposer.** [Ouvrez une issue](https://github.com/touba-labs/touba-showcase/issues/new)
   qui décrit le domaine, la tâche de l’agent, les règles qu’il doit suivre et ce
   que la trace doit montrer. Une courte description suffit pour commencer.
2. **Construire.** Ajoutez un dossier à côté de `support-refund/` qui suit la même organisation.
3. **Vérifier.** Assurez-vous que le projet remplit chaque point de la liste ci-dessous.
4. **Soumettre.** Ouvrez une pull request. Les mainteneurs examinent chaque cas
   d’usage avant de l’ajouter à la collection.

Un cas d’usage est prêt lorsqu’il :

- utilise uniquement des données fictives ;
- contient un `touba.project.json`, ses sources Touba sous `src/` et des handlers écrits en JavaScript ou en Python ;
- s’exécute avec la version actuelle de Touba sans compte de modèle, grâce à des décisions prédéfinies comme le fait [`provider.mjs`](support-refund/provider.mjs) ;
- documente une commande d’installation et une commande de test ;
- a un test qui rejoue au moins une action que Touba refuse ou met en attente ;
- a un README en anglais qui présente le scénario, ce que Touba fait respecter, les commandes et les résultats attendus. Une version française est la bienvenue.

> [!IMPORTANT]
> N’incluez jamais de personnes réelles, de dossiers clients, d’identifiants ni
> de secrets. Les contributions sont publiées sous la licence de ce dépôt.

## Communauté

- **Échanges.** Rejoignez le [Discord de Touba Labs](https://discord.gg/Td2eWZaS5Y), ou suivez
  [LinkedIn](https://www.linkedin.com/company/touba-labs/), [YouTube](https://youtube.com/@toubalabs),
  [TikTok](https://www.tiktok.com/@touba.labs/) et [X](https://x.com/toubalabs?s=11).
- **Le langage.** Les questions sur Touba lui-même relèvent du
  [dépôt du langage](https://github.com/touba-labs/touba), qui explique
  [comment contribuer](https://github.com/touba-labs/touba/blob/dev/CONTRIBUTING.md).
- **Sécurité.** Signalez les vulnérabilités selon la
  [politique de sécurité de Touba](https://github.com/touba-labs/touba/blob/dev/SECURITY.md), jamais dans une issue publique.
- **Conduite.** La participation suit le [code de conduite](https://github.com/touba-labs/touba/blob/dev/CODE_OF_CONDUCT.md).

## Licence

Les cas d’usage de ce dépôt sont des logiciels libres sous
[licence Apache 2.0](LICENSE).

<br>

<div align="center">
<sub>La Vitrine Touba est maintenue par Touba Labs &nbsp;·&nbsp; <a href="https://toubalang.org/">toubalang.org</a></sub>
</div>
